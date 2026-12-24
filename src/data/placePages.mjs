import { MARKET_PAGES } from './placePagesMarkets.mjs';
import { CITY_PAGES } from './placePagesCities.mjs';

/** Kendi metni yazılmış ülke ve şehir sayfaları: { adres: { tr, en } } */
export const PLACE_PAGES = { ...MARKET_PAGES, ...CITY_PAGES };

export const placePage = (slug, isEn = false) => PLACE_PAGES[slug]?.[isEn ? 'en' : 'tr'];

/** Ülke veya şehir kaydındaki ortak başlık, açıklama, giriş ve SSS yerine sayfanın kendi metnini koyar. */
export const withPlacePage = (record, isEn = false) => {
  const page = record && placePage(record.slug, isEn);
  if (!page) return record;
  const { h1, metaDesc, overview, faq } = page;
  return { ...record, h1, metaDesc, overview, faq };
};
