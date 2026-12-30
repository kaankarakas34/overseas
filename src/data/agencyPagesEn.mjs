// Klinik, hastane ve ajans seçimi sayfalarının İngilizcesi. Bölüm kimlikleri, bağlantılar ve kaynaklar Türkçe sayfayla aynıdır.
// Türkçe metin değişirse burası da değişmelidir. Yalnız İngilizce ziyaretçiye yüklenir (AgencyPagesEn.tsx).

import { CLINIC_AD_PAGE } from './clinicAdAgencyPage.mjs';
import { HEALTH_AD_PAGE } from './healthAdAgencyPage.mjs';
import { HEALTH_SEO_PAGE } from './healthTourismSeoPage.mjs';
import { HOSPITAL_AD_PAGE } from './hospitalAdAgencyPage.mjs';
import { AGENCY_GUIDE_PAGE } from './agencySelectionGuide.mjs';

const EN = { lang: 'en', updated: '2026-12-27', faqTitle: 'Frequently asked questions' };
const PROMOTION_RULE = [
  ['Official Gazette, 12 November 2025, no. 33075: Regulation on Promotion and Information Activities in Health Services (Turkish)', 'https://www.resmigazete.gov.tr/eskiler/2025/11/20251112-2.htm'],
];

export const CLINIC_AD_PAGE_EN = {
  ...CLINIC_AD_PAGE,
  ...EN,
  serviceName: 'Clinic Advertising Agency',
  serviceCategory: 'Clinic digital marketing',
  title: 'Clinic Advertising Agency in Turkey | Digital Marketing | Overseas',
  description: 'Websites, organic search and enquiry tracking for clinics and medical centres in Turkey, plus advertising abroad for clinics with a health tourism authorisation.',
  h1: 'Clinic advertising agency: digital marketing for authorised clinics',
  lede: 'We help outpatient clinics, medical centres and boutique clinics get found online with correct information, and make sure enquiries do not get lost. We use paid advertising only where the rules allow it.',
  answer: {
    title: 'What does a clinic advertising agency do?',
    text: 'A clinic advertising agency looks after the clinic’s website, its visibility on Google, its social media content and its enquiry tracking. Work aimed at patients in Turkey is limited to information, with no paid promotion. For a clinic with a health tourism authorisation certificate, Google and Meta campaigns can also run in target countries. Overseas provides this service from Istanbul.',
  },
  sections: [
    {
      id: 'iki-ayri-is',
      title: 'Why are domestic and international marketing two separate jobs?',
      intro: 'The same clinic speaks to two audiences under different rules. We never mix the two in one account.',
      table: {
        head: ['Topic', 'Patients in Turkey', 'Patients abroad (with the authorisation)'],
        rows: [
          ['Paid advertising', 'Not used; a newly opened facility has an exception for its first month', 'Allowed in languages other than Turkish, without targeting Turkey'],
          ['Website and accounts', 'The clinic’s Turkish website and accounts', 'A separate website or account for audiences abroad'],
          ['Prices and campaigns', 'Not published', 'An authorised facility may announce them'],
          ['Patient reviews', 'Not shared as advertising', 'May be used with the patient’s documented explicit consent'],
          ['Required details', 'Date of last update and how to reach the site editor', 'Also the authorisation certificate and the HealthTürkiye logo'],
        ],
      },
      outro: 'This summary is based on the promotion regulation dated 12 November 2025 and is not legal advice. We compare what each type of organisation may do on our [healthcare advertising agency](/saglik-reklam-ajansi) page.',
    },
    {
      id: 'kapsam',
      title: 'What does our clinic digital marketing service cover?',
      items: [
        ['Clinic website', 'We build a site that keeps treatments, doctors, address and opening hours up to date and reads easily on a phone. Our approach is on the [website design](/hizmetler/web-sitesi-landing-page) page.'],
        ['Organic search', 'We prepare pages that answer what patients search for: symptoms, treatments and locations. We keep your Google Business Profile in line with the website.'],
        ['Social media content', 'We plan content that explains health information in plain language. For patient images, we check consent, date and the closed-comments condition before publishing.'],
        ['Enquiry tracking', 'We bring form, phone and WhatsApp enquiries into one place, so you can see which ones are still waiting for an answer. The set-up is described on our [health tourism CRM](/hizmetler/saglik-turizmi-crm-yazilimi) page.'],
        ['Campaigns abroad', 'Once we have seen your authorisation certificate, we set up campaigns in the target country and language. Details are on the [health tourism ad management](/hizmetler/performans-pazarlama) page.'],
      ],
    },
    {
      id: 'surec',
      title: 'How do we start working together?',
      steps: [
        ['We get to know the clinic', 'We learn your specialties, capacity, licence and authorisation status. We ask who answers enquiries, and in which languages.'],
        ['We map the current situation', 'We list how the site is indexed, which pages are missing and which enquiries went unanswered.'],
        ['We choose the first three tasks', 'We do not start everything at once. Together we pick the three tasks that will help the clinic soonest.'],
        ['We prepare, you approve, we publish', 'Your doctor approves the medical text. Your responsible manager, or someone they authorise, approves publication.'],
        ['We review every month', 'We show which pages bring enquiries and where enquiries are lost, then choose the next task from there.'],
      ],
    },
    {
      id: 'olcum',
      title: 'How are the clinic’s results measured?',
      table: {
        head: ['What we measure', 'Where it is read', 'What it tells you'],
        rows: [
          ['Visibility in search', 'Search Console', 'Which treatment pages people find'],
          ['Contacts started', 'Form, phone and WhatsApp records', 'Which pages bring enquiries'],
          ['First response time', 'CRM record', 'Whether enquiries are left waiting'],
          ['Enquiries that become appointments', 'The clinic’s appointment record', 'Whether enquiries come from the right patients'],
        ],
      },
      outro: 'The last two rows need the clinic to keep records. Patient health information never goes into a marketing report.',
    },
    {
      id: 'sinirlar',
      title: 'What don’t we do?',
      bullets: [
        'We do not run sponsored health ads for patients in Turkey.',
        'We do not send bulk messages or make promotional calls to people who have not given permission.',
        'We do not guarantee patient numbers, rankings or treatment results.',
      ],
    },
  ],
  faq: [
    ['Is clinic marketing the same as clinic advertising?', 'No. Advertising is only the paid part. Clinic marketing also covers the website, the Google listing, informative content and inquiry tracking. For patients in Turkey, these free channels are the ones to use.'], ['Is advertising for a multi-specialty outpatient clinic a separate service?', 'The rules are the same as for any clinic, but the set-up differs a little. Because there are several specialties, we first choose which one to put forward. Each specialty then has its own page, its own doctor and its own person responsible for enquiries.'],
    ['Can a clinic run sponsored posts on Instagram?', 'Not when they target people in Turkey. Newly opened facilities have an exception for their first month. An authorised clinic may publish sponsored content in languages other than Turkish from a separate account aimed abroad, and it must switch off automatic audience targeting.'],
    ['Does appearing on Google Maps count as advertising?', 'The regulation allows a listing in search engines as long as it is free of charge and not meant to push the clinic ahead of others. The details in the profile must also follow the promotion rules.'],
    ['Where should a small clinic start?', 'First, get the address, opening hours, doctors and treatments right on the website and on Google. Then make sure that no enquiry goes unanswered. Until both are done, producing new content is usually too early.'],
    ['We are a dental or hair transplant clinic. Do you have a page for us?', 'Yes. You will find our approach for each on the [dental clinic advertising agency](/dis-klinigi-reklam-ajansi) and [hair transplant advertising agency](/sac-ekimi-reklam-ajansi) pages.'],
    ['Is the service the same for hospitals?', 'The basic rules are the same, but the work is different. A hospital has to manage several specialties, an approval process and language versions together. See our [hospital advertising agency](/hastane-reklam-ajansi) page.'],
  ],
  sourcesTitle: 'Source',
  sources: PROMOTION_RULE,
  related: {
    title: 'Read further',
    text: 'The rules on promotion abroad are in our guide to [health tourism advertising law](/blog/saglik-turizmi-reklam-mevzuati-2026). If your clinic is in Istanbul, see [our work for clinics in Istanbul](/istanbul-saglik-turizmi-reklam-ajansi).',
  },
  cta: {
    title: 'Let’s choose your clinic’s first three tasks together',
    text: 'Just bring your website address, your specialties and, if you have one, your authorisation details.',
    button: 'Plan a strategy call',
  },
};

