// İngiltere'deki klinikler için yazılan bağımsız sayfalar. Türkçe karşılıkları yoktur; hiçbir Türkçe sayfanın çevirisi değildir.
// Kural kaynakları 31.12.2026'da okundu: ASA/CAP, GDC, Google Ads. GMC ve ICO sayfaları açılmadı; metin onlara dayanmaz.
// Ofis İstanbul'dadır; İngiltere'de ofis, müşteri veya sonuç iddiası yazılmaz.

import { UK_HUB } from './ukSchemas.mjs';

const ASA_POM = ['ASA and CAP: Botulinum toxin products (29 October 2025)', 'https://www.asa.org.uk/advice-online/beauty-and-cosmetics-botulinum-toxin-products.html'];
const ASA_SURGERY = ['ASA and CAP: Cosmetic surgery (26 October 2023)', 'https://www.asa.org.uk/advice-online/cosmetic-surgery.html'];
const ASA_NON_SURGICAL = ['ASA and CAP: Non-surgical cosmetic procedures (1 July 2025)', 'https://www.asa.org.uk/advice-online/cosmetic-interventions-non-surgical-procedures.html'];
const GDC_ADS = ['General Dental Council: Guidance on advertising', 'https://www.gdc-uk.org/standards-guidance/standards-and-guidance/gdc-guidance-for-dental-professionals/guidance-on-advertising'];
const GOOGLE_HEALTH = ['Google Ads: Healthcare and medicines policy', 'https://support.google.com/adspolicy/answer/176031'];
const GOOGLE_PERSONALISED = ['Google Ads: Personalised advertising policy', 'https://support.google.com/adspolicy/answer/143465'];

const COMMON = { lang: 'en', market: 'GB', updated: '2026-12-31', sourcesTitle: 'Rules and guidance we used' };
const DENTAL = '/en/dental-marketing-agency';
const COSMETIC = '/en/cosmetic-surgery-marketing-agency';

