// app/admin/metricas/page.tsx
'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  Eye,
  MousePointer,
  ShoppingBag,
  TrendingUp,
  RefreshCw,
  Search,
  ShieldCheck,
  LogOut,
  ListOrdered,
  Layers,
  AlertTriangle,
  Clock,
  DollarSign,
  Smartphone,
  Globe,
  CheckCircle2,
  Filter,
  Trash2,
} from 'lucide-react';

interface ProdutoMetrica {
  id: string;
  nome: string;
  cliques: number;
  adicionadosCarrinho: number;
  taxaConversaoCarrinho: number;
  pedidosAprovados?: number;
  unidadesVendidas?: number;
}

interface ResumoMetricas {
  visitasTotais: number;
  sessoesUnicas: number;
  cliquesTotaisProdutos: number;
  adicionadosTotaisCarrinho: number;
  fretesCalculados: number;
  checkoutsIniciados: number;
  taxaConversaoGeral: number;
  taxaConversaoFinal: number;
  pedidosGerados: number;
  pedidosAprovados: number;
  pedidosPendentes: number;
  pedidosCancelados: number;
  receitaAprovada: number;
  ticketMedio: number;
}

interface FunilMetricas {
  sessoesUnicas: number;
  comCliqueProduto: number;
  comCarrinho: number;
  comFrete: number;
  comCheckout: number;
  pedidosGerados: number;
  pedidosAprovados: number;
}

interface CanalItem {
  canal: string;
  sessoes: number;
  cliques: number;
  carrinhos: number;
  checkouts: number;
  taxaCarrinho: number;
}

interface DispositivoItem {
  dispositivo: string;
  sessoes: number;
  cliques: number;
  carrinhos: number;
  checkouts: number;
  taxaCarrinho: number;
}

interface HorarioItem {
  hora: string;
  sessoes: number;
  cliques: number;
  carrinhos: number;
  pedidosGerados: number;
  pedidosAprovados: number;
  receita: number;
}

interface DiaItem {
  data: string;
  sessoes: number;
  cliques: number;
  carrinhos: number;
  pedidosGerados: number;
  pedidosAprovados: number;
  receita: number;
}

interface PedidoRecente {
  id: string;
  orderNumber: string;
  cliente: string;
  status: string;
  metodo: string;
  uf: string;
  valor: number;
  horario: string;
}

interface EventoRecente {
  id: string;
  tipo: string;
  produto: string;
  origem: string;
  dispositivo: string;
  sessao: string;
  horario: string;
}

