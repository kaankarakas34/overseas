// Short addresses that open the same page as a main address.
// They stay open for visitors, but the server HTML names the main address as
// canonical, the sitemap leaves them out and internal links use the main address.
// To give one its own ranking, write its own content first, then remove it here.
export const SERVICE_ALIASES = {
  '/saglik-turizmi-performans-pazarlama': '/hizmetler/performans-pazarlama',
  '/saglik-turizmi-web-tasarim': '/hizmetler/web-sitesi-landing-page',
  '/saglik-turizmi-crm': '/hizmetler/saglik-turizmi-crm-yazilimi',
  '/saglik-turizmi-otomasyon': '/hizmetler/yapay-zeka-otomasyon',
  '/saglik-turizminde-yapay-zeka': '/hizmetler/yapay-zeka-otomasyon',
  '/saglik-turizmi-sosyal-medya-yonetimi': '/hizmetler/sosyal-medya-yonetimi',
  '/saglik-turizmi-icerik-pazarlamasi': '/hizmetler/icerik-produksiyon',
  '/kaynaklar': '/blog',
  '/ekip': '/ekibimiz'
};
