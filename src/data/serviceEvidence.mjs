// GEO-05: ana hizmet sayfalarındaki "Sonucu nasıl ölçüyoruz" kutusu. ServiceDetailPage.tsx, HealthTourismSeoPage.tsx ve scripts/prerender.js okur.
// Her kutu dört soruya cevap verir: veri nereden gelir, neyi göstermez, sorun çıkarsa ne yapılır, dayanak nedir.
// Kaynaklar 27.12.2026'da açılıp okundu. Kaynak yeniden okunmadan CHECKED değiştirilmez. Müşteri rakamı ve sonuç vaadi yazılmaz.

const CHECKED = { tr: '27 Aralık 2026', en: '27 December 2026' };
const g = path => `https://support.google.com/${path}?hl=en`;
const S = {
  terms: [g('google-ads/answer/2472708'), 'Google Ads: arama terimleri raporu', 'Google Ads: search terms report'],
  offline: [g('google-ads/answer/2998031'), 'Google Ads: çevrimdışı dönüşüm aktarma', 'Google Ads: offline conversion imports'],
  models: [g('google-ads/answer/6259715'), 'Google Ads: ilişkilendirme modelleri', 'Google Ads: attribution models'],
  location: [g('google-ads/answer/1722038'), 'Google Ads: konum hedefleme seçenekleri', 'Google Ads: location targeting options'],
  console: [g('webmasters/answer/7576553'), 'Search Console: performans raporu', 'Search Console: performance report'],
  seo: ['https://developers.google.com/search/docs/fundamentals/do-i-need-seo', 'Google Search Central: SEO uzmanı seçimi', 'Google Search Central: do you need an SEO?'],
  hreflang: ['https://developers.google.com/search/docs/specialty/international/localized-versions', 'Google Search Central: dil ve ülke sürümleri', 'Google Search Central: localized versions'],
  ai: ['https://developers.google.com/search/docs/appearance/ai-features', 'Google Search Central: aramadaki yapay zekâ özellikleri', 'Google Search Central: AI features in Search'],
  vitals: ['https://web.dev/articles/vitals', 'web.dev: Web Vitals', 'web.dev: Web Vitals'],
  health: ['https://transparency.meta.com/policies/ad-standards/restricted-goods-services/health-wellness/', 'Meta: sağlık ve zindelik reklam standardı', 'Meta: health and wellness ad standard'],
  law: ['https://www.resmigazete.gov.tr/eskiler/2025/11/20251112-2.htm', 'Resmî Gazete 33075: sağlık hizmetlerinde tanıtım', 'Official Gazette 33075: promotion in health services (in Turkish)'],
};