export const HOSPITAL_AD_PAGE_EN = {
  ...HOSPITAL_AD_PAGE,
  ...EN,
  serviceName: 'Hospital Advertising Agency',
  serviceCategory: 'Hospital digital marketing',
  title: 'Hospital Advertising Agency in Turkey | Digital Marketing | Overseas',
  description: 'For multi-specialty hospitals in Turkey: specialty priorities, hospital SEO and GEO, content approval, enquiry routing and authorised advertising abroad.',
  h1: 'Advertising agency for hospitals and institutional digital growth',
  lede: 'In a hospital, the problem is rarely too little advertising. Dozens of departments share the same website, the same budget and the same approval queue. We put that in order first, then build visibility.',
  answer: {
    title: 'What does a hospital advertising agency do?',
    text: 'A hospital advertising agency sets digital priorities across departments, organises the hospital website and content approval, makes sure enquiries reach the right unit and reports results to management. Communication with patients in Turkey is limited to information. Paid campaigns are set up for audiences abroad, for hospitals that hold a health tourism authorisation certificate.',
  },
  sections: [
    {
      id: 'hastane-farki',
      title: 'Why are hospital marketing and health communication different?',
      intro: 'In a single-specialty centre, two people can make a decision. In a hospital, the same decision passes through several units.',
      table: {
        head: ['Common situation', 'What it leads to', 'What we put in place'],
        rows: [
          ['Every department wants space on the home page', 'The site becomes a list where patients cannot find what they need', 'An order of priority agreed with management'],
          ['Medical text waits weeks for approval', 'Pages go out of date and the update date stands still', 'One approver per department and a written deadline'],
          ['The same treatment is explained on three pages', 'Google cannot tell which one to show', 'One main page for each topic'],
          ['Enquiries land at the main switchboard', 'They reach the right unit late or get lost', 'Routing by department and language'],
          ['Doctors who have left stay on the site', 'Patients get wrong information', 'Regular checks of the doctor list'],
        ],
      },
    },
    {
      id: 'kapsam',
      title: 'Hospital SEO, GEO, advertising and reporting',
      items: [
        ['Hospital SEO', 'We connect department, treatment and doctor pages in one clear structure. We sort out pages that repeat each other or belong to no one.'],
        ['Hospital GEO', 'We make sure the hospital’s name, departments and doctors are described the same way everywhere, and we measure how AI answers describe the institution. The method is on our [health tourism GEO](/saglik-turizmi-geo) page. To start with your own team, see the [hospital SEO and GEO](/blog/hastane-seo-geo-stratejisi) guide.'],
        ['Corporate website', 'We build a structure that holds together as departments, units and languages grow. Details are on the [website design](/hizmetler/web-sitesi-landing-page) page.'],
        ['Social media', 'We gather requests from all departments in one calendar and check the rules on patient images before publishing. See [social media management](/hizmetler/sosyal-medya-yonetimi).'],
        ['Advertising abroad', 'For an authorised hospital, we choose the country, language and specialty and set up campaigns. The full service is on the [health tourism ad management](/hizmetler/performans-pazarlama) page.'],
        ['Enquiry routing', 'We pass requests from abroad to the international patient unit together with their file. For the system behind it, see [health tourism CRM](/hizmetler/saglik-turizmi-crm-yazilimi).'],
      ],
    },
    {
      id: 'kim-karar-verir',
      title: 'Who decides what in a hospital?',
      intro: 'At the start we fill in this table with names from your institution. Nothing does more to stop work stalling halfway.',
      table: {
        head: ['Unit', 'What it decides', 'What it gets from us'],
        rows: [
          ['Management', 'Priority specialty, country and budget', 'Options and a monthly summary'],
          ['Specialist doctor', 'Accuracy of the medical information', 'Text ready for approval'],
          ['Responsible manager and legal', 'Whether publication follows the rules', 'A publication list with the relevant articles'],
          ['International patient unit', 'Languages and capacity it can handle', 'Enquiries routed to it'],
          ['IT', 'Site access and data security', 'A technical task list'],
        ],
      },
    },
    {
      id: 'surec',
      title: 'How does the work proceed?',
      steps: [
        ['We take an inventory', 'We list every department, doctor and language page and separate those that are current, incomplete or repeated.'],
        ['We choose pilot departments', 'We do not start with the whole hospital. We pick one or two departments that have capacity and an approver ready.'],
        ['We test the approval process', 'In the pilot, we run writing, approval and publishing with real content.'],
        ['We extend it to other departments', 'We roll out what works one department at a time, after fixing in the pilot any step that got stuck.'],
        ['We report to management', 'One report shows visibility, enquiries and unanswered requests for each department.'],
      ],
    },
    {
      id: 'sinirlar',
      title: 'What limits do we work within?',
      bullets: [
        'We do not run sponsored health ads for patients in Turkey. We assess separately the first-month information exception for newly opened facilities.',
        'We run promotion abroad in languages other than Turkish, on a separate website or account.',
        'We do not publish accreditation, equipment or capacity details without seeing the document behind them.',
        'We do not guarantee patient numbers, rankings or treatment results.',
      ],
      outro: 'This section is based on the promotion regulation dated 12 November 2025 and is not legal advice. For a comparison by type of organisation, see our [healthcare advertising agency](/saglik-reklam-ajansi) page.',
    },
  ],
  faq: [
    ['Can hospital ads be shown to patients in Turkey?', 'Not as paid ads; within Turkey a hospital may provide information. Newly opened facilities have an exception for their first month. A hospital with a health tourism authorisation certificate may advertise in languages other than Turkish from a separate account aimed abroad.'],
    ['We have our own marketing team. What does an agency add?', 'Knowledge of the institution and approval stay with your team. We take on work that needs specialist skills, such as search, content structure, campaigns abroad and measurement. Who does what is put in writing at the start.'],
    ['Can all departments be promoted at once?', 'Technically yes, but approval time and budget get divided and most departments end up half done. That is why we suggest starting with one or two and extending from there.'],
    ['Does each branch of a hospital group need its own website?', 'Not always. If branches differ in specialties, doctors and address, separate branch pages on one site are usually enough. We decide after reviewing the existing addresses and content.'],
    ['Do you also work on pages for insurers and facilitators?', 'Yes. These organisations look for different things than patients do: capacity, documents, process and a contact person. We prepare a separate corporate information page for them.'],
    ['We are a single-specialty centre. Is this page for us?', 'Our [clinic advertising agency](/klinik-reklam-ajansi) service suits you better. Dental centres can see the [dental clinic advertising agency](/dis-klinigi-reklam-ajansi) page.'],
  ],
  sourcesTitle: 'Source',
  sources: PROMOTION_RULE,
  related: {
    title: 'Read further',
    text: 'The certificate you need to receive patients from abroad is covered in the [health tourism authorisation](/saglik-turizmi-yetki-belgesi) guide, and how to set up the unit in the [international patient department](/blog/uluslararasi-hasta-departmani-nasil-kurulur) guide. For hospitals in Istanbul, we have a separate [advertising plan for the city](/istanbul-saglik-turizmi-reklam-ajansi). If you plan to work with a facilitator, read [how facilitators work with hospitals](/saglik-turizmi/araci-kurumlar) first.',
  },
  cta: {
    title: 'Let’s choose the pilot department together',
    text: 'Just bring your list of departments, your website address and, if you have one, your authorisation details.',
    button: 'Plan a strategy call',
  },
};

