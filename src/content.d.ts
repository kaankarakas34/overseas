declare module 'virtual:content-routes' {
  const routes: Record<string, { kind: 'guide' | 'article'; load: () => Promise<{ default: any }> }>;
  export default routes;
}
declare module 'virtual:article-cards' {
  type Card = Pick<import('./data/seoArticlesData').SeoArticleItem,
    'id' | 'url' | 'category' | 'title' | 'h1' | 'metaDesc' | 'primaryKeyword' | 'funnel' | 'readTime' | 'quickAnswer'>;
  const cards: Card[];
  export default cards;
}