const EVIDENCE = {
  '/hizmetler/performans-pazarlama': {
    tr: ['Harcama ve tıklama reklam hesabından, görüşme ve tedavi sonucu kliniğin CRM kaydından gelir. İkisini aynı başvuru üzerinde birleştiririz.', 'Hasta birden çok reklam görmüş olabilir. İlişkilendirme modeli payı tahmin eder; hangi reklamın tek başına hastayı getirdiğini kanıtlamaz.', 'Başvuru var ama görüşme yoksa CRM ve yanıt düzenine, tıklama var ama başvuru yoksa açılış sayfasına bakarız.'],
    en: ['Spend and clicks come from the ad account; consultations and treatment results come from the clinic’s CRM. We join the two for each enquiry.', 'A patient may have seen several ads. The attribution model estimates shares; it does not prove that one ad alone brought the patient.', 'If there are enquiries but no consultations, we look at the CRM and replies. If there are clicks but no enquiries, we look at the landing page.'],
    sources: ['offline', 'models'],
  },
  '/saglik-turizmi-google-ads': {
    tr: ['Kişilerin yazdığı aramaları Google Ads arama terimleri raporundan, başvurunun sonucunu CRM’den okuruz.', 'Arama terimleri raporu bütün aramaları listelemez; Google yalnız yeterince çok kişinin kullandığı terimleri gösterir.', 'İlgisiz aramaları negatif kelimeye ekleriz. Yanlış ülkeden başvuru geliyorsa önce konum ayarını kontrol ederiz.'],
    en: ['We read what people typed in the Google Ads search terms report and the outcome of the enquiry in the CRM.', 'The search terms report does not list every search. Google shows only terms used by a significant number of people.', 'Irrelevant searches go on the negative keyword list. If enquiries come from the wrong country, we check the location setting first.'],
    sources: ['terms', 'location', 'offline'],
  },
  '/saglik-turizmi-meta-reklamlari': {
    tr: ['Gösterim ve form sayısı Meta reklam hesabından, ulaşılan ve randevu alan kişi sayısı kliniğin kaydından gelir.', 'Meta’nın saydığı sonuç ile kliniğin saydığı başvuru aynı olmayabilir. Karar verirken klinik kaydını esas alırız.', 'Form çok, ulaşılan kişi azsa form sorularını ve ilk yanıt süresini düzeltiriz. Reklam reddedilirse metni kurala göre yeniden yazarız.'],
    en: ['Impressions and form counts come from the Meta ad account; people reached and appointments come from the clinic’s records.', 'The results Meta counts may differ from the enquiries the clinic counts. We rely on the clinic’s records for decisions.', 'If there are many forms but few people reached, we fix the form questions and the first reply. If an ad is rejected, we rewrite it to fit the rules.'],
    sources: ['health', 'law'],
  },
  '/saglik-turizmi-landing-page': {
    tr: ['Ziyaret, form ve WhatsApp tıklaması site ölçümünden, açılış hızı Core Web Vitals verisinden okunur.', 'Az ziyaretle iki sayfa karşılaştırılmaz; fark rastlantı olabilir. WhatsApp tıklaması mesajın gönderildiğini göstermez.', 'Sayfa yavaşsa önce görselleri, form yarıda bırakılıyorsa alan sayısını ve hata mesajlarını düzeltiriz.'],
    en: ['Visits, forms and WhatsApp clicks come from site analytics, and loading speed from Core Web Vitals data.', 'Two pages cannot be compared on few visits; the difference may be chance. A WhatsApp click does not show that a message was sent.', 'If the page is slow we fix images first. If people abandon the form, we fix the number of fields and the error messages.'],
    sources: ['vitals'],
  },
  '/hizmetler/uluslararasi-seo-hizmeti': {
    tr: ['Her ülkenin gösterim, tıklama ve ortalama konumunu Search Console’da ülke ve sayfa filtresiyle ayrı okuruz.', 'Ortalama konum, sitenizin o aramadaki en üst sonucunun ortalamasıdır; her kullanıcının gördüğü sıra değildir.', 'Yanlış dildeki sayfa çıkıyorsa hreflang bağlantılarını kontrol ederiz. Google karşılıklı olmayan işareti yok sayar.'],
    en: ['We read impressions, clicks and average position for each country separately in Search Console, with country and page filters.', 'Average position is the average for your site’s topmost result; it is not the place every user sees.', 'If the wrong language appears, we check the hreflang links. Google ignores tags that do not point to each other.'],
    sources: ['console', 'hreflang'],
  },
  '/hizmetler/web-sitesi-landing-page': {
    tr: ['Hız için gerçek ziyaretçi verisine bakarız. Google, sayfa açılışlarının %75’inde ana içeriğin 2,5 saniye içinde görünmesini önerir.', 'Hız testindeki tek ölçüm, bütün ziyaretçilerin deneyimi değildir. Hızlı sayfa tek başına başvuru getirmez.', 'Teknik bulguyu iş listesine, başvuruyla ilgili bulguyu CRM ve form düzenine aktarırız.'],
    en: ['For speed we look at data from real visitors. Google recommends that the main content appears within 2.5 seconds for 75% of page loads.', 'A single speed test is not the experience of all visitors, and a fast page does not bring enquiries on its own.', 'Technical findings go on the work list; findings about enquiries go to the CRM and form setup.'],
    sources: ['vitals'],
  },
  '/hizmetler/saglik-turizmi-crm-yazilimi': {
    tr: ['Yanıt süresi, aşama geçişi ve kayıp nedeni CRM kaydından çıkar. Kaynak bilgisi başvuru anında yazılır.', 'Ekip kaydı eksik tutarsa rapor da eksik olur. CRM, hastanın neden vazgeçtiğini sorulmadan bilemez.', 'En çok bekleyen aşamaya sorumlu kişi ve hatırlatma ekleriz. Nitelikli başvuru bilgisi reklam kararına geri döner.'],
    en: ['Reply time, movement between stages and reasons for loss come from the CRM. The source is recorded when the enquiry arrives.', 'If the team keeps incomplete records, the report is incomplete too. A CRM cannot know why a patient gave up unless someone asks.', 'We add an owner and a reminder to the stage with the longest wait. Qualified enquiry data feeds back into ad decisions.'],
    sources: ['offline'],
  },
  '/hizmetler/sosyal-medya-yonetimi': {
    tr: ['Erişim ve kaydetme sayısı platformun kendi panelinden, mesajdan gelen başvuru kliniğin kaydından okunur.', 'Takipçi ve beğeni sayısı hasta sayısını göstermez. Platformlar arasında erişim aynı biçimde hesaplanmaz.', 'Erişim var ama mesaj yoksa profil metnini ve yönlendirmeyi, mesaj var ama görüşme yoksa yanıt düzenini değiştiririz.'],
    en: ['Reach and saves come from each platform’s own dashboard; enquiries by message come from the clinic’s records.', 'Followers and likes do not show the number of patients, and platforms do not calculate reach in the same way.', 'If there is reach but no messages, we change the profile text and links. If there are messages but no consultations, we change how replies are handled.'],
    sources: ['law'],
  },
  '/uluslararasi-hasta-kazanimi': {
    tr: ['Her aşamadaki kişi sayısını kliniğin CRM kaydından okuruz: başvuru, ulaşılan kişi, hekim görüşmesi, teklif, randevu ve tedavi.', 'Bu sayılar yalnız kaydedilen başvuruları gösterir. Bir kliniğin oranı başka kliniğe, ülkeye veya branşa aktarılmaz.', 'Kaybın en çok olduğu aşamayı düzeltiriz: ulaşılamıyorsa yanıt düzenini, teklifte kalıyorsa bilgi ve fiyat anlatımını.'],
    en: ['We read the number of people at each stage from the clinic’s CRM: enquiry, reached, physician consultation, quote, appointment and treatment.', 'These numbers show only recorded enquiries. One clinic’s rate does not carry over to another clinic, country or specialty.', 'We fix the stage with the biggest loss: replies if people cannot be reached, information and pricing if they stop at the quote.'],
    sources: ['offline', 'law'],
  },
  '/saglik-turizmi-seo': {
    tr: ['Görünen sayfayı, sorguyu ve ülkeyi Search Console performans raporundan; başvuruyu site ölçümü ve CRM’den okuruz.', 'Search Console hasta sayısını göstermez. Google’a göre hiç kimse birinci sırayı garanti edemez.', 'Gösterim var ama tıklama yoksa başlık ve açıklamayı, tıklama var ama başvuru yoksa sayfanın cevabını düzeltiriz.'],
    en: ['We read pages, queries and countries in the Search Console performance report, and enquiries in site analytics and the CRM.', 'Search Console does not show patient numbers. According to Google, nobody can guarantee first place.', 'If there are impressions but no clicks, we fix the title and description. If there are clicks but no enquiries, we fix the answer on the page.'],
    sources: ['console', 'seo'],
  },
  '/saglik-turizmi-geo': {
    tr: ['Aynı soru listesini her ölçümde yeniden sorar, anılmayı, bilginin doğruluğunu ve kaynak adresini ayrı kaydederiz. Google’daki yapay zekâ görünümü için Search Console raporuna da bakarız.', 'Yanıtlar güne ve kişiye göre değişir. Ölçüm yalnız sorduğumuz soruları kapsar; görünürlük garantisi vermez.', 'Yanlış bilgi çıkıyorsa bilginin alındığı sayfayı düzeltiriz. Kaynak gösterilmiyorsa sayfanın taranabildiğini ve soruya açık cevap verdiğini kontrol ederiz.'],
    en: ['We ask the same list of questions at every measurement and record mentions, accuracy and source links separately. For Google’s AI features we also read the Search Console report.', 'Answers change by day and by person. The measurement covers only the questions we ask and does not guarantee visibility.', 'If wrong information appears, we fix the page it came from. If the site is not cited, we check that the page can be crawled and answers the question clearly.'],
    sources: ['ai', 'console'],
  },
  '/saglik-turizmi-dijital-pazarlama': {
    tr: ['Reklam hesabı, Search Console, site ölçümü ve CRM kaydını aynı ay için yan yana koyarız.', 'Kanallar birbirini etkiler; bir kanalın payı kesin hesaplanamaz. Gelir satırı, kurum tedavi sonucunu kaydetmezse boş kalır.', 'Bulguyu ilgili işe bağlarız: arama sorunu SEO’ya, pahalı başvuru reklama, geç yanıt CRM düzenine gider.'],
    en: ['We put the ad account, Search Console, site analytics and CRM records for the same month side by side.', 'Channels affect each other, so the share of one channel cannot be calculated exactly. The revenue row stays empty if the organisation does not record treatment results.', 'Each finding goes to the right work: search problems to SEO, expensive enquiries to advertising, late replies to the CRM setup.'],
    sources: ['console', 'offline'],
  },
};

