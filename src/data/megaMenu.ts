import type { ComponentType } from 'react';
import { Globe, Monitor, Sparkles, TrendingUp, Video, Workflow } from 'lucide-react';

// Services mega menu (design A). Adds a description and icon to the links
// headerNavigation.json already lists; it never adds a link to the header.
type Text = { tr: string; en: string };

export const serviceDetails: Record<string, { icon: ComponentType<{ className?: string; 'aria-hidden'?: boolean }>; text: Text }> = {
  '/hizmetler/performans-pazarlama': {
    icon: TrendingUp,
    text: { tr: 'Google Ads ve Meta Ads ile hedef ülkede nitelikli hasta başvurusu.', en: 'Qualified patient enquiries from your target country with Google Ads and Meta Ads.' },
  },
  '/hizmetler/uluslararasi-seo-hizmeti': {
    icon: Globe,
    text: { tr: 'Çok dilli içerik ve teknik SEO ile hedef pazarda organik görünürlük.', en: 'Organic visibility in your target market with multilingual content and technical SEO.' },
  },
  '/hizmetler/geo-generative-engine-optimization': {
    icon: Sparkles,
    text: { tr: 'ChatGPT, Gemini ve AI aramalarında kliniğinizin doğru anlatılması.', en: 'Your clinic described correctly in ChatGPT, Gemini and AI search.' },
  },
  '/hizmetler/web-sitesi-landing-page': {
    icon: Monitor,
    text: { tr: 'Hızlı, çok dilli ve başvuruya odaklı klinik sayfaları.', en: 'Fast, multilingual clinic pages built for enquiries.' },
  },
  '/hizmetler/crm-otomasyon': {
    icon: Workflow,
    text: { tr: 'İlk mesajdan tedaviye kadar hasta takibi ve otomatik iletişim.', en: 'Patient follow-up and automated messaging from first message to treatment.' },
  },
  '/hizmetler/icerik-marka-yonetimi': {
    icon: Video,
    text: { tr: 'Hekim ve klinik markası için video, içerik ve sosyal medya.', en: 'Video, content and social media for doctor and clinic brands.' },
  },
};

export const megaMenuCopy = {
  label: { tr: 'Sağlık turizmi hizmetleri', en: 'Health tourism services' },
  all: { tr: 'Tüm hizmetler', en: 'All services' },
  card: {
    badge: { tr: 'Nereden başlayacağınızı bilmiyor musunuz?', en: 'Not sure where to start?' },
    title: { tr: 'Önce büyüme analizi, sonra doğru hizmet.', en: 'Growth analysis first, then the right service.' },
    steps: [
      { tr: 'Hedef pazar ve branş görüşmesi', en: 'Target market and specialty call' },
      { tr: 'Reklam, SEO ve AI görünürlük kontrolü', en: 'Ads, SEO and AI visibility check' },
      { tr: 'Önceliklendirilmiş büyüme planı', en: 'A prioritised growth plan' },
    ],
  },
};
