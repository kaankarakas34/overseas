import { MASTER_BRANCHES, type BranchItem } from '../data/masterPlanData';
import { branchPage } from '../data/branchPages.mjs';
import { MASTER_BRANCHES_EN } from './masterPlanData.en';

// Listede İngilizcesi olmayan branşlar. Footer ve diğer listeleri değiştirmemek için MASTER_BRANCHES_EN'e eklenmez;
// bu kayıtlar yokken İngilizce ziyaretçi bu adreslerde saç ekimi metnini görüyordu.
const EXTRA_BRANCHES_EN: BranchItem[] = [
  {
    slug: 'dermatoloji-reklam-ajansi',
    title: 'Dermatology Advertising Agency',
    h1: 'Digital Marketing for Dermatologists and Skin Clinics',
    seoTitle: 'Dermatology Advertising Agency | Skin Clinic Marketing | Overseas',
    metaDesc: 'Website, search and inquiry tracking for dermatologists and skin clinics, with advertising abroad for facilities that hold a health tourism authorisation.',
    heroBadge: 'Dermatology and Skin Health',
    overview: 'Dermatology patients want to know who will treat them, which device is used and what the treatment involves. We answer those questions clearly before they contact you.',
    highlights: [
      'Physician profiles with verifiable training and specialty',
      'Clear pages on acne, pigmentation and laser treatment',
      'Search campaigns abroad for authorised facilities',
      'Inquiries recorded with their source and language',
    ],
    faq: [{ q: 'How do you handle the rules on dermatology advertising?', a: 'We do not promise results. Medical information is checked by the physician, and paid promotion is aimed abroad only for facilities with a health tourism authorisation.' }],
  },
  {
    slug: 'medikal-estetik-reklam-ajansi',
    title: 'Medical Aesthetics Advertising Agency',
    h1: 'Marketing for Medical Aesthetics Physicians and Clinics',
    seoTitle: 'Medical Aesthetics Advertising Agency | Overseas',
    metaDesc: 'Content, Meta Ads abroad and appointment tracking for medical aesthetics clinics, prepared in line with advertising rules in Türkiye.',
    heroBadge: 'Medical Aesthetics',
    overview: 'People may decide on non-surgical treatments quickly, but they still want to trust the physician. We explain the physician’s approach, the process and the limits of the treatment.',
    highlights: [
      'Short videos in which the physician explains the process',
      'Meta Ads abroad for authorised facilities',
      'WhatsApp appointment and consultation flow',
      'Follow-up reminders for patients who have agreed to be contacted',
    ],
    faq: [{ q: 'How do you support returning patients?', a: 'With check-up reminders and aftercare information recorded in the CRM and sent only to patients who have given permission.' }],
  },
  {
    slug: 'fizik-tedavi-reklam-ajansi',
    title: 'Physical Therapy Advertising Agency',
    h1: 'International Marketing for Physical Therapy and Rehabilitation Centres',
    seoTitle: 'Physical Therapy and Rehabilitation Marketing | Overseas',
    metaDesc: 'Multilingual pages, advertising and inquiry tracking for rehabilitation centres that receive patients from abroad.',
    heroBadge: 'Physical Therapy and Rehabilitation',
    overview: 'Rehabilitation often means a long stay with a companion. Patients compare the team, the equipment, accommodation and the daily programme before they decide.',
    highlights: [
      'Clear information on the team, programme and equipment',
      'Multilingual campaigns for the chosen target countries',
      'Stay and process guides for companions',
      'Inquiry routing to the international patient unit',
    ],
    faq: [{ q: 'What should a rehabilitation page explain first?', a: 'Which conditions the centre treats, how suitability is assessed, how long a programme may last and what a companion needs to plan.' }],
  },
  {
    slug: 'ortopedi-reklam-ajansi',
    title: 'Orthopaedics Advertising Agency',
    h1: 'Digital Marketing for Orthopaedic Surgeons and Joint Health Centres',
    seoTitle: 'Orthopaedics Advertising Agency | Orthopaedic Surgery Marketing | Overseas',
    metaDesc: 'Search advertising abroad, treatment pages and inquiry tracking for orthopaedic centres offering joint, spine and sports surgery.',
    heroBadge: 'Orthopaedic Surgery',
    overview: 'Orthopaedic patients want to understand the operation, the surgeon’s experience and how recovery will work after they return home. We build the page and the follow-up around these questions.',
    highlights: [
      'Search campaigns abroad for authorised facilities',
      'Pages explaining the surgeon, the operation and its risks',
      'Clear information on rehabilitation after surgery',
      'A secure route for sending scans to the medical team',
    ],
    faq: [{ q: 'Should patients send their scans with the first form?', a: 'No. The first form should ask only for what is needed to reply. Scans are requested later, with consent, through a secure channel.' }],
  },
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
