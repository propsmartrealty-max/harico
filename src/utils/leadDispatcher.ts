/**
 * Enterprise Lead Dispatcher Engine
 * Delivers all website enquiry leads via server-side Edge API
 * and simultaneously initiates priority WhatsApp consultation.
 */

export interface LeadPayload {
  name: string;
  phone: string;
  email?: string;
  project?: string;
  requirement?: string;
  interestType?: string;
  timeSlot?: string;
  message?: string;
  sourceUrl?: string;
}

export async function dispatchLead(payload: LeadPayload): Promise<{ success: boolean }> {
  const timestamp = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });
  const source = payload.sourceUrl || window.location.href;

  // 1. Dispatch to internal Cloudflare Edge API endpoint (handles email delivery server-side)
  try {
    fetch('/api/lead', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...payload, sourceUrl: source, timestamp })
    }).catch(() => {});
  } catch (e) {}

  // 3. Dispatch Google Ads Submit Lead Form Conversion
  try {
    if (typeof (window as any).gtag === 'function') {
      (window as any).gtag('event', 'conversion', {
        'send_to': 'AW-17430583486/2oseCKuOodYcEL6xxvdA'
      });
      (window as any).gtag('event', 'generate_lead', {
        send_to: 'AW-17430583486',
        event_category: 'RealEstateLead',
        event_label: payload.project || 'Harico Estates',
        value: 1
      });
    }
  } catch (e) {
    console.warn('[LeadDispatcher] Google Ads conversion dispatch error:', e);
  }

  return { success: true };
}
