// These services already publish at root-level URLs in the static build.
// The matching /hizmetler/ URLs are not production pages.
export const ROOT_CANONICAL_SERVICE_IDS = new Set([
  'saglik-turizmi-dijital-pazarlama',
  'uluslararasi-hasta-kazanimi',
  'saglik-turizmi-google-ads',
  'saglik-turizmi-meta-reklamlari',
  'saglik-turizmi-landing-page',
]);

export const getServicePath = (id: string) =>
  ROOT_CANONICAL_SERVICE_IDS.has(id) ? `/${id}` : `/hizmetler/${id}`;
