const ATTRIBUTION_KEY = 'osteoalsen_attribution_v1';

export interface AnalyticsAttribution {
  landing_path: string;
  source: string;
  medium: string;
  referrer_host?: string;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  utm_term?: string;
}

const safeValue = (value: string | null) => value?.slice(0, 120) || undefined;

export function getOrCreateAttribution(): AnalyticsAttribution | null {
  if (typeof window === 'undefined') return null;
  try {
    const existing = window.sessionStorage.getItem(ATTRIBUTION_KEY);
    if (existing) return JSON.parse(existing) as AnalyticsAttribution;

    const params = new URLSearchParams(window.location.search);
    const utmSource = safeValue(params.get('utm_source'));
    const utmMedium = safeValue(params.get('utm_medium'));
    let referrerHost: string | undefined;
    if (document.referrer) {
      try {
        const referrer = new URL(document.referrer);
        if (referrer.host !== window.location.host) referrerHost = referrer.host.slice(0, 120);
      } catch { /* malformed referrer */ }
    }

    const source = utmSource || (referrerHost?.includes('google.') ? 'google' : referrerHost) || 'direct';
    const medium = utmMedium || (source === 'google' ? 'organic' : referrerHost ? 'referral' : 'direct');
    const attribution: AnalyticsAttribution = {
      landing_path: window.location.pathname,
      source,
      medium,
      referrer_host: referrerHost,
      utm_source: utmSource,
      utm_medium: utmMedium,
      utm_campaign: safeValue(params.get('utm_campaign')),
      utm_content: safeValue(params.get('utm_content')),
      utm_term: safeValue(params.get('utm_term')),
    };
    window.sessionStorage.setItem(ATTRIBUTION_KEY, JSON.stringify(attribution));
    return attribution;
  } catch { return null; }
}

export function attributionQueryString(): string {
  const attribution = getOrCreateAttribution();
  if (!attribution) return '';
  const params = new URLSearchParams({
    ref: `website:${attribution.landing_path}`,
    utm_source: attribution.utm_source || attribution.source,
    utm_medium: attribution.utm_medium || attribution.medium,
  });
  if (attribution.utm_campaign) params.set('utm_campaign', attribution.utm_campaign);
  if (attribution.utm_content) params.set('utm_content', attribution.utm_content);
  if (attribution.utm_term) params.set('utm_term', attribution.utm_term);
  return params.toString();
}