export const AGENCY_GUIDE_PAGE_EN = {
  ...AGENCY_GUIDE_PAGE,
  ...EN,
  serviceName: 'Choosing a health tourism agency',
  serviceCategory: 'Guide',
  title: 'What Does a Health Tourism Agency Do? How to Choose | Overseas',
  description: 'The difference between an advertising agency and an authorised facilitator in Turkey, 15 questions to ask, a comparison table and common fee models.',
  h1: 'What does a health tourism agency do, and how do you choose one?',
  lede: 'A selection guide for managers of clinics, hospitals and facilitators. It explains first which kind of agency you need, then how to compare candidates.',
  answer: {
    title: 'Short answer',
    text: '“Health tourism agency” is used for two different jobs. An advertising agency helps a health facility get found abroad and receive enquiries. A facilitator organises the patient’s treatment, accommodation and transport, and needs an authorisation certificate to do so. Start by being clear about which one you want; then ask who owns the accounts, what the reports show and how you can leave the contract.',
  },
  sections: [
    {
      id: 'turler',
      title: 'Types of health tourism agency and what they do',
      intro: 'Two businesses with the same label may do completely different work. To see the difference, look at who they serve.',
      table: {
        head: ['Question', 'Advertising and marketing agency', 'Facilitator'],
        rows: [
          ['Who is the client?', 'A clinic, hospital or facilitator', 'People travelling for treatment and their companions'],
          ['What does it do?', 'Website, search visibility, advertising and enquiry tracking', 'Advice, arrangements with the health facility, accommodation, transport and transfers'],
          ['Is an authorisation certificate required?', 'If it only provides marketing to the organisation, it falls outside the regulation’s definition of a facilitator', 'Yes, the certificate is issued by USHAŞ'],
          ['What does it deliver?', 'Live pages and campaigns, measurement, reports', 'Organisation services for the patient'],
        ],
      },
      outro: 'We explain how facilitators work in [health tourism facilitators](/saglik-turizmi/araci-kurumlar) and the certificate process in the [authorisation certificate](/saglik-turizmi-yetki-belgesi) guide.',
    },
    {
      id: 'hangisi',
      title: 'Which one do you need?',
      items: [
        ['If you get few enquiries', 'The problem is being found. Look for a marketing agency that can manage visibility and advertising in the target country.'],
        ['If enquiries come but patients do not', 'Before increasing advertising, look at response time, language and how quotes are followed up. A team that sets up [CRM and enquiry tracking](/hizmetler/saglik-turizmi-crm-yazilimi) will help more.'],
        ['If you cannot manage the patient’s journey', 'Work with an authorised facilitator for accommodation, transfers and companions.'],
        ['If you do not know which country to start with', 'Get [health tourism consultancy](/saglik-turizmi-danismanlik) first: a study of target country, specialty and capacity. The campaign comes after that.'],
      ],
    },
    {
      id: 'tecrube',
      title: 'How do you verify an agency’s healthcare experience and references?',
      intro: 'A wall of logos is not proof on its own. You can make these four checks in a single meeting.',
      steps: [
        ['Ask what was done', 'Find out exactly what was done for the reference client, and when. Designing a logo does not count as ad management experience.'],
        ['Talk to the reference', 'With the agency’s permission, call the person in charge there. Ask whether reports arrived on time and what happened when something went wrong.'],
        ['Ask where the figure comes from', 'Ask which period, country and budget a result belongs to. If you are shown a screenshot with patient details in it, that is a warning in itself.'],
        ['Have them explain the legal limits', 'Ask them to describe in their own words how promotion within Turkey differs from promotion abroad. If the answer is vague, you carry the risk.'],
      ],
    },
    {
      id: 'kontrol-listesi',
      title: 'Checklist for choosing a health tourism advertising agency: 15 questions',
      intro: 'A recommendation from someone you know is a good start, but your specialty and country may be different. Ask every candidate the same questions and get the answers in writing.',
      items: [
        ['Strategy', '1. Which country and specialty would you start with, and why? 2. When would you advise us not to advertise? 3. What will you deliver in the first 30 days?'],
        ['Team', '4. Who will look after our account every day? 5. Who writes the text in the target language, and who checks it? 6. Which work do you outsource?'],
        ['Accounts and data', '7. In whose name will the ad accounts and domain be? 8. Will we have access to the raw data too? 9. What do we take over if we leave?'],
        ['Regulation', '10. At what stage do you ask for our authorisation certificate? 11. How do you exclude Turkey from campaign targeting? 12. Who approves the medical text before publication?'],
        ['Measurement and contract', '13. How do you separate unsuitable enquiries in the report? 14. What does the fee include, and is ad spend separate? 15. What are the notice period and conditions for leaving the contract?'],
      ],
    },
    {
      id: 'karsilastirma',
      title: 'How do you compare health tourism agencies?',
      intro: 'Compare candidates by the same criteria, not by impression. Give each row 0, 1 or 2 points; if the totals are close, let account ownership decide.',
      table: {
        head: ['Criterion', '0 points', '1 point', '2 points'],
        rows: [
          ['Account ownership', 'Accounts are in the agency’s name', 'They say accounts will be handed over later', 'In your organisation’s name from the start, written in the contract'],
          ['Reporting', 'Only clicks and form numbers', 'Includes cost per enquiry', 'Shows suitable enquiries and appointments separately'],
          ['Knowledge of the rules', 'The subject never comes up', 'A general warning is given', 'Asks for the certificate and shows the approval step'],
          ['Language', 'Machine translation', 'There is a translator', 'Named people write and check in the target language'],
          ['Promises', 'Patient numbers are guaranteed', 'Vague targets are given', 'Assumptions and risks are in writing'],
          ['Leaving', 'Conditions are unclear', 'A long commitment is required', 'Notice period and handover list are clear'],
        ],
      },
    },
    {
      id: 'ucret',
      title: 'Which models are used for agency fees?',
      intro: 'Before putting quotes side by side, make sure they use the same model. The agency’s fee and the ad spend paid to Google or Meta should always be on separate lines.',
      table: {
        head: ['Model', 'When does it fit?', 'What to watch for'],
        rows: [
          ['Fixed monthly fee', 'When the scope is clear and the work is continuous', 'The work included each month should be listed item by item'],
          ['Percentage of ad spend', 'When spend is high and steady', 'Raising the spend also raises the agency’s income; budget approval should stay with you'],
          ['Project fee', 'For one-off work such as a website or a set-up', 'Maintenance after delivery should be agreed separately'],
          ['Fee per enquiry', 'When a suitable enquiry is clearly defined', 'If the definition is loose, the number of low-quality forms grows'],
        ],
      },
      outro: 'A quote that asks for commission per arriving patient may bring marketing close to facilitation. Show such a contract to your legal adviser before you sign.',
    },
    {
      id: 'uyari',
      title: 'Signs that you should end the meeting',
      bullets: [
        'They promise a certain number of patients or first place on Google.',
        'They change the subject when you ask for access to the ad account.',
        'They draw up a campaign calendar abroad without asking for your authorisation certificate.',
        'They offer bought reviews, followers or patient lists.',
        'The quote puts ad spend and the service fee in a single line.',
      ],
    },
    {
      id: 'overseas',
      title: 'Where does Overseas stand in this table?',
      intro: 'We wrote this guide as an agency, so let us be open about our side. Overseas is a [health tourism advertising agency](/) [working in Istanbul](/istanbul-saglik-turizmi-reklam-ajansi). We are not a facilitator: we do not admit patients or sell accommodation and transfers.',
      outro: 'Ad accounts are opened in your organisation’s name, and we do not guarantee patient numbers. See what we do on campaigns under [health tourism ad management](/hizmetler/performans-pazarlama), and how we plan all channels together under [health tourism digital marketing](/saglik-turizmi-dijital-pazarlama). Put the 15 questions above to us too.',
    },
  ],
  faq: [
    ['Which is the best health tourism advertising agency?', 'No ranking holds for everyone, and we do not rank agencies on this page. The right agency for you can show work in your specialty and target country, leaves the accounts with your organisation and puts its limits in writing.'],
    ['Does an advertising agency need a health tourism authorisation certificate?', 'The regulation requires the certificate for health facilities and facilitators. An agency that only provides marketing to the organisation is outside that definition. If it also offers patients organisation, accommodation or transfers, the situation changes. If you are unsure about a contract, get legal advice.'],
    ['Can we work with an advertising agency and a facilitator at the same time?', 'Yes, they do different jobs. From the start, mark in one shared record which side each enquiry came from; otherwise the same patient is counted twice.'],
    ['How can I tell whether a facilitator is authorised?', 'Ask for the authorisation certificate and compare the company name on it with the names in the contract and on the website. The regulation requires the name on the site to match the name on the certificate.'],
    ['How does a health tourism advertising agency differ from a general one?', 'The channels are the same; the rules and the follow-up are different. In healthcare, regulation limits who may advertise, in which language and to which country. Patients also do not buy on the day they fill in a form: they send documents, ask questions and plan travel. Ask the agency how it handles both: who checks the text, and how is an enquiry followed through to the appointment?'],
    ['Should we build our own marketing team or work with an agency?', 'Your own team makes sense if you have advertising, content and measurement work every day and someone to manage it. An agency fits better if the work comes in periods or needs separate skills such as advertising, software and foreign languages. Either way, the person who answers enquiries should be inside the clinic.'],
    ['Are a medical tourism agency and a health tourism agency the same thing?', 'In everyday language they are mostly used to mean the same. What matters is the work, not the name: does it manage promotion, or does it direct patients to the facility? The second requires an authorisation certificate.'],
    ['Why do health tourism agency prices vary so much?', 'Because the quotes do not cover the same work. Our [agency pricing guide](/blog/saglik-turizmi-reklam-ajansi-fiyatlari) shows with an example what a monthly fee should include and how to compare two quotes.'],
    ['How long should the first contract be?', 'There is no single right length. In advertising, a short trial period can give meaningful data, while organic search takes longer. More important than the length is to write down which criterion you will decide by at the end, and how you can leave.'],
  ],
  sourcesTitle: 'Source',
  sources: [
    ['Official Gazette, 26 April 2025: Regulation on International Health Tourism and Tourist Health (Turkish)', 'https://www.resmigazete.gov.tr/eskiler/2025/04/20250426-2.htm'],
  ],
  related: {
    title: 'Read further',
    text: 'The limits on promotion abroad are in [health tourism advertising law](/blog/saglik-turizmi-reklam-mevzuati-2026), and the rules for each type of organisation on the [healthcare advertising agency](/saglik-reklam-ajansi) page. This guide is general information and does not replace legal advice. If you are still deciding what kind of company you need, see [types of health tourism companies](/saglik-turizmi/firmalari); if you want advice rather than advertising, see [how to choose a consultancy](/saglik-turizmi/danismanlik-sirketleri).',
  },
  cta: {
    title: 'Ask us the 15 questions too',
    text: 'Bring your target country, your specialty and any other quotes you already have.',
    button: 'Plan a strategy call',
  },
};

