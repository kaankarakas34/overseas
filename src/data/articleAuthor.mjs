// Rehberlerin yazarı (kullanıcı 30.12.2026'da belirledi). Yalnız yazardır; inceleyen olarak gösterilmez.
// Kimlik, src/data/kaanProfile.mjs içindeki profil sayfasının Person kaydıyla aynıdır.
export const AUTHOR_NAME = 'Kaan Karakaş';
export const AUTHOR_PATHS = { tr: '/ekip/kaan-karakas', en: '/en/kaan-karakas' };

export const articleAuthor = (lang = 'tr') => ({
  '@type': 'Person',
  '@id': `https://www.overseas.marketing${AUTHOR_PATHS.tr}/#person`,
  name: AUTHOR_NAME,
  url: `https://www.overseas.marketing${AUTHOR_PATHS[lang] ?? AUTHOR_PATHS.tr}`,
});
