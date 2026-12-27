declare module 'virtual:content-routes' {
  const routes: Record<string, { kind: 'guide' | 'article'; load: () => Promise<{ default: any }> }>;
  export default routes;
}
declare module 'virtual:article-cards' {
  type Card = Pick<import('./data/seoArticlesData').SeoArticleItem,
    'id' | 'url' | 'category' | 'title' | 'h1' | 'metaDesc' | 'primaryKeyword' | 'funnel' | 'readTime' | 'quickAnswer'>;
  type EnCard = Pick<Card, 'title' | 'h1' | 'metaDesc' | 'quickAnswer' | 'primaryKeyword'>;
  const cards: (Card & { en?: EnCard })[];
  export default cards;
}

declare module 'virtual:place-slugs' {
  const places: { branches: string[]; markets: string[]; cities: string[] };
  export default places;
}