export const EVIDENCE_PATHS = Object.keys(EVIDENCE);

/** Sayfanın kanıt kutusu; kutusu olmayan sayfada undefined döner. */
export function serviceEvidence(path, lang = 'tr') {
  const entry = EVIDENCE[path];
  if (!entry) return undefined;
  const en = lang === 'en';
  const [method, limit, next] = entry[en ? 'en' : 'tr'];
  return {
    title: en ? 'How we measure this work' : 'Bu işin sonucunu nasıl ölçüyoruz?',
    items: [
      [en ? 'Where the data comes from' : 'Veri nereden gelir?', method],
      [en ? 'What it does not show' : 'Neyi göstermez?', limit],
      [en ? 'What we do if there is a problem' : 'Sorun çıkarsa ne yaparız?', next],
    ],
    sourcesTitle: en ? 'Sources' : 'Kaynaklar',
    sources: entry.sources.map(key => [S[key][en ? 2 : 1], S[key][0]]),
    checked: en ? `Sources checked: ${CHECKED.en}` : `Kaynakların kontrol tarihi: ${CHECKED.tr}`,
  };
}

/** Aynı kutunun statik HTML'i. */
export function serviceEvidenceHtml(path) {
  const box = serviceEvidence(path);
  return box ? `<section id="nasil-olculur"><h2>${box.title}</h2>${box.items.map(([title, text]) => `<h3>${title}</h3><p>${text}</p>`).join('')}<p>${box.sourcesTitle}:</p><ul>${box.sources.map(([label, url]) => `<li><a href="${url}" rel="noopener">${label}</a></li>`).join('')}</ul><p>${box.checked}</p></section>` : '';
}
