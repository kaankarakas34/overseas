const months = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];

function publicationDay(value) {
  const match = /^(\d{1,2}) (\S+) (\d{4})$/.exec(value ?? '');
  if (!match) return undefined;
  const month = months.indexOf(match[2]) + 1;
  const day = Number(match[1]);
  const lastDay = new Date(Date.UTC(Number(match[3]), month, 0)).getUTCDate();
  if (!month || day < 1 || day > lastDay) return undefined;
  return match[3] + '-' + String(month).padStart(2, '0') + '-' + String(day).padStart(2, '0');
}

export function buildArticleSchema(article) {
  const canonicalUrl = 'https://www.overseas.marketing' + article.url;
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    '@id': `${canonicalUrl}#article`,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': canonicalUrl
    },
    headline: article.h1,
    description: article.metaDesc,
    inLanguage: 'tr-TR',
    author: {
      '@type': 'Organization',
      name: article.author || 'Overseas Marketing Editör Ekibi',
      url: 'https://www.overseas.marketing'
    },
    publisher: {
      '@type': 'Organization',
      name: 'Overseas Marketing',
      url: 'https://www.overseas.marketing',
      logo: {
        '@type': 'ImageObject',
        url: 'https://www.overseas.marketing/logo2/siyah.png'
      }
    },
    datePublished: publicationDay(article.publishedDate),
    keywords: [article.primaryKeyword, ...(article.secondaryKeywords || [])].join(', ')
  };
}
