import { useLanguage } from '@/context/LanguageContext';

// Tek kaynak: her resmin gerçek ölçüsü ve resimde görüneni anlatan alt metni.
// Dosyalar: /images/<ad>-1200.webp ve -640.webp. hero_health_tech.jpg yalnız paylaşım (og:image) görselidir.
const IMAGES = {
  hero_health_tech: { w: 1200, h: 670, tr: 'Hekim ve sağlık turizmi ekibi, dijital dünya haritası üzerinde hedef ülkeleri inceliyor', en: 'A doctor and a medical tourism team reviewing target countries on a digital world map' },
  crm_ai_dashboard: { w: 1200, h: 670, tr: 'Ülkelere göre başvuruları, aday hunisini ve kanal dağılımını gösteren örnek sağlık turizmi CRM paneli', en: 'Sample medical tourism CRM dashboard with inquiries by country, lead pipeline and channel attribution' },
  aesthetic_case_visual: { w: 1200, h: 896, tr: 'Estetik klinik ekibi dijital masada tedavi planı üzerinde çalışıyor', en: 'Aesthetic clinic team working on a treatment plan at a digital table' },
  crm_software_dashboard: { w: 1200, h: 670, tr: 'Uluslararası hasta sürecini, konuşma özetlerini ve otomatik takibi gösteren örnek CRM ekranı', en: 'Sample CRM screen with the international patient pipeline, conversation summaries and automated follow-up' },
  international_seo_analytics: { w: 1200, h: 670, tr: 'Ülkelere göre arama sıralaması ve teknik SEO sonuçlarını gösteren örnek SEO paneli', en: 'Sample SEO dashboard with search rankings by country and technical audit results' },
  dental_case_visual: { w: 1200, h: 896, tr: 'Diş hekimi muayenehanede hastaya tablet üzerinden tedavi planını anlatıyor', en: 'Dentist explaining a treatment plan to a patient on a tablet in the clinic' },
  web_landing_page_design: { w: 1200, h: 670, tr: 'Dizüstü bilgisayar ve telefonda açık örnek sağlık turizmi web sitesi tasarımı', en: 'Sample medical tourism website design shown on a laptop and phones' },
  ai_automation_ecosystem: { w: 1200, h: 670, tr: 'Sesli asistan, sohbet botu ve e-posta otomasyonunun CRM’e bağlandığı örnek iş akışı', en: 'Sample workflow connecting a voice agent, chatbots and email automation to a CRM' },
  ai_call_agent_mockup: { w: 1200, h: 896, tr: 'Çok dilli yapay zekâ sesli asistanını ses dalgalarıyla anlatan illüstrasyon', en: 'Illustration of a multilingual AI voice agent with sound waves' },
  geo_ai_search: { w: 1200, h: 670, tr: 'Yapay zekâ aramalarında ülkelere göre görünürlüğü gösteren örnek GEO paneli', en: 'Sample GEO dashboard showing visibility in AI search by country' },
} as const;

export function SiteImage({ name, className = '', sizes = '(max-width: 1023px) 100vw, 640px' }: { name: keyof typeof IMAGES; className?: string; sizes?: string }) {
  const { isEn } = useLanguage();
  const image = IMAGES[name];
  return (
    <img
      src={`/images/${name}-1200.webp`}
      srcSet={`/images/${name}-640.webp 640w, /images/${name}-1200.webp 1200w`}
      sizes={sizes}
      width={image.w}
      height={image.h}
      alt={isEn ? image.en : image.tr}
      loading="lazy"
      decoding="async"
      className={className}
    />
  );
}
