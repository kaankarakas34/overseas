import { MASTER_BRANCHES, type BranchItem } from '../data/masterPlanData';
import { branchPage } from '../data/branchPages.mjs';
import { MASTER_BRANCHES_EN } from './masterPlanData.en';

// Listede İngilizcesi olmayan branşlar. Footer ve diğer listeleri değiştirmemek için MASTER_BRANCHES_EN'e eklenmez;
// bu kayıtlar yokken İngilizce ziyaretçi bu adreslerde saç ekimi metnini görüyordu.
const EXTRA_BRANCHES_EN: BranchItem[] = [
  {
    slug: 'saglik-turizmi-araci-kurulus-pazarlama',
    title: 'Medical Tourism Facilitator Marketing',
    h1: 'Marketing and CRM for Medical Tourism Facilitators',
    seoTitle: 'Medical Tourism Facilitator Marketing and CRM | Overseas',
    metaDesc: 'Website, advertising abroad and CRM for authorised medical tourism facilitators: role, partner facilities, inquiry routing and the Turkish rules.',
    heroBadge: 'Authorised Facilitators',
    overview: 'We help authorised facilitators explain what they do, reach patients abroad and route every inquiry to the right partner facility.',
    faq: [
      { q: 'Can a facilitator show the clinics it works with?', a: 'Yes, for information, if a protocol has been signed. You must state that the facility provides the care and that you are not a health facility yourself.' },
      { q: 'Can we start before we have the authorisation?', a: 'We can plan the website and tracking, but we do not start health tourism advertising before the authorisation is issued.' },
      { q: 'Do you find patients or partner hospitals for us?', a: 'No. We manage your marketing and inquiry tracking. Agreements with facilities and patient coordination stay with you.' },
    ],
  },
];

const findBranchEn = (slug: string) =>
  MASTER_BRANCHES_EN.find((branch) => branch.slug === slug) || EXTRA_BRANCHES_EN.find((branch) => branch.slug === slug);

/** Seçili dildeki branş kaydı. Özgün sayfa metni varsa ortak başlık, giriş ve SSS'nin yerine o geçer. */
export const branchFor = (slug: string, isEn: boolean): BranchItem | undefined => {
  const base = (isEn && findBranchEn(slug)) || MASTER_BRANCHES.find((branch) => branch.slug === slug);
  const page = branchPage(slug, isEn);
  if (!base || !page) return base;
  const { h1, metaDesc, overview, faq } = page;
  return { ...base, h1, metaDesc, overview, faq, highlights: [], keywordsCovered: [] };
};
