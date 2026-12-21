// app/api/admin/analytics/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getUsuarioLogado } from '@/lib/auth';
import { products, produtos } from '@/lib/products';

export const dynamic = 'force-dynamic';

const TZ = 'America/Sao_Paulo';
const APPROVED_STATUSES = new Set(['Aprovado', 'Enviado', 'Entregue']);

const parseSessionMeta = (rawSessionId: string | null) => {
  if (!rawSessionId) return { sid: '', device: 'desktop', source: 'direto' };
  const parts = rawSessionId.split('|');
  return {
    sid: parts[0] || rawSessionId,
    device: parts[1] || 'desktop',
    source: parts[2] || 'direto',
  };
};

const formatDateTimeBR = (date: Date) =>
  new Intl.DateTimeFormat('pt-BR', {
    timeZone: TZ,
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).format(date);

const getDayKeyBR = (date: Date) =>
  new Intl.DateTimeFormat('en-CA', {
    timeZone: TZ,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(date); // YYYY-MM-DD

const getDayLabelBR = (date: Date) =>
  new Intl.DateTimeFormat('pt-BR', {
    timeZone: TZ,
    day: '2-digit',
    month: '2-digit',
  }).format(date); // DD/MM

const getHourBR = (date: Date): number => {
  const h = new Intl.DateTimeFormat('en-US', {
    timeZone: TZ,
    hour: '2-digit',
    hour12: false,
  }).format(date);
  const num = Number(h);
  return num === 24 ? 0 : num;
};

const getStartOfTodayBR = (now: Date): Date => {
  const todayStr = getDayKeyBR(now); // YYYY-MM-DD em Brasília
  // Brasília é UTC-3 (sem horário de verão desde 2019)
  return new Date(`${todayStr}T00:00:00-03:00`);
};

const SOURCE_LABELS: Record<string, string> = {
  google_ads: 'Google Ads',
  google_organico: 'Google Orgânico',
  meta_ads: 'Meta / Instagram',
  social_organico: 'Redes Sociais',
  marketplace: 'Marketplaces',
  direto: 'Direto / Outros',
};

export async function GET(req: NextRequest) {
  try {
    // 🔒 Trava Estrita de Acesso Admin
    const authUser = await getUsuarioLogado();
    if (!authUser) {
      return NextResponse.json({ error: 'Não autorizado. Faça login primeiro.' }, { status: 401 });
    }

    const adminEmail = (process.env.ADMIN_EMAIL || '').trim().toLowerCase();
    const isAdmin =
      authUser.role === 'ADMIN' ||
      (adminEmail && authUser.email?.toLowerCase() === adminEmail);

    if (!isAdmin) {
      return NextResponse.json({ error: 'Acesso negado. Rota restrita ao administrador.' }, { status: 403 });
    }

    const { searchParams } = new URL(req.url);
    const periodo = searchParams.get('periodo') || 'hoje';

    const agora = new Date();
    const inicioHojeBR = getStartOfTodayBR(agora);
    const UM_DIA_MS = 24 * 60 * 60 * 1000;
    let dataInicio = new Date(inicioHojeBR.getTime());

    if (periodo === 'semana') {
      dataInicio = new Date(inicioHojeBR.getTime() - 6 * UM_DIA_MS);
    } else if (periodo === 'mes') {
      dataInicio = new Date(inicioHojeBR.getTime() - 29 * UM_DIA_MS);
    }

    // 1. Busca eventos e pedidos reais no período em paralelo
    const [eventos, pedidos] = await Promise.all([
      prisma.analyticsEvent.findMany({
        where: { createdAt: { gte: dataInicio } },
        orderBy: { createdAt: 'desc' },
      }),
      prisma.order.findMany({
        where: { createdAt: { gte: dataInicio } },
        orderBy: { createdAt: 'desc' },
        select: {
          id: true,
          customerName: true,
          status: true,
          total: true,
          paymentMethod: true,
          shippingState: true,
          items: true,
          createdAt: true,
        },
      }),
    ]);

    // 2. Conjuntos para contagem de sessões únicas por etapa
    const sessoesVisit = new Set<string>();
    const sessoesClick = new Set<string>();
    const sessoesCart = new Set<string>();
    const sessoesShipping = new Set<string>();
    const sessoesCheckout = new Set<string>();

    let visitasTotais = 0;
    let cliquesTotaisProdutos = 0;
    let adicionadosTotaisCarrinho = 0;
    let fretesCalculados = 0;
    let checkoutsIniciados = 0;

    // Canais e Dispositivos (agrupados por sessão única)
    const canalMap: Record<
      string,
      { canal: string; sessoes: Set<string>; cliques: number; carrinhos: number; checkouts: number }
    > = {};
    const dispMap: Record<
      string,
      { dispositivo: string; sessoes: Set<string>; cliques: number; carrinhos: number; checkouts: number }
    > = {
      mobile: { dispositivo: 'Mobile', sessoes: new Set(), cliques: 0, carrinhos: 0, checkouts: 0 },
      desktop: { dispositivo: 'Desktop', sessoes: new Set(), cliques: 0, carrinhos: 0, checkouts: 0 },
    };

    // Distribuição por horário (00h..23h)
    const horas = Array.from({ length: 24 }, (_, h) => ({
      hora: `${String(h).padStart(2, '0')}h`,
      sessoesSet: new Set<string>(),
      cliques: 0,
      carrinhos: 0,
      pedidosGerados: 0,
      pedidosAprovados: 0,
      receita: 0,
    }));

    // Série diária
    const diasMap: Record<
      string,
      {
        dataKey: string;
        dataLabel: string;
        sessoesSet: Set<string>;
        cliques: number;
        carrinhos: number;
        pedidosGerados: number;
        pedidosAprovados: number;
        receita: number;
      }
    > = {};

    const ensureDay = (date: Date) => {
      const key = getDayKeyBR(date);
      if (!diasMap[key]) {
        diasMap[key] = {
          dataKey: key,
          dataLabel: getDayLabelBR(date),
          sessoesSet: new Set<string>(),
          cliques: 0,
          carrinhos: 0,
          pedidosGerados: 0,
          pedidosAprovados: 0,
          receita: 0,
        };
      }
      return diasMap[key];
    };

    // Mapa de produtos
    const catalogo = (products || produtos || []) as any[];
    const produtoMap: Record<
      string,
      {
        id: string;
        nome: string;
        cliques: number;
        adicionadosCarrinho: number;
        pedidosAprovados: number;
        unidadesVendidas: number;
      }
    > = {};

    for (const prod of catalogo) {
      const prodId = String(prod.id);
      const prodNome = String(prod.name || prod.nome || 'Produto Bioflow');
      produtoMap[prodId] = {
        id: prodId,
        nome: prodNome,
        cliques: 0,
        adicionadosCarrinho: 0,
        pedidosAprovados: 0,
        unidadesVendidas: 0,
      };
    }

    for (const evento of eventos) {
      const { sid, device, source } = parseSessionMeta(evento.sessionId);
      const sidKey = sid || `anon_${evento.id}`;
      const horaIdx = getHourBR(evento.createdAt);
      const diaObj = ensureDay(evento.createdAt);

      if (!canalMap[source]) {
        canalMap[source] = {
          canal: SOURCE_LABELS[source] || source,
          sessoes: new Set(),
          cliques: 0,
          carrinhos: 0,
          checkouts: 0,
        };
      }
      const devKey = device === 'mobile' ? 'mobile' : 'desktop';

      canalMap[source].sessoes.add(sidKey);
      dispMap[devKey].sessoes.add(sidKey);
      horas[horaIdx].sessoesSet.add(sidKey);
      diaObj.sessoesSet.add(sidKey);

      if (evento.type === 'VISIT') {
        visitasTotais += 1;
        sessoesVisit.add(sidKey);
      } else if (evento.type === 'PRODUCT_CLICK') {
        cliquesTotaisProdutos += 1;
        sessoesClick.add(sidKey);
        canalMap[source].cliques += 1;
        dispMap[devKey].cliques += 1;
        horas[horaIdx].cliques += 1;
        diaObj.cliques += 1;
      } else if (evento.type === 'ADD_TO_CART') {
        adicionadosTotaisCarrinho += 1;
        sessoesCart.add(sidKey);
        canalMap[source].carrinhos += 1;
        dispMap[devKey].carrinhos += 1;
        horas[horaIdx].carrinhos += 1;
        diaObj.carrinhos += 1;
      } else if (evento.type === 'CALCULATE_SHIPPING') {
        fretesCalculados += 1;
        sessoesShipping.add(sidKey);
      } else if (evento.type === 'BEGIN_CHECKOUT') {
        checkoutsIniciados += 1;
        sessoesCheckout.add(sidKey);
        canalMap[source].checkouts += 1;
        dispMap[devKey].checkouts += 1;
      }

      if (evento.productId) {
        const pId = String(evento.productId);
        if (!produtoMap[pId]) {
          produtoMap[pId] = {
            id: pId,
            nome: evento.productName || `Produto (${pId})`,
            cliques: 0,
            adicionadosCarrinho: 0,
            pedidosAprovados: 0,
            unidadesVendidas: 0,
          };
        }
        if (evento.type === 'PRODUCT_CLICK') {
          produtoMap[pId].cliques += 1;
        } else if (evento.type === 'ADD_TO_CART') {
          produtoMap[pId].adicionadosCarrinho += 1;
        }
      }
    }

    // 3. Processa Pedidos Reais (com horário em Brasília)
    const todasSessoesUnicas = new Set([
      ...sessoesVisit,
      ...sessoesClick,
      ...sessoesCart,
      ...sessoesShipping,
      ...sessoesCheckout,
    ]);
    const sessoesUnicas = todasSessoesUnicas.size;

    let pedidosGerados = pedidos.length;
    let pedidosAprovados = 0;
    let pedidosPendentes = 0;
    let pedidosCancelados = 0;
    let receitaAprovada = 0;

    let pixGerados = 0;
    let pixAprovados = 0;
    let cartaoGerados = 0;
    let cartaoAprovados = 0;

    for (const ped of pedidos) {
      const aprovado = APPROVED_STATUSES.has(ped.status);
      const valor = Number(ped.total || 0);
      const horaIdx = getHourBR(ped.createdAt);
      const diaObj = ensureDay(ped.createdAt);

      horas[horaIdx].pedidosGerados += 1;
      diaObj.pedidosGerados += 1;

      const isPix = (ped.paymentMethod || '').toUpperCase().includes('PIX');
      if (isPix) pixGerados += 1;
      else cartaoGerados += 1;

      if (aprovado) {
        pedidosAprovados += 1;
        receitaAprovada += valor;
        horas[horaIdx].pedidosAprovados += 1;
        horas[horaIdx].receita += valor;
        diaObj.pedidosAprovados += 1;
        diaObj.receita += valor;
        if (isPix) pixAprovados += 1;
        else cartaoAprovados += 1;

        const itens = Array.isArray(ped.items) ? (ped.items as any[]) : [];
        const vistosNoPedido = new Set<string>();
        for (const it of itens) {
          const pId = String(it.productId || it.produtoId || it.id || '');
          if (!pId || pId.startsWith('brinde-')) continue;
          if (!produtoMap[pId]) {
            produtoMap[pId] = {
              id: pId,
              nome: String(it.name || it.nome || `Produto (${pId})`),
              cliques: 0,
              adicionadosCarrinho: 0,
              pedidosAprovados: 0,
              unidadesVendidas: 0,
            };
          }
          produtoMap[pId].unidadesVendidas += Number(it.quantity || 1);
          if (!vistosNoPedido.has(pId)) {
            produtoMap[pId].pedidosAprovados += 1;
            vistosNoPedido.add(pId);
          }
        }
      } else if (ped.status === 'Pendente') {
        pedidosPendentes += 1;
      } else if (ped.status === 'Cancelado' || ped.status === 'Reembolsado') {
        pedidosCancelados += 1;
      }
    }

    const listaProdutos = Object.values(produtoMap)
      .map((p) => ({
        ...p,
        taxaConversaoCarrinho:
          p.cliques > 0 ? Number(((p.adicionadosCarrinho / p.cliques) * 100).toFixed(1)) : 0,
      }))
      .sort(
        (a, b) =>
          b.pedidosAprovados - a.pedidosAprovados ||
          b.cliques - a.cliques ||
          b.adicionadosCarrinho - a.adicionadosCarrinho
      );

    const canais = Object.values(canalMap)
      .map((c) => {
        const sCount = c.sessoes.size;
        return {
          canal: c.canal,
          sessoes: sCount,
          cliques: c.cliques,
          carrinhos: c.carrinhos,
          checkouts: c.checkouts,
          taxaCarrinho: sCount > 0 ? Number(((c.carrinhos / sCount) * 100).toFixed(1)) : 0,
        };
      })
      .sort((a, b) => b.sessoes - a.sessoes);

    const dispositivos = Object.values(dispMap).map((d) => {
      const sCount = d.sessoes.size;
      return {
        dispositivo: d.dispositivo,
        sessoes: sCount,
        cliques: d.cliques,
        carrinhos: d.carrinhos,
        checkouts: d.checkouts,
        taxaCarrinho: sCount > 0 ? Number(((d.carrinhos / sCount) * 100).toFixed(1)) : 0,
      };
    });

    const porHorario = horas.map((h) => ({
      hora: h.hora,
      sessoes: h.sessoesSet.size,
      cliques: h.cliques,
      carrinhos: h.carrinhos,
      pedidosGerados: h.pedidosGerados,
      pedidosAprovados: h.pedidosAprovados,
      receita: Number(h.receita.toFixed(2)),
    }));

    const porDia = Object.values(diasMap)
      .sort((a, b) => a.dataKey.localeCompare(b.dataKey))
      .map((d) => ({
        data: d.dataLabel,
        sessoes: d.sessoesSet.size,
        cliques: d.cliques,
        carrinhos: d.carrinhos,
        pedidosGerados: d.pedidosGerados,
        pedidosAprovados: d.pedidosAprovados,
        receita: Number(d.receita.toFixed(2)),
      }));

    const ultimosPedidos = pedidos.slice(0, 30).map((p) => ({
      id: p.id,
      orderNumber: p.id.slice(-8).toUpperCase(),
      cliente: p.customerName,
      status: p.status,
      metodo: p.paymentMethod || 'PIX',
      uf: p.shippingState || '-',
      valor: Number(p.total || 0),
      horario: formatDateTimeBR(p.createdAt),
    }));

    const ultimosEventos = eventos.slice(0, 60).map((ev) => {
      const { sid, device, source } = parseSessionMeta(ev.sessionId);
      return {
        id: ev.id,
        tipo: ev.type,
        produto: ev.productName || (ev.productId ? `ID ${ev.productId}` : '-'),
        origem: SOURCE_LABELS[source] || source,
        dispositivo: device === 'mobile' ? 'Mobile' : 'Desktop',
        sessao: sid ? sid.slice(0, 14) : '-',
        horario: formatDateTimeBR(ev.createdAt),
      };
    });

    return NextResponse.json({
      success: true,
      fusoHorario: TZ,
      atualizadoEm: formatDateTimeBR(agora),
      periodo,
      resumo: {
        visitasTotais,
        sessoesUnicas,
        cliquesTotaisProdutos,
        adicionadosTotaisCarrinho,
        fretesCalculados,
        checkoutsIniciados,
        taxaConversaoGeral:
          sessoesUnicas > 0
            ? Number(((sessoesCart.size / sessoesUnicas) * 100).toFixed(1))
            : 0,
        taxaConversaoFinal:
          sessoesUnicas > 0
            ? Number(((pedidosAprovados / sessoesUnicas) * 100).toFixed(2))
            : 0,
        pedidosGerados,
        pedidosAprovados,
        pedidosPendentes,
        pedidosCancelados,
        receitaAprovada: Number(receitaAprovada.toFixed(2)),
        ticketMedio:
          pedidosAprovados > 0
            ? Number((receitaAprovada / pedidosAprovados).toFixed(2))
            : 0,
      },
      funil: {
        sessoesUnicas,
        comCliqueProduto: sessoesClick.size,
        comCarrinho: sessoesCart.size,
        comFrete: sessoesShipping.size,
        comCheckout: sessoesCheckout.size,
        pedidosGerados,
        pedidosAprovados,
      },
      pagamentos: {
        pixGerados,
        pixAprovados,
        taxaPix: pixGerados > 0 ? Number(((pixAprovados / pixGerados) * 100).toFixed(1)) : 0,
        cartaoGerados,
        cartaoAprovados,
        taxaCartao:
          cartaoGerados > 0 ? Number(((cartaoAprovados / cartaoGerados) * 100).toFixed(1)) : 0,
      },
      canais,
      dispositivos,
      porHorario,
      porDia,
      ultimosPedidos,
      ultimosEventos,
      produtos: listaProdutos,
    });
  } catch (error: any) {
    console.error('❌ Erro ao buscar métricas de analytics:', error);
    return NextResponse.json({ error: 'Erro interno ao carregar relatório.' }, { status: 500 });
  }
}

export async function DELETE(_req: NextRequest) {
  try {
    // 🔒 Trava Estrita de Acesso Admin
    const authUser = await getUsuarioLogado();
    if (!authUser) {
      return NextResponse.json({ error: 'Não autorizado. Faça login primeiro.' }, { status: 401 });
    }

    const adminEmail = (process.env.ADMIN_EMAIL || '').trim().toLowerCase();
    const isAdmin =
      authUser.role === 'ADMIN' ||
      (adminEmail && authUser.email?.toLowerCase() === adminEmail);

    if (!isAdmin) {
      return NextResponse.json({ error: 'Acesso negado. Rota restrita ao administrador.' }, { status: 403 });
    }

    const agora = new Date();
    const inicioHojeBR = getStartOfTodayBR(agora);

    const resultado = await prisma.analyticsEvent.deleteMany({
      where: {
        createdAt: { gte: inicioHojeBR },
      },
    });

    return NextResponse.json({
      success: true,
      removidos: resultado.count,
      inicioHojeBR: formatDateTimeBR(inicioHojeBR),
    });
  } catch (error: any) {
    console.error('❌ Erro ao zerar métricas do dia:', error);
    return NextResponse.json({ error: 'Erro interno ao zerar métricas do dia.' }, { status: 500 });
  }
}
