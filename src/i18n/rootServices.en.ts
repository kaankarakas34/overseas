import type { ServiceItem } from '../data/masterPlanData';
import { MASTER_SERVICES_EN } from './masterPlanData.en';

// Kök adresli hizmetlerin İngilizce metinleri. Menü ve footer listelerini değiştirmemek için
// MASTER_SERVICES_EN'e eklenmez; yalnız hizmet sayfası kendi kaydını buradan bulur.
const ROOT_SERVICES_EN: ServiceItem[] = [
  {
    id: 'saglik-turizmi-dijital-pazarlama',
    title: 'Medical Tourism Digital Marketing',
    shortDesc: 'Market selection, advertising, SEO, website and inquiry tracking managed in one plan for clinics, hospitals and facilitators.',
    iconName: 'Globe2',
    category: 'Görünürlük',
    h1: 'Medical Tourism Digital Marketing and Growth Consulting',
    seoTitle: 'Medical Tourism Digital Marketing Agency | Overseas',
    metaDesc: 'Istanbul-based medical tourism marketing consulting: target market selection, advertising, SEO, website and inquiry tracking managed in a single plan.',
    fullDesc: 'We decide with you which country, specialty and channel to start with. Then we connect advertising, search, the website and inquiry tracking to the same plan and run them together. If you only need paid campaigns, our advertising management service is the better fit.',
    highlights: [
      'Country and specialty selection based on your capacity and the languages your team can answer in',
      'A written role and success measure for every channel before it goes live',
      'Advertising, landing page and first reply in the same language',
      'Every inquiry recorded with its source and, if it is lost, the reason',
      'Continue-or-stop criteria agreed before the first campaign',
    ],
    deliverables: [
      'Current state report and market scoring table',
      'Marketing strategy document',
      'Measurement and inquiry tracking setup',
      'Channel launch plan for the first 90 days',
      'Channel comparison report',
    ],
    subChannels: ['Strategy', 'International SEO', 'Paid advertising', 'Website', 'CRM'],
    faq: [
      { q: 'How is this different from advertising management?', a: 'Advertising management covers paid campaigns only. This service plans market selection, the website, organic search, advertising and inquiry tracking together.' },
      { q: 'Should we start with SEO or advertising?', a: 'If you need data soon, a small search campaign in one language is a sensible start. Topics that work there can later become organic pages. If the website is not ready, fix that first.' },
      { q: 'Do you guarantee a number of patients?', a: 'No. We write down the assumptions and the risks. Medical assessment, pricing and patient acceptance remain with the healthcare provider.' },
    ],
  },
  {
    id: 'uluslararasi-hasta-kazanimi',
    title: 'International Patient Acquisition',
    shortDesc: 'The journey from first search to treatment: market choice, trust, multilingual communication and follow-up.',
    iconName: 'HeartHandshake',
    category: 'Dönüşüm',
    h1: 'International Patient Acquisition',
    seoTitle: 'International Patient Acquisition for Clinics | Overseas',
    metaDesc: 'We plan the international patient journey for clinics and hospitals: target market, trust, multilingual communication, first assessment and CRM follow-up.',
    fullDesc: 'International patient acquisition covers the whole path from the first search to the completed treatment. Advertising alone is not enough: the inquiry has to be answered in the right language, assessed by the clinic and followed up until the patient decides.',
    highlights: [
      'The patient journey mapped from the first click to aftercare',
      'Communication prepared in the language of the target country',
      'Clear first-reply and follow-up rules for the team that answers inquiries',
      'Physician, facility and process information that patients can verify',
      'Reporting that follows the inquiry through to the appointment',
    ],
    deliverables: [
      'Patient journey and sales funnel design',
      'Language and localisation guide for the target country',
      'Reply templates and follow-up steps',
      'First assessment form',
      'Inquiry-to-appointment report',
    ],
    subChannels: ['Patient journey', 'Multilingual communication', 'WhatsApp', 'CRM', 'Attribution'],
    faq: [
      { q: 'What is the most common mistake?', a: 'Leaving an inquiry waiting and then answering it with a generic text. A quick reply that addresses the question asked is a better start.' },
      { q: 'Why is a CRM needed?', a: 'Patients may take time to decide. Without a record, nobody can see who is waiting for a reply or an offer.' },
    ],
  },
  {
    id: 'saglik-turizmi-google-ads',
    title: 'Medical Tourism Google Ads Management',
    shortDesc: 'Search campaigns for people who are already looking for a treatment in your target country.',
    iconName: 'Search',
    category: 'Görünürlük',
    h1: 'Google Ads Management for Medical Tourism',
    seoTitle: 'Medical Tourism Google Ads Agency | Overseas',
    metaDesc: 'Multilingual Google Ads search campaigns for authorised clinics and hospitals: search intent, negative keywords, landing pages and conversion tracking.',
    fullDesc: 'Google Ads reaches people who are already searching for a treatment or a clinic. We build campaigns by country, language and search intent, exclude irrelevant searches and connect the campaign to a landing page in the same language.',
    highlights: [
      'Separate keyword structure for each country and language',
      'Negative keywords reviewed against real search terms',
      'Landing pages that match the treatment searched for',
      'Qualified inquiries sent back to Google Ads as conversions where the CRM allows it',
      'Ad text checked against Google healthcare policies before launch',
    ],
    deliverables: [
      'Account and campaign structure',
      'Multilingual ad text and assets',
      'Conversion tracking setup',
      'Search terms report and negative keyword updates',
    ],
    subChannels: ['Google Search', 'Performance Max', 'YouTube', 'Remarketing'],
    faq: [
      { q: 'What does the cost per inquiry depend on?', a: 'Mainly the target country, the treatment and how well the landing page converts. We do not quote a fixed figure before seeing these.' },
      { q: 'Can account suspension be ruled out?', a: 'No agency can promise that. We reduce the risk by checking certification requirements, restricted terms and landing page content before launch.' },
    ],
  },
  {
    id: 'saglik-turizmi-meta-reklamlari',
    title: 'Medical Tourism Meta Ads (Instagram & Facebook)',
    shortDesc: 'Instagram and Facebook campaigns that introduce the clinic to people abroad and start a conversation.',
    iconName: 'TrendingUp',
    category: 'Görünürlük',
    h1: 'Meta Ads for Medical Tourism: Instagram and Facebook',
    seoTitle: 'Medical Tourism Meta Ads Agency | Instagram & Facebook | Overseas',
    metaDesc: 'Instagram and Facebook advertising for authorised clinics: multilingual creative, audience setup, WhatsApp and form flows, and policy checks before launch.',
    fullDesc: 'Meta Ads reaches people who may not be searching yet. We use it to introduce the clinic, the physician and the process in the language of the target country, and then to continue the conversation through a form or WhatsApp.',
    highlights: [
      'Creative prepared for the language and culture of the target country',
      'Patient images used only with documented consent and within the applicable rules',
      'Campaigns that open a WhatsApp conversation or a short form',
      'Reminders for people who have already visited the website',
    ],
    deliverables: [
      'Campaign and audience structure',
      'Regular creative tests',
      'WhatsApp and form connection',
      'Policy check before launch',
    ],
    subChannels: ['Instagram Reels', 'Instagram Stories', 'Facebook Feed', 'Click-to-WhatsApp'],
    faq: [
      { q: 'Why are health ads rejected on Meta?', a: 'Text that refers directly to a person’s health condition and unsuitable images are common reasons. We check both before submitting an ad.' },
    ],
  },
  {
    id: 'saglik-turizmi-landing-page',
    title: 'Medical Tourism Landing Page Design',
    shortDesc: 'A single page, in the visitor’s language, that answers the main questions and makes it easy to get in touch.',
    iconName: 'Layout',
    category: 'Dönüşüm',
    h1: 'Landing Page Design for Medical Tourism',
    seoTitle: 'Medical Tourism Landing Page Design | Overseas',
    metaDesc: 'Mobile-first landing pages for medical tourism campaigns: one treatment, one language, clear process information and measurable contact options.',
    fullDesc: 'A landing page continues the promise made in the ad. We prepare one page for one treatment and one language, covering the process, the physician, the facility and the ways to get in touch, and we measure what visitors do on it.',
    highlights: [
      'One page for one treatment and one target language',
      'Designed for mobile first and tested for speed',
      'Physician and facility information that visitors can verify',
      'Form, phone and WhatsApp contact measured separately',
    ],
    deliverables: [
      'Page structure and copy',
      'Mobile and desktop design',
      'Form and WhatsApp connection',
      'Measurement setup',
    ],
    subChannels: ['Landing page', 'Copywriting', 'Conversion optimisation', 'Measurement'],
    faq: [
      { q: 'Can we send ads to our homepage instead?', a: 'You can, but a homepage speaks to everyone. A visitor who searched for one treatment finds the answer faster on a page written for it.' },
    ],
  },
];

export const findServiceEn = (id: string) =>
  MASTER_SERVICES_EN.find(service => service.id === id) || ROOT_SERVICES_EN.find(service => service.id === id);
