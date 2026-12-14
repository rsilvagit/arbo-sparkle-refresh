export interface AcquisitionSource {
  source: string;
  medium: string;
  campaign: string;
  term: string;
  content: string;
  gclid: string;
  gbraid: string;
  wbraid: string;
  landing_page: string;
  referrer: string;
}

const SOURCE_STORAGE_KEY = 'arbo_acquisition_source';
const REF_STORAGE_KEY = 'arbo_tracking_ref';
const REF_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

let memorySource: AcquisitionSource | null = null;
let memoryRefCode: string | null = null;

function readStorage(key: string): string | null {
  try {
    return window.sessionStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeStorage(key: string, value: string): void {
  try {
    window.sessionStorage.setItem(key, value);
  } catch {
    // Ignore storage errors in restricted browsing modes.
  }
}

function generateRefCode(length = 6): string {
  const bytes = new Uint8Array(length);
  if (window.crypto?.getRandomValues) {
    window.crypto.getRandomValues(bytes);
  } else {
    for (let i = 0; i < length; i++) {
      bytes[i] = Math.floor(Math.random() * 256);
    }
  }
  let code = '';
  for (let i = 0; i < length; i++) {
    code += REF_ALPHABET[bytes[i] % REF_ALPHABET.length];
  }
  return code;
}

export function getOrCreateRefCode(): string {
  if (memoryRefCode) return memoryRefCode;

  const stored = readStorage(REF_STORAGE_KEY);
  if (stored && /^[A-Z0-9]{4,12}$/.test(stored)) {
    memoryRefCode = stored;
    return stored;
  }

  const created = generateRefCode(6);
  memoryRefCode = created;
  writeStorage(REF_STORAGE_KEY, created);
  return created;
}

function inferOrganicOrDirect(referrer: string): { source: string; medium: string } {
  if (!referrer) {
    return { source: 'website', medium: 'direct' };
  }
  try {
    const host = new URL(referrer).hostname.toLowerCase();
    if (!host || host === window.location.hostname.toLowerCase()) {
      return { source: 'website', medium: 'direct' };
    }
    if (host.includes('google.')) return { source: 'google', medium: 'organic' };
    if (host.includes('bing.')) return { source: 'bing', medium: 'organic' };
    if (host.includes('yahoo.')) return { source: 'yahoo', medium: 'organic' };
    if (host.includes('duckduckgo.')) return { source: 'duckduckgo', medium: 'organic' };
    return { source: host.replace(/^www\./, ''), medium: 'referral' };
  } catch {
    return { source: 'website', medium: 'direct' };
  }
}

export function captureAcquisitionSource(): AcquisitionSource {
  const params = new URLSearchParams(window.location.search);
  const existingRaw = readStorage(SOURCE_STORAGE_KEY);
  let existing: Partial<AcquisitionSource> = {};
  if (existingRaw) {
    try {
      existing = JSON.parse(existingRaw) as Partial<AcquisitionSource>;
    } catch {
      existing = {};
    }
  }

  const gclid = params.get('gclid') || existing.gclid || '';
  const gbraid = params.get('gbraid') || existing.gbraid || '';
  const wbraid = params.get('wbraid') || existing.wbraid || '';
  const referrer = existing.referrer || document.referrer || '';
  const fallback = (gclid || gbraid || wbraid)
    ? { source: 'google', medium: 'cpc' }
    : inferOrganicOrDirect(referrer);

  const captured: AcquisitionSource = {
    source: params.get('utm_source') || existing.source || fallback.source,
    medium: params.get('utm_medium') || existing.medium || fallback.medium,
    campaign: params.get('utm_campaign') || existing.campaign || '',
    term: params.get('utm_term') || existing.term || '',
    content: params.get('utm_content') || existing.content || '',
    gclid,
    gbraid,
    wbraid,
    landing_page: existing.landing_page || window.location.href,
    referrer,
  };

  memorySource = captured;
  writeStorage(SOURCE_STORAGE_KEY, JSON.stringify(captured));
  return captured;
}

export function getAcquisitionSource(): AcquisitionSource {
  return memorySource ?? captureAcquisitionSource();
}

export function getServiceSlug(pathname: string = window.location.pathname): string {
  const match = pathname.match(/^\/servicos\/([^/]+)/);
  return match ? match[1] : '';
}

function buildCRMHeaders(): Record<string, string> {
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  const apiKey = (import.meta.env.VITE_CRM_API_KEY as string | undefined)?.trim();
  if (apiKey) {
    headers['X-API-Key'] = apiKey;
  }
  return headers;
}

export function sendTrackingSession(): void {
  const endpoint = import.meta.env.VITE_CRM_SESSION_WEBHOOK_URL as string | undefined;
  if (!endpoint) return;

  const payload = JSON.stringify({
    ref_code: getOrCreateRefCode(),
    service_slug: getServiceSlug(),
    source: getAcquisitionSource(),
  });

  try {
    void fetch(endpoint, {
      method: 'POST',
      headers: buildCRMHeaders(),
      body: payload,
      keepalive: true,
    });
  } catch {
    // Never block user navigation to WhatsApp.
  }
}

export function sendWebsiteLead(leadPayload: Record<string, unknown>): void {
  const endpoint = import.meta.env.VITE_CRM_LEAD_WEBHOOK_URL as string | undefined;
  if (!endpoint) return;

  try {
    void fetch(endpoint, {
      method: 'POST',
      headers: buildCRMHeaders(),
      body: JSON.stringify(leadPayload),
      keepalive: true,
    });
  } catch {
    // Never block user navigation to WhatsApp.
  }
}
