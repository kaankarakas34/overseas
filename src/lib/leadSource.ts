// Başvurunun nereden geldiği (TECH-11). Bilgi yalnız sayfa açıkken bellekte durur: çerez, localStorage veya kimlik numarası kullanılmaz.
// main.tsx bu dosyayı ilk açılışta yükler; site içinde gezinirken ilk sayfa değişmez, sayfa yeniden yüklenirse sıfırlanır.
const clean = (value: string | null) => (value ?? '').replace(/[^\p{L}\p{N} ._:/?=&+-]/gu, '').slice(0, 120);

const pagePath = () => {
  const language = new URLSearchParams(window.location.search).get('lang');
  return clean(window.location.pathname + (language ? `?lang=${language}` : ''));
};

const readEntry = () => {
  if (typeof window === 'undefined') return { entryPage: '', referrer: '', campaign: '' };
  const params = new URLSearchParams(window.location.search);
  let host = '';
  try { host = new URL(document.referrer).hostname; } catch { /* Yönlendiren adres yok. */ }
  const campaign = ['utm_source', 'utm_medium', 'utm_campaign'].map(key => clean(params.get(key))).filter(Boolean);
  // Reklam tıklama numarası gönderilmez, yalnız hangi reklamdan geldiği yazılır.
  if (params.has('gclid') || params.has('gbraid') || params.has('wbraid')) campaign.push('Google Ads tıklaması');
  if (params.has('fbclid')) campaign.push('Facebook/Instagram bağlantısı');
  return {
    entryPage: pagePath(),
    referrer: !host ? 'Doğrudan veya bilinmiyor' : host === window.location.hostname ? 'Site içi (sayfa yeniden yüklendi)' : clean(host),
    campaign: campaign.join(' / '),
  };
};

const entry = readEntry();

export const leadSource = () => ({ ...entry, formPage: pagePath() });
