// SIRA-02: Türkçe rehberlerin ikinci bölümünden sonra görünen yardım kutusu.
// Hangi rehberin hangi hizmete bağlandığı guideTopics.mjs listesinden gelir. Hizmeti olmayan rehberde kutu çıkmaz.
import { SERVICES, serviceOf } from './guideTopics.mjs';

const GEO = '/hizmetler/geo-generative-engine-optimization';

// Bu yazılar yalnız klinikleri değil, GEO hizmetini arayan herkesi karşılar.
const GEO_GUIDES = new Set([
  '/blog/chatgpt-seo-nedir', '/blog/geo-ile-seo-arasindaki-fark', '/blog/yapay-zeka-gorunurluk-analizi-nasil-yapilir',
  '/blog/chatgpt-markami-neden-tanimiyor', '/blog/ai-sistemleri-klinik-bilgilerini-nereden-alir', '/blog/schema-markup-ai-gorunurlugunu-etkiler-mi',
]);

const ACQUISITION = ['Yurt dışından başvuru akışını birlikte kuralım mı?', 'Ülke seçiminden reklama ve başvuru takibine kadar yapılan işler [uluslararası hasta kazanımı](/uluslararasi-hasta-kazanimi) sayfasında.'];
const DIGITAL = ['Yurt dışı tanıtımınızı birlikte planlayalım mı?', 'Site, arama, reklam ve takibin nasıl birleştiği [sağlık turizmi dijital pazarlama](/saglik-turizmi-dijital-pazarlama) sayfasında.'];
const CRM = ['Başvurularınızı tek yerde toplamak ister misiniz?', 'Kayıt, görev ve takip adımlarını nasıl kurduğumuz [sağlık turizmi CRM yazılımı](/hizmetler/saglik-turizmi-crm-yazilimi) sayfasında.'];

const OFFERS = {
  [GEO]: ['Yapay zekâ markanız hakkında ne söylüyor?', 'Soruları birlikte seçelim, yanıtları kaydedip eksikleri düzeltelim. Kapsam [GEO hizmeti](/hizmetler/geo-generative-engine-optimization) sayfasında.'],
  '/saglik-turizmi-geo': ['Yapay zekâ kliniğiniz hakkında ne söylüyor?', 'Hastanın sorduğu soruları birlikte seçip yanıtları kaydedelim. Kapsam [sağlık turizmi GEO hizmeti](/saglik-turizmi-geo) sayfasında.'],
  '/saglik-turizmi-google-ads': ['Google Ads hesabınıza birlikte bakalım mı?', 'Hesabınız varsa konum, ölçüm ve arama terimlerinden başlarız; yoksa kurulumu planlarız. Kapsam [sağlık turizmi Google Ads yönetimi](/saglik-turizmi-google-ads) sayfasında.'],
  '/saglik-turizmi-meta-reklamlari': ['Instagram ve Facebook reklamınıza birlikte bakalım mı?', 'Metni, hedeflemeyi ve başvuru yolunu gözden geçiririz. Kapsam [sağlık turizmi Meta reklamları](/saglik-turizmi-meta-reklamlari) sayfasında.'],
  '/hizmetler/performans-pazarlama': ['Reklamı bizim yönetmemizi ister misiniz?', 'Hedef ülkenizi ve tedavinizi yazın, hangi kanaldan başlanacağını konuşalım. Kapsam [sağlık turizmi reklam yönetimi](/hizmetler/performans-pazarlama) sayfasında.'],
  '/hizmetler/saglik-turizmi-crm-yazilimi': CRM,
  '/hizmetler/crm-otomasyon': CRM,
  '/uluslararasi-hasta-kazanimi': ACQUISITION,
  '/saglik-turizmi-dijital-pazarlama': DIGITAL,
  '/saglik-turizmi-ajansi': DIGITAL,
  '/doktor-reklam-ajansi': ['Hangi tanıtımın size uygun olduğundan emin değil misiniz?', 'Hekim ve kurum için kurallar farklıdır. Neyi üstlenip neyi önermediğimiz [doktor reklam ajansı](/doktor-reklam-ajansi) sayfasında.'],
  '/doktor-marka-yonetimi': ['Çevrim içi bilgilerinizi birlikte gözden geçirelim mi?', 'Site, profil ve içerik tarafında yaptığımız işler [doktor marka yönetimi](/doktor-marka-yonetimi) sayfasında.'],
};

/** Rehberin yardım kutusu; hizmeti yoksa null. */
export function guideOffer(page) {
  if (!page.guide || page.lang !== 'tr') return null;
  const service = GEO_GUIDES.has(page.path) ? GEO : serviceOf(page.path);
  if (!service || service === '/sozluk') return null;
  const name = SERVICES[service]?.[0];
  const [title, text] = OFFERS[service] ?? ['Bu işi birlikte yapalım mı?', `Hangi işleri üstlendiğimizi ve nasıl çalıştığımızı [${name}](${service}) sayfasında görebilirsiniz.`];
  const message = `Merhaba, sitenizdeki “${page.serviceName}” yazısını okudum. Bilgi almak istiyorum.`;
  return { title, text, whatsapp: `https://wa.me/905363197697?text=${encodeURIComponent(message)}` };
}
