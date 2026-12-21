// app/carrinho/page.tsx
'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useCartStore } from '@/store/useCartStore';
import { trackEvent } from '@/lib/analytics';
import {
  ShoppingBag,
  Trash2,
  ArrowLeft,
  ShieldCheck,
  Tag,
  Check,
  Truck,
  MapPin,
  Loader2,
  CreditCard,
  QrCode,
  Copy,
  CheckCircle2,
  Lock,
  Gift,
  MessageSquare,
  User,
} from 'lucide-react';
import { calcularSubsidioFrete, getPisoFreteGratis, temFreteGratisPorValor } from '@/lib/frete';
import { CUPOM_BRINDE, calcularBrindesProgressivos } from '@/lib/promocoes';

const fmt = (v?: number | null) => {
  if (v === undefined || v === null || isNaN(v)) return 'R$ 0,00';
  return `R$ ${v.toFixed(2).replace('.', ',')}`;
};

export default function CarrinhoPage() {
  const router = useRouter();
  const { items, removeItem, updateQuantity, clearCart } = useCartStore();

  const [isMounted, setIsMounted] = useState(false);
  const [isLogged, setIsLogged] = useState(false);
  const [authChecked, setAuthChecked] = useState(false);
  const [autoCheckoutTriggered, setAutoCheckoutTriggered] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [userData, setUserData] = useState({ id: '', nome: '', email: '', cpf: '', telefone: '' });

  // Endereço
  const [cep, setCep] = useState('');
  const [rua, setRua] = useState('');
  const [numero, setNumero] = useState('');
  const [bairro, setBairro] = useState('');
  const [cidade, setCidade] = useState('');
  const [estado, setEstado] = useState('');
  const [complemento, setComplemento] = useState('');
  const [observacoes, setObservacoes] = useState('');
  const [mostrarCupom, setMostrarCupom] = useState(false);
  const [mostrarComplemento, setMostrarComplemento] = useState(false);
  const [mostrarObservacoes, setMostrarObservacoes] = useState(false);
  const [editarEndereco, setEditarEndereco] = useState(false);

  // Cupom
  const [cupomInput, setCupomInput] = useState('');
  const [aplicandoCupom, setAplicandoCupom] = useState(false);
  const [cupomAplicado, setCupomAplicado] = useState<{
    codigo: string;
    desconto: number;
    freteGratis?: boolean;
  } | null>(null);
  const [cupomErro, setCupomErro] = useState('');

  // Frete
  const [calculandoFrete, setCalculandoFrete] = useState(false);
  const [freteOpcoes, setFreteOpcoes] = useState<
    { id: string; nome: string; valor: number; prazo: number }[]
  >([]);
  const [freteSelecionado, setFreteSelecionado] = useState<{
    id: string;
    nome: string;
    valor: number;
  } | null>(null);
  const [freteErro, setFreteErro] = useState('');

  // Pagamento
  const [metodoPagamento, setMetodoPagamento] = useState<'pix' | 'cartao'>('pix');
  const [loadingCheckout, setLoadingCheckout] = useState(false);
  const [erroCheckout, setErroCheckout] = useState('');

  // Resultado Pix + Polling automático
  const [pixResultado, setPixResultado] = useState<{
    qrCode: string;
    qrCodeBase64: string;
    orderId: string;
    valorTotal?: number;
    valorFrete?: number;
    cupom?: string;
    items?: Array<{
      item_id: string;
      item_name: string;
      item_variant?: string;
      price: number;
      quantity: number;
    }>;
  } | null>(null);
  const [copiadoPix, setCopiadoPix] = useState(false);
  const [pixAprovado, setPixAprovado] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const st = params.get('status') || params.get('collection_status');
      if (st === 'failure' || st === 'rejected') {
        setErroCheckout('O pagamento com cartão não foi concluído. Seus itens continuam no carrinho — tente novamente ou escolha Pix.');
      }
    }

    let savedCpf = '';
    let savedTelefone = '';
    const session = localStorage.getItem('user_session');
    if (session) {
      try {
        const u = JSON.parse(session);
        savedCpf = u.cpf || '';
        savedTelefone = u.telefone || '';
      } catch (e) {
        console.warn('Erro ao ler sessão local:', e);
      }
    }

    const addr = localStorage.getItem('user_address');
    if (addr) {
      try {
        const a = JSON.parse(addr);
        setCep(a.cep || '');
        setRua(a.rua || '');
        setNumero(a.numero || '');
        setBairro(a.bairro || '');
        setCidade(a.cidade || '');
        setEstado(a.estado || '');
        setComplemento(a.complemento || '');
      } catch (e) {
        console.warn('Erro ao ler endereço salvo:', e);
      }
    }

    // Restaura estado pendente de checkout (caso tenha vindo do cadastro/login)
    const pendingRaw = localStorage.getItem('bioflow_pending_checkout');
    if (pendingRaw) {
      try {
        const p = JSON.parse(pendingRaw);
        if (p.cpf) savedCpf = p.cpf;
        if (p.telefone) savedTelefone = p.telefone;
        if (p.cep) setCep(p.cep);
        if (p.rua) setRua(p.rua);
        if (p.numero) setNumero(p.numero);
        if (p.complemento !== undefined) setComplemento(p.complemento);
        if (p.bairro) setBairro(p.bairro);
        if (p.cidade) setCidade(p.cidade);
        if (p.estado) setEstado(p.estado);
        if (p.metodoPagamento) setMetodoPagamento(p.metodoPagamento);
        if (p.observacoes !== undefined) setObservacoes(p.observacoes);
        if (p.cupomAplicado) setCupomAplicado(p.cupomAplicado);
        if (p.freteOpcoes && Array.isArray(p.freteOpcoes)) setFreteOpcoes(p.freteOpcoes);
        if (p.freteSelecionado) setFreteSelecionado(p.freteSelecionado);
      } catch (e) {
        console.warn('Erro ao restaurar checkout pendente:', e);
      }
    }

    // Verifica sessão real no servidor (cookie HTTP-only) em vez de confiar apenas no localStorage
    fetch('/api/auth/me', { cache: 'no-store' })
      .then(async (res) => {
        if (!res.ok) return null;
        return res.json();
      })
      .then((data) => {
        if (data?.success && data?.user?.id) {
          setIsLogged(true);
          const merged = {
            id: data.user.id,
            nome: data.user.nome || data.user.name || '',
            email: data.user.email || '',
            cpf: savedCpf || data.user.cpf || '',
            telefone: savedTelefone || data.user.telefone || '',
          };
          setUserData(merged);
          try {
            localStorage.setItem(
              'user_session',
              JSON.stringify({ ...merged, role: data.user.role })
            );
          } catch {}
        } else {
          setIsLogged(false);
          localStorage.removeItem('user_session');
          setUserData((prev) => ({
            ...prev,
            id: '',
            cpf: savedCpf || prev.cpf,
            telefone: savedTelefone || prev.telefone,
          }));
        }
      })
      .catch(() => {
        setIsLogged(false);
      })
      .finally(() => {
        setAuthChecked(true);
      });
  }, []);

  // Polling automático para confirmar Pix na hora e redirecionar para o dashboard
  useEffect(() => {
    if (!pixResultado?.orderId || pixAprovado) return;

    const interval = setInterval(async () => {
      try {
        const res = await fetch(`/api/mercadopago/payment-status/${pixResultado.orderId}`, {
          cache: 'no-store',
        });
        if (!res.ok) return;
        const data = await res.json();
        if (data.status === 'approved') {
          setPixAprovado(true);
          clearInterval(interval);

          try {
            const txId = String(pixResultado.orderId);
            const storageKey = `bioflow_purchase_tracked_${txId}`;
            const alreadyTracked =
              typeof window !== 'undefined' && Boolean(localStorage.getItem(storageKey));

            if (!alreadyTracked) {
              if (typeof window !== 'undefined') localStorage.setItem(storageKey, '1');
              const orderValue = Number(pixResultado.valorTotal || 0);
              const shippingValue = Number(pixResultado.valorFrete || 0);
              const trackedItems = pixResultado.items || [];

              const w = window as any;
              w.dataLayer = w.dataLayer || [];
              w.dataLayer.push({ ecommerce: null });
              w.dataLayer.push({
                event: 'purchase',
                ecommerce: {
                  transaction_id: txId,
                  value: orderValue,
                  shipping: shippingValue,
                  currency: 'BRL',
                  coupon: pixResultado.cupom || undefined,
                  items: trackedItems,
                },
              });

              const gtagFn =
                typeof w.gtag === 'function'
                  ? w.gtag
                  : function (...args: any[]) {
                      w.dataLayer.push(args);
                    };

              if (userData.email) {
                gtagFn('set', 'user_data', {
                  email: userData.email.trim().toLowerCase(),
                });
              }

              gtagFn('event', 'purchase', {
                transaction_id: txId,
                value: orderValue,
                shipping: shippingValue,
                currency: 'BRL',
                coupon: pixResultado.cupom || undefined,
                items: trackedItems,
              });

              gtagFn('event', 'conversion', {
                send_to: 'AW-18619028518/OejkCMfE7McdEKaon65F',
                value: orderValue,
                currency: 'BRL',
                transaction_id: txId,
              });
            }
          } catch {}

          setTimeout(() => {
            router.push(`/dashboard?pedido=${pixResultado.orderId}&status=approved`);
          }, 1500);
        }
      } catch {
        // ignora falha momentânea de rede
      }
    }, 4000);

    return () => clearInterval(interval);
  }, [pixResultado, pixAprovado, router]);

  // CÁLCULO DE VALORES
  const subtotal = items.reduce(
    (acc, it) => acc + (it.preco || (it as any).price || 0) * it.quantity,
    0
  );
  const valorDesconto = cupomAplicado ? cupomAplicado.desconto : 0;
  const subtotalLiquido = Math.max(0, subtotal - valorDesconto);

  // Infere 'SP' automaticamente pela faixa oficial de CEP de todo o estado (01000-000 a 19999-999)
  const cepNumerico = cep.replace(/\D/g, '');
  const ehCepDeSP =
    cepNumerico.length >= 2 &&
    Number(cepNumerico.slice(0, 2)) >= 1 &&
    Number(cepNumerico.slice(0, 2)) <= 19;
  const ufEfetiva = estado?.trim() ? estado : ehCepDeSP ? 'SP' : '';

  // REGRA HÍBRIDA DE FRETE (SP: R$ 59,90 | Brasil: R$ 129,00 | Teto de subsídio: R$ 25,00)
  const freteGratisPorValor = temFreteGratisPorValor(subtotalLiquido, ufEfetiva);
  const pisoFreteAtual = getPisoFreteGratis(ufEfetiva);
  const possuiFreteGratis = freteGratisPorValor || !!cupomAplicado?.freteGratis;

  const getSubsidioOpcao = (opcao: { id: string; valor: number }) => {
    const elegivelOpcao =
      !!cupomAplicado?.freteGratis ||
      (freteGratisPorValor && freteOpcoes.length > 0 && freteOpcoes[0].id === opcao.id);

    if (!elegivelOpcao) {
      return {
        elegivel: false,
        descontoAplicado: 0,
        valorFinal: opcao.valor,
        ehGratisTotal: opcao.valor === 0,
      };
    }

    return calcularSubsidioFrete({
      subtotalLiquido,
      valorFreteOriginal: opcao.valor,
      uf: ufEfetiva,
      cupomFreteGratis: !!cupomAplicado?.freteGratis,
    });
  };

  const isOpcaoGratis = (opcaoId: string) => {
    const op = freteOpcoes.find((o) => o.id === opcaoId);
    if (!op) return !!cupomAplicado?.freteGratis;
    return getSubsidioOpcao(op).ehGratisTotal;
  };

  const subsidioSelecionado = freteSelecionado
    ? getSubsidioOpcao(freteSelecionado)
    : null;

  const isFreteSelecionadoGratis = subsidioSelecionado
    ? subsidioSelecionado.ehGratisTotal
    : false;

  const valorFrete = subsidioSelecionado ? subsidioSelecionado.valorFinal : 0;

  const total = Math.max(0, subtotalLiquido + valorFrete);

  // CÁLCULO DINÂMICO PROGRESSIVO POR PRODUTO (alinhado com lib/promocoes.ts)
  const { brindes: brindesProgressivos, grupos: gruposPromocao } = calcularBrindesProgressivos(items);
  const temCupomBrindeAtivo = cupomAplicado?.codigo?.trim().toUpperCase() === CUPOM_BRINDE;
  const temDireitoABrinde = temCupomBrindeAtivo;

  const handleCalcularFrete = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setFreteErro('');
    setFreteOpcoes([]);
    setFreteSelecionado(null);

    const cepLimpo = cep.replace(/\D/g, '');
    if (cepLimpo.length !== 8) {
      setFreteErro('Por favor, insira um CEP válido de 8 dígitos.');
      return;
    }

    try {
      trackEvent('CALCULATE_SHIPPING');
    } catch {}

    setCalculandoFrete(true);

    try {
      const viacepHost = 'viacep.com.br';
      const viaCepRes = await fetch(`https://${viacepHost}/ws/${cepLimpo}/json/`);
      const viaCepData = await viaCepRes.json();
      if (!viaCepData.erro) {
        setRua(viaCepData.logradouro || '');
        setBairro(viaCepData.bairro || '');
        setCidade(viaCepData.localidade || '');
        setEstado(viaCepData.uf || '');
      }
    } catch (err) {
      console.warn('Erro ao consultar CEP:', err);
    }

    try {
      const res = await fetch('/api/shipping/calculate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ cepDestino: cepLimpo, itens: items }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Erro ao calcular frete.');
      }

      const opcoesCalculadas = data.opcoes || [];
      setFreteOpcoes(opcoesCalculadas);

      if (opcoesCalculadas.length > 0) {
        const primeiraOpcao = opcoesCalculadas[0];
        if (primeiraOpcao) {
          setFreteSelecionado({
            id: primeiraOpcao.id || '1',
            nome: primeiraOpcao.nome,
            valor: primeiraOpcao.valor,
          });
        }
      } else {
        setFreteErro('Nenhuma opção de frete disponível para este CEP.');
      }
    } catch (err: any) {
      setFreteErro(err.message || 'Erro ao calcular frete.');
    } finally {
      setCalculandoFrete(false);
    }
  };

  const handleAplicarCupom = async (e: React.FormEvent) => {
    e.preventDefault();
    setCupomErro('');
    setCupomAplicado(null);

    const cdg = cupomInput.toUpperCase().trim();
    if (!cdg) return;

    setAplicandoCupom(true);
    try {
      const res = await fetch('/api/coupons/validate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ codigo: cdg, subtotal }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Cupom inválido.');
      }

      setCupomAplicado({
        codigo: data.codigo || cdg,
        desconto: Number(data.desconto || 0),
        freteGratis: !!data.freteGratis || cdg === 'FRETEGRATIS',
      });
    } catch (err: any) {
      setCupomErro(err.message || 'Cupom inválido ou expirado.');
    } finally {
      setAplicandoCupom(false);
    }
  };

  const handleTrocarConta = async () => {
    try {
      localStorage.setItem(
        'user_address',
        JSON.stringify({ cep, rua, numero, bairro, cidade, estado, complemento })
      );
      localStorage.setItem(
        'bioflow_pending_checkout',
        JSON.stringify({
          cpf: userData.cpf,
          telefone: userData.telefone,
          cep,
          rua,
          numero,
          complemento,
          bairro,
          cidade,
          estado,
          metodoPagamento,
          observacoes,
          cupomAplicado,
          freteOpcoes,
          freteSelecionado,
          autoSubmit: false,
          savedAt: Date.now(),
        })
      );
    } catch {
      // ignora erro de storage
    }

    try {
      await fetch('/api/auth/logout', { method: 'POST' });
    } catch {
      // ignora falha de rede
    }

    try {
      localStorage.removeItem('user_session');
    } catch {}

    setIsLogged(false);
    setUserData((prev) => ({ ...prev, id: '', nome: '', email: '' }));
    setShowAuthModal(true);
  };

  const executarCheckout = async () => {
    setErroCheckout('');

    const cpfLimpo = userData.cpf.replace(/\D/g, '');
    const telLimpo = userData.telefone.replace(/\D/g, '');
    if (cpfLimpo.length !== 11) {
      setErroCheckout('Por favor, informe um CPF válido com 11 dígitos.');
      return;
    }
    if (telLimpo.length < 10) {
      setErroCheckout('Por favor, informe um telefone/WhatsApp válido com DDD.');
      return;
    }

    if (!rua || !numero || !bairro || !cidade || !estado || !cep) {
      setErroCheckout('Por favor, preencha o endereço completo de entrega.');
      return;
    }

    if (!freteSelecionado && !possuiFreteGratis) {
      setErroCheckout('Por favor, clique em "Calcular" no CEP para selecionar o frete antes de continuar.');
      return;
    }

    if (!isLogged || !userData.id) {
      try {
        localStorage.setItem(
          'user_address',
          JSON.stringify({ cep, rua, numero, bairro, cidade, estado, complemento })
        );
        localStorage.setItem(
          'bioflow_pending_checkout',
          JSON.stringify({
            cpf: userData.cpf,
            telefone: userData.telefone,
            cep,
            rua,
            numero,
            complemento,
            bairro,
            cidade,
            estado,
            metodoPagamento,
            observacoes,
            cupomAplicado,
            freteOpcoes,
            freteSelecionado,
            autoSubmit: true,
            savedAt: Date.now(),
          })
        );
      } catch {
        // ignora erro de storage
      }
      setShowAuthModal(true);
      return;
    }

    // Salva endereço e dados atualizados no localStorage para próximas compras
    try {
      localStorage.setItem(
        'user_address',
        JSON.stringify({ cep, rua, numero, bairro, cidade, estado, complemento })
      );
      const session = localStorage.getItem('user_session');
      if (session) {
        const u = JSON.parse(session);
        localStorage.setItem(
          'user_session',
          JSON.stringify({ ...u, cpf: userData.cpf, telefone: userData.telefone })
        );
      }
    } catch {
      // ignora erro de storage
    }

    setLoadingCheckout(true);
    try {
      const mappedItemsPayload = items.map((it) => ({
        id: it.variantId || it.id,
        productId: it.productId || it.id,
        variantId: it.variantId || it.id,
        name: it.nome || it.name,
        price: Number(it.preco || it.price || 0),
        quantity: Number(it.quantity),
        size: it.variacao || it.size || 'Padrão',
        image: it.imagem || it.image || '',
      }));

      if (temDireitoABrinde && brindesProgressivos.length > 0) {
        for (const brinde of brindesProgressivos) {
          mappedItemsPayload.push({
            id: `brinde-${brinde.productId}-${brinde.unidade.toLowerCase()}-${brinde.brindeQuantidade}`,
            productId: brinde.productId,
            variantId: `brinde-${brinde.productId}-${brinde.unidade.toLowerCase()}-${brinde.brindeQuantidade}`,
            name: `+${brinde.brindeQuantidade}${brinde.unidade} ${brinde.nomeBase}`,
            price: 0,
            quantity: 1,
            size: `+${brinde.brindeQuantidade}${brinde.unidade} BRINDE`,
            image: brinde.image || '/products/substrato.jpg',
          });
        }
      }

      try {
        const w = window as any;
        w.dataLayer = w.dataLayer || [];
        const gtagFn =
          typeof w.gtag === 'function'
            ? w.gtag
            : function (...args: any[]) {
                w.dataLayer.push(args);
              };
        trackEvent('BEGIN_CHECKOUT');
        gtagFn('event', 'begin_checkout', {
          currency: 'BRL',
          value: Number(total || 0),
          coupon: cupomAplicado?.codigo || undefined,
          items: mappedItemsPayload.map((it) => ({
            item_id: String(it.productId || it.id),
            item_name: String(it.name || 'Produto BIOFLOW'),
            item_variant: it.size ? String(it.size) : undefined,
            price: Number(it.price || 0),
            quantity: Number(it.quantity || 1),
          })),
        });
      } catch {}

      const basePayload = {
        items: mappedItemsPayload,
        userId: userData.id || null,
        userEmail: userData.email,
        userName: userData.nome,
        userPhone: userData.telefone,
        userCpf: userData.cpf,
        cupomCodigo: cupomAplicado?.codigo || null,
        observacoes: observacoes.trim() || null,
        shippingCost: valorFrete,
        shippingServiceName: freteSelecionado?.nome || (possuiFreteGratis ? 'Frete Grátis' : 'Padrão'),
        address: {
          cep: cep.replace(/\D/g, ''),
          rua,
          numero,
          complemento,
          bairro,
          cidade,
          estado,
        },
      };

      if (metodoPagamento === 'cartao') {
        // Redireciona para o Checkout Pro do Mercado Pago (tokenização segura oficial)
        const res = await fetch('/api/mercadopago/create-preference', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(basePayload),
        });

        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.error || 'Erro ao iniciar pagamento com cartão.');
        }

        window.location.href = data.initPoint;
        return;
      }

      // Fluxo Pix Transparente
      const res = await fetch('/api/mercadopago/process-payment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...basePayload,
          paymentMethodId: 'pix',
          installments: 1,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Erro ao processar pagamento.');
      }

      clearCart();

      if (data.pix?.qrCode) {
        setPixResultado({
          qrCode: data.pix.qrCode,
          qrCodeBase64: data.pix.qrCodeBase64,
          orderId: data.orderId,
          valorTotal: Number(total || 0),
          valorFrete: Number(valorFrete || 0),
          cupom: cupomAplicado?.codigo || undefined,
          items: mappedItemsPayload.map((it) => ({
            item_id: String(it.productId || it.id),
            item_name: String(it.name || 'Produto BIOFLOW'),
            item_variant: it.size ? String(it.size) : undefined,
            price: Number(it.price || 0),
            quantity: Number(it.quantity || 1),
          })),
        });
      } else {
        router.push(`/dashboard?pedido=${data.orderId}&status=${data.status || 'pending'}`);
      }
    } catch (err: any) {
      console.error('Erro no checkout:', err);
      setErroCheckout(err.message || 'Ocorreu um erro ao processar seu pedido.');
    } finally {
      setLoadingCheckout(false);
    }
  };

  const handleFinalizarPedido = async (e: React.FormEvent) => {
    e.preventDefault();
    await executarCheckout();
  };

  // Se o cliente acabou de finalizar o cadastro/ativação/login e voltou para /carrinho?checkout=auto,
  // abre o pagamento automaticamente com o pedido já vinculado à conta dele.
  useEffect(() => {
    if (!authChecked || !isLogged || !userData.id || autoCheckoutTriggered) return;
    if (items.length === 0 || pixResultado) return;

    const pendingRaw = localStorage.getItem('bioflow_pending_checkout');
    if (!pendingRaw) return;

    try {
      const pending = JSON.parse(pendingRaw);
      if (!pending?.autoSubmit) return;
      const lockRaw = localStorage.getItem('bioflow_auto_checkout_lock');
      if (lockRaw && Date.now() - Number(lockRaw) < 15000) return;
      localStorage.setItem('bioflow_auto_checkout_lock', String(Date.now()));
      localStorage.removeItem('bioflow_pending_checkout');
      setAutoCheckoutTriggered(true);
      executarCheckout();
    } catch {
      localStorage.removeItem('bioflow_pending_checkout');
    }
  }, [authChecked, isLogged, userData.id, items.length, pixResultado, autoCheckoutTriggered]);

  const copiarChavePix = () => {
    if (pixResultado?.qrCode) {
      navigator.clipboard.writeText(pixResultado.qrCode);
      setCopiadoPix(true);
      setTimeout(() => setCopiadoPix(false), 3000);
    }
  };

  if (!isMounted) {
    return (
      <div
        style={{
          minHeight: '100vh',
          background: '#f7f4ee',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Loader2 size={40} className="animate-spin" color="#15803d" />
      </div>
    );
  }

  if (items.length === 0 && !pixResultado) {
    return (
      <div
        style={{
          minHeight: '100vh',
          background: '#f7f4ee',
          padding: '60px 20px',
          textAlign: 'center',
          fontFamily: "'Inter', sans-serif",
        }}
      >
        <ShoppingBag size={56} color="#15803d" style={{ margin: '0 auto 16px' }} />
        <h1 style={{ fontSize: 22, fontWeight: 900, color: '#111827', margin: '0 0 8px' }}>
          Seu carrinho está vazio
        </h1>
        <p style={{ fontSize: 14, color: '#6b7280', marginBottom: 24 }}>
          Adicione adubos e fertilizantes orgânicos para continuar.
        </p>
        <Link
          href="/produtos"
          style={{
            background: '#15803d',
            color: 'white',
            textDecoration: 'none',
            padding: '12px 24px',
            borderRadius: 10,
            fontWeight: 800,
            fontSize: 14,
          }}
        >
          Ver Catálogo Bioflow
        </Link>
      </div>
    );
  }

  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#f7f4ee',
        color: '#111827',
        fontFamily: "'Inter', sans-serif",
        padding: '18px 16px 60px',
      }}
    >
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12,
            flexWrap: 'wrap',
            paddingBottom: 12,
            marginBottom: 16,
            borderBottom: '1px solid #e7e2d6',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <Link
              href="/"
              style={{
                textDecoration: 'none',
                fontSize: 18,
                fontWeight: 900,
                color: '#0d2410',
                letterSpacing: '-0.03em',
              }}
            >
              BIOFLOW<span style={{ color: '#f59e0b' }}>.</span>
            </Link>
            <Link
              href="/produtos"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 5,
                color: '#15803d',
                fontWeight: 700,
                fontSize: 13,
                textDecoration: 'none',
              }}
            >
              <ArrowLeft size={15} /> Voltar às Compras
            </Link>
          </div>
          <span
            style={{
              fontSize: 12,
              fontWeight: 700,
              color: '#166534',
              background: '#dcfce7',
              padding: '5px 10px',
              borderRadius: 999,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 5,
            }}
          >
            <ShieldCheck size={14} /> Checkout Seguro
          </span>
        </div>

        <h1 style={{ fontSize: 22, fontWeight: 800, marginBottom: 14, color: '#0d2410' }}>
          Meu Carrinho & Checkout
        </h1>

        {/* Barra de Frete Grátis (oculta após gerar Pix para não exibir valor zerado) */}
        {!pixResultado && (
          <div
            style={{
              background: possuiFreteGratis || isFreteSelecionadoGratis ? '#dcfce7' : '#fef3c7',
              border:
                possuiFreteGratis || isFreteSelecionadoGratis
                  ? '1px solid #86efac'
                  : '1px solid #fde68a',
              color: possuiFreteGratis || isFreteSelecionadoGratis ? '#166534' : '#92400e',
              padding: '12px 18px',
              borderRadius: 12,
              fontSize: 13,
              fontWeight: 800,
              marginBottom: 20,
              display: 'flex',
              alignItems: 'center',
              gap: 8,
            }}
          >
            <Truck size={18} />
            {possuiFreteGratis || isFreteSelecionadoGratis ? (
              <span>
                Parabéns! Seu pedido ganhou <strong>FRETE GRÁTIS</strong>!
              </span>
            ) : (
              <span>
                Faltam <strong>{fmt(Math.max(0, pisoFreteAtual - subtotalLiquido))}</strong> para você ganhar{' '}
                <strong>FRETE GRÁTIS</strong>
                {ufEfetiva.toUpperCase() === 'SP' ? ' (Estado de SP)' : ''}!
              </span>
            )}
          </div>
        )}

        {erroCheckout && (
          <div
            style={{
              background: '#fee2e2',
              border: '1px solid #fca5a5',
              color: '#b91c1c',
              padding: '12px 16px',
              borderRadius: 12,
              fontSize: 13,
              fontWeight: 700,
              marginBottom: 20,
            }}
          >
            {erroCheckout}
          </div>
        )}

        {pixResultado ? (
          <div
            style={{
              background: 'white',
              borderRadius: 20,
              border: '1px solid #e7e2d6',
              padding: 32,
              textAlign: 'center',
              maxWidth: 550,
              margin: '0 auto',
            }}
          >
            <CheckCircle2 size={56} color="#15803d" style={{ margin: '0 auto 12px' }} />
            <h2 style={{ fontSize: 20, fontWeight: 900, color: '#0d2410', margin: '0 0 8px' }}>
              {pixAprovado ? 'Pagamento Confirmado!' : 'Pedido Gerado com Sucesso!'}
            </h2>
            <p style={{ fontSize: 13, color: '#6b7280', margin: '0 0 20px' }}>
              {pixAprovado
                ? 'Recebemos o seu Pix! Redirecionando para o seu painel...'
                : 'Escaneie o QR Code ou copie a chave Pix para concluir o pagamento. Esta tela atualiza automaticamente após o pagamento.'}
            </p>

            {!pixAprovado && (
              <>
                {pixResultado.qrCodeBase64 && (
                  <img
                    src={`data:image/png;base64,${pixResultado.qrCodeBase64}`}
                    alt="QR Code Pix"
                    style={{
                      width: 180,
                      height: 180,
                      margin: '0 auto 20px',
                      borderRadius: 12,
                      border: '1px solid #e5e7eb',
                      padding: 8,
                    }}
                  />
                )}

                <div style={{ marginBottom: 24 }}>
                  <button
                    onClick={copiarChavePix}
                    style={{
                      background: '#15803d',
                      color: 'white',
                      border: 'none',
                      borderRadius: 10,
                      padding: '12px 20px',
                      fontWeight: 800,
                      fontSize: 13.5,
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 8,
                      width: '100%',
                      justifyContent: 'center',
                    }}
                  >
                    {copiadoPix ? <Check size={18} /> : <Copy size={18} />}
                    {copiadoPix ? 'Chave Pix Copiada!' : 'Copiar Chave Pix (Copia e Cola)'}
                  </button>
                </div>
              </>
            )}

            <Link
              href={`/dashboard?pedido=${pixResultado.orderId}${pixAprovado ? '&status=approved' : ''}`}
              style={{
                background: '#0d2410',
                color: 'white',
                textDecoration: 'none',
                padding: '12px 20px',
                borderRadius: 10,
                fontWeight: 800,
                fontSize: 13,
                display: 'block',
              }}
            >
              Ir para o Meu Dashboard
            </Link>
          </div>
        ) : (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
              gap: 16,
              alignItems: 'start',
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              {/* Itens do Carrinho */}
              <div
                style={{
                  background: 'white',
                  borderRadius: 14,
                  border: '1px solid #e7e2d6',
                  padding: 16,
                }}
              >
                <h2
                  style={{
                    fontSize: 15,
                    fontWeight: 900,
                    color: '#0d2410',
                    marginBottom: 16,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                  }}
                >
                  <ShoppingBag size={18} color="#15803d" /> Itens no Carrinho ({items.length + (temDireitoABrinde ? brindesProgressivos.length : 0)})
                </h2>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                  {items.map((item) => {
                    const itemPrice = item.price || item.preco || 0;
                    const itemImg = item.imagem || item.image || '/products/substrato.jpg';
                    const itemSize = item.variacao || item.size || 'Padrão';

                    return (
                      <div
                        key={item.id}
                        style={{
                          display: 'flex',
                          gap: 12,
                          alignItems: 'center',
                          borderBottom: '1px solid #f3f4f6',
                          paddingBottom: 12,
                        }}
                      >
                        <img
                          src={itemImg}
                          alt={item.nome || item.name}
                          style={{
                            width: 48,
                            height: 48,
                            objectFit: 'cover',
                            borderRadius: 10,
                            background: '#f9fafb',
                            border: '1px solid #e5e7eb',
                          }}
                        />
                        <div style={{ flex: 1 }}>
                          <h3 style={{ fontSize: 14, fontWeight: 700, color: '#111827', margin: 0 }}>
                            {item.nome || item.name}
                          </h3>
                          <p style={{ fontSize: 11, color: '#6b7280', margin: '2px 0 6px' }}>
                            Embalagem / Variação: <strong>{itemSize}</strong>
                          </p>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                            <div
                              style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                border: '1px solid #d1d5db',
                                borderRadius: 6,
                                overflow: 'hidden',
                              }}
                            >
                              <button
                                onClick={() =>
                                  updateQuantity(item.id, Math.max(1, item.quantity - 1))
                                }
                                style={{
                                  padding: '2px 8px',
                                  border: 'none',
                                  background: '#f3f4f6',
                                  cursor: 'pointer',
                                  fontWeight: 800,
                                }}
                              >
                                -
                              </button>
                              <span style={{ padding: '2px 10px', fontSize: 12, fontWeight: 800 }}>
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                style={{
                                  padding: '2px 8px',
                                  border: 'none',
                                  background: '#f3f4f6',
                                  cursor: 'pointer',
                                  fontWeight: 800,
                                }}
                              >
                                +
                              </button>
                            </div>
                            <button
                              onClick={() => removeItem(item.id)}
                              style={{
                                background: 'none',
                                border: 'none',
                                color: '#ef4444',
                                cursor: 'pointer',
                                padding: 2,
                              }}
                            >
                              <Trash2 size={15} />
                            </button>
                          </div>
                        </div>
                        <span style={{ fontSize: 13.5, fontWeight: 900, color: '#15803d' }}>
                          R$ {(itemPrice * item.quantity).toFixed(2).replace('.', ',')}
                        </span>
                      </div>
                    );
                  })}

                  {temDireitoABrinde &&
                    brindesProgressivos.map((b) => (
                      <div
                        key={`cart-brinde-${b.productId}-${b.unidade}`}
                        style={{
                          display: 'flex',
                          gap: 12,
                          alignItems: 'center',
                          background: '#f0fdf4',
                          border: '1.5px dashed #16a34a',
                          borderRadius: 12,
                          padding: '10px 12px',
                        }}
                      >
                        <img
                          src={b.image || '/products/substrato.jpg'}
                          alt={`Brinde ${b.nomeBase}`}
                          style={{
                            width: 60,
                            height: 60,
                            objectFit: 'cover',
                            borderRadius: 10,
                            background: '#ffffff',
                            border: '1px solid #86efac',
                          }}
                        />
                        <div style={{ flex: 1 }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                            <span
                              style={{
                                background: '#16a34a',
                                color: '#ffffff',
                                fontSize: 10,
                                fontWeight: 900,
                                padding: '2px 7px',
                                borderRadius: 999,
                              }}
                            >
                              BRINDE CUPOM
                            </span>
                            <h3 style={{ fontSize: 13, fontWeight: 900, color: '#15803d', margin: 0 }}>
                              +{b.brindeQuantidade}{b.unidade} {b.nomeBase}
                            </h3>
                          </div>
                          <p style={{ fontSize: 11, color: '#166534', margin: '3px 0 0' }}>
                            Incluso automaticamente pelo cupom <strong>{CUPOM_BRINDE}</strong> ({b.totalComprado}{b.unidade} no carrinho).
                          </p>
                        </div>
                        <span style={{ fontSize: 13.5, fontWeight: 900, color: '#15803d' }}>
                          GRÁTIS
                        </span>
                      </div>
                    ))}
                </div>
              </div>

              {temDireitoABrinde && (
                <div
                  style={{
                    background: brindesProgressivos.length > 0 ? '#f0fdf4' : '#fffbeb',
                    border:
                      brindesProgressivos.length > 0
                        ? '1.5px dashed #16a34a'
                        : '1.5px dashed #d97706',
                    borderRadius: 14,
                    padding: 14,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
                    <Gift
                      size={18}
                      color={brindesProgressivos.length > 0 ? '#16a34a' : '#d97706'}
                    />
                    <h3
                      style={{
                        fontSize: 13.5,
                        fontWeight: 900,
                        color: brindesProgressivos.length > 0 ? '#15803d' : '#92400e',
                        margin: 0,
                      }}
                    >
                      {brindesProgressivos.length > 0
                        ? `Cupom ${CUPOM_BRINDE} Ativo! Brindes Progressivos Liberados:`
                        : `Cupom ${CUPOM_BRINDE} Ativo! Adicione 20L ou 20KG do mesmo produto para ganhar +5 grátis:`}
                    </h3>
                  </div>

                  {brindesProgressivos.length > 0 ? (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginTop: 8 }}>
                      {brindesProgressivos.map((b) => (
                        <div
                          key={`${b.productId}-${b.unidade}`}
                          style={{
                            background: '#ffffff',
                            border: '1.5px solid #16a34a',
                            borderRadius: 8,
                            padding: '8px 10px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: 8,
                          }}
                        >
                          <div>
                            <div style={{ fontSize: 12.5, fontWeight: 900, color: '#15803d' }}>
                              +{b.brindeQuantidade}{b.unidade} {b.nomeBase} (GRÁTIS)
                            </div>
                            <div style={{ fontSize: 11, color: '#166534' }}>
                              Você acumulou {b.totalComprado}{b.unidade} — faltam {b.faltaParaProximo}{b.unidade} para ganhar mais +5{b.unidade}.
                            </div>
                          </div>
                          <span style={{ fontSize: 11, fontWeight: 900, color: '#15803d' }}>
                            ✓ Incluso
                          </span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p style={{ fontSize: 11.5, color: '#92400e', margin: '4px 0 0' }}>
                      A cada 20L ou 20KG somados do mesmo produto (mesmo em embalagens menores), você ganha +5L ou +5KG extras do mesmo produto.
                    </p>
                  )}

                  {gruposPromocao.some((g) => g.brindeQuantidade === 0) && (
                    <div style={{ marginTop: 8, display: 'flex', flexDirection: 'column', gap: 4 }}>
                      {gruposPromocao
                        .filter((g) => g.brindeQuantidade === 0)
                        .map((g) => (
                          <div
                            key={`prog-${g.productId}-${g.unidade}`}
                            style={{ fontSize: 11, color: '#78350f', fontWeight: 600 }}
                          >
                            • {g.nomeBase}: {g.totalComprado}{g.unidade} no carrinho (faltam{' '}
                            <strong>{g.faltaParaProximo}{g.unidade}</strong> para ganhar +5{g.unidade})
                          </div>
                        ))}
                    </div>
                  )}
                </div>
              )}

              {/* Cálculo de Frete */}
              <div
                style={{
                  background: 'white',
                  border: '1px solid #e7e2d6',
                  borderRadius: 14,
                  padding: 16,
                }}
              >
                <h3
                  style={{
                    fontSize: 14,
                    fontWeight: 900,
                    marginBottom: 10,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 6,
                    color: '#0d2410',
                  }}
                >
                  <Truck size={16} color="#15803d" /> Opções de Entrega
                </h3>
                <form onSubmit={handleCalcularFrete} style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
                  <input
                    type="text"
                    inputMode="numeric"
                    autoComplete="postal-code"
                    placeholder="Digite seu CEP"
                    value={cep}
                    onChange={(e) => setCep(e.target.value)}
                    style={{
                      flex: 1,
                      minWidth: 0,
                      padding: '10px 12px',
                      borderRadius: 8,
                      border: '1px solid #d1d5db',
                      fontSize: 16,
                      outline: 'none',
                    }}
                  />
                  <button
                    type="submit"
                    disabled={calculandoFrete}
                    style={{
                      background: '#0d2410',
                      color: 'white',
                      border: 'none',
                      borderRadius: 8,
                      padding: '0 16px',
                      fontSize: 12,
                      fontWeight: 800,
                      cursor: 'pointer',
                    }}
                  >
                    {calculandoFrete ? <Loader2 size={14} className="animate-spin" /> : 'Calcular'}
                  </button>
                </form>

                {freteErro && (
                  <p style={{ fontSize: 12, color: '#b91c1c', marginTop: 8, fontWeight: 600 }}>
                    {freteErro}
                  </p>
                )}

                {freteOpcoes.length > 0 && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    {freteOpcoes.map((opcao) => (
                      <label
                        key={opcao.nome}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          background: freteSelecionado?.nome === opcao.nome ? '#f0fdf4' : '#f9fafb',
                          border:
                            freteSelecionado?.nome === opcao.nome
                              ? '2px solid #15803d'
                              : '1px solid #e5e7eb',
                          padding: '10px 12px',
                          borderRadius: 8,
                          cursor: 'pointer',
                          fontSize: 12.5,
                          transition: 'all 0.2s ease',
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                          <input
                            type="radio"
                            name="opcaoFrete"
                            checked={
                              freteSelecionado?.id === opcao.id ||
                              freteSelecionado?.nome === opcao.nome
                            }
                            onChange={() =>
                              setFreteSelecionado({
                                id: opcao.id,
                                nome: opcao.nome,
                                valor: opcao.valor,
                              })
                            }
                            style={{ accentColor: '#15803d' }}
                          />
                          <div>
                            <span style={{ fontWeight: 700, color: '#111827' }}>{opcao.nome}</span>
                            <p style={{ fontSize: 11, color: '#6b7280', margin: '2px 0 0' }}>
                              Prazo: {opcao.prazo} dias úteis
                            </p>
                          </div>
                        </div>
                        {(() => {
                          const sub = getSubsidioOpcao(opcao);
                          if (sub.ehGratisTotal) {
                            return (
                              <span style={{ fontWeight: 800, color: '#15803d' }}>Grátis</span>
                            );
                          }
                          if (sub.descontoAplicado > 0) {
                            return (
                              <div style={{ textAlign: 'right' }}>
                                <span
                                  style={{
                                    display: 'block',
                                    fontSize: 10.5,
                                    color: '#6b7280',
                                    textDecoration: 'line-through',
                                  }}
                                >
                                  {fmt(opcao.valor)}
                                </span>
                                <span style={{ fontWeight: 800, color: '#15803d' }}>
                                  {fmt(sub.valorFinal)}
                                </span>
                                <span
                                  style={{
                                    display: 'block',
                                    fontSize: 10,
                                    fontWeight: 700,
                                    color: '#15803d',
                                  }}
                                >
                                  Subsídio -{fmt(sub.descontoAplicado)}
                                </span>
                              </div>
                            );
                          }
                          return (
                            <span style={{ fontWeight: 800, color: '#15803d' }}>
                              {fmt(opcao.valor)}
                            </span>
                          );
                        })()}
                      </label>
                    ))}
                  </div>
                )}
              </div>

              {/* Dados do Comprador + Endereço */}
              <div
                style={{
                  background: 'white',
                  borderRadius: 14,
                  border: '1px solid #e7e2d6',
                  padding: 16,
                }}
              >
                <h2
                  style={{
                    fontSize: 15,
                    fontWeight: 900,
                    color: '#0d2410',
                    marginBottom: 16,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                  }}
                >
                  <User size={18} color="#15803d" /> Dados para Nota / Envio
                </h2>

                {authChecked && isLogged && userData.email && (
                  <div
                    style={{
                      background: '#f0fdf4',
                      border: '1px solid #bbf7d0',
                      borderRadius: 10,
                      padding: '10px 12px',
                      marginBottom: 14,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 10,
                      flexWrap: 'wrap',
                    }}
                  >
                    <div style={{ fontSize: 12.5, color: '#166534', lineHeight: 1.4 }}>
                      Comprando como: <strong>{userData.nome || 'Cliente'}</strong>{' '}
                      <span style={{ color: '#15803d', fontWeight: 700 }}>({userData.email})</span>
                    </div>
                    <button
                      type="button"
                      onClick={handleTrocarConta}
                      style={{
                        background: 'white',
                        color: '#15803d',
                        border: '1px solid #86efac',
                        borderRadius: 8,
                        padding: '5px 10px',
                        fontSize: 11.5,
                        fontWeight: 800,
                        cursor: 'pointer',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      Trocar conta
                    </button>
                  </div>
                )}

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 160px), 1fr))',
                    gap: 12,
                    marginBottom: 20,
                  }}
                >
                  <div>
                    <label
                      style={{
                        fontSize: 11.5,
                        fontWeight: 800,
                        color: '#4b5563',
                        display: 'block',
                        marginBottom: 4,
                      }}
                    >
                      CPF *
                    </label>
                    <input
                      type="text"
                      inputMode="numeric"
                      value={userData.cpf}
                      onChange={(e) => setUserData({ ...userData, cpf: e.target.value })}
                      placeholder="000.000.000-00"
                      style={{
                        width: '100%',
                        padding: '9px 12px',
                        borderRadius: 8,
                        border: '1px solid #d1d5db',
                        fontSize: 16,
                      }}
                      required
                    />
                  </div>
                  <div>
                    <label
                      style={{
                        fontSize: 11.5,
                        fontWeight: 800,
                        color: '#4b5563',
                        display: 'block',
                        marginBottom: 4,
                      }}
                    >
                      Telefone / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      value={userData.telefone}
                      onChange={(e) => setUserData({ ...userData, telefone: e.target.value })}
                      placeholder="(11) 99999-9999"
                      style={{
                        width: '100%',
                        padding: '9px 12px',
                        borderRadius: 8,
                        border: '1px solid #d1d5db',
                        fontSize: 16,
                      }}
                      required
                    />
                  </div>
                </div>

                <h2
                  style={{
                    fontSize: 15,
                    fontWeight: 900,
                    color: '#0d2410',
                    marginBottom: 16,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                  }}
                >
                  <MapPin size={18} color="#15803d" /> Endereço Completo de Entrega
                </h2>

                {rua && bairro && cidade && !editarEndereco && (
                  <div
                    style={{
                      background: '#f9fafb',
                      border: '1px solid #e5e7eb',
                      borderRadius: 10,
                      padding: '10px 12px',
                      marginBottom: 12,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 8,
                    }}
                  >
                    <span style={{ fontSize: 13, color: '#111827', fontWeight: 600 }}>
                      {rua} — {bairro}, {cidade}/{estado}
                    </span>
                    <button
                      type="button"
                      onClick={() => setEditarEndereco(true)}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: '#15803d',
                        fontSize: 12,
                        fontWeight: 800,
                        cursor: 'pointer',
                        textDecoration: 'underline',
                        flexShrink: 0,
                      }}
                    >
                      Alterar
                    </button>
                  </div>
                )}

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 160px), 1fr))', gap: 10 }}>
                  {(!rua || !bairro || !cidade || editarEndereco) && (
                    <div style={{ gridColumn: '1 / -1' }}>
                      <label style={{ fontSize: 12, fontWeight: 700, color: '#4b5563', display: 'block', marginBottom: 4 }}>
                        Rua / Avenida *
                      </label>
                      <input
                        type="text"
                        autoComplete="street-address"
                        value={rua}
                        onChange={(e) => setRua(e.target.value)}
                        style={{ width: '100%', padding: '9px 12px', borderRadius: 8, border: '1px solid #d1d5db', fontSize: 16 }}
                        required
                      />
                    </div>
                  )}

                  <div>
                    <label style={{ fontSize: 12, fontWeight: 700, color: '#4b5563', display: 'block', marginBottom: 4 }}>
                      Número *
                    </label>
                    <input
                      type="text"
                      inputMode="numeric"
                      value={numero}
                      onChange={(e) => setNumero(e.target.value)}
                      style={{ width: '100%', padding: '9px 12px', borderRadius: 8, border: '1px solid #d1d5db', fontSize: 16 }}
                      required
                    />
                  </div>

                  {(!rua || !bairro || !cidade || editarEndereco) && (
                    <>
                      <div>
                        <label style={{ fontSize: 12, fontWeight: 700, color: '#4b5563', display: 'block', marginBottom: 4 }}>
                          Bairro *
                        </label>
                        <input
                          type="text"
                          value={bairro}
                          onChange={(e) => setBairro(e.target.value)}
                          style={{ width: '100%', padding: '9px 12px', borderRadius: 8, border: '1px solid #d1d5db', fontSize: 16 }}
                          required
                        />
                      </div>

                      <div style={{ gridColumn: '1 / -1' }}>
                        <label style={{ fontSize: 12, fontWeight: 700, color: '#4b5563', display: 'block', marginBottom: 4 }}>
                          Cidade / UF *
                        </label>
                        <input
                          type="text"
                          value={cidade ? `${cidade}/${estado}` : ''}
                          onChange={(e) => setCidade(e.target.value)}
                          style={{ width: '100%', padding: '9px 12px', borderRadius: 8, border: '1px solid #d1d5db', fontSize: 16 }}
                          required
                        />
                      </div>
                    </>
                  )}

                  <div style={{ gridColumn: '1 / -1', display: 'flex', gap: 14, flexWrap: 'wrap', marginTop: 2 }}>
                    {!mostrarComplemento && !complemento && (
                      <button
                        type="button"
                        onClick={() => setMostrarComplemento(true)}
                        style={{ background: 'none', border: 'none', padding: 0, color: '#15803d', fontSize: 12.5, fontWeight: 700, cursor: 'pointer', textDecoration: 'underline' }}
                      >
                        + Adicionar complemento (Apto, bloco)
                      </button>
                    )}
                    {!mostrarObservacoes && !observacoes && (
                      <button
                        type="button"
                        onClick={() => setMostrarObservacoes(true)}
                        style={{ background: 'none', border: 'none', padding: 0, color: '#4b5563', fontSize: 12.5, fontWeight: 700, cursor: 'pointer', textDecoration: 'underline' }}
                      >
                        + Adicionar observação de entrega
                      </button>
                    )}
                  </div>

                  {(mostrarComplemento || complemento) && (
                    <div style={{ gridColumn: '1 / -1' }}>
                      <label style={{ fontSize: 12, fontWeight: 700, color: '#4b5563', display: 'block', marginBottom: 4 }}>
                        Complemento
                      </label>
                      <input
                        type="text"
                        value={complemento}
                        onChange={(e) => setComplemento(e.target.value)}
                        placeholder="Ex: Apto 12"
                        style={{ width: '100%', padding: '9px 12px', borderRadius: 8, border: '1px solid #d1d5db', fontSize: 16 }}
                      />
                    </div>
                  )}

                  {(mostrarObservacoes || observacoes) && (
                    <div style={{ gridColumn: '1 / -1' }}>
                      <label style={{ fontSize: 12, fontWeight: 700, color: '#4b5563', display: 'flex', alignItems: 'center', gap: 4, marginBottom: 4 }}>
                        <MessageSquare size={14} color="#15803d" /> Observações para Entrega (Opcional)
                      </label>
                      <textarea
                        value={observacoes}
                        onChange={(e) => setObservacoes(e.target.value)}
                        placeholder="Ex: Deixar com o porteiro..."
                        style={{ width: '100%', height: 54, padding: '8px 12px', borderRadius: 8, border: '1px solid #d1d5db', fontSize: 16, fontFamily: 'inherit', resize: 'none' }}
                      />
                    </div>
                  )}
                </div>
              </div>

              {/* Cupom (recolhido por padrão para evitar fuga de conversão) */}
              <div
                style={{
                  background: 'white',
                  border: '1px solid #e7e2d6',
                  borderRadius: 14,
                  padding: '12px 16px',
                }}
              >
                {!mostrarCupom && !cupomAplicado ? (
                  <button
                    type="button"
                    onClick={() => setMostrarCupom(true)}
                    style={{
                      background: 'none',
                      border: 'none',
                      padding: 0,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 6,
                      color: '#15803d',
                      fontSize: 13.5,
                      fontWeight: 800,
                      cursor: 'pointer',
                    }}
                  >
                    <Tag size={15} /> Tem um cupom de desconto?
                  </button>
                ) : (
                  <>
                <h3
                  style={{
                    fontSize: 13.5,
                    fontWeight: 800,
                    marginBottom: 10,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 6,
                    color: '#0d2410',
                  }}
                >
                  <Tag size={15} color="#15803d" /> Cupom de Desconto
                </h3>
                <form onSubmit={handleAplicarCupom} style={{ display: 'flex', gap: 8 }}>
                  <input
                    type="text"
                    placeholder="Digite seu cupom"
                    value={cupomInput}
                    onChange={(e) => setCupomInput(e.target.value)}
                    style={{
                      flex: 1,
                      minWidth: 0,
                      padding: '10px 12px',
                      borderRadius: 8,
                      border: '1px solid #d1d5db',
                      fontSize: 16,
                      outline: 'none',
                      textTransform: 'uppercase',
                    }}
                  />
                  <button
                    type="submit"
                    disabled={aplicandoCupom}
                    style={{
                      background: '#0d2410',
                      color: 'white',
                      border: 'none',
                      borderRadius: 8,
                      padding: '0 16px',
                      fontSize: 12,
                      fontWeight: 800,
                      cursor: 'pointer',
                    }}
                  >
                    {aplicandoCupom ? <Loader2 size={14} className="animate-spin" /> : 'Aplicar'}
                  </button>
                </form>
                {cupomErro && (
                  <p style={{ fontSize: 12, color: '#b91c1c', marginTop: 8, fontWeight: 600 }}>
                    {cupomErro}
                  </p>
                )}
                {cupomAplicado && (
                  <div style={{ fontSize: 12, color: '#15803d', marginTop: 8, fontWeight: 700 }}>
                    <p style={{ margin: 0 }}>
                      ✓ Cupom {cupomAplicado.codigo} aplicado com sucesso!{' '}
                      {cupomAplicado.freteGratis ? '(Frete Grátis Ativado)' : ''}
                    </p>
                    {temDireitoABrinde && (
                      <p style={{ margin: '4px 0 0', fontSize: 11.5, color: brindesProgressivos.length > 0 ? '#15803d' : '#92400e' }}>
                        {brindesProgressivos.length > 0
                          ? `🎁 Brindes adicionados ao carrinho: ${brindesProgressivos.map((b) => `+${b.brindeQuantidade}${b.unidade} ${b.nomeBase}`).join(', ')}.`
                          : '🎁 Adicione 20L ou 20KG do mesmo produto para liberar automaticamente +5L ou +5KG grátis.'}
                      </p>
                    )}
                  </div>
                )}
                  </>
                )}
              </div>
            </div>

            {/* Coluna Direita: Pagamento */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              <div
                style={{
                  background: 'white',
                  borderRadius: 14,
                  border: '1px solid #e7e2d6',
                  padding: 16,
                }}
              >
                <h2
                  style={{
                    fontSize: 15,
                    fontWeight: 900,
                    color: '#0d2410',
                    marginBottom: 16,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                  }}
                >
                  <Lock size={18} color="#15803d" /> Escolha o Pagamento
                </h2>

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 160px), 1fr))',
                    gap: 10,
                    marginBottom: 20,
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setMetodoPagamento('pix')}
                    style={{
                      padding: '12px 14px',
                      borderRadius: 12,
                      border:
                        metodoPagamento === 'pix' ? '2px solid #15803d' : '1px solid #d1d5db',
                      background: metodoPagamento === 'pix' ? '#f0fdf4' : 'white',
                      color: metodoPagamento === 'pix' ? '#15803d' : '#4b5563',
                      fontWeight: 800,
                      fontSize: 13,
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 8,
                    }}
                  >
                    <QrCode size={18} /> Pix (Instantâneo)
                  </button>

                  <button
                    type="button"
                    onClick={() => setMetodoPagamento('cartao')}
                    style={{
                      padding: '12px 14px',
                      borderRadius: 12,
                      border:
                        metodoPagamento === 'cartao' ? '2px solid #15803d' : '1px solid #d1d5db',
                      background: metodoPagamento === 'cartao' ? '#f0fdf4' : 'white',
                      color: metodoPagamento === 'cartao' ? '#15803d' : '#4b5563',
                      fontWeight: 800,
                      fontSize: 13,
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 8,
                    }}
                  >
                    <CreditCard size={18} /> Cartão de Crédito
                  </button>
                </div>

                <form onSubmit={handleFinalizarPedido}>
                  {metodoPagamento === 'pix' ? (
                    <div
                      style={{
                        background: '#f9fafb',
                        border: '1px solid #e5e7eb',
                        padding: 16,
                        borderRadius: 12,
                        marginBottom: 20,
                        fontSize: 12.5,
                        color: '#4b5563',
                        lineHeight: 1.5,
                      }}
                    >
                      ⚡ O QR Code e a chave Pix serão gerados diretamente nesta tela para você pagar
                      em segundos pelo app do seu banco.
                    </div>
                  ) : (
                    <div
                      style={{
                        background: '#f0fdf4',
                        border: '1px solid #bbf7d0',
                        padding: 16,
                        borderRadius: 12,
                        marginBottom: 20,
                        fontSize: 12.5,
                        color: '#166534',
                        lineHeight: 1.5,
                      }}
                    >
                      💳 Ao clicar em finalizar, você será redirecionado para o ambiente 100%
                      seguro do <strong>Mercado Pago</strong> para inserir os dados do cartão e
                      escolher o parcelamento.
                    </div>
                  )}

                  <div
                    style={{
                      borderTop: '1px solid #e5e7eb',
                      paddingTop: 16,
                      marginBottom: 20,
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        fontSize: 13,
                        color: '#6b7280',
                        marginBottom: 6,
                      }}
                    >
                      <span>Subtotal:</span>
                      <span>{fmt(subtotal)}</span>
                    </div>

                    {(valorDesconto > 0 || temDireitoABrinde) && (
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          fontSize: 13,
                          color: '#15803d',
                          fontWeight: 700,
                          marginBottom: 6,
                          gap: 8,
                        }}
                      >
                        <span>Cupom ({cupomAplicado?.codigo}):</span>
                        <span>
                          {valorDesconto > 0
                            ? `- ${fmt(valorDesconto)}`
                            : brindesProgressivos.length > 0
                            ? brindesProgressivos.map((b) => `+${b.brindeQuantidade}${b.unidade} Grátis`).join(', ')
                            : 'Brinde ativo (mín. 20L/20KG)'}
                        </span>
                      </div>
                    )}

                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        fontSize: 13,
                        color: '#6b7280',
                        marginBottom: 12,
                      }}
                    >
                      <span>Frete ({freteSelecionado?.nome || 'A calcular'}):</span>
                      <span>
                        {isFreteSelecionadoGratis ? (
                          <strong style={{ color: '#15803d' }}>
                            Grátis{' '}
                            {cupomAplicado?.freteGratis
                              ? `(Cupom ${cupomAplicado?.codigo})`
                              : `(Promoção ${ufEfetiva.toUpperCase() === 'SP' ? 'SP ' : ''}${fmt(pisoFreteAtual)})`}
                          </strong>
                        ) : subsidioSelecionado && subsidioSelecionado.descontoAplicado > 0 ? (
                          <span style={{ textAlign: 'right' }}>
                            <strong style={{ color: '#15803d' }}>{fmt(valorFrete)}</strong>{' '}
                            <span style={{ fontSize: 11, color: '#15803d', fontWeight: 700 }}>
                              (Desconto BioFlow -{fmt(subsidioSelecionado.descontoAplicado)})
                            </span>
                          </span>
                        ) : valorFrete > 0 ? (
                          fmt(valorFrete)
                        ) : freteSelecionado ? (
                          'Grátis'
                        ) : (
                          'A calcular'
                        )}
                      </span>
                    </div>

                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        fontSize: 17,
                        fontWeight: 900,
                        color: '#0d2410',
                        borderTop: '1px solid #e5e7eb',
                        paddingTop: 12,
                      }}
                    >
                      <span>Total:</span>
                      <span style={{ color: '#15803d' }}>{fmt(total)}</span>
                    </div>
                  </div>

                  {authChecked && !isLogged && (
                    <div
                      style={{
                        background: '#eff6ff',
                        border: '1px solid #bfdbfe',
                        color: '#1e40af',
                        padding: '10px 12px',
                        borderRadius: 10,
                        fontSize: 12,
                        fontWeight: 700,
                        marginBottom: 12,
                        lineHeight: 1.4,
                      }}
                    >
                      Ao clicar em finalizar, você fará um cadastro rápido para acompanhar seu pedido no painel e voltará direto para o pagamento.
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={loadingCheckout}
                    style={{
                      width: '100%',
                      background: '#15803d',
                      color: 'white',
                      border: 'none',
                      borderRadius: 12,
                      padding: '14px',
                      fontSize: 15,
                      fontWeight: 900,
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 8,
                      boxShadow: '0 4px 12px rgba(21, 128, 61, 0.25)',
                    }}
                  >
                    {loadingCheckout ? (
                      <>
                        <Loader2 size={20} className="animate-spin" /> Processando Pagamento...
                      </>
                    ) : (
                      <>
                        Finalizar Pedido com {metodoPagamento === 'pix' ? 'Pix' : 'Cartão'}
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>
          </div>
        )}

        {showAuthModal && (
          <div
            role="dialog"
            aria-modal="true"
            style={{
              position: 'fixed',
              inset: 0,
              background: 'rgba(13, 36, 16, 0.65)',
              backdropFilter: 'blur(4px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: 20,
              zIndex: 1000,
            }}
            onClick={() => setShowAuthModal(false)}
          >
            <div
              style={{
                background: 'white',
                borderRadius: 20,
                border: '1px solid #e7e2d6',
                padding: 28,
                maxWidth: 440,
                width: '100%',
                boxShadow: '0 20px 50px rgba(0, 0, 0, 0.25)',
                textAlign: 'center',
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <div
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 12,
                  background: '#dcfce7',
                  color: '#15803d',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 14px',
                }}
              >
                <Lock size={24} />
              </div>

              <h3 style={{ fontSize: 19, fontWeight: 900, color: '#0d2410', margin: '0 0 8px' }}>
                Identifique-se para concluir o pagamento
              </h3>
              <p style={{ fontSize: 13.5, color: '#4b5563', lineHeight: 1.5, margin: '0 0 20px' }}>
                Seus dados do carrinho e entrega já estão salvos. Crie sua conta ou entre com o Google para abrir o pagamento e acompanhar o pedido no seu painel.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <button
                  type="button"
                  onClick={() => {
                    setShowAuthModal(false);
                    router.push('/cadastro?redirect=' + encodeURIComponent('/carrinho?checkout=auto'));
                  }}
                  style={{
                    width: '100%',
                    background: '#15803d',
                    color: 'white',
                    border: 'none',
                    borderRadius: 12,
                    padding: '13px 16px',
                    fontSize: 14,
                    fontWeight: 800,
                    cursor: 'pointer',
                  }}
                >
                  Criar minha conta (Cadastro rápido)
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setShowAuthModal(false);
                    router.push('/login?redirect=' + encodeURIComponent('/carrinho?checkout=auto'));
                  }}
                  style={{
                    width: '100%',
                    background: 'white',
                    color: '#111827',
                    border: '1.5px solid #d1d5db',
                    borderRadius: 12,
                    padding: '12px 16px',
                    fontSize: 14,
                    fontWeight: 800,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 10,
                  }}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      fill="#4285F4"
                      d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
                    />
                  </svg>
                  Entrar com Google ou já tenho conta
                </button>

                <button
                  type="button"
                  onClick={() => setShowAuthModal(false)}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    color: '#6b7280',
                    fontSize: 12.5,
                    fontWeight: 700,
                    cursor: 'pointer',
                    padding: '6px',
                    marginTop: 4,
                  }}
                >
                  Voltar ao carrinho
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
