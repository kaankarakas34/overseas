// NAV-09: footer bağlantılarının tek listesi. Footer.tsx ve scripts/prerender.js buradan okur.
// Kural: merkez sayfalar ve öncelikli hizmetler. Branş, ülke ve rehber sayfalarına /sektorler, /ulkeler ve /blog üzerinden gidilir.
// Hizmet adları header'daki adlarla aynıdır (headerNavigation.json). Satır: [yol, Türkçe, İngilizce].

export const FOOTER_GROUPS = [
  {
    title: ['Hizmetler', 'Services'],
    links: [
      ['/hizmetler', 'Tüm Hizmetler', 'All Services'],
      ['/saglik-turizmi-dijital-pazarlama', 'Sağlık Turizmi Dijital Pazarlama', 'Health Tourism Digital Marketing'],
      ['/hizmetler/performans-pazarlama', 'Performans Pazarlama', 'Performance Marketing'],
      ['/hizmetler/uluslararasi-seo-hizmeti', 'Uluslararası SEO', 'International SEO'],
      ['/hizmetler/geo-generative-engine-optimization', 'GEO & AI Görünürlüğü', 'GEO & AI Visibility'],
      ['/hizmetler/web-sitesi-landing-page', 'Web & Landing Page', 'Web & Landing Pages'],
      ['/hizmetler/crm-otomasyon', 'CRM & Otomasyon', 'CRM & Automation'],
      ['/hizmetler/icerik-marka-yonetimi', 'İçerik & Marka', 'Content & Brand'],
    ],
  },
  {
    title: ['Kimlerle Çalışıyoruz', 'Who We Work With'],
    links: [
      ['/sektorler', 'Tüm Branşlar', 'All Specialties'],
      ['/klinik-reklam-ajansi', 'Klinikler', 'Clinics'],
      ['/hastane-reklam-ajansi', 'Hastaneler', 'Hospitals'],
      ['/doktor-reklam-ajansi', 'Doktorlar', 'Doctors'],
      ['/saglik-turizmi-araci-kurulus-pazarlama', 'Aracı Kuruluşlar', 'Facilitators'],
      ['/ulkeler', 'Hedef Ülkeler', 'Target Countries'],
      ['/istanbul-saglik-turizmi-reklam-ajansi', 'İstanbul', 'Istanbul'],
      ['/antalya-saglik-turizmi-reklam-ajansi', 'Antalya', 'Antalya'],
    ],
  },
  {
    title: ['Rehber', 'Guides'],
    links: [
      ['/blog', 'Rehber & Bilgi Merkezi', 'Guides & Knowledge Hub'],
      ['/sozluk', 'Sağlık Turizmi Sözlüğü', 'Health Tourism Glossary'],
      ['/saglik-turizmi-ajansi', 'Sağlık Turizmi Ajansı Seçimi', 'Choosing an Agency'],
      ['/saglik-turizmi-yetki-belgesi', 'Yetki Belgesi', 'Authorisation Certificate'],
      ['/uluslararasi-saglik-turizmi-yonetmeligi', 'Sağlık Turizmi Yönetmeliği', 'Health Tourism Regulation'],
      ['/saglik-turizmi-tesvikleri', 'Devlet Teşvikleri', 'Government Incentives'],
      ['/doktor-reklam-yonetmeligi', 'Doktor Reklam Yönetmeliği', 'Doctor Advertising Regulation'],
    ],
  },
  {
    title: ['Kurumsal', 'Company'],
    links: [
      ['/hakkimizda', 'Hakkımızda', 'About Us'],
      ['/ekibimiz', 'Ekibimiz', 'Our Team'],
      ['/metodoloji', 'Büyüme Metodolojisi', 'Growth Methodology'],
      ['/referanslar', 'Referanslar', 'References'],
      ['/basari-hikayeleri', 'Başarı Hikayeleri', 'Case Studies'],
      ['/iletisim', 'İletişim', 'Contact'],
      ['/teklif-al', 'Teklif Al', 'Request a Proposal'],
    ],
  },
];

export const FOOTER_LEGAL = [
  ['/yayin-ilkeleri', 'Yayın İlkeleri', 'Editorial Policy'],
  ['/yazarlar', 'Yazarlar', 'Authors'],
  ['/kvkk', 'KVKK', 'Data Protection'],
  ['/aydinlatma-metni', 'Aydınlatma Metni', 'Privacy Notice'],
  ['/gizlilik-politikasi', 'Gizlilik Politikası', 'Privacy Policy'],
  ['/cerez-politikasi', 'Çerez Politikası', 'Cookie Policy'],
];