const fmtBRL = (v: number) =>
  `R$ ${Number(v || 0).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

const EVENT_LABELS: Record<string, { label: string; bg: string; cor: string }> = {
  VISIT: { label: 'Visita', bg: '#f1f5f9', cor: '#475569' },
  PRODUCT_CLICK: { label: 'Clique no Produto', bg: '#eff6ff', cor: '#1d4ed8' },
  ADD_TO_CART: { label: 'Add Carrinho', bg: '#fef3c7', cor: '#b45309' },
  CALCULATE_SHIPPING: { label: 'Calculou Frete', bg: '#e0e7ff', cor: '#4338ca' },
  BEGIN_CHECKOUT: { label: 'Iniciou Checkout', bg: '#dcfce7', cor: '#15803d' },
};

const ORDER_STATUS_COLORS: Record<string, { bg: string; cor: string }> = {
  Pendente: { bg: '#fef3c7', cor: '#92400e' },
  Aprovado: { bg: '#dcfce7', cor: '#166534' },
  Enviado: { bg: '#dbeafe', cor: '#1e40af' },
  Entregue: { bg: '#d1fae5', cor: '#065f46' },
  Cancelado: { bg: '#fee2e2', cor: '#991b1b' },
  Reembolsado: { bg: '#f3e8ff', cor: '#6b21a8' },
};

export default function AdminAnalyticsPage() {
  const router = useRouter();
  const [periodo, setPeriodo] = useState<'hoje' | 'semana' | 'mes'>('hoje');
  const [loading, setLoading] = useState(true);
  const [acessoNegado, setAcessoNegado] = useState(false);

  const [resumo, setResumo] = useState<ResumoMetricas>({
    visitasTotais: 0,
    sessoesUnicas: 0,
    cliquesTotaisProdutos: 0,
    adicionadosTotaisCarrinho: 0,
    fretesCalculados: 0,
    checkoutsIniciados: 0,
    taxaConversaoGeral: 0,
    taxaConversaoFinal: 0,
    pedidosGerados: 0,
    pedidosAprovados: 0,
    pedidosPendentes: 0,
    pedidosCancelados: 0,
    receitaAprovada: 0,
    ticketMedio: 0,
  });

  const [funil, setFunil] = useState<FunilMetricas>({
    sessoesUnicas: 0,
    comCliqueProduto: 0,
    comCarrinho: 0,
    comFrete: 0,
    comCheckout: 0,
    pedidosGerados: 0,
    pedidosAprovados: 0,
  });

  const [pagamentos, setPagamentos] = useState({
    pixGerados: 0,
    pixAprovados: 0,
    taxaPix: 0,
    cartaoGerados: 0,
    cartaoAprovados: 0,
    taxaCartao: 0,
  });

  const [canais, setCanais] = useState<CanalItem[]>([]);
  const [dispositivos, setDispositivos] = useState<DispositivoItem[]>([]);
  const [porHorario, setPorHorario] = useState<HorarioItem[]>([]);
  const [porDia, setPorDia] = useState<DiaItem[]>([]);
  const [ultimosPedidos, setUltimosPedidos] = useState<PedidoRecente[]>([]);
  const [ultimosEventos, setUltimosEventos] = useState<EventoRecente[]>([]);
  const [produtos, setProdutos] = useState<ProdutoMetrica[]>([]);

  const [busca, setBusca] = useState('');
  const [filtroEvento, setFiltroEvento] = useState<string>('ALL_ACTIONS');
  const [atualizadoEm, setAtualizadoEm] = useState<string>('');
  const [zerando, setZerando] = useState(false);
  const [avisoZerar, setAvisoZerar] = useState<string>('');

  const carregarMetricas = async (p: 'hoje' | 'semana' | 'mes') => {
    setLoading(true);
    setAcessoNegado(false);
    try {
      const res = await fetch(`/api/admin/analytics?periodo=${p}`, { cache: 'no-store' });
      if (res.status === 401 || res.status === 403) {
        setAcessoNegado(true);
        setTimeout(() => {
          router.push('/login?redirect=/admin/metricas');
        }, 2000);
        return;
      }
      if (res.ok) {
        const data = await res.json();
        if (data.success) {
          if (data.atualizadoEm) setAtualizadoEm(data.atualizadoEm);
          setResumo(data.resumo);
          if (data.funil) setFunil(data.funil);
          if (data.pagamentos) setPagamentos(data.pagamentos);
          setCanais(data.canais || []);
          setDispositivos(data.dispositivos || []);
          setPorHorario(data.porHorario || []);
          setPorDia(data.porDia || []);
          setUltimosPedidos(data.ultimosPedidos || []);
          setUltimosEventos(data.ultimosEventos || []);
          setProdutos(data.produtos || []);
        } else {
          setAcessoNegado(true);
        }
      } else {
        setAcessoNegado(true);
      }
    } catch (err) {
      console.error('Erro ao carregar analytics:', err);
      setAcessoNegado(true);
    } finally {
      setLoading(false);
    }
  };

  const zerarMetricasDia = async () => {
    const confirmado = window.confirm(
      'Tem certeza que deseja zerar as métricas de navegação de HOJE (a partir de 00h em Brasília)?\n\nVisitas, cliques em produtos, carrinhos, fretes e checkouts de hoje serão apagados. Os pedidos reais NÃO são apagados.'
    );
    if (!confirmado) return;

    setZerando(true);
    setAvisoZerar('');
    try {
      const res = await fetch('/api/admin/analytics', { method: 'DELETE' });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.success) {
        setAvisoZerar(`Métricas de hoje zeradas com sucesso (${data.removidos ?? 0} eventos removidos).`);
        await carregarMetricas(periodo);
      } else {
        setAvisoZerar(data.error || 'Não foi possível zerar as métricas do dia.');
      }
    } catch (err) {
      console.error('Erro ao zerar métricas do dia:', err);
      setAvisoZerar('Erro de conexão ao tentar zerar as métricas do dia.');
    } finally {
      setZerando(false);
    }
  };

  useEffect(() => {
    carregarMetricas(periodo);
  }, [periodo]);

  const sair = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    localStorage.removeItem('user_session');
    router.push('/login');
  };

  const produtosFiltrados = produtos.filter(
    (prod) =>
      prod.nome.toLowerCase().includes(busca.toLowerCase()) ||
      prod.id.toLowerCase().includes(busca.toLowerCase())
  );

  const eventosFiltrados = ultimosEventos.filter((ev) => {
    if (filtroEvento === 'ALL') return true;
    if (filtroEvento === 'ALL_ACTIONS') return ev.tipo !== 'VISIT';
    return ev.tipo === filtroEvento;
  });

  const etapasFunil = [
    { label: '1. Sessões Únicas', valor: funil.sessoesUnicas, cor: '#16a34a' },
    { label: '2. Viram / Clicaram em Produto', valor: funil.comCliqueProduto, cor: '#2563eb' },
    { label: '3. Adicionaram ao Carrinho', valor: funil.comCarrinho, cor: '#d97706' },
    { label: '4. Calcularam Frete', valor: funil.comFrete, cor: '#6366f1' },
    { label: '5. Iniciaram Checkout', valor: funil.comCheckout, cor: '#9333ea' },
    { label: '6. Pedidos Gerados', valor: funil.pedidosGerados, cor: '#0f766e' },
    { label: '7. Pedidos Pagos / Aprovados', valor: funil.pedidosAprovados, cor: '#15803d' },
  ];
  const baseFunil = Math.max(1, funil.sessoesUnicas, funil.pedidosGerados);
  const horariosAtivos = porHorario.filter(
    (h) => h.sessoes > 0 || h.cliques > 0 || h.carrinhos > 0 || h.pedidosGerados > 0
  );

  if (acessoNegado) {
    return (
      <div style={{ minHeight: '100vh', background: '#f8fafc', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 20, fontFamily: "'Inter', sans-serif" }}>
        <div style={{ background: 'white', border: '1px solid #fca5a5', borderRadius: 20, padding: 32, maxWidth: 450, textAlign: 'center', boxShadow: '0 4px 20px rgba(239, 68, 68, 0.1)' }}>
          <AlertTriangle size={48} color="#dc2626" style={{ margin: '0 auto 16px' }} />
          <h2 style={{ fontSize: 20, fontWeight: 900, color: '#991b1b', marginBottom: 8 }}>Acesso Restrito ao Administrador</h2>
          <p style={{ fontSize: 13.5, color: '#4b5563', lineHeight: 1.5, marginBottom: 20 }}>
            Sua conta atual não possui privilégios de administrador para visualizar o painel de métricas.
          </p>
          <p style={{ fontSize: 12, color: '#9ca3af' }}>Redirecionando para o login...</p>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', background: '#f8fafc', color: '#0f172a', fontFamily: "'Inter', sans-serif" }}>
      {/* Topo Admin */}
      <header style={{ background: '#0d2410', padding: '16px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <ShieldCheck size={20} color="#d4a843" />
          <span style={{ color: 'white', fontWeight: 900, fontSize: 16 }}>
            BIOFLOW <span style={{ color: '#d4a843' }}>Admin Métricas</span>
          </span>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button
            type="button"
            onClick={() => carregarMetricas(periodo)}
            style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'rgba(255,255,255,0.1)', color: 'white', border: '1px solid rgba(255,255,255,0.2)', borderRadius: 8, padding: '8px 14px', fontSize: 12, fontWeight: 800, cursor: 'pointer' }}
          >
            <RefreshCw size={13} className={loading ? 'animate-spin' : ''} /> Atualizar
          </button>
          <Link href="/" style={{ display: 'flex', alignItems: 'center', background: 'rgba(255,255,255,0.1)', color: 'white', border: '1px solid rgba(255,255,255,0.2)', borderRadius: 8, padding: '8px 14px', fontSize: 12, fontWeight: 800, textDecoration: 'none' }}>
            Ver Loja
          </Link>
          <button
            type="button"
            onClick={sair}
            style={{ display: 'flex', alignItems: 'center', gap: 6, background: '#dc2626', color: 'white', border: 'none', borderRadius: 8, padding: '8px 14px', fontSize: 12, fontWeight: 800, cursor: 'pointer' }}
          >
            <LogOut size={13} /> Sair
          </button>
        </div>
      </header>

      {/* Navegação por Abas Unificada do Admin */}
      <div style={{ background: 'white', borderBottom: '1px solid #e2e8f0', padding: '0 20px' }}>
        <div style={{ maxWidth: 1240, margin: '0 auto', display: 'flex', gap: 20, flexWrap: 'wrap' }}>
          <Link href="/admin" style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '14px 4px', color: '#64748b', fontWeight: 800, fontSize: 14, textDecoration: 'none', borderBottom: '3px solid transparent' }}>
            <ListOrdered size={16} /> Gestão de Pedidos
          </Link>
          <Link href="/admin" style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '14px 4px', color: '#64748b', fontWeight: 800, fontSize: 14, textDecoration: 'none', borderBottom: '3px solid transparent' }}>
            <Layers size={16} /> Gerenciar Produtos
          </Link>
          <Link href="/admin/metricas" style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '14px 4px', color: '#16a34a', fontWeight: 900, fontSize: 14, textDecoration: 'none', borderBottom: '3px solid #16a34a' }}>
            <TrendingUp size={16} color="#16a34a" /> 📊 Métricas & Funil Real
          </Link>
        </div>
      </div>

      <main style={{ maxWidth: 1240, margin: '0 auto', padding: '28px 20px 80px' }}>
        {/* Cabeçalho */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24, flexWrap: 'wrap', gap: 16 }}>
          <div>
            <h1 style={{ fontSize: 24, fontWeight: 900, color: '#0f172a', margin: '0 0 6px', display: 'flex', alignItems: 'center', gap: 10 }}>
              <TrendingUp color="#16a34a" size={28} /> Painel de Desempenho, Funil & Horários
            </h1>
            <p style={{ fontSize: 13.5, color: '#64748b', margin: 0 }}>
              Sessões reais (sem bots e sem acessos admin), funil até o pagamento e horários em Brasília (BRT — UTC-3){atualizadoEm ? ` · Atualizado em ${atualizadoEm}` : ''}.
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', background: 'white', border: '1px solid #e2e8f0', borderRadius: 12, padding: 4, boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
              {(['hoje', 'semana', 'mes'] as const).map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPeriodo(p)}
                  style={{
                    padding: '8px 16px',
                    borderRadius: 8,
                    border: 'none',
                    background: periodo === p ? '#16a34a' : 'transparent',
                    color: periodo === p ? 'white' : '#64748b',
                    fontWeight: 800,
                    fontSize: 13,
                    cursor: 'pointer',
                  }}
                >
                  {p === 'hoje' ? '📅 Hoje' : p === 'semana' ? '🗓️ 7 Dias' : '📊 30 Dias'}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={zerarMetricasDia}
              disabled={zerando || loading}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                background: zerando ? '#fca5a5' : '#fef2f2',
                color: '#b91c1c',
                border: '1px solid #fecaca',
                borderRadius: 12,
                padding: '10px 14px',
                fontSize: 12.5,
                fontWeight: 800,
                cursor: zerando || loading ? 'not-allowed' : 'pointer',
                boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
              }}
              title="Apaga apenas eventos de navegação/cliques de hoje (00h BRT em diante). Pedidos reais são mantidos."
            >
              <Trash2 size={14} /> {zerando ? 'Zerando...' : 'Zerar Métricas do Dia'}
            </button>
          </div>
        </div>

        {avisoZerar && (
          <div style={{ marginBottom: 18, padding: '12px 16px', borderRadius: 10, background: '#f0fdf4', border: '1px solid #bbf7d0', color: '#166534', fontSize: 13, fontWeight: 700, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
            <span>{avisoZerar}</span>
            <button type="button" onClick={() => setAvisoZerar('')} style={{ background: 'transparent', border: 'none', color: '#166534', fontWeight: 900, cursor: 'pointer', fontSize: 14 }}>
              ✕
            </button>
          </div>
        )}

        {/* CARDS DE RESUMO GERAL */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 16, marginBottom: 24 }}>
          <div style={{ background: 'white', borderRadius: 16, border: '1px solid #e2e8f0', padding: 18 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
              <span style={{ fontSize: 12.5, fontWeight: 700, color: '#64748b' }}>Sessões Únicas</span>
              <div style={{ background: '#f0fdf4', padding: 7, borderRadius: 10 }}><Eye size={18} color="#16a34a" /></div>
            </div>
            <div style={{ fontSize: 26, fontWeight: 900 }}>{loading ? '...' : resumo.sessoesUnicas.toLocaleString('pt-BR')}</div>
            <span style={{ fontSize: 11.5, color: '#94a3b8', marginTop: 4, display: 'block' }}>
              {resumo.visitasTotais.toLocaleString('pt-BR')} páginas vistas no total
            </span>
          </div>

          <div style={{ background: 'white', borderRadius: 16, border: '1px solid #e2e8f0', padding: 18 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
              <span style={{ fontSize: 12.5, fontWeight: 700, color: '#64748b' }}>Cliques em Produtos</span>
              <div style={{ background: '#eff6ff', padding: 7, borderRadius: 10 }}><MousePointer size={18} color="#2563eb" /></div>
            </div>
            <div style={{ fontSize: 26, fontWeight: 900 }}>{loading ? '...' : resumo.cliquesTotaisProdutos.toLocaleString('pt-BR')}</div>
            <span style={{ fontSize: 11.5, color: '#94a3b8', marginTop: 4, display: 'block' }}>
              {resumo.adicionadosTotaisCarrinho.toLocaleString('pt-BR')} add ao carrinho ({resumo.taxaConversaoGeral}% das sessões)
            </span>
          </div>

          <div style={{ background: 'white', borderRadius: 16, border: '1px solid #e2e8f0', padding: 18 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
              <span style={{ fontSize: 12.5, fontWeight: 700, color: '#64748b' }}>Pedidos Pagos / Total</span>
              <div style={{ background: '#fef3c7', padding: 7, borderRadius: 10 }}><ShoppingBag size={18} color="#d97706" /></div>
            </div>
            <div style={{ fontSize: 26, fontWeight: 900 }}>
              {loading ? '...' : `${resumo.pedidosAprovados} / ${resumo.pedidosGerados}`}
            </div>
            <span style={{ fontSize: 11.5, color: '#94a3b8', marginTop: 4, display: 'block' }}>
              Conversão final: <strong>{resumo.taxaConversaoFinal}%</strong> | Pendentes: {resumo.pedidosPendentes}
            </span>
          </div>

          <div style={{ background: 'white', borderRadius: 16, border: '1px solid #e2e8f0', padding: 18 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
              <span style={{ fontSize: 12.5, fontWeight: 700, color: '#64748b' }}>Receita Aprovada</span>
              <div style={{ background: '#dcfce7', padding: 7, borderRadius: 10 }}><DollarSign size={18} color="#15803d" /></div>
            </div>
            <div style={{ fontSize: 26, fontWeight: 900, color: '#15803d' }}>
              {loading ? '...' : fmtBRL(resumo.receitaAprovada)}
            </div>
            <span style={{ fontSize: 11.5, color: '#94a3b8', marginTop: 4, display: 'block' }}>
              Ticket médio: <strong>{fmtBRL(resumo.ticketMedio)}</strong>
            </span>
          </div>
        </div>

        {/* FUNIL COMPLETO + PIX VS CARTÃO */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: 20, marginBottom: 24 }}>
          <div style={{ background: 'white', borderRadius: 18, border: '1px solid #e2e8f0', padding: 22 }}>
            <h2 style={{ fontSize: 16, fontWeight: 900, margin: '0 0 16px' }}>🎯 Funil Completo da Loja (Onde o Cliente Para)</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {etapasFunil.map((etapa, idx) => {
                const pct = Math.min(100, Math.round((etapa.valor / baseFunil) * 100));
                const prev = idx > 0 ? etapasFunil[idx - 1].valor : etapa.valor;
                const passoPct = prev > 0 ? ((etapa.valor / prev) * 100).toFixed(1) : '0.0';
                return (
                  <div key={etapa.label}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5, fontWeight: 700, marginBottom: 4 }}>
                      <span>{etapa.label}</span>
                      <span>
                        <strong>{etapa.valor}</strong>
                        {idx > 0 && <span style={{ color: '#64748b', fontWeight: 600 }}> ({passoPct}% da etapa anterior)</span>}
                      </span>
                    </div>
                    <div style={{ height: 10, background: '#f1f5f9', borderRadius: 999, overflow: 'hidden' }}>
                      <div style={{ width: `${pct}%`, height: '100%', background: etapa.cor, borderRadius: 999, transition: 'width 0.3s ease' }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* CANAIS DE TRÁFEGO, DISPOSITIVOS E PAGAMENTO */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ background: 'white', borderRadius: 18, border: '1px solid #e2e8f0', padding: 20 }}>
              <h2 style={{ fontSize: 15.5, fontWeight: 900, margin: '0 0 12px', display: 'flex', alignItems: 'center', gap: 8 }}>
                <CheckCircle2 size={17} color="#16a34a" /> Aprovação por Forma de Pagamento
              </h2>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <div style={{ background: '#f8fafc', borderRadius: 12, padding: 12, border: '1px solid #e2e8f0' }}>
                  <div style={{ fontSize: 12, fontWeight: 700, color: '#64748b' }}>PIX</div>
                  <div style={{ fontSize: 20, fontWeight: 900, margin: '4px 0' }}>{pagamentos.pixAprovados} / {pagamentos.pixGerados}</div>
                  <div style={{ fontSize: 11.5, color: '#15803d', fontWeight: 700 }}>Aprovação: {pagamentos.taxaPix}%</div>
                </div>
                <div style={{ background: '#f8fafc', borderRadius: 12, padding: 12, border: '1px solid #e2e8f0' }}>
                  <div style={{ fontSize: 12, fontWeight: 700, color: '#64748b' }}>Cartão de Crédito</div>
                  <div style={{ fontSize: 20, fontWeight: 900, margin: '4px 0' }}>{pagamentos.cartaoAprovados} / {pagamentos.cartaoGerados}</div>
                  <div style={{ fontSize: 11.5, color: '#2563eb', fontWeight: 700 }}>Aprovação: {pagamentos.taxaCartao}%</div>
                </div>
              </div>
            </div>

            <div style={{ background: 'white', borderRadius: 18, border: '1px solid #e2e8f0', padding: 20 }}>
              <h2 style={{ fontSize: 15.5, fontWeight: 900, margin: '0 0 12px', display: 'flex', alignItems: 'center', gap: 8 }}>
                <Globe size={17} color="#2563eb" /> Origem do Tráfego & Dispositivo
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 14 }}>
                {canais.length === 0 ? (
                  <span style={{ fontSize: 12.5, color: '#94a3b8' }}>Sem sessões registradas neste período.</span>
                ) : (
                  canais.map((c) => (
                    <div key={c.canal} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 12.5, padding: '6px 10px', background: '#f8fafc', borderRadius: 8 }}>
                      <strong>{c.canal}</strong>
                      <span style={{ color: '#475569' }}>
                        {c.sessoes} sessões · {c.cliques} cliques · {c.carrinhos} carrinhos ({c.taxaCarrinho}%)
                      </span>
                    </div>
                  ))
                )}
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                {dispositivos.map((d) => (
                  <div key={d.dispositivo} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 12px', background: '#f1f5f9', borderRadius: 10, fontSize: 12 }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 6, fontWeight: 800 }}>
                      <Smartphone size={14} /> {d.dispositivo}
                    </span>
                    <span>{d.sessoes} sess. ({d.taxaCarrinho}% carr.)</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* DISTRIBUIÇÃO POR HORÁRIO (BRT) E SÉRIE DIÁRIA */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: 20, marginBottom: 24 }}>
          <div style={{ background: 'white', borderRadius: 18, border: '1px solid #e2e8f0', padding: 22 }}>
            <h2 style={{ fontSize: 16, fontWeight: 900, margin: '0 0 14px', display: 'flex', alignItems: 'center', gap: 8 }}>
              <Clock size={18} color="#d97706" /> Atividade por Horário (Brasília)
            </h2>
            {horariosAtivos.length === 0 ? (
              <p style={{ fontSize: 13, color: '#94a3b8' }}>Sem eventos registrados neste período.</p>
            ) : (
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12.5, textAlign: 'left' }}>
                  <thead>
                    <tr style={{ borderBottom: '2px solid #e2e8f0', color: '#475569' }}>
                      <th style={{ padding: '8px 10px' }}>Hora</th>
                      <th style={{ padding: '8px 10px', textAlign: 'center' }}>Sessões</th>
                      <th style={{ padding: '8px 10px', textAlign: 'center' }}>Cliques</th>
                      <th style={{ padding: '8px 10px', textAlign: 'center' }}>Carrinhos</th>
                      <th style={{ padding: '8px 10px', textAlign: 'center' }}>Pedidos</th>
                      <th style={{ padding: '8px 10px', textAlign: 'right' }}>Receita</th>
                    </tr>
                  </thead>
                  <tbody>
                    {horariosAtivos.map((h) => (
                      <tr key={h.hora} style={{ borderBottom: '1px solid #f1f5f9' }}>
                        <td style={{ padding: '8px 10px', fontWeight: 800 }}>{h.hora}</td>
                        <td style={{ padding: '8px 10px', textAlign: 'center' }}>{h.sessoes}</td>
                        <td style={{ padding: '8px 10px', textAlign: 'center' }}>{h.cliques}</td>
                        <td style={{ padding: '8px 10px', textAlign: 'center' }}>{h.carrinhos}</td>
                        <td style={{ padding: '8px 10px', textAlign: 'center', fontWeight: 700 }}>
                          {h.pedidosAprovados}/{h.pedidosGerados}
                        </td>
                        <td style={{ padding: '8px 10px', textAlign: 'right', fontWeight: 700, color: h.receita > 0 ? '#15803d' : '#64748b' }}>
                          {fmtBRL(h.receita)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {porDia.length > 0 && (
            <div style={{ background: 'white', borderRadius: 18, border: '1px solid #e2e8f0', padding: 22 }}>
              <h2 style={{ fontSize: 16, fontWeight: 900, margin: '0 0 14px' }}>📅 Evolução Diária</h2>
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12.5, textAlign: 'left' }}>
                  <thead>
                    <tr style={{ borderBottom: '2px solid #e2e8f0', color: '#475569' }}>
                      <th style={{ padding: '8px 10px' }}>Data</th>
                      <th style={{ padding: '8px 10px', textAlign: 'center' }}>Sessões</th>
                      <th style={{ padding: '8px 10px', textAlign: 'center' }}>Cliques</th>
                      <th style={{ padding: '8px 10px', textAlign: 'center' }}>Carrinhos</th>
                      <th style={{ padding: '8px 10px', textAlign: 'center' }}>Pagos</th>
                      <th style={{ padding: '8px 10px', textAlign: 'right' }}>Receita</th>
                    </tr>
                  </thead>
                  <tbody>
                    {porDia.map((d) => (
                      <tr key={d.data} style={{ borderBottom: '1px solid #f1f5f9' }}>
                        <td style={{ padding: '8px 10px', fontWeight: 800 }}>{d.data}</td>
                        <td style={{ padding: '8px 10px', textAlign: 'center' }}>{d.sessoes}</td>
                        <td style={{ padding: '8px 10px', textAlign: 'center' }}>{d.cliques}</td>
                        <td style={{ padding: '8px 10px', textAlign: 'center' }}>{d.carrinhos}</td>
                        <td style={{ padding: '8px 10px', textAlign: 'center', fontWeight: 700 }}>
                          {d.pedidosAprovados}/{d.pedidosGerados}
                        </td>
                        <td style={{ padding: '8px 10px', textAlign: 'right', fontWeight: 700, color: d.receita > 0 ? '#15803d' : '#64748b' }}>
                          {fmtBRL(d.receita)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>

        {/* REGISTRO EXATO COM HORÁRIO DO PEDIDO E DO CLIQUE NO BANCO */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: 20, marginBottom: 24 }}>
          {/* Últimos Pedidos com Horário */}
          <div style={{ background: 'white', borderRadius: 18, border: '1px solid #e2e8f0', padding: 22 }}>
            <h2 style={{ fontSize: 16, fontWeight: 900, margin: '0 0 14px', display: 'flex', alignItems: 'center', gap: 8 }}>
              <Clock size={18} color="#16a34a" /> Horário dos Pedidos ({ultimosPedidos.length})
            </h2>
            <div style={{ overflowX: 'auto', maxHeight: 360, overflowY: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12.5, textAlign: 'left' }}>
                <thead>
                  <tr style={{ borderBottom: '2px solid #e2e8f0', color: '#475569' }}>
                    <th style={{ padding: '8px 10px' }}>Data / Horário (BRT)</th>
                    <th style={{ padding: '8px 10px' }}>Pedido</th>
                    <th style={{ padding: '8px 10px' }}>Pagamento</th>
                    <th style={{ padding: '8px 10px' }}>Status</th>
                    <th style={{ padding: '8px 10px', textAlign: 'right' }}>Valor</th>
                  </tr>
                </thead>
                <tbody>
                  {ultimosPedidos.length === 0 ? (
                    <tr>
                      <td colSpan={5} style={{ textAlign: 'center', padding: 24, color: '#94a3b8' }}>
                        Nenhum pedido no período.
                      </td>
                    </tr>
                  ) : (
                    ultimosPedidos.map((ped) => {
                      const cor = ORDER_STATUS_COLORS[ped.status] || ORDER_STATUS_COLORS.Pendente;
                      return (
                        <tr key={ped.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                          <td style={{ padding: '9px 10px', fontWeight: 700, whiteSpace: 'nowrap' }}>{ped.horario}</td>
                          <td style={{ padding: '9px 10px' }}>
                            <div style={{ fontWeight: 800 }}>#{ped.orderNumber}</div>
                            <div style={{ fontSize: 11, color: '#64748b' }}>{ped.cliente} ({ped.uf})</div>
                          </td>
                          <td style={{ padding: '9px 10px' }}>{ped.metodo}</td>
                          <td style={{ padding: '9px 10px' }}>
                            <span style={{ background: cor.bg, color: cor.cor, padding: '3px 8px', borderRadius: 999, fontWeight: 800, fontSize: 11 }}>
                              {ped.status}
                            </span>
                          </td>
                          <td style={{ padding: '9px 10px', textAlign: 'right', fontWeight: 800 }}>{fmtBRL(ped.valor)}</td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Últimos Cliques e Ações com Horário */}
          <div style={{ background: 'white', borderRadius: 18, border: '1px solid #e2e8f0', padding: 22 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14, flexWrap: 'wrap', gap: 8 }}>
              <h2 style={{ fontSize: 16, fontWeight: 900, margin: 0, display: 'flex', alignItems: 'center', gap: 8 }}>
                <MousePointer size={17} color="#2563eb" /> Horário dos Cliques & Ações ({eventosFiltrados.length})
              </h2>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <Filter size={14} color="#64748b" />
                <select
                  value={filtroEvento}
                  onChange={(e) => setFiltroEvento(e.target.value)}
                  style={{ padding: '6px 10px', borderRadius: 8, border: '1px solid #cbd5e1', fontSize: 12, fontWeight: 700 }}
                >
                  <option value="ALL_ACTIONS">Cliques, Carrinho e Checkout</option>
                  <option value="PRODUCT_CLICK">Só Cliques em Produtos</option>
                  <option value="ADD_TO_CART">Só Add ao Carrinho</option>
                  <option value="CALCULATE_SHIPPING">Só Cálculo de Frete</option>
                  <option value="BEGIN_CHECKOUT">Só Início de Checkout</option>
                  <option value="ALL">Tudo (incluindo Visitas)</option>
                </select>
              </div>
            </div>

            <div style={{ overflowX: 'auto', maxHeight: 360, overflowY: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12, textAlign: 'left' }}>
                <thead>
                  <tr style={{ borderBottom: '2px solid #e2e8f0', color: '#475569' }}>
                    <th style={{ padding: '8px 10px' }}>Data / Horário (BRT)</th>
                    <th style={{ padding: '8px 10px' }}>Ação</th>
                    <th style={{ padding: '8px 10px' }}>Produto</th>
                    <th style={{ padding: '8px 10px' }}>Origem / Disp.</th>
                  </tr>
                </thead>
                <tbody>
                  {eventosFiltrados.length === 0 ? (
                    <tr>
                      <td colSpan={4} style={{ textAlign: 'center', padding: 24, color: '#94a3b8' }}>
                        Nenhum clique/evento registrado neste filtro.
                      </td>
                    </tr>
                  ) : (
                    eventosFiltrados.map((ev) => {
                      const badge = EVENT_LABELS[ev.tipo] || { label: ev.tipo, bg: '#f1f5f9', cor: '#475569' };
                      return (
                        <tr key={ev.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                          <td style={{ padding: '8px 10px', fontWeight: 700, whiteSpace: 'nowrap' }}>{ev.horario}</td>
                          <td style={{ padding: '8px 10px' }}>
                            <span style={{ background: badge.bg, color: badge.cor, padding: '3px 8px', borderRadius: 999, fontWeight: 800, fontSize: 11 }}>
                              {badge.label}
                            </span>
                          </td>
                          <td style={{ padding: '8px 10px', fontWeight: 600 }}>{ev.produto}</td>
                          <td style={{ padding: '8px 10px', color: '#64748b' }}>
                            {ev.origem} · {ev.dispositivo}
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* TABELA DE DESEMPENHO POR PRODUTO */}
        <div style={{ background: 'white', borderRadius: 20, border: '1px solid #e2e8f0', padding: 24 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20, flexWrap: 'wrap', gap: 12 }}>
            <h2 style={{ fontSize: 17, fontWeight: 900, color: '#0f172a', margin: 0 }}>
              📦 Índices Detalhados por Produto ({produtosFiltrados.length})
            </h2>

            <div style={{ position: 'relative' }}>
              <Search size={16} color="#94a3b8" style={{ position: 'absolute', left: 12, top: 10 }} />
              <input
                type="text"
                placeholder="Buscar produto..."
                value={busca}
                onChange={(e) => setBusca(e.target.value)}
                style={{ padding: '8px 12px 8px 36px', borderRadius: 10, border: '1px solid #cbd5e1', fontSize: 13, outline: 'none', width: 220 }}
              />
            </div>
          </div>

          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: 13 }}>
              <thead>
                <tr style={{ background: '#f8fafc', borderBottom: '2px solid #e2e8f0', color: '#475569' }}>
                  <th style={{ padding: '12px 16px', fontWeight: 800 }}>Produto</th>
                  <th style={{ padding: '12px 16px', fontWeight: 800, textAlign: 'center' }}>Cliques</th>
                  <th style={{ padding: '12px 16px', fontWeight: 800, textAlign: 'center' }}>Add Carrinho</th>
                  <th style={{ padding: '12px 16px', fontWeight: 800, textAlign: 'center' }}>Taxa Retenção (%)</th>
                  <th style={{ padding: '12px 16px', fontWeight: 800, textAlign: 'center' }}>Pedidos Pagos (Unid.)</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan={5} style={{ textAlign: 'center', padding: 40, color: '#94a3b8', fontWeight: 600 }}>
                      Carregando métricas do banco de dados...
                    </td>
                  </tr>
                ) : produtosFiltrados.length === 0 ? (
                  <tr>
                    <td colSpan={5} style={{ textAlign: 'center', padding: 40, color: '#94a3b8', fontWeight: 600 }}>
                      Nenhum produto encontrado.
                    </td>
                  </tr>
                ) : (
                  produtosFiltrados.map((item, idx) => (
                    <tr key={item.id} style={{ borderBottom: '1px solid #f1f5f9', background: idx % 2 === 0 ? 'white' : '#fafafa' }}>
                      <td style={{ padding: '14px 16px', fontWeight: 800, color: '#0f172a' }}>
                        {item.nome}
                        <span style={{ display: 'block', fontSize: 11, color: '#94a3b8', fontWeight: 500, marginTop: 2 }}>
                          ID: {item.id}
                        </span>
                      </td>
                      <td style={{ padding: '14px 16px', textAlign: 'center' }}>
                        <span style={{ background: '#eff6ff', color: '#1d4ed8', padding: '4px 12px', borderRadius: 999, fontWeight: 800 }}>
                          {item.cliques}
                        </span>
                      </td>
                      <td style={{ padding: '14px 16px', textAlign: 'center' }}>
                        <span style={{ background: '#fef3c7', color: '#b45309', padding: '4px 12px', borderRadius: 999, fontWeight: 800 }}>
                          {item.adicionadosCarrinho}
                        </span>
                      </td>
                      <td style={{ padding: '14px 16px', textAlign: 'center' }}>
                        <span style={{ background: item.taxaConversaoCarrinho > 10 ? '#dcfce7' : '#f1f5f9', color: item.taxaConversaoCarrinho > 10 ? '#15803d' : '#64748b', padding: '4px 12px', borderRadius: 999, fontWeight: 800 }}>
                          {item.taxaConversaoCarrinho}%
                        </span>
                      </td>
                      <td style={{ padding: '14px 16px', textAlign: 'center' }}>
                        <span style={{ background: (item.pedidosAprovados || 0) > 0 ? '#dcfce7' : '#f1f5f9', color: (item.pedidosAprovados || 0) > 0 ? '#15803d' : '#64748b', padding: '4px 12px', borderRadius: 999, fontWeight: 800 }}>
                          {item.pedidosAprovados || 0} ({item.unidadesVendidas || 0} un.)
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
