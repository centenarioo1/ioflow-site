
// app/admin/pedidos/page.tsx (ou app/admin/page.tsx)
'use client';

import React, { useEffect, useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { 
  Loader2, Package, RefreshCw, LogOut, ShieldCheck, Plus, ListOrdered, 
  CheckCircle2, AlertCircle, Trash2, Edit, Layers, Tag, TrendingUp, Upload, Eye, EyeOff, Truck, Send, ExternalLink, FileText 
} from 'lucide-react';

interface AdminOrder {
  id: string;
  orderNumber: string;
  items: { produtoId: string; nome: string; variacao?: string; preco: number; quantity: number }[];
  subtotal: number;
  frete: number;
  cupom?: string;
  desconto: number;
  total: number;
  status: string;
  trackingCode?: string;
  melhorEnvioCartId?: string;
  melhorEnvioProtocol?: string;
  melhorEnvioInvoiceKey?: string;
  endereco?: {
    cep: string;
    rua?: string;
    numero?: string;
    complemento?: string;
    bairro?: string;
    cidade?: string;
    estado?: string;
    servico?: string;
  };
  createdAt: string;
  cliente: { nome: string; email: string; telefone?: string; cpf?: string };
}

interface ProductVariant {
  id?: string;
  size: string;
  price: number;
  originalPrice: number;
  stock: number;
  weight: number;
  ativo?: boolean;
  dimensions?: { height: number; width: number; length: number };
  height?: number;
  width?: number;
  length?: number;
}

interface ProductItem {
  id: string;
  name: string;
  slug: string;
  category: string;
  description: string;
  features: string[];
  images: string[];
  ativo?: boolean;
  variants: ProductVariant[];
}

const STATUS_OPCOES = ['Pendente', 'Aprovado', 'Enviado', 'Entregue', 'Cancelado', 'Reembolsado'];

const STATUS_CORES: Record<string, { bg: string; cor: string }> = {
  Pendente: { bg: '#fef3c7', cor: '#92400e' },
  Aprovado: { bg: '#dcfce7', cor: '#166534' },
  Enviado: { bg: '#dbeafe', cor: '#1e40af' },
  Entregue: { bg: '#d1fae5', cor: '#065f46' },
  Cancelado: { bg: '#fee2e2', cor: '#991b1b' },
  Reembolsado: { bg: '#f3e8ff', cor: '#6b21a8' },
};

const fmt = (v: number) => `R$ ${v.toFixed(2).replace('.', ',')}`;

export default function AdminPage() {
  const router = useRouter();
  const [abaAtiva, setAbaAtiva] = useState<'pedidos' | 'gerenciar-produtos' | 'novo-produto'>('pedidos');
  
  // Estado Pedidos
  const [orders, setOrders] = useState<AdminOrder[]>([]);
  const [carregandoOrders, setCarregandoOrders] = useState(true);
  const [erroOrders, setErroOrders] = useState('');
  const [sucessoOrders, setSucessoOrders] = useState('');
  const [salvandoOrderId, setSalvandoOrderId] = useState<string | null>(null);
  const [trackingInputs, setTrackingInputs] = useState<Record<string, string>>({});
  const [salvandoTrackingId, setSalvandoTrackingId] = useState<string | null>(null);
  const [enviarEmailTracking, setEnviarEmailTracking] = useState<Record<string, boolean>>({});
  const [nfeInputs, setNfeInputs] = useState<Record<string, string>>({});
  const [serviceInputs, setServiceInputs] = useState<Record<string, string>>({});
  const [enviandoMeId, setEnviandoMeId] = useState<string | null>(null);
  const [confirmarReenvioMeId, setConfirmarReenvioMeId] = useState<string | null>(null);
  const [meResultados, setMeResultados] = useState<Record<string, { cartId?: string; protocol?: string; cartUrl?: string; comNotaFiscal?: boolean }>>({});

  // Estado Produtos Existentes
  const [produtos, setProdutos] = useState<ProductItem[]>([]);
  const [carregandoProdutos, setCarregandoProdutos] = useState(false);
  const [erroProdutos, setErroProdutos] = useState('');
  const [sucessoProdutos, setSucessoProdutos] = useState('');
  const [excluindoId, setExcluindoId] = useState<string | null>(null);
  const [confirmandoProdId, setConfirmandoProdId] = useState<string | null>(null);
  const [confirmandoVarId, setConfirmandoVarId] = useState<string | null>(null);
  const [togglingId, setTogglingId] = useState<string | null>(null);

  // Estado Sincronização Shopee (CSV)
  const [shopeeSalesFile, setShopeeSalesFile] = useState<File | null>(null);
  const [shopeeInactiveFile, setShopeeInactiveFile] = useState<File | null>(null);
  const [shopeeDiscountFile, setShopeeDiscountFile] = useState<File | null>(null);
  const [desativarAusentesShopee, setDesativarAusentesShopee] = useState(true);
  const [sincronizandoShopee, setSincronizandoShopee] = useState(false);
  const [resumoShopee, setResumoShopee] = useState<any>(null);
  const [erroShopee, setErroShopee] = useState('');

  // Estado Formulário Adicionar Variação a Produto Existente
  const [produtoEditandoId, setProdutoEditandoId] = useState<string | null>(null);
  const [novaVarShopeeId, setNovaVarShopeeId] = useState('');
  const [novaVarTamanho, setNovaVarTamanho] = useState('5L');
  const [novaVarPreco, setNovaVarPreco] = useState(32.50);
  const [novaVarPrecoDe, setNovaVarPrecoDe] = useState(36.90);
  const [novaVarEstoque, setNovaVarEstoque] = useState(100);
  const [novaVarPeso, setNovaVarPeso] = useState(1000);
  const [novaVarAlt, setNovaVarAlt] = useState(8);
  const [novaVarLarg, setNovaVarLarg] = useState(25);
  const [novaVarComp, setNovaVarComp] = useState(35);
  const [adicionandoVar, setAdicionandoVar] = useState(false);

  // Estado Novo Produto
  const [shopeeProdId, setShopeeProdId] = useState('');
  const [nome, setNome] = useState('');
  const [slug, setSlug] = useState('');
  const [categoria, setCategoria] = useState('substratos');
  const [description, setDescription] = useState('');
  const [featuresInput, setFeaturesInput] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  
  // Variantes do NOVO produto
  const [variantesNovo, setVariantesNovo] = useState([
    { id: '', size: '5L', price: 32.50, originalPrice: 36.90, stock: 100, weight: 1000, height: 8, width: 25, length: 35 }
  ]);
  const [salvandoProduto, setSalvandoProduto] = useState(false);
  const [sucessoNovoProduto, setSucessoNovoProduto] = useState('');
  const [erroNovoProduto, setErroNovoProduto] = useState('');

  // Carregar Pedidos
  const carregarPedidos = useCallback(async () => {
    setCarregandoOrders(true);
    setErroOrders('');
    try {
      const res = await fetch('/api/admin/orders');
      if (res.status === 401 || res.status === 403) {
        router.push('/login?redirect=/admin');
        return;
      }
      const data = await res.json();
      if (!res.ok) {
        setErroOrders(data.error || 'Erro ao carregar pedidos.');
        return;
      }
      const lista: AdminOrder[] = data.orders || [];
      setOrders(lista);
      const mapTrack: Record<string, string> = {};
      lista.forEach(o => {
        mapTrack[o.id] = o.trackingCode || '';
      });
      setTrackingInputs(mapTrack);
    } catch {
      setErroOrders('Erro de conexão.');
    } finally {
      setCarregandoOrders(false);
    }
  }, [router]);

  // Carregar Produtos Existentes
  const carregarProdutos = useCallback(async () => {
    setCarregandoProdutos(true);
    setErroProdutos('');
    try {
      const res = await fetch('/api/admin/products?includeInactive=true', { cache: 'no-store' });
      if (res.status === 401 || res.status === 403) {
        router.push('/login?redirect=/admin');
        return;
      }
      const data = await res.json();
      if (!res.ok) {
        setErroProdutos(data.error || 'Erro ao carregar produtos.');
        return;
      }
      setProdutos(data.products || []);
    } catch {
      setErroProdutos('Erro de conexão ao carregar produtos.');
    } finally {
      setCarregandoProdutos(false);
    }
  }, [router]);

  useEffect(() => {
    if (abaAtiva === 'pedidos') {
      carregarPedidos();
    } else if (abaAtiva === 'gerenciar-produtos') {
      carregarProdutos();
    }
  }, [abaAtiva, carregarPedidos, carregarProdutos]);

  // Gerar Slug Automático a partir do Nome
  const handleNomeChange = (val: string) => {
    setNome(val);
    const s = val
      .toLowerCase()
      .normalize('NFD')
      .replace(/[̀-ͯ]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
    setSlug(s);
  };

  const mudarStatusOrder = async (orderId: string, status: string) => {
    setSalvandoOrderId(orderId);
    try {
      const res = await fetch('/api/admin/orders', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderId, status }),
      });
      const data = await res.json();
      if (res.ok) {
        setOrders(prev => prev.map(o => (o.id === orderId ? { ...o, status } : o)));
      } else {
        setErroOrders(data.error || 'Erro ao atualizar status.');
      }
    } catch {
      setErroOrders('Erro de conexão ao atualizar status.');
    } finally {
      setSalvandoOrderId(null);
    }
  };

  const salvarTrackingOrder = async (order: AdminOrder) => {
    const codigo = (trackingInputs[order.id] || '').trim();
    if (!codigo) {
      setErroOrders('Digite o código de rastreio antes de salvar.');
      return;
    }

    setSalvandoTrackingId(order.id);
    setErroOrders('');
    setSucessoOrders('');
    const deveEnviarEmail = enviarEmailTracking[order.id] !== false;
    const novoStatus =
      order.status === 'Pendente' || order.status === 'Aprovado'
        ? 'Enviado'
        : order.status;

    try {
      const res = await fetch('/api/admin/orders', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          orderId: order.id,
          trackingCode: codigo,
          status: novoStatus,
          enviarEmail: deveEnviarEmail,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErroOrders(data.error || 'Erro ao salvar código de rastreio.');
        return;
      }

      setOrders(prev =>
        prev.map(o =>
          o.id === order.id ? { ...o, trackingCode: codigo, status: novoStatus } : o
        )
      );

      if (deveEnviarEmail) {
        if (data.emailEnviado) {
          setSucessoOrders(
            `✅ Rastreio ${codigo} salvo no pedido ${order.orderNumber} e e-mail enviado para ${order.cliente.email}!`
          );
        } else {
          setSucessoOrders(
            `✅ Rastreio ${codigo} salvo no pedido ${order.orderNumber} (aviso no e-mail: ${data.emailErro || 'verifique RESEND_API_KEY'}).`
          );
        }
      } else {
        setSucessoOrders(`✅ Rastreio ${codigo} salvo no pedido ${order.orderNumber} (sem envio de e-mail).`);
      }
    } catch {
      setErroOrders('Erro de conexão ao salvar código de rastreio.');
    } finally {
      setSalvandoTrackingId(null);
    }
  };

  const enviarParaMelhorEnvio = async (order: AdminOrder, forcarReenvio = false) => {
    const jaEnviado = Boolean(order.melhorEnvioCartId || meResultados[order.id]?.cartId);
    if (jaEnviado && !forcarReenvio && confirmarReenvioMeId !== order.id) {
      setConfirmarReenvioMeId(order.id);
      return;
    }

    const chaveRaw = (nfeInputs[order.id] ?? order.melhorEnvioInvoiceKey ?? '').trim();
    const chaveDigitos = chaveRaw.replace(/\D/g, '');
    if (chaveRaw && chaveDigitos.length !== 44) {
      setErroOrders(`A chave da NF-e do pedido ${order.orderNumber} deve ter 44 dígitos (digitado: ${chaveDigitos.length}).`);
      return;
    }

    setEnviandoMeId(order.id);
    setConfirmarReenvioMeId(null);
    setErroOrders('');
    setSucessoOrders('');

    try {
      const servicoSelecionado = serviceInputs[order.id];
      const res = await fetch('/api/admin/melhor-envio/cart', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          orderId: order.id,
          invoiceKey: chaveDigitos || undefined,
          serviceId: servicoSelecionado ? Number(servicoSelecionado) : undefined,
          forcarReenvio: jaEnviado || forcarReenvio,
        }),
      });
      const data = await res.json();

      if (!res.ok) {
        setErroOrders(data.error || 'Erro ao enviar etiqueta para o Melhor Envio.');
        return;
      }

      setMeResultados(prev => ({
        ...prev,
        [order.id]: {
          cartId: data.cartId,
          protocol: data.protocol,
          cartUrl: data.cartUrl,
          comNotaFiscal: data.comNotaFiscal,
        },
      }));

      setOrders(prev => prev.map(o => o.id === order.id ? {
        ...o,
        melhorEnvioCartId: data.cartId || o.melhorEnvioCartId,
        melhorEnvioProtocol: data.protocol || o.melhorEnvioProtocol,
        melhorEnvioInvoiceKey: data.invoiceKey || o.melhorEnvioInvoiceKey,
      } : o));

      setSucessoOrders(
        data.comNotaFiscal
          ? `✅ Pedido ${order.orderNumber} enviado para o carrinho do Melhor Envio COM Nota Fiscal (NF-e)! Protocolo: ${data.protocol || data.cartId}.`
          : `✅ Pedido ${order.orderNumber} enviado para o carrinho do Melhor Envio como Declaração de Conteúdo (DC-e). Protocolo: ${data.protocol || data.cartId}.`
      );
    } catch {
      setErroOrders('Erro de conexão ao enviar pedido para o Melhor Envio.');
    } finally {
      setEnviandoMeId(null);
    }
  };

  // ALTERNAR ATIVO / PAUSADO NO SITE
  const alternarAtivoProduto = async (productId: string, ativoAtual: boolean) => {
    setTogglingId(productId);
    setErroProdutos('');
    setSucessoProdutos('');
    try {
      const res = await fetch('/api/admin/products', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId, action: 'toggle_active', ativo: !ativoAtual }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Erro ao alterar status.');

      setProdutos(prev => prev.map(p => (p.id === productId ? { ...p, ativo: !ativoAtual } : p)));
      setSucessoProdutos(`✅ Produto ${!ativoAtual ? 'ativado' : 'pausado'} na vitrine com sucesso!`);
    } catch (err: any) {
      setErroProdutos(err.message || 'Erro ao alterar status.');
    } finally {
      setTogglingId(null);
    }
  };

  // SINCRONIZAR ESTOQUE E PREÇOS PROMOCIONAIS COM PLANILHAS CSV DA SHOPEE
  const sincronizarShopeeSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!shopeeSalesFile && !shopeeInactiveFile && !shopeeDiscountFile) {
      setErroShopee('Selecione pelo menos uma planilha CSV (Estoque, Inativos ou discount_nominate).');
      return;
    }
    setSincronizandoShopee(true);
    setErroShopee('');
    setResumoShopee(null);
    try {
      const formData = new FormData();
      if (shopeeSalesFile) formData.append('salesFile', shopeeSalesFile);
      if (shopeeInactiveFile) formData.append('inactiveFile', shopeeInactiveFile);
      if (shopeeDiscountFile) formData.append('discountFile', shopeeDiscountFile);
      formData.append('desativarAusentes', String(desativarAusentesShopee));

      const res = await fetch('/api/admin/products/sync-shopee', {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Falha ao sincronizar planilhas.');

      setResumoShopee(data.resumo);
      setShopeeSalesFile(null);
      setShopeeInactiveFile(null);
      setShopeeDiscountFile(null);
      carregarProdutos();
    } catch (err: any) {
      setErroShopee(err.message || 'Erro ao sincronizar com a Shopee.');
    } finally {
      setSincronizandoShopee(false);
    }
  };

  // REMOVER PRODUTO INTEIRO
  const executarRemocaoProdutoInteiro = async (productId: string, productName: string) => {
    setConfirmandoProdId(null);
    setExcluindoId(productId);
    setErroProdutos('');
    setSucessoProdutos('');

    try {
      const res = await fetch('/api/admin/products', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Erro ao excluir produto.');

      setSucessoProdutos(`✅ Produto "${productName}" removido com sucesso!`);
      setProdutos(prev => prev.filter(p => p.id !== productId));
    } catch (err: any) {
      setErroProdutos(err.message || 'Erro ao remover produto.');
    } finally {
      setExcluindoId(null);
    }
  };

  // REMOVER VARIAÇÃO EXISTENTE DE UM PRODUTO
  const executarRemocaoVariacaoExistente = async (productId: string, variantId: string, variantSize: string) => {
    setConfirmandoVarId(null);
    setExcluindoId(`${productId}-${variantId}`);
    setErroProdutos('');
    setSucessoProdutos('');

    try {
      const res = await fetch('/api/admin/products', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId, variantId }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Erro ao remover variação.');

      setSucessoProdutos(`✅ Variação "${variantSize}" removida com sucesso!`);
      setProdutos(prev => prev.map(p => {
        if (p.id === productId) {
          return {
            ...p,
            variants: p.variants.filter(v => (v.id || v.size) !== variantId && v.size !== variantSize)
          };
        }
        return p;
      }));
    } catch (err: any) {
      setErroProdutos(err.message || 'Erro ao remover variação.');
    } finally {
      setExcluindoId(null);
    }
  };

  // ADICIONAR NOVA VARIAÇÃO A UM PRODUTO EXISTENTE
  const submitNovaVariacaoExistente = async (productId: string) => {
    setAdicionandoVar(true);
    setErroProdutos('');
    setSucessoProdutos('');

    try {
      const novaVar = {
        ...(novaVarShopeeId.trim() ? { id: novaVarShopeeId.trim() } : {}),
        size: novaVarTamanho,
        price: Number(novaVarPreco),
        originalPrice: Number(novaVarPrecoDe),
        stock: Number(novaVarEstoque),
        weight: Number(novaVarPeso),
        dimensions: { height: Number(novaVarAlt), width: Number(novaVarLarg), length: Number(novaVarComp) }
      };

      const res = await fetch('/api/admin/products', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productId,
          action: 'add_variant',
          variant: novaVar
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Erro ao adicionar variação.');

      setSucessoProdutos(`✅ Variação "${novaVarTamanho}" adicionada com sucesso ao produto!`);
      setNovaVarShopeeId('');
      setProdutoEditandoId(null);
      carregarProdutos();
    } catch (err: any) {
      setErroProdutos(err.message || 'Erro ao adicionar variação.');
    } finally {
      setAdicionandoVar(false);
    }
  };

  // Manipuladores de Variantes do Novo Produto
  const adicionarVarianteNovo = () => {
    setVariantesNovo(prev => [
      ...prev,
      { id: '', size: '10L', price: 49.90, originalPrice: 56.90, stock: 100, weight: 2000, height: 12, width: 30, length: 40 }
    ]);
  };

  const removerVarianteNovo = (idx: number) => {
    if (variantesNovo.length === 1) return;
    setVariantesNovo(prev => prev.filter((_, i) => i !== idx));
  };

  const atualizarVarianteNovo = (idx: number, campo: string, valor: any) => {
    setVariantesNovo(prev => prev.map((v, i) => i === idx ? { ...v, [campo]: valor } : v));
  };

  const criarProdutoSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErroNovoProduto('');
    setSucessoNovoProduto('');
    setSalvandoProduto(true);

    try {
      const features = featuresInput.split(/\r?\n/).map(f => f.trim()).filter(Boolean);
      const res = await fetch('/api/admin/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...(shopeeProdId.trim() ? { id: shopeeProdId.trim() } : {}),
          name: nome,
          slug,
          category: categoria,
          description,
          features,
          images: [imageUrl || '/images/products/substrato-rico.jpg'],
          variants: variantesNovo.map(v => ({
            ...(v.id && v.id.trim() ? { id: v.id.trim() } : {}),
            size: v.size,
            price: Number(v.price),
            originalPrice: Number(v.originalPrice),
            stock: Number(v.stock),
            weight: Number(v.weight),
            dimensions: { height: Number(v.height), width: Number(v.width), length: Number(v.length) }
          }))
        })
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Erro ao cadastrar produto.');

      setSucessoNovoProduto('✅ Produto cadastrado com sucesso!');
      setShopeeProdId('');
      setNome('');
      setSlug('');
      setDescription('');
      setFeaturesInput('');
      setImageUrl('');
    } catch (err: any) {
      setErroNovoProduto(err.message || 'Erro de conexão ao salvar produto.');
    } finally {
      setSalvandoProduto(false);
    }
  };

  const sair = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    localStorage.removeItem('user_session');
    router.push('/login');
  };

  return (
    <div style={{ minHeight: '100vh', background: '#f7f4ee', fontFamily: "'Inter', sans-serif" }}>
      {/* Topo */}
      <header style={{ background: '#0d2410', padding: '16px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <ShieldCheck size={20} color="#d4a843" />
          <span style={{ color: 'white', fontWeight: 900, fontSize: 16 }}>
            BIOFLOW <span style={{ color: '#d4a843' }}>Admin</span>
          </span>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button
            onClick={() => {
              if (abaAtiva === 'pedidos') carregarPedidos();
              else if (abaAtiva === 'gerenciar-produtos') carregarProdutos();
            }}
            style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'rgba(255,255,255,0.1)', color: 'white', border: '1px solid rgba(255,255,255,0.2)', borderRadius: 8, padding: '8px 14px', fontSize: 12, fontWeight: 800, cursor: 'pointer' }}
          >
            <RefreshCw size={13} /> Atualizar
          </button>
          <Link href="/" style={{ display: 'flex', alignItems: 'center', background: 'rgba(255,255,255,0.1)', color: 'white', border: '1px solid rgba(255,255,255,0.2)', borderRadius: 8, padding: '8px 14px', fontSize: 12, fontWeight: 800, textDecoration: 'none' }}>
            Ver Loja
          </Link>
          <button
            onClick={sair}
            style={{ display: 'flex', alignItems: 'center', gap: 6, background: '#dc2626', color: 'white', border: 'none', borderRadius: 8, padding: '8px 14px', fontSize: 12, fontWeight: 800, cursor: 'pointer' }}
          >
            <LogOut size={13} /> Sair
          </button>
        </div>
      </header>

      {/* Navegação por Abas (100% Estilo Inline - Sem Tailwind) */}
      <div style={{ background: 'white', borderBottom: '1px solid #e7e2d6', padding: '0 20px' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', display: 'flex', gap: 20, flexWrap: 'wrap' }}>
          <button
            onClick={() => setAbaAtiva('pedidos')}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              padding: '14px 4px',
              border: 'none',
              borderBottom: abaAtiva === 'pedidos' ? '3px solid #15803d' : '3px solid transparent',
              background: 'transparent',
              color: abaAtiva === 'pedidos' ? '#15803d' : '#6b7280',
              fontWeight: 800,
              fontSize: 14,
              cursor: 'pointer'
            }}
          >
            <ListOrdered size={16} /> Gestão de Pedidos ({orders.length})
          </button>

          <button
            onClick={() => setAbaAtiva('gerenciar-produtos')}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              padding: '14px 4px',
              border: 'none',
              borderBottom: abaAtiva === 'gerenciar-produtos' ? '3px solid #15803d' : '3px solid transparent',
              background: 'transparent',
              color: abaAtiva === 'gerenciar-produtos' ? '#15803d' : '#6b7280',
              fontWeight: 800,
              fontSize: 14,
              cursor: 'pointer'
            }}
          >
            <Layers size={16} /> Gerenciar / Remover Produtos
          </button>

          <button
            onClick={() => setAbaAtiva('novo-produto')}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              padding: '14px 4px',
              border: 'none',
              borderBottom: abaAtiva === 'novo-produto' ? '3px solid #15803d' : '3px solid transparent',
              background: 'transparent',
              color: abaAtiva === 'novo-produto' ? '#15803d' : '#6b7280',
              fontWeight: 800,
              fontSize: 14,
              cursor: 'pointer'
            }}
          >
            <Plus size={16} /> Cadastrar Novo Produto
          </button>

          {/* 🟢 ABA NOVA: MÉTRICAS & DESEMPENHO (SHOPEE) - SEM TAILWIND */}
          <Link
            href="/admin/metricas"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              padding: '14px 4px',
              border: 'none',
              borderBottom: '3px solid transparent',
              background: 'transparent',
              color: '#16a34a',
              fontWeight: 800,
              fontSize: 14,
              cursor: 'pointer',
              textDecoration: 'none'
            }}
          >
            <TrendingUp size={16} color="#16a34a" /> 📊 Métricas & Desempenho (Shopee)
          </Link>
        </div>
      </div>

      <main style={{ maxWidth: 1100, margin: '0 auto', padding: '28px 20px 80px' }}>
        
        {/* ABA 1: PEDIDOS */}
        {abaAtiva === 'pedidos' && (
          <>
            <h1 style={{ fontSize: 22, fontWeight: 900, color: '#111827', margin: '0 0 4px' }}>Pedidos da Loja</h1>
            <p style={{ fontSize: 13, color: '#6b7280', margin: '0 0 20px' }}>
              {orders.length} pedido{orders.length !== 1 ? 's' : ''} no total
            </p>

            {sucessoOrders && (
              <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', color: '#166534', borderRadius: 12, padding: '12px 16px', marginBottom: 14, fontSize: 13, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 8 }}>
                <CheckCircle2 size={16} /> {sucessoOrders}
              </div>
            )}

            {erroOrders && (
              <div style={{ background: '#fee2e2', color: '#b91c1c', padding: '10px 14px', borderRadius: 8, fontSize: 13, fontWeight: 600, marginBottom: 16 }}>
                {erroOrders}
              </div>
            )}

            {carregandoOrders ? (
              <div style={{ textAlign: 'center', padding: 60 }}>
                <Loader2 size={32} className="animate-spin" color="#15803d" style={{ margin: '0 auto' }} />
              </div>
            ) : orders.length === 0 ? (
              <div style={{ background: 'white', borderRadius: 14, padding: '50px 20px', textAlign: 'center', border: '1px solid #e7e2d6' }}>
                <Package size={40} color="#9ca3af" style={{ margin: '0 auto 10px' }} />
                <p style={{ fontSize: 14, color: '#6b7280' }}>Nenhum pedido ainda. Faça um pedido de teste na loja.</p>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {orders.map(order => {
                  const cor = STATUS_CORES[order.status] || STATUS_CORES.Pendente;
                  return (
                    <div key={order.id} style={{ background: 'white', borderRadius: 14, border: '1px solid #e7e2d6', padding: 18 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 10, marginBottom: 12 }}>
                        <div>
                          <span style={{ fontSize: 15, fontWeight: 900, color: '#111827' }}>
                            Pedido {order.orderNumber}
                          </span>
                          <p style={{ fontSize: 12, color: '#6b7280', margin: '2px 0 0' }}>
                            {new Date(order.createdAt).toLocaleString('pt-BR')} · {order.cliente.nome} ({order.cliente.email})
                            {order.endereco?.cep && ` · CEP ${order.endereco.cep}`}
                          </p>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                          <span style={{ background: cor.bg, color: cor.cor, fontSize: 11, fontWeight: 900, padding: '4px 10px', borderRadius: 999 }}>
                            {order.status}
                          </span>
                          <select
                            value={order.status}
                            disabled={salvandoOrderId === order.id}
                            onChange={e => mudarStatusOrder(order.id, e.target.value)}
                            style={{ padding: '6px 8px', borderRadius: 8, border: '1px solid #d1d5db', fontSize: 12, fontWeight: 700, cursor: 'pointer', background: 'white' }}
                          >
                            {STATUS_OPCOES.map(s => (
                              <option key={s} value={s}>{s}</option>
                            ))}
                          </select>
                          {salvandoOrderId === order.id && <Loader2 size={14} className="animate-spin" color="#15803d" />}
                        </div>
                      </div>

                      <div style={{ background: '#f9fafb', borderRadius: 10, padding: '10px 14px', marginBottom: 12 }}>
                        {order.items.map((it, idx) => {
                          const ehBrinde = Number(it.preco || 0) === 0 && (String(it.variacao || '').toUpperCase().includes('BRINDE') || String(it.nome || '').startsWith('+'));
                          return (
                            <div key={`${order.id}-item-${idx}`} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5, color: ehBrinde ? '#15803d' : '#374151', fontWeight: ehBrinde ? 800 : 400, padding: '3px 0' }}>
                              <span>
                                {ehBrinde ? '🎁 ' : ''}{it.quantity}x {it.nome}{it.variacao ? ` (${it.variacao})` : ''}
                              </span>
                              <span style={{ fontWeight: 700 }}>{ehBrinde ? 'GRÁTIS' : fmt(it.preco * it.quantity)}</span>
                            </div>
                          );
                        })}
                      </div>

                      <div style={{ display: 'flex', gap: 18, flexWrap: 'wrap', fontSize: 12.5, color: '#4b5563' }}>
                        <span>Subtotal: <strong>{fmt(order.subtotal)}</strong></span>
                        {(order.cupom || order.desconto > 0) && (
                          <span style={{ color: '#15803d', fontWeight: 700 }}>
                            Cupom {order.cupom || 'Aplicado'}:{' '}
                            <strong>{order.desconto > 0 ? `- ${fmt(order.desconto)}` : 'Brinde (+5L/KG)'}</strong>
                          </span>
                        )}
                        <span>Frete: <strong>{fmt(order.frete)}</strong></span>
                        <span style={{ color: '#111827', fontSize: 13.5 }}>
                          Total: <strong>{fmt(order.total)}</strong>
                        </span>
                      </div>

                      {(order.endereco?.rua || order.cliente.telefone || order.cliente.cpf) && (
                        <div style={{ marginTop: 10, padding: '8px 12px', background: '#fafaf9', borderRadius: 8, border: '1px solid #e7e5e4', fontSize: 12, color: '#4b5563', lineHeight: 1.5 }}>
                          {order.cliente.telefone && <span style={{ marginRight: 14 }}><strong>Tel:</strong> {order.cliente.telefone}</span>}
                          {order.cliente.cpf && <span style={{ marginRight: 14 }}><strong>CPF:</strong> {order.cliente.cpf}</span>}
                          {order.endereco?.servico && <span><strong>Frete:</strong> {order.endereco.servico}</span>}
                          {order.endereco?.rua && (
                            <div>
                              <strong>Entrega:</strong> {order.endereco.rua}, {order.endereco.numero || 'S/N'}
                              {order.endereco.complemento ? ` (${order.endereco.complemento})` : ''} — {order.endereco.bairro} · {order.endereco.cidade}/{order.endereco.estado} · CEP {order.endereco.cep}
                            </div>
                          )}
                        </div>
                      )}

                      {(() => {
                        const cartIdSalvo = meResultados[order.id]?.cartId || order.melhorEnvioCartId;
                        const protocolSalvo = meResultados[order.id]?.protocol || order.melhorEnvioProtocol;
                        const cartUrlSalvo = meResultados[order.id]?.cartUrl || (cartIdSalvo ? 'https://melhorenvio.com.br/carrinho' : '');
                        const confirmandoReenvio = confirmarReenvioMeId === order.id;

                        return (
                          <div style={{ marginTop: 12, padding: '12px 14px', background: '#eff6ff', borderRadius: 10, border: '1px solid #bfdbfe', display: 'flex', flexDirection: 'column', gap: 8 }}>
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
                              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 12.5, fontWeight: 800, color: '#1e3a8a' }}>
                                <FileText size={15} /> Melhor Envio — Etiqueta e Nota Fiscal (NF-e)
                                {cartIdSalvo && (
                                  <span style={{ padding: '2px 8px', borderRadius: 999, background: '#dbeafe', color: '#1e40af', fontSize: 11, fontWeight: 800 }}>
                                    Enviado · {protocolSalvo || cartIdSalvo}
                                  </span>
                                )}
                              </span>
                              <span style={{ fontSize: 11.5, color: '#1d4ed8' }}>
                                Preencha a chave da NF-e antes de enviar ao carrinho (após pagar a etiqueta, o Melhor Envio não permite incluir NF-e).
                              </span>
                            </div>

                            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8 }}>
                              <input
                                type="text"
                                maxLength={54}
                                placeholder="Chave de acesso da NF-e (44 dígitos — opcional; vazio = DC-e)"
                                value={nfeInputs[order.id] ?? order.melhorEnvioInvoiceKey ?? ''}
                                onChange={e => setNfeInputs(prev => ({ ...prev, [order.id]: e.target.value }))}
                                style={{ flex: '1 1 280px', minWidth: 220, padding: '7px 10px', borderRadius: 8, border: '1px solid #93c5fd', fontSize: 12.5, background: 'white', color: '#111827' }}
                              />

                              <select
                                value={serviceInputs[order.id] ?? ''}
                                onChange={e => setServiceInputs(prev => ({ ...prev, [order.id]: e.target.value }))}
                                style={{ padding: '7px 10px', borderRadius: 8, border: '1px solid #93c5fd', fontSize: 12, fontWeight: 600, background: 'white', color: '#1e3a8a' }}
                              >
                                <option value="">Serviço auto ({order.endereco?.servico || 'PAC'})</option>
                                <option value="1">Correios PAC (ID 1)</option>
                                <option value="2">Correios SEDEX (ID 2)</option>
                                <option value="17">Correios Mini Envios (ID 17)</option>
                                <option value="3">Jadlog .Package (ID 3)</option>
                                <option value="4">Jadlog .Com (ID 4)</option>
                                <option value="22">J&T Express (ID 22)</option>
                                <option value="31">Loggi (ID 31)</option>
                                <option value="15">Azul Cargo e-commerce (ID 15)</option>
                                <option value="16">Azul Cargo Amanhã (ID 16)</option>
                                <option value="12">LATAM Cargo Junto (ID 12)</option>
                                <option value="9">Buslog Rodoviário (ID 9)</option>
                              </select>

                              <button
                                type="button"
                                disabled={enviandoMeId === order.id}
                                onClick={() => enviarParaMelhorEnvio(order, confirmandoReenvio)}
                                style={{
                                  display: 'inline-flex',
                                  alignItems: 'center',
                                  gap: 6,
                                  padding: '7px 12px',
                                  borderRadius: 8,
                                  border: 'none',
                                  background: confirmandoReenvio ? '#b45309' : cartIdSalvo ? '#475569' : '#1d4ed8',
                                  color: 'white',
                                  fontSize: 12,
                                  fontWeight: 800,
                                  cursor: 'pointer',
                                  opacity: enviandoMeId === order.id ? 0.7 : 1,
                                }}
                              >
                                {enviandoMeId === order.id ? <Loader2 size={13} className="animate-spin" /> : <Upload size={13} />}
                                {confirmandoReenvio ? 'Confirmar Reenvio' : cartIdSalvo ? 'Já enviado (Reenviar?)' : 'Enviar para Melhor Envio'}
                              </button>

                              {confirmandoReenvio && (
                                <button
                                  type="button"
                                  onClick={() => setConfirmarReenvioMeId(null)}
                                  style={{ padding: '7px 10px', borderRadius: 8, border: '1px solid #cbd5e1', background: 'white', color: '#475569', fontSize: 12, fontWeight: 700, cursor: 'pointer' }}
                                >
                                  Cancelar
                                </button>
                              )}

                              {cartUrlSalvo && (
                                <a
                                  href={cartUrlSalvo}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 12, fontWeight: 800, color: '#1e40af', textDecoration: 'underline' }}
                                >
                                  Abrir Carrinho Melhor Envio <ExternalLink size={12} />
                                </a>
                              )}
                            </div>
                          </div>
                        );
                      })()}

                      <div style={{ marginTop: 10, padding: '12px 14px', background: '#f0fdf4', borderRadius: 10, border: '1px solid #bbf7d0', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flex: '1 1 280px' }}>
                          <Truck size={16} color="#15803d" />
                          <input
                            type="text"
                            placeholder="Código de rastreio (Melhor Envio / Transportadora)"
                            value={trackingInputs[order.id] ?? order.trackingCode ?? ''}
                            onChange={e => setTrackingInputs(prev => ({ ...prev, [order.id]: e.target.value }))}
                            style={{ flex: 1, minWidth: 200, padding: '7px 10px', borderRadius: 8, border: '1px solid #d1d5db', fontSize: 12.5, background: 'white', color: '#111827' }}
                          />
                        </div>

                        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                          <label style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 12, color: '#166534', fontWeight: 600, cursor: 'pointer' }}>
                            <input
                              type="checkbox"
                              checked={enviarEmailTracking[order.id] !== false}
                              onChange={e => setEnviarEmailTracking(prev => ({ ...prev, [order.id]: e.target.checked }))}
                            />
                            Enviar e-mail ao cliente
                          </label>

                          <button
                            type="button"
                            disabled={salvandoTrackingId === order.id}
                            onClick={() => salvarTrackingOrder(order)}
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: 6,
                              padding: '7px 12px',
                              borderRadius: 8,
                              border: 'none',
                              background: '#15803d',
                              color: 'white',
                              fontSize: 12,
                              fontWeight: 800,
                              cursor: 'pointer',
                              opacity: salvandoTrackingId === order.id ? 0.7 : 1,
                            }}
                          >
                            {salvandoTrackingId === order.id ? <Loader2 size={13} className="animate-spin" /> : <Send size={13} />}
                            {order.trackingCode ? 'Atualizar Rastreio' : 'Salvar Rastreio'}
                          </button>

                          {order.trackingCode && (
                            <a
                              href={`https://www.melhorrastreio.com.br/rastreio/${encodeURIComponent(order.trackingCode)}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 12, fontWeight: 700, color: '#1e40af', textDecoration: 'none' }}
                            >
                              Melhor Rastreio <ExternalLink size={12} />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </>
        )}

        {/* ABA 2: GERENCIAR / REMOVER PRODUTOS E VARIAÇÕES */}
        {abaAtiva === 'gerenciar-produtos' && (
          <div>
            <h1 style={{ fontSize: 22, fontWeight: 900, color: '#111827', margin: '0 0 4px' }}>Produtos & Variações da Loja</h1>
            <p style={{ fontSize: 13, color: '#6b7280', margin: '0 0 20px' }}>
              Gerencie seus produtos em catálogo, pause itens, sincronize estoque com a Shopee ou remova variações antigas.
            </p>

            {/* PAINEL DE SINCRONIZAÇÃO COM SHOPEE (CSV) */}
            <form
              onSubmit={sincronizarShopeeSubmit}
              style={{
                background: '#f0fdf4',
                border: '1px solid #bbf7d0',
                borderRadius: 14,
                padding: 18,
                marginBottom: 20,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginBottom: 10 }}>
                <div>
                  <h2 style={{ fontSize: 15, fontWeight: 900, color: '#14532d', margin: 0, display: 'flex', alignItems: 'center', gap: 8 }}>
                    <Upload size={16} color="#15803d" /> Sincronizar Estoque & Produtos Ativos da Shopee
                  </h2>
                  <p style={{ fontSize: 12, color: '#166534', margin: '4px 0 0' }}>
                    Envie o CSV de <strong>Estoque/Ativos (mass_update_sales_info)</strong> e/ou o CSV de <strong>Preços Promocionais (discount_nominate)</strong> para sincronizar estoque, preço riscado e preço final de venda.
                  </p>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12, marginBottom: 12 }}>
                <div style={{ background: 'white', padding: '10px 12px', borderRadius: 10, border: '1px solid #86efac' }}>
                  <span style={{ display: 'block', fontSize: 11, fontWeight: 900, color: '#14532d', marginBottom: 6 }}>
                    1. Estoque Geral (mass_update com stock_min)
                  </span>
                  <input
                    type="file"
                    accept=".csv,text/csv"
                    onChange={(e) => setShopeeSalesFile(e.target.files?.[0] || null)}
                    style={{ fontSize: 12, width: '100%' }}
                  />
                </div>

                <div style={{ background: 'white', padding: '10px 12px', borderRadius: 10, border: '1px solid #fca5a5' }}>
                  <span style={{ display: 'block', fontSize: 11, fontWeight: 900, color: '#991b1b', marginBottom: 6 }}>
                    2. Produtos Inativos / Pausados (mass_update de Inativos)
                  </span>
                  <input
                    type="file"
                    accept=".csv,text/csv"
                    onChange={(e) => setShopeeInactiveFile(e.target.files?.[0] || null)}
                    style={{ fontSize: 12, width: '100%' }}
                  />
                </div>

                <div style={{ background: 'white', padding: '10px 12px', borderRadius: 10, border: '1px solid #86efac' }}>
                  <span style={{ display: 'block', fontSize: 11, fontWeight: 900, color: '#14532d', marginBottom: 6 }}>
                    3. Preço Riscado &amp; Desconto (discount_nominate*.csv)
                  </span>
                  <input
                    type="file"
                    accept=".csv,text/csv"
                    onChange={(e) => setShopeeDiscountFile(e.target.files?.[0] || null)}
                    style={{ fontSize: 12, width: '100%' }}
                  />
                </div>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center', marginBottom: 10 }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, fontWeight: 700, color: '#14532d', cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={desativarAusentesShopee}
                    onChange={(e) => setDesativarAusentesShopee(e.target.checked)}
                  />
                  Pausar no site produtos ausentes na planilha de estoque (Ativos)
                </label>

                <button
                  type="submit"
                  disabled={sincronizandoShopee || (!shopeeSalesFile && !shopeeInactiveFile && !shopeeDiscountFile)}
                  style={{
                    background: sincronizandoShopee || (!shopeeSalesFile && !shopeeInactiveFile && !shopeeDiscountFile) ? '#86efac' : '#15803d',
                    color: 'white',
                    border: 'none',
                    borderRadius: 8,
                    padding: '8px 16px',
                    fontSize: 12,
                    fontWeight: 800,
                    cursor: sincronizandoShopee || (!shopeeSalesFile && !shopeeInactiveFile && !shopeeDiscountFile) ? 'not-allowed' : 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 6,
                  }}
                >
                  {sincronizandoShopee ? <Loader2 size={14} className="animate-spin" /> : <RefreshCw size={14} />}
                  {sincronizandoShopee ? 'Sincronizando...' : 'Sincronizar Agora'}
                </button>
              </div>

              {erroShopee && (
                <div style={{ background: '#fee2e2', color: '#b91c1c', padding: '8px 12px', borderRadius: 8, fontSize: 12, fontWeight: 700 }}>
                  {erroShopee}
                </div>
              )}

              {resumoShopee && (
                <div style={{ background: 'white', border: '1px solid #bbf7d0', borderRadius: 8, padding: '10px 14px', fontSize: 12, color: '#14532d' }}>
                  <strong>✅ Sincronização concluída:</strong> {resumoShopee.estoquesAtualizados || 0} estoques atualizados · {resumoShopee.precosPromocionaisAtualizados || 0} preços promocionais atualizados · {resumoShopee.produtosAtivos || 0} produtos ativos
                  {resumoShopee.produtosDesativados > 0 && ` · ${resumoShopee.produtosDesativados} produtos pausados`}
                  {resumoShopee.naoEncontradosCount > 0 && ` · ${resumoShopee.naoEncontradosCount} linhas não encontradas no catálogo do site`}
                </div>
              )}
            </form>

            {sucessoProdutos && (
              <div style={{ background: '#dcfce7', color: '#166534', padding: '12px 16px', borderRadius: 8, fontSize: 13, fontWeight: 700, marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
                <CheckCircle2 size={16} /> {sucessoProdutos}
              </div>
            )}

            {erroProdutos && (
              <div style={{ background: '#fee2e2', color: '#b91c1c', padding: '12px 16px', borderRadius: 8, fontSize: 13, fontWeight: 700, marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
                <AlertCircle size={16} /> {erroProdutos}
              </div>
            )}

            {carregandoProdutos ? (
              <div style={{ textAlign: 'center', padding: 60 }}>
                <Loader2 size={32} className="animate-spin" color="#15803d" style={{ margin: '0 auto' }} />
              </div>
            ) : produtos.length === 0 ? (
              <div style={{ background: 'white', borderRadius: 14, padding: '50px 20px', textAlign: 'center', border: '1px solid #e7e2d6' }}>
                <Package size={40} color="#9ca3af" style={{ margin: '0 auto 10px' }} />
                <p style={{ fontSize: 14, color: '#6b7280' }}>Nenhum produto encontrado no catálogo.</p>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                {produtos.map(p => (
                  <div key={p.id} style={{ background: 'white', borderRadius: 14, border: '1px solid #e7e2d6', padding: 20 }}>
                    {/* Cabeçalho do Card do Produto */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12, marginBottom: 14 }}>
                      <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                          <span style={{ background: '#e0f2fe', color: '#0369a1', fontSize: 11, fontWeight: 900, padding: '3px 8px', borderRadius: 6, textTransform: 'uppercase' }}>
                            {p.category}
                          </span>
                          <span style={{ background: p.ativo !== false ? '#dcfce7' : '#f3f4f6', color: p.ativo !== false ? '#166534' : '#4b5563', fontSize: 11, fontWeight: 900, padding: '3px 8px', borderRadius: 6 }}>
                            {p.ativo !== false ? 'Ativo na Vitrine' : 'Pausado'}
                          </span>
                        </div>
                        <h2 style={{ fontSize: 17, fontWeight: 900, color: '#111827', margin: '4px 0 2px' }}>{p.name}</h2>
                        <p style={{ fontSize: 12, color: '#6b7280', margin: 0 }}>
                          ID: {p.id} · Slug: <code style={{ background: '#f3f4f6', padding: '2px 4px', borderRadius: 4 }}>{p.slug}</code>
                        </p>
                      </div>

                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                        <button
                          onClick={() => alternarAtivoProduto(p.id, p.ativo !== false)}
                          disabled={togglingId === p.id}
                          style={{
                            background: p.ativo !== false ? '#fef3c7' : '#dcfce7',
                            color: p.ativo !== false ? '#92400e' : '#166534',
                            border: 'none',
                            borderRadius: 8,
                            padding: '8px 12px',
                            fontSize: 12,
                            fontWeight: 800,
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: 6,
                          }}
                        >
                          {togglingId === p.id ? (
                            <Loader2 size={13} className="animate-spin" />
                          ) : p.ativo !== false ? (
                            <EyeOff size={13} />
                          ) : (
                            <Eye size={13} />
                          )}
                          {p.ativo !== false ? 'Pausar na Vitrine' : 'Ativar na Vitrine'}
                        </button>

                      {/* Botão de Excluir Produto Inteiro */}
                      {confirmandoProdId === p.id ? (
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6, background: '#fee2e2', padding: '6px 10px', borderRadius: 8, border: '1px solid #fca5a5' }}>
                          <span style={{ fontSize: 11, fontWeight: 900, color: '#991b1b' }}>Confirma exclusão?</span>
                          <button
                            onClick={() => executarRemocaoProdutoInteiro(p.id, p.name)}
                            disabled={excluindoId === p.id}
                            style={{ background: '#dc2626', color: 'white', border: 'none', borderRadius: 6, padding: '4px 10px', fontSize: 11, fontWeight: 800, cursor: 'pointer' }}
                          >
                            {excluindoId === p.id ? <Loader2 size={12} className="animate-spin" /> : 'Sim, Excluir'}
                          </button>
                          <button
                            onClick={() => setConfirmandoProdId(null)}
                            style={{ background: '#6b7280', color: 'white', border: 'none', borderRadius: 6, padding: '4px 10px', fontSize: 11, fontWeight: 800, cursor: 'pointer' }}
                          >
                            Cancelar
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => setConfirmandoProdId(p.id)}
                          disabled={excluindoId === p.id}
                          style={{
                            background: '#fee2e2',
                            color: '#b91c1c',
                            border: 'none',
                            borderRadius: 8,
                            padding: '8px 14px',
                            fontSize: 12,
                            fontWeight: 800,
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: 6
                          }}
                        >
                          {excluindoId === p.id ? <Loader2 size={13} className="animate-spin" /> : <Trash2 size={13} />}
                          Excluir Produto Completo
                        </button>
                      )}
                      </div>
                    </div>

                    {/* Variações do Produto */}
                    <div style={{ background: '#f9fafb', borderRadius: 10, padding: 14, border: '1px solid #f3f4f6' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                        <span style={{ fontSize: 13, fontWeight: 900, color: '#374151', display: 'flex', alignItems: 'center', gap: 6 }}>
                          <Tag size={14} color="#15803d" /> Variações Cadastradas ({p.variants?.length || 0})
                        </span>

                        <button
                          onClick={() => setProdutoEditandoId(produtoEditandoId === p.id ? null : p.id)}
                          style={{ background: '#15803d', color: 'white', border: 'none', borderRadius: 6, padding: '4px 10px', fontSize: 11, fontWeight: 800, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4 }}
                        >
                          <Plus size={13} /> {produtoEditandoId === p.id ? 'Fechar Adição' : 'Nova Variação'}
                        </button>
                      </div>

                      {/* Formulário Inline de Adicionar Nova Variação ao Produto Existente */}
                      {produtoEditandoId === p.id && (
                        <div style={{ background: 'white', padding: 14, borderRadius: 8, border: '1px solid #bbf7d0', marginBottom: 12 }}>
                          <h4 style={{ fontSize: 12, fontWeight: 900, color: '#166534', margin: '0 0 10px' }}>Adicionar Nova Variação a este Produto</h4>
                          <div style={{ marginBottom: 8 }}>
                            <span style={{ fontSize: 10, color: '#6b7280', fontWeight: 700 }}>ID da Variação na Shopee (opcional — para sincronizar CSV)</span>
                            <input type="text" placeholder="Ex: 219187113534" value={novaVarShopeeId} onChange={e => setNovaVarShopeeId(e.target.value)} style={{ width: '100%', padding: 4, fontSize: 12, borderRadius: 4, border: '1px solid #ccc' }} />
                          </div>
                          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: 8, marginBottom: 8 }}>
                            <div>
                              <span style={{ fontSize: 10, color: '#6b7280', fontWeight: 700 }}>Tamanho</span>
                              <input type="text" value={novaVarTamanho} onChange={e => setNovaVarTamanho(e.target.value)} style={{ width: '100%', padding: 4, fontSize: 12, borderRadius: 4, border: '1px solid #ccc' }} />
                            </div>
                            <div>
                              <span style={{ fontSize: 10, color: '#6b7280', fontWeight: 700 }}>Preço (R$)</span>
                              <input type="number" step="0.01" value={novaVarPreco} onChange={e => setNovaVarPreco(Number(e.target.value))} style={{ width: '100%', padding: 4, fontSize: 12, borderRadius: 4, border: '1px solid #ccc' }} />
                            </div>
                            <div>
                              <span style={{ fontSize: 10, color: '#6b7280', fontWeight: 700 }}>Preço De (R$)</span>
                              <input type="number" step="0.01" value={novaVarPrecoDe} onChange={e => setNovaVarPrecoDe(Number(e.target.value))} style={{ width: '100%', padding: 4, fontSize: 12, borderRadius: 4, border: '1px solid #ccc' }} />
                            </div>
                            <div>
                              <span style={{ fontSize: 10, color: '#6b7280', fontWeight: 700 }}>Estoque</span>
                              <input type="number" value={novaVarEstoque} onChange={e => setNovaVarEstoque(Number(e.target.value))} style={{ width: '100%', padding: 4, fontSize: 12, borderRadius: 4, border: '1px solid #ccc' }} />
                            </div>
                          </div>

                          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: 8, marginBottom: 10 }}>
                            <div>
                              <span style={{ fontSize: 10, color: '#6b7280', fontWeight: 700 }}>Peso (g)</span>
                              <input type="number" value={novaVarPeso} onChange={e => setNovaVarPeso(Number(e.target.value))} style={{ width: '100%', padding: 4, fontSize: 12, borderRadius: 4, border: '1px solid #ccc' }} />
                            </div>
                            <div>
                              <span style={{ fontSize: 10, color: '#6b7280', fontWeight: 700 }}>Alt (cm)</span>
                              <input type="number" value={novaVarAlt} onChange={e => setNovaVarAlt(Number(e.target.value))} style={{ width: '100%', padding: 4, fontSize: 12, borderRadius: 4, border: '1px solid #ccc' }} />
                            </div>
                            <div>
                              <span style={{ fontSize: 10, color: '#6b7280', fontWeight: 700 }}>Larg (cm)</span>
                              <input type="number" value={novaVarLarg} onChange={e => setNovaVarLarg(Number(e.target.value))} style={{ width: '100%', padding: 4, fontSize: 12, borderRadius: 4, border: '1px solid #ccc' }} />
                            </div>
                            <div>
                              <span style={{ fontSize: 10, color: '#6b7280', fontWeight: 700 }}>Comp (cm)</span>
                              <input type="number" value={novaVarComp} onChange={e => setNovaVarComp(Number(e.target.value))} style={{ width: '100%', padding: 4, fontSize: 12, borderRadius: 4, border: '1px solid #ccc' }} />
                            </div>
                          </div>

                          <button
                            onClick={() => submitNovaVariacaoExistente(p.id)}
                            disabled={adicionandoVar}
                            style={{ background: '#166534', color: 'white', border: 'none', borderRadius: 6, padding: '6px 12px', fontSize: 11, fontWeight: 800, cursor: 'pointer' }}
                          >
                            {adicionandoVar ? 'Adicionando...' : 'Salvar Variação'}
                          </button>
                        </div>
                      )}

                      {/* Lista de Variações Existentes com Botão de Remover */}
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                        {p.variants && p.variants.length > 0 ? (
                          [...p.variants].sort((a, b) => ((Number(a.weight || 0) > 0 && Number(b.weight || 0) > 0 && Number(a.weight) !== Number(b.weight)) ? Number(a.weight) - Number(b.weight) : a.price - b.price)).map((v, vIdx) => {
                            const varKey = v.id || `${p.id}-${v.size}-${vIdx}`;
                            const isExcluindo = excluindoId === `${p.id}-${varKey}` || excluindoId === `${p.id}-${v.id}`;
                            return (
                              <div key={varKey} style={{ background: 'white', padding: '10px 12px', borderRadius: 8, border: '1px solid #e5e7eb', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
                                <div>
                                  <span style={{ fontSize: 13, fontWeight: 900, color: '#111827' }}>{v.size}</span>
                                  <span style={{ fontSize: 12, color: '#4b5563', marginLeft: 10 }}>
                                    Preço: <strong>{fmt(v.price)}</strong> (De: {fmt(v.originalPrice)})
                                  </span>
                                  <span style={{ fontSize: 12, color: '#6b7280', marginLeft: 10 }}>
                                    Estoque: {v.stock} un · Peso: {v.weight}g
                                  </span>
                                </div>

                                {/* Botão Excluir Variação */}
                                {confirmandoVarId === `${p.id}-${varKey}` ? (
                                  <div style={{ display: 'flex', alignItems: 'center', gap: 4, background: '#fef2f2', padding: '3px 8px', borderRadius: 6, border: '1px solid #fecaca' }}>
                                    <span style={{ fontSize: 10, fontWeight: 900, color: '#991b1b' }}>Excluir {v.size}?</span>
                                    <button
                                      onClick={() => executarRemocaoVariacaoExistente(p.id, v.id || v.size, v.size)}
                                      disabled={isExcluindo}
                                      style={{ background: '#dc2626', color: 'white', border: 'none', borderRadius: 4, padding: '2px 6px', fontSize: 10, fontWeight: 800, cursor: 'pointer' }}
                                    >
                                      {isExcluindo ? <Loader2 size={10} className="animate-spin" /> : 'Sim'}
                                    </button>
                                    <button
                                      onClick={() => setConfirmandoVarId(null)}
                                      style={{ background: '#6b7280', color: 'white', border: 'none', borderRadius: 4, padding: '2px 6px', fontSize: 10, fontWeight: 800, cursor: 'pointer' }}
                                    >
                                      Não
                                    </button>
                                  </div>
                                ) : (
                                  <button
                                    onClick={() => setConfirmandoVarId(`${p.id}-${varKey}`)}
                                    disabled={isExcluindo}
                                    style={{
                                      background: '#fef2f2',
                                      color: '#dc2626',
                                      border: '1px solid #fecaca',
                                      borderRadius: 6,
                                      padding: '4px 10px',
                                      fontSize: 11,
                                      fontWeight: 800,
                                      cursor: 'pointer',
                                      display: 'flex',
                                      alignItems: 'center',
                                      gap: 4
                                    }}
                                  >
                                    {isExcluindo ? <Loader2 size={12} className="animate-spin" /> : <Trash2 size={12} />}
                                    Excluir Variação
                                  </button>
                                )}
                              </div>
                            );
                          })
                        ) : (
                          <p style={{ fontSize: 12, color: '#9ca3af', margin: 0 }}>Nenhuma variação cadastrada para este produto.</p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ABA 3: CADASTRAR NOVO PRODUTO */}
        {abaAtiva === 'novo-produto' && (
          <div style={{ background: 'white', borderRadius: 14, border: '1px solid #e7e2d6', padding: 24, maxWidth: 800, margin: '0 auto' }}>
            <h1 style={{ fontSize: 20, fontWeight: 900, color: '#111827', margin: '0 0 4px' }}>Cadastrar Novo Produto</h1>
            <p style={{ fontSize: 13, color: '#6b7280', margin: '0 0 20px' }}>
              Preencha os detalhes e variações de peso/tamanho para integrar ao catálogo e ao cálculo de frete.
            </p>

            {sucessoNovoProduto && (
              <div style={{ background: '#dcfce7', color: '#166534', padding: '12px 16px', borderRadius: 8, fontSize: 13, fontWeight: 700, marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
                <CheckCircle2 size={16} /> {sucessoNovoProduto}
              </div>
            )}

            {erroNovoProduto && (
              <div style={{ background: '#fee2e2', color: '#b91c1c', padding: '12px 16px', borderRadius: 8, fontSize: 13, fontWeight: 700, marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
                <AlertCircle size={16} /> {erroNovoProduto}
              </div>
            )}

            <form onSubmit={criarProdutoSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                <div>
                  <label style={{ display: 'block', fontSize: 12, fontWeight: 800, color: '#374151', marginBottom: 6 }}>Nome do Produto</label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: Chips de Coco Lavado Orquídeas"
                    value={nome}
                    onChange={e => handleNomeChange(e.target.value)}
                    style={{ width: '100%', padding: '10px 12px', borderRadius: 8, border: '1px solid #d1d5db', fontSize: 13 }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: 12, fontWeight: 800, color: '#374151', marginBottom: 6 }}>Slug (URL Amigável)</label>
                  <input
                    type="text"
                    required
                    placeholder="chips-de-coco-lavado-orquideas"
                    value={slug}
                    onChange={e => setSlug(e.target.value)}
                    style={{ width: '100%', padding: '10px 12px', borderRadius: 8, border: '1px solid #d1d5db', fontSize: 13, background: '#f9fafb' }}
                  />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: 12, fontWeight: 800, color: '#374151', marginBottom: 6 }}>
                  ID do Produto na Shopee <span style={{ fontWeight: 500, color: '#6b7280' }}>(opcional — preencha para sincronizar estoque/preço via CSV)</span>
                </label>
                <input
                  type="text"
                  placeholder="Ex: 58257070448 (deixe vazio para gerar automaticamente)"
                  value={shopeeProdId}
                  onChange={e => setShopeeProdId(e.target.value)}
                  style={{ width: '100%', padding: '10px 12px', borderRadius: 8, border: '1px solid #d1d5db', fontSize: 13 }}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                <div>
                  <label style={{ display: 'block', fontSize: 12, fontWeight: 800, color: '#374151', marginBottom: 6 }}>Categoria Base</label>
                  <select
                    value={categoria}
                    onChange={e => setCategoria(e.target.value)}
                    style={{ width: '100%', padding: '10px 12px', borderRadius: 8, border: '1px solid #d1d5db', fontSize: 13, background: 'white' }}
                  >
                    <option value="substratos">Substratos</option>
                    <option value="condicionadores">Condicionadores & Aeração</option>
                    <option value="fertilizantes">Fertilizantes / Nutrição Líquida</option>
                    <option value="adubos">Adubos Orgânicos</option>
                    <option value="minerais">Insumos Minerais</option>
                  </select>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: 12, fontWeight: 800, color: '#374151', marginBottom: 6 }}>URL da Imagem</label>
                  <input
                    type="text"
                    placeholder="/images/products/chips-coco.jpg"
                    value={imageUrl}
                    onChange={e => setImageUrl(e.target.value)}
                    style={{ width: '100%', padding: '10px 12px', borderRadius: 8, border: '1px solid #d1d5db', fontSize: 13 }}
                  />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: 12, fontWeight: 800, color: '#374151', marginBottom: 6 }}>Descrição Completa</label>
                <textarea
                  rows={3}
                  required
                  placeholder="Descreva a composição, benefícios e modo de uso do produto..."
                  value={description}
                  onChange={e => setDescription(e.target.value)}
                  style={{ width: '100%', padding: '10px 12px', borderRadius: 8, border: '1px solid #d1d5db', fontSize: 13, resize: 'vertical' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: 12, fontWeight: 800, color: '#374151', marginBottom: 6 }}>Características (1 por linha)</label>
                <textarea
                  rows={3}
                  placeholder="Baixa condutividade elétrica (EC)&#10;PH estável entre 5.8 e 6.5&#10;Retenção uniforme de umidade"
                  value={featuresInput}
                  onChange={e => setFeaturesInput(e.target.value)}
                  style={{ width: '100%', padding: '10px 12px', borderRadius: 8, border: '1px solid #d1d5db', fontSize: 13, resize: 'vertical' }}
                />
              </div>

              {/* VARIAÇÕES DO NOVO PRODUTO */}
              <div style={{ marginTop: 10, background: '#f9fafb', padding: 16, borderRadius: 10, border: '1px solid #e5e7eb' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                  <h3 style={{ fontSize: 14, fontWeight: 900, color: '#111827', margin: 0 }}>Variações de Tamanho & Frete</h3>
                  <button
                    type="button"
                    onClick={adicionarVarianteNovo}
                    style={{ background: '#15803d', color: 'white', border: 'none', borderRadius: 6, padding: '6px 12px', fontSize: 12, fontWeight: 800, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4 }}
                  >
                    <Plus size={14} /> Add Variação
                  </button>
                </div>

                {variantesNovo.map((v, idx) => (
                  <div key={idx} style={{ background: 'white', padding: 12, borderRadius: 8, border: '1px solid #d1d5db', marginBottom: 10 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                      <span style={{ fontSize: 12, fontWeight: 900, color: '#15803d' }}>Variação #{idx + 1}</span>
                      {variantesNovo.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removerVarianteNovo(idx)}
                          style={{ background: '#fee2e2', color: '#b91c1c', border: 'none', borderRadius: 4, padding: '2px 8px', fontSize: 11, fontWeight: 800, cursor: 'pointer' }}
                        >
                          Remover
                        </button>
                      )}
                    </div>

                    <div style={{ marginBottom: 8 }}>
                      <span style={{ fontSize: 11, color: '#6b7280', fontWeight: 700 }}>ID da Variação na Shopee (opcional — para sincronizar CSV)</span>
                      <input
                        type="text"
                        placeholder="Ex: 219187113534"
                        value={v.id || ''}
                        onChange={e => atualizarVarianteNovo(idx, 'id', e.target.value)}
                        style={{ width: '100%', padding: 6, borderRadius: 6, border: '1px solid #d1d5db', fontSize: 12 }}
                      />
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: 10, marginBottom: 8 }}>
                      <div>
                        <span style={{ fontSize: 11, color: '#6b7280', fontWeight: 700 }}>Tamanho/Rótulo</span>
                        <input
                          type="text"
                          value={v.size}
                          onChange={e => atualizarVarianteNovo(idx, 'size', e.target.value)}
                          style={{ width: '100%', padding: 6, borderRadius: 6, border: '1px solid #d1d5db', fontSize: 12 }}
                        />
                      </div>
                      <div>
                        <span style={{ fontSize: 11, color: '#6b7280', fontWeight: 700 }}>Preço (R$)</span>
                        <input
                          type="number"
                          step="0.01"
                          value={v.price}
                          onChange={e => atualizarVarianteNovo(idx, 'price', e.target.value)}
                          style={{ width: '100%', padding: 6, borderRadius: 6, border: '1px solid #d1d5db', fontSize: 12 }}
                        />
                      </div>
                      <div>
                        <span style={{ fontSize: 11, color: '#6b7280', fontWeight: 700 }}>Preço De (R$)</span>
                        <input
                          type="number"
                          step="0.01"
                          value={v.originalPrice}
                          onChange={e => atualizarVarianteNovo(idx, 'originalPrice', e.target.value)}
                          style={{ width: '100%', padding: 6, borderRadius: 6, border: '1px solid #d1d5db', fontSize: 12 }}
                        />
                      </div>
                      <div>
                        <span style={{ fontSize: 11, color: '#6b7280', fontWeight: 700 }}>Estoque</span>
                        <input
                          type="number"
                          value={v.stock}
                          onChange={e => atualizarVarianteNovo(idx, 'stock', e.target.value)}
                          style={{ width: '100%', padding: 6, borderRadius: 6, border: '1px solid #d1d5db', fontSize: 12 }}
                        />
                      </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: 10 }}>
                      <div>
                        <span style={{ fontSize: 11, color: '#6b7280', fontWeight: 700 }}>Peso (gramas)</span>
                        <input
                          type="number"
                          value={v.weight}
                          onChange={e => atualizarVarianteNovo(idx, 'weight', e.target.value)}
                          style={{ width: '100%', padding: 6, borderRadius: 6, border: '1px solid #d1d5db', fontSize: 12 }}
                        />
                      </div>
                      <div>
                        <span style={{ fontSize: 11, color: '#6b7280', fontWeight: 700 }}>Alt (cm)</span>
                        <input
                          type="number"
                          value={v.height}
                          onChange={e => atualizarVarianteNovo(idx, 'height', e.target.value)}
                          style={{ width: '100%', padding: 6, borderRadius: 6, border: '1px solid #d1d5db', fontSize: 12 }}
                        />
                      </div>
                      <div>
                        <span style={{ fontSize: 11, color: '#6b7280', fontWeight: 700 }}>Larg (cm)</span>
                        <input
                          type="number"
                          value={v.width}
                          onChange={e => atualizarVarianteNovo(idx, 'width', e.target.value)}
                          style={{ width: '100%', padding: 6, borderRadius: 6, border: '1px solid #d1d5db', fontSize: 12 }}
                        />
                      </div>
                      <div>
                        <span style={{ fontSize: 11, color: '#6b7280', fontWeight: 700 }}>Comp (cm)</span>
                        <input
                          type="number"
                          value={v.length}
                          onChange={e => atualizarVarianteNovo(idx, 'length', e.target.value)}
                          style={{ width: '100%', padding: 6, borderRadius: 6, border: '1px solid #d1d5db', fontSize: 12 }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <button
                type="submit"
                disabled={salvandoProduto}
                style={{
                  background: '#15803d',
                  color: 'white',
                  border: 'none',
                  borderRadius: 10,
                  padding: '14px',
                  fontSize: 14,
                  fontWeight: 800,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 8,
                  marginTop: 10
                }}
              >
                {salvandoProduto ? <Loader2 size={16} className="animate-spin" /> : <Plus size={16} />}
                {salvandoProduto ? 'Cadastrando...' : 'Salvar Produto no Catálogo'}
              </button>
            </form>
          </div>
        )}
      </main>
    </div>
  );
}