export const HEALTH_AD_PAGE_EN = {
  ...HEALTH_AD_PAGE,
  ...EN,
  serviceName: 'Healthcare Advertising Agency',
  serviceCategory: 'Health communication and advertising',
  title: 'Healthcare Advertising Agency | Doctors, Clinics, Hospitals | Overseas',
  description: 'Istanbul-based Overseas runs digital communication for doctors, clinics and hospitals, keeping information in Turkey apart from advertising abroad.',
  h1: 'Healthcare advertising agency: communication for doctors, clinics and hospitals',
  lede: 'Healthcare cannot be advertised the way other sectors are. We first clarify what your organisation may publish, to whom and in which language, then build communication that fits.',
  answer: {
    title: 'What does a healthcare advertising agency do?',
    text: 'A healthcare advertising agency runs the website, search visibility, content and campaigns of doctors, clinics and hospitals within the rules on health promotion. Work aimed at patients in Turkey is information, not advertising. Only organisations with a health tourism authorisation certificate may run paid campaigns for patients abroad. Overseas is in Istanbul, and its main field is health tourism.',
  },
  sections: [
    {
      id: 'yetki',
      title: 'Which organisation may do what?',
      intro: 'This summary is based on the promotion regulation published in the Official Gazette on 12 November 2025.',
      table: {
        head: ['Your situation', 'What you can do', 'What you cannot do'],
        rows: [
          ['Doctor or dentist, within Turkey', 'Share specialty, title, workplace and health information; appear free of charge in search engines and on social media', 'Sponsored posts, search ads, announcing prices or campaigns'],
          ['Clinic or hospital, within Turkey', 'Publish address, opening hours, specialties, doctors and health information', 'Paid promotion, discounts, prize draws, using patient thanks as advertising'],
          ['Newly opened health facility', 'Sponsored information that follows the rules, for the first month after opening', 'Continuing the same promotion after the month ends'],
          ['Authorised health facility, abroad', 'Sponsored promotion in languages other than Turkish, from a separate website or account', 'Targeting people in Turkey'],
          ['Authorised facilitator, abroad', 'Sponsored promotion of its facilitation service', 'Giving the impression of being a health facility'],
        ],
      },
      outro: 'This table is not legal advice and does not list every condition. Before publication, your legal adviser or responsible manager should check the text. Details for doctors are in the [doctor advertising regulation](/doktor-reklam-yonetmeligi) guide.',
    },
    {
      id: 'hizmetler',
      title: 'Which service fits you?',
      outro: 'If you own a clinic, the [clinic advertising agency](/klinik-reklam-ajansi) page is closer to your needs. If you only want your accounts managed, go to [social media management](/hizmetler/sosyal-medya-yonetimi).',
      items: [
        ['If you are a doctor', 'We work on showing your specialty correctly on Google and in AI answers. The scope is on the [doctor advertising agency](/doktor-reklam-ajansi) page.'],
        ['If you are a hospital', 'We bring department pages, doctor profiles and language versions into one structure. Details are on the [hospital advertising agency](/hastane-reklam-ajansi) page.'],
        ['If you receive patients from abroad', 'With an authorisation certificate, we set up paid campaigns in target countries. This is part of our [health tourism ad management](/hizmetler/performans-pazarlama) service.'],
        ['If you only work within Turkey', 'Instead of advertising, we work on the website, treatment information and organic search. The website side is covered by our [website design](/hizmetler/web-sitesi-landing-page) service.'],
      ],
    },
    {
      id: 'surec',
      title: 'How does health communication work proceed?',
      steps: [
        ['We clarify authorisation and goals', 'We look at the licence, the specialty and any health tourism authorisation certificate. This step shows which channels are open to you.'],
        ['We review what is already published', 'We list prices, campaigns, patient reviews and before-and-after images on your site and accounts, and put anything risky to your legal adviser for a decision.'],
        ['We separate Turkey from abroad', 'For promotion abroad we set up a separate website or account, language and target country. We keep Turkey out of campaign targeting.'],
        ['We prepare and submit for approval', 'We prepare the text and visuals. Your doctor approves the medical information, and the person in charge approves publication.'],
        ['We measure and report', 'We follow separately which pages are viewed, which ones start a contact and how suitable the enquiries are.'],
      ],
    },
    {
      id: 'ajans-secimi',
      title: 'What should you ask when choosing a medical advertising agency?',
      bullets: [
        'How do you keep publications in Turkey apart from those abroad?',
        'Which services would you refuse if we have no authorisation certificate?',
        'In whose name will the ad account, website and measurement data be?',
        'How do you check explicit consent and dates on patient images?',
        'Who gives final approval before publication?',
      ],
      outro: 'Our own answer: accounts are opened in your organisation’s name, we do not set up advertising abroad for organisations without the certificate, and final approval is yours.',
    },
    {
      id: 'sinirlar',
      title: 'What don’t we promise?',
      bullets: [
        'We do not sell ways around the advertising ban; hidden advertising is banned too.',
        'We do not guarantee that you will not be fined. The commission at the provincial health directorate makes that assessment.',
        'We do not promise patient numbers, rankings or treatment results.',
      ],
    },
  ],
  faq: [
    ['Do a healthcare marketing agency and a health communication agency do the same work?', 'Not quite. A health communication agency deals more with what the organisation says: press, corporate text and information. A healthcare marketing agency manages the path to an enquiry: website, search, advertising and follow-up. When you compare quotes, look at the work listed, not the label.'],
    ['Can clinics advertise on Google?', 'They cannot run paid search ads aimed at patients in Turkey, but they may appear in search engines free of charge. Newly opened facilities have an exception for the first month. Facilities with a health tourism authorisation may run sponsored promotion abroad in languages other than Turkish.'],
    ['We have no health tourism authorisation. Can we work with you?', 'Yes, but without paid campaigns abroad. We can work on your website, treatment information, doctor profiles and organic search.'],
    ['Can before-and-after photos be shared on social media?', 'There are conditions: the patient’s explicit consent, the same shooting conditions and a date are required, the image may not be retouched and comments must be closed. Within Turkey these images may not be promoted for a fee. See the [before-and-after photo guide](/blog/doktor-oncesi-sonrasi-fotograf).'],
    ['If the rules are broken, who is responsible: the agency or the organisation?', 'The regulation holds whoever makes and whoever shares unlawful promotion equally responsible. A health facility does not lose its responsibility because someone else shared the image. That is why we never skip final approval.'],
    ['How does this page differ from your health tourism advertising service?', 'This page explains which communication a healthcare organisation may use and which service it needs. The scope of paid campaigns for patients abroad is on the [health tourism ad management](/hizmetler/performans-pazarlama) page.'],
  ],
  sourcesTitle: 'Source',
  sources: PROMOTION_RULE,
  related: {
    title: 'Read further',
    text: 'The rules on promotion abroad are in our guide to [health tourism advertising law](/blog/saglik-turizmi-reklam-mevzuati-2026). We describe competition in the city and our office on the [Istanbul health tourism advertising agency](/istanbul-saglik-turizmi-reklam-ajansi) page. To see which rules are in force, read the [2026 health tourism legislation](/blog/saglik-bakanligi-saglik-turizmi-mevzuati-2026) guide; for patient rights and records, read [health tourism law](/saglik-turizmi-hukuku). If you are collecting quotes, our [agency pricing](/blog/saglik-turizmi-reklam-ajansi-fiyatlari) guide explains how to compare two of them.',
  },
  cta: {
    title: 'Let’s look at which communication is possible for you',
    text: 'Just bring your website address, your type of organisation and, if you have one, your authorisation details.',
    button: 'Plan a strategy call',
  },
};