export const UK_PAGES = [
  {
    ...COMMON,
    path: UK_HUB,
    serviceName: 'Healthcare marketing for UK private clinics',
    serviceCategory: 'Healthcare marketing',
    title: 'Healthcare Marketing Agency for UK Private Clinics | Overseas',
    description: 'SEO, Google Ads, websites and enquiry tracking for private clinics in the UK, planned around ASA rules and what your front desk can actually answer.',
    h1: 'Healthcare marketing agency for private clinics in the UK',
    lede: 'Self-pay patients compare several clinics before they call one. We help yours get found, answer the questions they are weighing up, and show you which enquiries turned into consultations.',
    answer: {
      title: 'What does a healthcare marketing agency do for a private clinic?',
      text: 'It brings the right patients to your clinic’s website and makes sure their enquiries are answered. In practice that means search visibility, paid search, treatment pages, local listings and enquiry tracking, all kept within the UK advertising rules. Overseas is a specialist healthcare agency based in Istanbul; with UK clinics we work online.',
    },
    sections: [
      {
        id: 'where-to-start',
        title: 'Which problem are you trying to fix?',
        intro: 'Clinics rarely need everything at once. Find the line that sounds like yours; it is usually the right first job.',
        table: {
          head: ['What you are seeing', 'What we check first', 'Likely first job'],
          rows: [
            ['People search for your treatment and find other clinics', 'Whether each treatment has its own page and Google has indexed it', 'Treatment pages and local SEO'],
            ['Google Ads spend goes up, consultations do not', 'Search terms, locations and what counts as a conversion', 'Clean up the account before adding budget'],
            ['Plenty of visits, few enquiries', 'Fees, clinician details, phone layout and form length', 'Rework the pages patients land on'],
            ['Enquiries arrive but nobody can say what happened to them', 'Missed calls, reply times and how the front desk logs contacts', 'Enquiry tracking and follow-up'],
            ['ChatGPT or Google’s AI answers name competitors', 'Whether your services, clinicians and locations are stated clearly and consistently', 'Clear facts on your site and profiles'],
          ],
        },
      },
      {
        id: 'services',
        title: 'What can we take on?',
        items: [
          ['SEO', 'One strong page per treatment and location, written with your clinicians. We cover fees, suitability, risks, recovery and who carries out the procedure, because those are the things patients look for before they book.'],
          ['Local search', 'Your Google Business Profile, opening hours, services and address, kept in step with the website for every site you run.'],
          ['Google Ads', 'Campaigns built around treatment and location searches. We review the actual search terms, exclude NHS, jobs and training queries where they do not fit, and measure booked consultations rather than clicks.'],
          ['Meta ads', 'Campaigns that introduce the clinic and its clinicians. Creative is checked against the advertising rules before it runs.'],
          ['Websites and landing pages', 'Fast pages that work on a phone, with fees and next steps easy to find.'],
          ['CRM and follow-up', 'Calls, forms and WhatsApp messages in one list, so each enquiry has an owner and an outcome.'],
          ['AI search visibility', 'We make the facts about your clinic easy for AI tools to read and check. Nobody can promise that a tool will recommend you, and we do not.'],
        ],
      },
      {
        id: 'rules',
        title: 'Which UK advertising rules affect a clinic’s marketing?',
        intro: 'Rules decide what can be said, so we look at them before writing rather than after an ad is rejected.',
        bullets: [
          'Prescription-only medicines cannot be advertised to the public. That covers botulinum toxin brands, and [the ASA’s advice](https://www.asa.org.uk/advice-online/beauty-and-cosmetics-botulinum-toxin-products.html) treats hashtags and indirect wording as a problem too.',
          'Claims about results need evidence. A before-and-after photo is also a claim: for surgery, you must be able to show that it reflects what patients can generally expect.',
          'Cosmetic procedures must not be made to sound trivial, risk-free or urgent, and the ads must not be aimed at under-18s.',
          'Google treats health as a sensitive interest. Under its [personalised advertising policy](https://support.google.com/adspolicy/answer/143465), you cannot target health campaigns with your own customer lists or past website visitors. Search intent, location and page content have to do the work.',
          'Google also restricts prescription drug terms in ads, keywords and landing pages.',
        ],
        outro: 'Your regulator’s own standards apply on top of these. This is general information, not legal advice; for a borderline ad, CAP’s Copy Advice team is the right place to ask.',
      },
      {
        id: 'measurement',
        title: 'What should you see in a monthly report?',
        intro: 'Traffic on its own tells a clinic owner very little. We would rather report five numbers your front desk recognises.',
        steps: [
          ['Enquiries by treatment', 'Calls, forms and messages, split by the treatment the person asked about.'],
          ['Answered and missed', 'How many were picked up, and how long the others waited.'],
          ['Consultations booked', 'The first figure that says whether marketing is reaching suitable patients.'],
          ['Cost per booked consultation', 'By channel and treatment, so budget can move to where it works.'],
          ['Reasons for not booking', 'Price, distance, suitability or no reply. This often changes the website more than any keyword report.'],
        ],
        outro: 'We ask for counts, not medical records. Patient details stay in your own systems.',
      },
      {
        id: 'working-together',
        title: 'How would we work with your clinic?',
        intro: 'We would work with your team by video call, email and shared documents. Our office is in Istanbul and we do not have one in the UK, so if you need an agency that visits every week, a local one will suit you better.',
        bullets: [
          'We work on a monthly basis and agree the priorities with you at the start of each month.',
          'Your clinicians approve anything medical before it is published.',
          'You see the reasoning behind each job, including the ones we suggest leaving alone.',
          'Our hours are Monday to Friday, 9am to 7pm in Istanbul. That is 6am to 4pm in the UK in winter and 7am to 5pm in summer.',
        ],
      },
    ],
    faqTitle: 'Questions clinic owners ask',
    faq: [
      ['Should a new private clinic start with SEO or Google Ads?', 'If you need enquiries soon, start with a small Google Ads campaign for one or two treatments. Build the treatment pages at the same time, because the ads need them and they are the base for SEO.'],
      ['Can you guarantee a number of patients or a Google position?', 'No. Search results, competition and your own capacity all change the outcome. We agree what will be measured and show you the figures every month.'],
      ['Can we remarket to people who visited a treatment page?', 'Not on Google with your own visitor lists: health is a sensitive category there. We plan around search terms, location and page content instead.'],
      ['Do we need a page for every treatment?', 'You need one for each treatment you want to be found for and can say something useful about. Ten thin pages do less than three that answer a patient’s questions properly.'],
      ['Do you have an office in the UK?', 'No. We are based in Istanbul and meet UK clinics online.'],
    ],
    sources: [ASA_POM, ASA_SURGERY, ASA_NON_SURGICAL, GOOGLE_HEALTH, GOOGLE_PERSONALISED],
    related: {
      title: 'Marketing for your specialty',
      text: 'Dental practices follow GDC advertising guidance as well, which we cover on the [dental marketing](/en/dental-marketing-agency) page. Surgeons and aesthetic clinics will find the rules on photos, offers and wording on the [cosmetic surgery marketing](/en/cosmetic-surgery-marketing-agency) page. You can also read about [Kaan Karakaş](/en/kaan-karakas), who founded the agency.',
    },
    cta: { title: 'Tell us where enquiries are getting stuck', text: 'Send your website and the treatments you want more of. We will tell you what we would look at first.', button: 'Ask for a review' },
  },
  {
    ...COMMON,
    path: DENTAL,
    serviceName: 'Dental marketing for UK practices',
    serviceCategory: 'Dental marketing',
    title: 'Dental Marketing Agency for UK Practices | SEO & Google Ads',
    description: 'Marketing for private and mixed dental practices in the UK: local SEO, Google Ads for implants and Invisalign, and a website that follows GDC guidance.',
    h1: 'Dental marketing agency for UK practices',
    lede: 'Filling the hygiene diary and filling the implant diary are different jobs. We plan each treatment separately, so your budget goes to the chairs you actually need to fill.',
    answer: {
      title: 'What does a dental marketing agency do?',
      text: 'It helps local patients find your practice, choose it and book. For most practices that means a well-kept Google Business Profile, useful treatment pages, Google Ads for higher-value treatments and proper follow-up of calls. Everything published also has to meet the General Dental Council’s guidance on advertising.',
    },
    sections: [
      {
        id: 'treatments',
        title: 'Why does each treatment need its own plan?',
        intro: 'Someone with toothache books today. Someone considering implants may read for weeks. The same advert cannot serve both.',
        table: {
          head: ['Treatment', 'How patients choose', 'What tends to matter most'],
          rows: [
            ['Emergency appointments', 'Nearby, open now, able to see them', 'Google Business Profile, accurate hours, a phone that gets answered'],
            ['Check-ups and hygiene', 'Location, fees, whether you take new patients', 'Local SEO and a clear new-patient page'],
            ['Implants', 'Trust in the dentist, total cost, finance, time involved', 'A detailed treatment page, Google Ads, a planned follow-up call'],
            ['Clear aligners and orthodontics', 'Comparison of options, length of treatment, monthly cost', 'Honest comparison content and an easy first consultation'],
            ['Whitening and cosmetic dentistry', 'Photos, suitability, price', 'Real cases with consent and realistic wording'],
          ],
        },
      },
      {
        id: 'gdc-website',
        title: 'What does the GDC expect on a dental practice website?',
        intro: 'We start with this list because it is quick to check and often incomplete. It comes from the [GDC’s guidance on advertising](https://www.gdc-uk.org/standards-guidance/standards-and-guidance/gdc-guidance-for-dental-professionals/guidance-on-advertising).',
        bullets: [
          'The practice name and the address where treatment is provided.',
          'Contact details, including an email address and phone number.',
          'The GDC’s address and contact details, or a link to its website.',
          'Your complaints procedure, including who patients can go to if they are not satisfied with your reply.',
          'For each dentist and dental care professional named: GDC registration number, qualification and the country it comes from.',
          'The date the site was last updated.',
          'Whether the practice is NHS, mixed or wholly private. This applies to your adverts as well.',
        ],
        outro: 'The site should also match the people and services you have now. A dentist who left last year should not still be on the team page.',
      },
      {
        id: 'wording',
        title: 'Which words can get a dentist into trouble?',
        items: [
          ['“Specialist in implants”', 'Only a dentist on a GDC specialist list may use “specialist” or “specialising in”. Others can say “special interest in”, “experienced in” or “practice limited to”, if that is true.'],
          ['“Orthodontist”', 'The same limit applies to titles such as orthodontist, periodontist and endodontist.'],
          ['“Better than other local dentists”', 'Do not compare the skills or qualifications of your team with those of other dental professionals.'],
          ['“Botox at your dentist”', 'Botulinum toxin is a prescription-only medicine and cannot be advertised to the public, even if you offer it at the practice.'],
          ['An Instagram post for aligners', 'The GDC expects social posts that promote a treatment to say that it may not suit everyone and depends on an assessment. We add that line to the post itself.'],
        ],
      },
      {
        id: 'google-ads',
        title: 'How do we run Google Ads for a dental practice?',
        steps: [
          ['Pick one treatment', 'Usually the one with free chair time and a clinician who wants more of it.'],
          ['Draw a sensible area', 'Patients travel further for implants than for a check-up, so each campaign gets its own radius.'],
          ['Filter the searches', 'NHS dentist, dental nurse jobs, courses and home remedies can use up budget quickly. We decide with you which to exclude.'],
          ['Send people to the right page', 'The advert for implants opens the implants page, with the dentist, the fees and the next step in view.'],
          ['Follow the enquiry', 'We count booked consultations and treatment starts, using totals from your practice software.'],
        ],
      },
      {
        id: 'local-seo',
        title: 'What moves a practice up in local results?',
        intro: 'Google does not publish a recipe, and distance is out of your hands. These are the parts you control.',
        bullets: [
          'A complete Google Business Profile with the correct main category, services and holiday hours.',
          'A page for each main treatment that names the dentist who provides it.',
          'A separate page for each practice if you have more than one, with its own team, parking and access details.',
          'Genuine patient reviews and polite replies that do not reveal anything about treatment.',
        ],
      },
    ],
    faqTitle: 'Questions from dental practices',
    faq: [
      ['Is SEO or Google Ads better for a dental practice?', 'Google Ads suits a treatment you want to fill now, such as implants. Local SEO suits steady demand such as check-ups and emergencies. Many practices need both, but rarely at the same budget.'],
      ['Can we advertise that we are accepting NHS patients?', 'If it is true today, yes. Say clearly whether the practice is NHS, mixed or private, and change the wording as soon as your list closes.'],
      ['Can we use before-and-after photos?', 'Use your own cases, with the patient’s consent, and choose results that are typical. Do not use a photo to suggest an outcome most patients would not get.'],
      ['Do you work with single practices or groups?', 'Either. For a group, we plan each location separately, because the competition and free capacity differ from town to town.'],
      ['Are you based in the UK?', 'No. Our office is in Istanbul, and we would work with your practice online.'],
    ],
    sources: [GDC_ADS, ASA_POM, GOOGLE_HEALTH],
    related: {
      title: 'Read next',
      text: 'If your practice also offers facial aesthetics, check the wording rules on our [cosmetic surgery and aesthetics marketing](/en/cosmetic-surgery-marketing-agency) page. For how we report and work month to month, see [healthcare marketing for UK clinics](/en/healthcare-marketing-agency).',
    },
    cta: { title: 'Which chair would you like to fill first?', text: 'Send us your website and one treatment. We will look at the page, the local results and the GDC list above.', button: 'Ask for a dental review' },
  },
  {
    ...COMMON,
    path: COSMETIC,
    serviceName: 'Cosmetic surgery and aesthetics marketing in the UK',
    serviceCategory: 'Cosmetic surgery marketing',
    title: 'Cosmetic Surgery & Aesthetics Marketing Agency UK | Overseas',
    description: 'Marketing for UK cosmetic surgeons and aesthetic clinics: SEO, ads and patient enquiries, with ASA rules on Botox, photos and offers built in.',
    h1: 'Cosmetic surgery and aesthetics marketing for UK clinics',
    lede: 'You work in one of the most closely watched areas of UK advertising. We plan campaigns that bring in considered enquiries without the wording, offers and photos that draw complaints.',
    answer: {
      title: 'How can a cosmetic clinic advertise in the UK?',
      text: 'A clinic can advertise surgery and many non-surgical treatments, provided claims are backed by evidence and the ad does not trivialise the decision, exploit insecurity or target under-18s. Botox and other prescription-only medicines cannot be advertised to the public. What you can promote is a consultation, for example about lines and wrinkles, without naming the medicine.',
    },
    sections: [
      {
        id: 'ad-check',
        title: 'What does the ASA pick up in cosmetic ads?',
        intro: 'These points come from published ASA and CAP advice. We go through them before an ad, page or post goes live.',
        table: {
          head: ['In the ad', 'The problem', 'A safer route'],
          rows: [
            ['“Botox from £…” or #botox', 'Promotes a prescription-only medicine to the public', 'Promote a consultation for lines and wrinkles, without naming the medicine'],
            ['“Safe”, “easy” or “no downtime”', 'Makes a medical procedure sound trivial', 'Describe recovery and risks in plain terms'],
            ['Black Friday surgery deal', 'Pressures people into a quick decision', 'Publish your normal fees and leave time to think'],
            ['A best-case before-and-after photo', 'Implies that every patient can expect it', 'Show results that are generally achievable and keep the evidence. For prescription-only medicines, avoid these photos altogether'],
            ['“Leading surgeon”', 'Needs evidence of standing at or near the top of the specialty', 'State the surgeon’s registration, training and post'],
            ['“Mummy makeover”', 'A similar ad was ruled against for exploiting insecurity', 'Name the procedures and who they may suit'],
          ],
        },
        outro: 'See the ASA’s advice on [cosmetic surgery](https://www.asa.org.uk/advice-online/cosmetic-surgery.html) and [non-surgical procedures](https://www.asa.org.uk/advice-online/cosmetic-interventions-non-surgical-procedures.html). It is guidance, not a guarantee, and your own regulator’s rules apply too.',
      },
      {
        id: 'botox-website',
        title: 'Where can Botox appear on a clinic website?',
        intro: 'This is the question that catches out most aesthetic clinics, because a price list or menu item can count as promotion.',
        bullets: [
          'Not on the homepage, in logos, testimonials, image text or small print.',
          'Not in sponsored posts, hashtags or the first ad a person sees.',
          'Balanced, factual information can sit deeper in the site, presented as one possible option after a consultation.',
          'A price list may be published, but without product claims or encouragement to choose on price.',
          'Swapping the name for “anti-wrinkle injections” does not solve it if the medicine is still what you are promoting.',
        ],
      },
      {
        id: 'patient-pages',
        title: 'What does a good procedure page include?',
        intro: 'People considering surgery look for reasons to trust you and for reasons to walk away. A page that answers both brings better-prepared consultations.',
        items: [
          ['The surgeon', 'Name, registration, training and where they operate. “Specialist” and “consultant” have specific meanings, so we use them only when they are accurate.'],
          ['Suitability', 'Who the procedure may help, and who should not have it.'],
          ['Risks and recovery', 'Time off work, scars, possible complications and what happens if a revision is needed.'],
          ['Fees', 'What the price includes and what it does not: anaesthetist, hospital, garments, follow-up.'],
          ['The decision', 'How the consultation works and that there is no pressure to book on the day.'],
        ],
      },
      {
        id: 'channels',
        title: 'Which channels suit a cosmetic clinic?',
        items: [
          ['Google search', 'Best for people already comparing surgeons or procedures. We build pages for the procedure, the surgeon and the location, then use ads for the gaps.'],
          ['Instagram and Facebook', 'Useful for showing the clinic, the team and how a consultation works. Each post follows the same rules as a paid ad.'],
          ['Video', 'A surgeon answering one real question often says more than a showreel.'],
          ['Email and phone follow-up', 'For people who asked to hear from you. The aim is to answer what they are unsure about, not to hurry them.'],
        ],
        outro: 'Google classes health as a sensitive category, so we do not build Google campaigns on lists of past website visitors.',
      },
      {
        id: 'overseas-competition',
        title: 'What if patients are comparing you with clinics abroad?',
        intro: 'Many will be. Our agency is based in Istanbul and health tourism is a large part of our work, so we see this comparison from the other side.',
        bullets: [
          'Explain aftercare: who the patient sees, where, and for how long.',
          'Set out the full cost so that it can be compared fairly with a package price.',
          'Avoid criticising other countries or named clinics. Clear facts about your own service are stronger and easier to defend.',
        ],
      },
    ],
    faqTitle: 'Questions from surgeons and aesthetic clinics',
    faq: [
      ['Can I say “anti-wrinkle injections” instead of Botox?', 'Not as a way round the rule. The ASA has treated indirect wording as promotion of a prescription-only medicine. Promoting a consultation for lines and wrinkles is the safer option.'],
      ['Can we run a discount on dermal fillers?', 'Promotions are not banned outright, but they must be responsible and must not push people into booking. We advise against countdowns and one-day deals.'],
      ['Are before-and-after photos allowed for surgery?', 'Yes, if you hold evidence that they show what is generally achievable, and the patient has agreed. They are best avoided for prescription-only medicines.'],
      ['Can we target 16 and 17-year-olds for skin treatments?', 'Ads for cosmetic interventions must not be aimed at under-18s, so we exclude them from targeting and check where the ads appear.'],
      ['Do you also promote clinics in Turkey?', 'Yes, health tourism is a large part of our work. Tell us if you see a conflict with a clinic you compete with, and we will discuss it before starting.'],
    ],
    sources: [ASA_SURGERY, ASA_NON_SURGICAL, ASA_POM, GOOGLE_PERSONALISED],
    related: {
      title: 'Read next',
      text: 'Reporting, working hours and the full list of services are on the [healthcare marketing agency](/en/healthcare-marketing-agency) page. If you also run a dental practice, the [dental marketing](/en/dental-marketing-agency) page covers the GDC’s requirements.',
    },
    cta: { title: 'Have one page or advert checked first', text: 'Send us the link. We will tell you which wording we would change and what we would do to bring in better enquiries.', button: 'Send a page for review' },
  },
];

export const UK_PATHS = UK_PAGES.map(page => page.path);
