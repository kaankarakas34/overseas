// Hizmet sayfalarında "bu işi kim yürütüyor" notu (DENETIM-03, 31.12.2026).
// Ölçümü süren D1, D3, D7, D9 ve D12 sayfaları ile ana sayfa listede yoktur; 28.01.2027 kararından sonra eklenebilir.
// Sınır: çalışma modeli aylıktır; fiyat, süre, müşteri adı ve sonuç yazılmaz.

const WORK = {
  service: ['Klinik, hastane ve sağlık turizmi aracı kuruluşlarıyla aylık çalışırız.', 'We work with clinics, hospitals and medical tourism facilitators on a monthly basis.'],
  doctor: ['Hekim, muayenehane ve kliniklerle aylık çalışırız. Metinlerin tıbbi onayı hekimde kalır.', 'We work with doctors, private practices and clinics on a monthly basis. Medical approval of every text stays with the doctor.'],
  branch: ['Klinik ve hastanelerin tanıtım tarafını aylık olarak yürütürüz. Sağlık hizmeti vermeyiz; tedavi kararı hekimindir.', 'We handle marketing for clinics and hospitals on a monthly basis. We do not provide healthcare; treatment decisions belong to the physician.'],
  facilitator: ['Aracı kuruluşların pazarlama ve başvuru takibini aylık olarak yürütürüz. Kendimiz aracı kuruluş değiliz.', 'We handle marketing and enquiry follow-up for facilitators on a monthly basis. We are not a facilitator ourselves.'],
};

const KIND = {
  '/hizmetler/performans-pazarlama': 'service',
  '/hizmetler/uluslararasi-seo-hizmeti': 'service',
  '/hizmetler/web-sitesi-landing-page': 'service',
  '/hizmetler/saglik-turizmi-crm-yazilimi': 'service',
  '/hizmetler/yapay-zeka-otomasyon': 'service',
  '/hizmetler/sosyal-medya-yonetimi': 'service',
  '/hizmetler/icerik-produksiyon': 'service',
  '/saglik-turizmi-landing-page': 'service',
  '/uluslararasi-hasta-kazanimi': 'service',
  '/doktor-reklam-ajansi': 'doctor',
  '/doktor-marka-yonetimi': 'doctor',
  '/doktor-pr-medya-tanitimi': 'doctor',
  '/doktor-web-sitesi-tasarimi': 'doctor',
  '/doktorlar-icin-linkedin-pazarlamasi': 'doctor',
  '/doktorlar-icin-youtube-instagram-icerik-pazarlamasi': 'doctor',
  '/goz-klinigi-reklam-ajansi': 'branch',
  '/tup-bebek-reklam-ajansi': 'branch',
  '/yuz-cerrahisi-reklam-ajansi': 'branch',
  '/saglik-turizmi-araci-kurulus-pazarlama': 'facilitator',
};

export const TEAM_NOTE_PATHS = Object.keys(KIND);

/** Sayfanın notu; listede olmayan sayfada undefined döner. */
export function teamNote(path, lang = 'tr') {
  const kind = KIND[path];
  if (!kind) return undefined;
  const en = lang === 'en';
  return {
    title: en ? 'Who does the work?' : 'Bu işi kim yürütüyor?',
    text: `${en ? 'Overseas Marketing is a medical tourism marketing and advertising agency based in Kağıthane, Istanbul.' : 'Overseas Marketing, İstanbul Kağıthane’de çalışan bir sağlık turizmi dijital pazarlama ve reklam ajansıdır.'} ${WORK[kind][+en]}`,
    team: en ? 'Meet the team' : 'Ekibimizi tanıyın',
    hours: en ? 'Monday to Friday, 09:00–19:00 (Türkiye time)' : 'Hafta içi 09.00–19.00',
  };
}

/** Aynı notun statik HTML'i. */
export function teamNoteHtml(path) {
  const note = teamNote(path);
  return note ? `<section id="kim-yurutuyor"><h2>${note.title}</h2><p>${note.text}</p><p><a href="tel:+905363197697">+90 536 319 76 97</a> · ${note.hours} · <a href="/ekibimiz">${note.team}</a></p></section>` : '';
}