/** Anahtarlar HealthTourismSeoPage içindeki konu adlarıdır. */
export const HEALTH_SEO_PAGE_EN = {
  ...HEALTH_SEO_PAGE,
  ...EN,
  updated: '2026-12-30',
  serviceName: 'Health Tourism SEO Agency',
  serviceCategory: 'Health tourism SEO',
  title: 'Health Tourism SEO Agency | Clinics and Hospitals | Overseas',
  description: 'Istanbul-based Overseas works on treatment pages, multilingual content and technical SEO so clinics and hospitals can be found on Google in their target countries.',
  h1: 'Health tourism SEO agency: organic search for clinics and hospitals',
  lede: 'A patient abroad searches separately for the treatment, the price, the doctor and the country. We make sure your clinic’s website answers each of these searches in the right language, on the right page.',
  answer: {
    title: 'What is a health tourism SEO service?',
    text: 'Health tourism SEO is the work that helps a clinic or hospital appear in organic results when patients search in its target countries. It covers treatment pages, multilingual site structure, doctor information, technical set-up and enquiry measurement together. Overseas provides this service from Istanbul, as a digital marketing and advertising agency focused on health tourism.',
  },
  sections: [
    {
      id: 'hasta-aramalari',
      title: 'What do patients search for while deciding?',
      intro: 'Focusing on a single keyword is not enough in health tourism. Patients ask different questions as they decide, and each question needs a different page.',
      table: {
        head: ['The patient’s question', 'Example search', 'The page that answers it'],
        rows: [
          ['Is this treatment right for me?', 'who is suitable for all-on-4', 'A treatment guide written with input from a doctor'],
          ['What does it cost and what is included?', 'hair transplant Turkey cost', 'A treatment page that explains what affects the price'],
          ['Who is the doctor?', 'name of the doctor or clinic', 'A doctor profile with training and specialty that can be verified'],
          ['How many days should I stay?', 'Zahnimplantate Türkei Ablauf', 'A schedule for travel, accommodation and check-ups'],
          ['What happens when I get home?', 'aftercare following surgery abroad', 'The follow-up process and contact details'],
        ],
      },
      outro: 'We group keyword research around these questions. We do not open two pages for the same question, because when pages compete it is unclear which one Google will show. The basics of searching in another language are in [what is international SEO](/blog/yurtdisi-seo-nedir).',
    },
    {
      id: 'kapsam',
      title: 'What our clinic SEO work covers',
      outro: 'Examples by specialty: [hair transplant SEO and GEO](/blog/sac-ekimi-seo-ve-geo-stratejisi) and [dental clinic SEO and GEO](/blog/dis-klinigi-seo-ve-geo-stratejisi).',
      items: [
        ['Treatment and specialty pages', 'We bring the process, suitability, risks, recovery and price factors of each treatment together on one page. The clinic’s doctor approves the medical information. You can see our approach to dentistry on the [dental advertising agency](/dis-klinigi-reklam-ajansi) page.'],
        ['Multilingual site structure', 'We set up a separate address for each language and link the versions with hreflang. Instead of translating word for word, we find the phrases patients in that country use. The structure is explained in our [multilingual website guide](/saglik-turizmi/cok-dilli-web-sitesi).'],
        ['Doctor and facility information', 'We make the doctor’s specialty, the facility’s address and its authorisation details clear and consistent across the site. For work on the doctor’s side, see [SEO and GEO for doctors](/doktorlar-icin-seo-ve-geo).'],
        ['Technical set-up', 'We check crawling, indexing, speed and mobile use. If the site is being rebuilt, we prepare the redirect plan for old addresses during [website design](/hizmetler/web-sitesi-landing-page).'],
        ['AI search', 'Answers from ChatGPT and Google’s AI features also rely on content that can be crawled and has a clear source. We measure this separately; details are on the [health tourism GEO](/saglik-turizmi-geo) page.'],
      ],
    },
    {
      id: 'seo-hatalari',
      title: 'Which SEO mistakes should you check on a clinic website?',
      intro: 'Check these eight points before writing new content. You can see most of them yourself with Search Console and a phone.',
      table: {
        head: ['Mistake', 'How to spot it', 'What to do'],
        rows: [
          ['A treatment page is not indexed', 'Inspect the address in Search Console; it says “URL is not on Google”', 'Remove crawl blocks and the noindex tag, and link to the page from the menu or related articles'],
          ['A foreign-language page names the Turkish page as the main address', 'Look at the canonical tag in the page source', 'The canonical tag of each language version points to its own address'],
          ['Language tags are not mutual', 'The English page points to the German one, but the German page does not point back', 'Link all language versions to each other with hreflang'],
          ['Old addresses closed when the site was rebuilt', 'The “Not found (404)” list in Search Console grows', 'Permanently redirect each old address to the new page on the same topic'],
          ['Two pages cover the same treatment', 'Impressions for one search are split between two addresses', 'Merge the pages and redirect the closed address to the one that stays'],
          ['It is unclear who approved the treatment text', 'The page has no doctor’s name, specialty or update date', 'A doctor checks the text; the name and date are added to the page'],
          ['The page opens slowly on a phone', 'Check the mobile result in PageSpeed Insights', 'Reduce large images and remove unnecessary code'],
          ['Form and WhatsApp are not measured', 'Reports do not show which page brings enquiries', 'Record form submissions and WhatsApp clicks as events in Analytics'],
        ],
      },
      outro: 'Start with indexing and redirect problems; improving the text has no effect on search if Google cannot see the page. If the site will be rebuilt, prepare the address plan during [doctor and clinic website design](/doktor-web-sitesi-tasarimi).',
    },
    {
      id: 'surec',
      title: 'How does health tourism SEO consultancy work?',
      steps: [
        ['We measure the current situation', 'We look at Search Console, a crawl of the site and enquiry records. Before work starts, we record which pages are indexed and which searches they appear in.'],
        ['We choose country, language and treatment', 'We set priorities together, based on your capacity, the languages your team speaks and search demand. We do not enter every country at once.'],
        ['We draw up the page plan', 'We write down which page will answer which search. The plan separates pages to merge, update and create.'],
        ['We write, your doctor approves, we publish', 'We prepare the draft. Your doctor checks medical accuracy, and your facility’s responsible person checks it against the promotion rules. No page goes live without approval.'],
        ['We measure and correct', 'We follow impressions, clicks and enquiries page by page. If a page is seen but not clicked, we work on its title; if it is clicked but brings no enquiries, we work on its content.'],
      ],
    },
    {
      id: 'olcum',
      title: 'How are health tourism SEO results measured?',
      intro: 'A ranking alone is not a result. We follow organic traffic through to the qualified enquiry that reaches the clinic.',
      table: {
        head: ['What we measure', 'Where it is read', 'What it shows'],
        rows: [
          ['Indexed pages', 'Search Console', 'Whether Google includes the page in search results'],
          ['Impressions and clicks', 'Search Console, by country and query', 'Which searches you appear in within the target country'],
          ['Form, phone and WhatsApp', 'Analytics and site events', 'Which page starts the contact'],
          ['Qualified enquiries', 'The clinic’s CRM record', 'Whether the enquiry is suitable for the treatment'],
        ],
      },
      outro: 'For the last row, the clinic needs to record the outcome of each enquiry. Without that record we cannot say how SEO affects patient numbers, so we set up the record first.',
    },
    {
      id: 'sinirlar',
      title: 'What do we not promise?',
      bullets: [
        'We do not guarantee first place on Google, a ranking by a certain date or a number of patients. Google decides rankings.',
        'We do not write about medical results the clinic cannot deliver, or produce content that promises a treatment outcome.',
        'We do not multiply copied pages by changing only the country or city name.',
      ],
      outro: 'If you need enquiries quickly, SEO on its own is not the right choice. In that case we start with paid campaigns through our [health tourism ad management](/hizmetler/performans-pazarlama) service and build SEO at the same time.',
    },
  ],
  faq: [
    ['How long does health tourism SEO take to show results?', 'We cannot give a fixed period. The site’s history, competition, number of languages and speed of approval all change it. The effect of technical fixes may be visible before that of new treatment pages. That is why the first report looks at whether pages are indexed and which searches they start to appear in, not at rankings.'],
    ['What affects the price of health tourism SEO?', 'The number of languages and countries, the treatment pages to be written, the technical state of the site and the competition. We therefore do not quote a figure before looking at the site. When you ask for a proposal, get it in writing which pages will be written, who will do the technical work and what will be delivered at the end of each month. If you are choosing between SEO and advertising, we explain [which should come first](/saglik-turizmi-dijital-pazarlama).'],
    ['Is Google optimisation for health tourism the same as SEO?', 'Yes. In everyday use both mean the work done so that a site is found in Google’s unpaid results. Paid results are a separate job, explained on the [health tourism Google Ads](/saglik-turizmi-google-ads) page.'],
    ['What does a clinic SEO service include?', 'A technical check, treatment and doctor pages, content in the target language and a monthly report. Clinics have few pages, so we start with the page for the treatment you most want enquiries for.'],
    ['What is medical SEO?', 'Medical SEO is the work done so that the websites of healthcare facilities and doctors are found in search results. It differs from other sectors because the text must pass a doctor’s approval and the promotion rules. Health tourism SEO is the same work done for patients abroad and in more than one language.'],
    ['Is it enough to translate our Turkish website?', 'Usually not. The words patients use, the topics they ask about and the information they trust change from country to country. A translation can be a good first draft; before publishing, search in that language and edit the text accordingly.'],
    ['How is this different from your international SEO service?', 'This page is for clinics, hospitals and doctors, where patient questions, doctor approval and enquiry tracking are part of the job. For companies in other sectors, our work on target countries and languages is on the [international SEO service](/hizmetler/uluslararasi-seo-hizmeti) page.'],
    ['Do you work with clinics outside Istanbul?', 'Yes. Our team is in Istanbul; meetings and reporting can be handled online. For how we work in the city, see [health tourism advertising agency in Istanbul](/istanbul-saglik-turizmi-reklam-ajansi).'],
  ],
  related: {
    title: 'Read more on this topic',
    text: 'Our article on [the difference between GEO and SEO](/blog/geo-ile-seo-arasindaki-fark) explains where search and AI visibility part ways and which to start with. For multi-specialty organisations we prepared a guide to [hospital SEO and GEO](/blog/hastane-seo-geo-stratejisi). Our [multilingual SEO work](/basari-hikayeleri#global-medical-care) for four European countries is in our success stories.',
  },
  cta: {
    title: 'Let’s look at which searches your website appears in',
    text: 'Bring your website address, your priority treatment and your target country to the meeting. That is all we need.',
    button: 'Plan a strategy meeting',
  },
};

export const AGENCY_PAGES_EN = { seo: HEALTH_SEO_PAGE_EN, ad: HEALTH_AD_PAGE_EN, clinic: CLINIC_AD_PAGE_EN, hospital: HOSPITAL_AD_PAGE_EN, guide: AGENCY_GUIDE_PAGE_EN };
