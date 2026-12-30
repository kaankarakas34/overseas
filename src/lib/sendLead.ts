import { leadSource } from './leadSource';

// Sends a form to /api/contact and throws unless the server confirms delivery,
// so no form can show a thank-you for a request that never arrived.
// Every confirmed form is counted once in Analytics here; components must not send generate_lead themselves.
export async function sendLead(payload: Record<string, unknown>, analytics: Record<string, string> = {}): Promise<void> {
  const response = await fetch('/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...payload, source: leadSource() })
  });
  if (!response.ok || (await response.json())?.success !== true) {
    throw new Error('Unconfirmed submission');
  }
  try {
    (window as Window & { gtag?: (...args: unknown[]) => void }).gtag?.('event', 'generate_lead', { form_page: window.location.pathname, ...analytics });
  } catch { /* The accepted request remains successful if analytics fails. */ }
}
