// Sends a form to /api/contact and throws unless the server confirms delivery,
// so no form can show a thank-you for a request that never arrived.
export async function sendLead(payload: Record<string, unknown>): Promise<void> {
  const response = await fetch('/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  if (!response.ok || (await response.json())?.success !== true) {
    throw new Error('Unconfirmed submission');
  }
}
