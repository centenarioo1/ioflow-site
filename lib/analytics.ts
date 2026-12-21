// lib/analytics.ts

export type AnalyticsEventType =
  | 'VISIT'
  | 'PRODUCT_CLICK'
  | 'ADD_TO_CART'
  | 'CALCULATE_SHIPPING'
  | 'BEGIN_CHECKOUT';

// Detecta origem do tráfego e dispositivo na primeira visita da sessão
const getSessionMeta = (): { device: string; source: string } => {
  if (typeof window === 'undefined') return { device: 'desktop', source: 'direto' };

  const cached = sessionStorage.getItem('bioflow_analytics_meta');
  if (cached) {
    try {
      const parsed = JSON.parse(cached);
      if (parsed?.device && parsed?.source) return parsed;
    } catch {}
  }

  const isMobile =
    window.innerWidth < 768 ||
    /Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent || '');
  const device = isMobile ? 'mobile' : 'desktop';

  let source = 'direto';
  try {
    const params = new URLSearchParams(window.location.search);
    const gclid = params.get('gclid');
    const fbclid = params.get('fbclid');
    const utmSource = (params.get('utm_source') || '').trim().toLowerCase();
    const utmMedium = (params.get('utm_medium') || '').trim().toLowerCase();
    const ref = (document.referrer || '').toLowerCase();

    if (
      gclid ||
      (utmSource.includes('google') &&
        (utmMedium.includes('cpc') ||
          utmMedium.includes('ads') ||
          utmMedium.includes('pmax') ||
          utmMedium.includes('shopping')))
    ) {
      source = 'google_ads';
    } else if (
      fbclid ||
      utmSource.includes('instagram') ||
      utmSource.includes('facebook') ||
      utmSource.includes('meta')
    ) {
      source = 'meta_ads';
    } else if (utmSource) {
      source = utmSource.replace(/[^a-z0-9_-]/g, '').slice(0, 20) || 'campanha';
    } else if (ref.includes('google.')) {
      source = 'google_organico';
    } else if (ref.includes('instagram.') || ref.includes('facebook.')) {
      source = 'social_organico';
    } else if (ref.includes('mercadolivre.') || ref.includes('shopee.')) {
      source = 'marketplace';
    }
  } catch {}

  const meta = { device, source };
  try {
    sessionStorage.setItem('bioflow_analytics_meta', JSON.stringify(meta));
  } catch {}
  return meta;
};

// Gera ou recupera o id de sessão do visitante (com metadados compactos)
export const getSessionId = (): string => {
  if (typeof window === 'undefined') return '';
  let sid = sessionStorage.getItem('bioflow_analytics_sid');
  if (!sid) {
    sid = 'sid_' + Math.random().toString(36).substring(2, 9) + '_' + Date.now();
    sessionStorage.setItem('bioflow_analytics_sid', sid);
  }
  const { device, source } = getSessionMeta();
  return `${sid}|${device}|${source}`;
};

// Dispara evento no gtag / dataLayer para Google Ads (Remarketing / Funil)
const pushGtagEvent = (eventName: string, params: Record<string, any>) => {
  if (typeof window === 'undefined') return;
  try {
    const w = window as any;
    w.dataLayer = w.dataLayer || [];
    const gtagFn =
      typeof w.gtag === 'function'
        ? w.gtag
        : function (...args: any[]) {
            w.dataLayer.push(args);
          };
    gtagFn('event', eventName, params);
  } catch {
    // ignora falha de tracking
  }
};

// Envia o evento de rastreamento para a API sem bloquear a interface
export const trackEvent = (
  type: AnalyticsEventType,
  data?: { productId?: string; productName?: string }
) => {
  if (typeof window === 'undefined') return;

  const payload = {
    type,
    productId: data?.productId,
    productName: data?.productName,
    sessionId: getSessionId(),
  };

  if (type === 'PRODUCT_CLICK' && data?.productId) {
    pushGtagEvent('view_item', {
      items: [
        {
          item_id: String(data.productId),
          item_name: String(data.productName || 'Produto BIOFLOW'),
        },
      ],
    });
  } else if (type === 'ADD_TO_CART' && data?.productId) {
    pushGtagEvent('add_to_cart', {
      items: [
        {
          item_id: String(data.productId),
          item_name: String(data.productName || 'Produto BIOFLOW'),
        },
      ],
    });
  }

  try {
    if (navigator.sendBeacon) {
      const blob = new Blob([JSON.stringify(payload)], { type: 'application/json' });
      navigator.sendBeacon('/api/analytics/track', blob);
    } else {
      fetch('/api/analytics/track', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        keepalive: true,
      }).catch(() => {});
    }
  } catch (e) {
    console.warn('Erro ao disparar evento de métricas:', e);
  }
};
