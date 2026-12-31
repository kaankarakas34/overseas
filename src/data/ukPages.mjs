// İngiltere'deki klinikler için yazılan bağımsız sayfalar. Türkçe karşılıkları yoktur; hiçbir Türkçe sayfanın çevirisi değildir.
// Kural kaynakları 31.12.2026'da okundu: ASA/CAP, GDC, CMA, HFEA, Google Ads. GMC ve ICO sayfaları açılmadı; metin onlara dayanmaz.
// Ofis İstanbul'dadır; İngiltere'de ofis, müşteri veya sonuç iddiası yazılmaz.

import { UK_COSMETIC, UK_DENTAL, UK_EYE, UK_FERTILITY, UK_HAIR, UK_HUB } from './ukSchemas.mjs';

const ASA_POM = ['ASA and CAP: Botulinum toxin products (29 October 2025)', 'https://www.asa.org.uk/advice-online/beauty-and-cosmetics-botulinum-toxin-products.html'];
const ASA_SURGERY = ['ASA and CAP: Cosmetic surgery (26 October 2023)', 'https://www.asa.org.uk/advice-online/cosmetic-surgery.html'];
const ASA_NON_SURGICAL = ['ASA and CAP: Non-surgical cosmetic procedures (1 July 2025)', 'https://www.asa.org.uk/advice-online/cosmetic-interventions-non-surgical-procedures.html'];
const GDC_ADS = ['General Dental Council: Guidance on advertising', 'https://www.gdc-uk.org/standards-guidance/standards-and-guidance/gdc-guidance-for-dental-professionals/guidance-on-advertising'];
const GOOGLE_HEALTH = ['Google Ads: Healthcare and medicines policy', 'https://support.google.com/adspolicy/answer/176031'];
const GOOGLE_PERSONALISED = ['Google Ads: Personalised advertising policy', 'https://support.google.com/adspolicy/answer/143465'];
const ASA_HAIR = ['ASA and CAP: Hair loss (5 October 2026)', 'https://www.asa.org.uk/advice-online/hair-hair-loss.html'];
const ASA_HAIR_RULING = ['ASA ruling: Get DHI Hair Clinic (2023)', 'https://www.asa.org.uk/rulings/get-dhi-hair-clinic-a23-1199875-getdhi.html'];
const ASA_LASER = ['ASA and CAP: Laser eye surgery (20 January 2025)', 'https://www.asa.org.uk/advice-online/eyes-laser-eye-surgery.html'];
const ASA_EYE_WEEK = ['CAP News: National Eye Health Week (19 September 2024)', 'https://www.asa.org.uk/news/become-a-compliance-visionary-for-national-eye-health-week.html'];
const CAP_FERTILITY = ['CAP News: Four fertility advertising dos and don’ts (26 November 2026)', 'https://www.asa.org.uk/news/from-claims-to-conception-four-fertility-advertising-dos-and-don-ts.html'];
const CMA_FERTILITY = ['Competition and Markets Authority: Fertility treatment, a guide for clinics (10 June 2021)', 'https://www.gov.uk/government/publications/fertility-treatment-a-guide-for-clinics'];
const HFEA_ADDONS = ['HFEA: Treatment add-ons (last reviewed 28 September 2026)', 'https://www.hfea.gov.uk/treatments/treatment-add-ons/'];
const ASA_EGG_DONORS = ['ASA ruling: Manchester Fertility Services Ltd', 'https://www.asa.org.uk/rulings/manchester-fertility-services-ltd-a25-1317550-manchester-fertility-services-ltd.html'];
const GOOGLE_SENSITIVE = ['Google Ads: Health in personalised advertising', 'https://support.google.com/adspolicy/answer/16701855'];

const COMMON = { lang: 'en', market: 'GB', updated: '2026-12-31', sourcesTitle: 'Rules and guidance we used' };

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
      text: 'Dental practices follow GDC advertising guidance as well, which we cover on the [dental marketing](/en/dental-marketing-agency) page. Surgeons and aesthetic clinics will find the rules on photos, offers and wording on the [cosmetic surgery marketing](/en/cosmetic-surgery-marketing-agency) page. We also have separate pages for [hair transplant clinics](/en/hair-transplant-marketing-agency), [eye clinics](/en/eye-clinic-marketing-agency) and [fertility clinics](/en/fertility-clinic-marketing-agency). You can also read about [Kaan Karakaş](/en/kaan-karakas), who founded the agency.',
    },
    cta: { title: 'Tell us where enquiries are getting stuck', text: 'Send your website and the treatments you want more of. We will tell you what we would look at first.', button: 'Ask for a review' },
  },
  {
    ...COMMON,
    path: UK_DENTAL,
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
    path: UK_COSMETIC,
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
      text: 'Reporting, working hours and the full list of services are on the [healthcare marketing agency](/en/healthcare-marketing-agency) page. If you also run a dental practice, the [dental marketing](/en/dental-marketing-agency) page covers the GDC’s requirements, and [hair transplant marketing](/en/hair-transplant-marketing-agency) covers graft and medicine claims.',
    },
    cta: { title: 'Have one page or advert checked first', text: 'Send us the link. We will tell you which wording we would change and what we would do to bring in better enquiries.', button: 'Send a page for review' },
  },
  {
    ...COMMON,
    path: UK_HAIR,
    serviceName: 'Hair transplant clinic marketing in the UK',
    serviceCategory: 'Hair transplant marketing',
    title: 'Hair Transplant Marketing Agency for UK Clinics | Overseas',
    description: 'Marketing for UK hair transplant clinics: search, ads and enquiry handling, with ASA rules on finasteride, graft claims and result photos built in.',
    h1: 'Hair transplant marketing for UK clinics',
    lede: 'Most of your future patients have spent months reading forums and comparing you with Turkey before they call. We help them find a clear, honest case for your clinic.',
    answer: {
      title: 'How should a UK hair transplant clinic market itself?',
      text: 'Answer the questions people ask before a consultation: who performs the surgery, whether they are suitable, how many grafts are realistic, what it costs and what follow-up they get. Keep result claims to what you can prove. Do not advertise finasteride or prescription-strength minoxidil to the public, because prescription-only medicines cannot be promoted to them.',
    },
    sections: [
      {
        id: 'compared-with-turkey',
        title: 'How do you compete with Turkish packages?',
        intro: 'We work from Istanbul and know that market well. A UK clinic rarely wins on headline price, so its pages have to show what the price covers.',
        table: {
          head: ['What patients compare', 'What your page should show'],
          rows: [
            ['Total cost', 'Your fee, what it includes, and the cost of any second procedure'],
            ['Who does the work', 'The surgeon’s name and registration, and which steps the wider team carries out'],
            ['Suitability', 'Who you turn away or ask to wait, and why'],
            ['Follow-up', 'When the patient is seen, by whom, and how to reach the clinic if something worries them'],
            ['Travel', 'The practical value of a clinic within reach, without criticising other countries'],
          ],
        },
      },
      {
        id: 'ad-rules',
        title: 'What gets hair clinic ads into trouble?',
        intro: 'In 2023 the ASA ruled against a Facebook ad for hair transplants in Antalya. It had used a “99% successful results” claim without evidence, and holiday extras that took attention away from the surgery. UK clinics are held to the same Code.',
        bullets: [
          'Finasteride and prescription-strength minoxidil should not be promoted to the public. That covers names and pictures on a website as well as paid ads.',
          'Saying that a product prevents or cures baldness is likely to be a medicinal claim, which may need a marketing authorisation.',
          'Success percentages need evidence that matches what a reader will understand by “success”.',
          'Before-and-after pictures, including drawings, tell people what to expect. Use results that are typical and that you can document.',
          'A money-back offer must not suggest that growth is guaranteed.',
        ],
        outro: 'Read the [CAP advice on hair loss](https://www.asa.org.uk/advice-online/hair-hair-loss.html) and the [ruling on the Antalya ad](https://www.asa.org.uk/rulings/get-dhi-hair-clinic-a23-1199875-getdhi.html).',
      },
      {
        id: 'pages',
        title: 'Which pages does a hair clinic need?',
        items: [
          ['FUE and FUT', 'One page for each method you offer: how it works, scarring, recovery and who it suits.'],
          ['Cost', 'People search for price early. A page with your range and what changes it filters out poor matches before they call.'],
          ['Your surgeon', 'Training, registration and the part of the procedure they carry out personally.'],
          ['Results over time', 'Photos taken at set months in the same light, with graft numbers and patient consent.'],
          ['Women’s hair loss', 'A separate page if you treat women, since causes and options differ.'],
        ],
      },
      {
        id: 'enquiries',
        title: 'How do you turn photo enquiries into consultations?',
        intro: 'Hair enquiries often arrive as a photo and one line: “How many grafts?” A quick number without an assessment helps no one.',
        steps: [
          ['Reply with what you need', 'Ask for clear photos from set angles, age, and how long the loss has been going on.'],
          ['Give a careful first view', 'Say what looks possible and what only an examination can confirm.'],
          ['Offer a consultation time', 'Two or three options, with the name of the person they will meet.'],
          ['Record the outcome', 'Booked, not suitable, too early or chose another clinic. This tells us which campaigns bring the right people.'],
        ],
        outro: 'Photos of a patient’s scalp sent with a name are personal health information, so agree where they are stored and who can open them.',
      },
    ],
    faqTitle: 'Questions from hair transplant clinics',
    faq: [
      ['Can our website mention finasteride?', 'Do not promote it. The ASA upheld a complaint in 2023 about a website whose images and references to finasteride amounted to advertising a prescription-only medicine. We suggest promoting a hair loss consultation, and having any medicine information checked before it is published.'],
      ['Can we advertise a price per graft?', 'You can, if the final cost is clear. A low price per graft misleads when most patients pay more in total, so we show a typical full fee next to it.'],
      ['Should we run ads on “hair transplant Turkey” searches?', 'Sometimes. Those searches are often about price, so we test with a small budget and a page that compares aftercare and total cost fairly.'],
      ['Is Instagram enough for a hair clinic?', 'It shows your work, but people still search your name, your surgeon and your prices on Google before they call. Both should give the same answers.'],
      ['Do you also work with clinics in Turkey?', 'Yes. Health tourism is a large part of our work. Tell us which clinics you compete with and we will discuss any conflict before starting.'],
    ],
    sources: [ASA_HAIR, ASA_HAIR_RULING, ASA_SURGERY, GOOGLE_HEALTH],
    related: {
      title: 'Read next',
      text: 'If you also offer facial procedures or injectables, see the wording rules on [cosmetic surgery and aesthetics marketing](/en/cosmetic-surgery-marketing-agency). How we report and work each month is on the [healthcare marketing](/en/healthcare-marketing-agency) page.',
    },
    cta: { title: 'Show us how patients find you now', text: 'Send your website and your main competitor. We will point out what a patient comparing the two cannot find on your pages.', button: 'Ask for a comparison' },
  },
  {
    ...COMMON,
    path: UK_EYE,
    serviceName: 'Eye clinic marketing in the UK',
    serviceCategory: 'Ophthalmology marketing',
    title: 'Eye Clinic Marketing Agency UK | Laser, Lens & Cataract',
    description: 'Marketing for UK eye clinics and ophthalmologists: laser, lens and cataract pages, search ads and enquiries, following ASA advice on vision claims.',
    h1: 'Eye clinic marketing for UK ophthalmology practices',
    lede: 'Someone tired of contact lenses and someone told they have a cataract need different answers. We build your search presence, ads and pages around each decision.',
    answer: {
      title: 'What does an eye clinic marketing agency do?',
      text: 'It helps patients find the right treatment page, understand suitability and cost, and book an assessment. For laser eye surgery it also keeps claims within ASA advice: no promise that results are permanent, that everyone is suitable or that glasses will never be needed again. A clinic may say that surgery corrects eyesight, but not that it cures it.',
    },
    sections: [
      {
        id: 'three-patients',
        title: 'Why should laser, lens and cataract have separate campaigns?',
        intro: 'They are often sold on one “vision correction” page. The people reading it are at different stages of life and have different worries.',
        table: {
          head: ['Patient', 'What they want to know', 'Where to start'],
          rows: [
            ['Considering laser', 'Am I suitable? Will it last? What does it cost for both eyes?', 'Suitability page, clear fees, search ads for treatment terms'],
            ['Considering lens replacement', 'How is it different from laser? What are the trade-offs between lens types?', 'A comparison page written with your surgeon'],
            ['Told they have a cataract', 'How soon can I be seen? Which lens? Who will operate?', 'Consultant page, location page, and information a relative can read too'],
            ['Referred by an optometrist', 'Is this clinic the one my optometrist meant?', 'A simple referral page and a complete listing for each location'],
          ],
        },
      },
      {
        id: 'claims',
        title: 'Which laser eye surgery claims need care?',
        intro: 'CAP’s advice on laser eye surgery is specific, and it names the wording that the ASA has ruled on.',
        table: {
          head: ['Claim', 'Why it is risky', 'What to write'],
          rows: [
            ['“Throw away your glasses. For good”', 'Suggests a permanent result for everyone', 'Explain that some people still need glasses, and that reading glasses are common later in life'],
            ['“Almost all patients have achieved 20/20 vision”', 'Ruled against in 2024 because the evidence was not sufficient', 'Give your own audited figure, with who was measured and when'],
            ['“Virtually painless” and “over in minutes”', 'Exaggerates how easy treatment and recovery are', 'Describe the discomfort, the length of the visit and the days that follow'],
            ['“Completely safe”', 'Every medical procedure carries some risk', 'List the main side effects on the same page'],
            ['“£500 off if you book today”', 'A deadline can push people into a decision about surgery', 'Publish the normal fee and allow time to think'],
          ],
        },
        outro: 'In 2022 the ASA also upheld a complaint about £500 off laser surgery, because patients had to give up lifelong aftercare to get it. See the [CAP advice on laser eye surgery](https://www.asa.org.uk/advice-online/eyes-laser-eye-surgery.html).',
      },
      {
        id: 'search',
        title: 'How do patients search for an eye clinic?',
        intro: 'Searches usually combine a treatment, a place, a price or a surgeon’s name. We plan pages in that order.',
        items: [
          ['Treatment pages', 'One for each procedure you offer, reviewed by the ophthalmologist who performs it.'],
          ['Fees', 'Price per eye and for both, what is included, and what an enhancement would cost.'],
          ['Consultants', 'A full page for each surgeon, with registration, subspecialty and clinics.'],
          ['Locations', 'Parking, transport and which appointments take place at which site.'],
          ['Accessible design', 'Large text, strong contrast and forms that work with a screen reader. Your visitors may not see well.'],
        ],
      },
      {
        id: 'optometrists',
        title: 'How can marketing support optometrist referrals?',
        intro: 'Local optometrists may send you more patients than any advert, but few clinic websites help them.',
        bullets: [
          'Give referrers their own page with criteria, contact details and what happens after they refer.',
          'Tell them, with the patient’s consent, how the case went.',
          'Share short clinical updates rather than sales emails.',
          'Record the referring practice for each enquiry, so that its value is visible in your reports.',
        ],
      },
    ],
    faqTitle: 'Questions from eye clinics',
    faq: [
      ['Can we say patients will be free from glasses?', 'Not as a promise. CAP advises against stating or implying that a patient will never need glasses or contact lenses. You can explain what most of your own patients achieve if you hold the evidence.'],
      ['Can we offer finance or a discount?', 'A promotion has to be responsible and its main conditions must be clear. We avoid short deadlines, and offers that trade away aftercare. Credit advertising has its own rules, so check these with your finance provider.'],
      ['Are search ads or SEO better for laser eye surgery?', 'Ads can bring assessments sooner, and you pay for each click. Treatment, fee and surgeon pages take longer but also support your ads. We usually start with the pages, then advertise the ones that answer questions well.'],
      ['Can we show ads again to people who visited our cataract page?', 'We do not do this with Google ads. Google treats health, including surgical procedures, as a sensitive category and restricts advertisers from using their own audience lists for it.'],
      ['Do you write the medical content?', 'We write the draft in plain English and your ophthalmologist checks every clinical statement before it is published.'],
    ],
    sources: [ASA_LASER, ASA_EYE_WEEK, GOOGLE_SENSITIVE, GOOGLE_HEALTH],
    related: {
      title: 'Read next',
      text: 'The services we offer to every private clinic, and how we report on them, are on the [healthcare marketing](/en/healthcare-marketing-agency) page. Clinics that also offer eyelid surgery should read our notes on [cosmetic surgery marketing](/en/cosmetic-surgery-marketing-agency).',
    },
    cta: { title: 'Which treatment do you want to grow?', text: 'Tell us whether it is laser, lens or cataract. We will review that page and suggest the first three changes.', button: 'Request a page review' },
  },
  {
    ...COMMON,
    path: UK_FERTILITY,
    serviceName: 'Fertility clinic marketing in the UK',
    serviceCategory: 'Fertility clinic marketing',
    title: 'Fertility Clinic Marketing Agency UK | IVF Marketing',
    description: 'IVF and fertility clinic marketing for the UK: clear success rates, full costs and careful advertising, based on CMA, HFEA and ASA guidance.',
    h1: 'Fertility clinic marketing for UK clinics',
    lede: 'People choosing a fertility clinic are often anxious, well read and paying for themselves. Good marketing gives them the facts early and never plays on hope.',
    answer: {
      title: 'What makes fertility clinic marketing different in the UK?',
      text: 'Three bodies look closely at what clinics tell patients: the CMA on consumer law, the HFEA as fertility regulator and the ASA on advertising. Success rates must say what they measure, for whom and when. Prices must show what is included. Optional add-ons need their cost, risks and evidence beside them. Clear information is both the rule and the best way to earn trust.',
    },
    sections: [
      {
        id: 'success-rates',
        title: 'How should a clinic present its success rates?',
        intro: 'A single large percentage on the homepage is the riskiest way to do it. CAP’s November 2026 advice asks advertisers to explain the figure and not to pick only the flattering ones.',
        table: {
          head: ['Show', 'Why it matters'],
          rows: [
            ['What is measured', 'A positive test, a clinical pregnancy and a live birth are different outcomes'],
            ['Per what', 'Per cycle started, per embryo transferred or per patient gives very different numbers'],
            ['Age group', 'An average across all ages tells an individual patient little'],
            ['Dates and number of patients', 'Readers can see whether the figure is current and how many people it covers'],
            ['Context', 'Clinics treat different patients, so simple rankings can mislead'],
          ],
        },
        outro: 'See CAP’s [four fertility advertising dos and don’ts](https://www.asa.org.uk/news/from-claims-to-conception-four-fertility-advertising-dos-and-don-ts.html).',
      },
      {
        id: 'prices',
        title: 'What should an IVF price page include?',
        intro: 'The CMA found that some headline prices left out essential parts of treatment. Its guide for clinics says what it expects patients to find on a website.',
        bullets: [
          'What the advertised price for a cycle includes.',
          'Known extra costs, such as medication, with a reliable indication of the amount.',
          'If there is no package price, the essential parts of treatment, so that patients can work out the minimum cost.',
          'For packages and refund programmes: what counts as a cycle, who qualifies and what triggers a refund.',
          'No “100% refund” if only part of the money may come back, and no false deadline.',
        ],
        outro: 'The [CMA’s guide for fertility clinics](https://www.gov.uk/government/publications/fertility-treatment-a-guide-for-clinics) dates from June 2021. Consumer law has been updated since, so ask your legal adviser to check the final wording.',
      },
      {
        id: 'add-ons',
        title: 'Can a clinic advertise treatment add-ons?',
        intro: 'Only with great care. The HFEA rates add-ons by the evidence behind them, and several common ones do not have evidence that they improve the chance of a baby for most patients.',
        items: [
          ['Say that it is optional', 'Patients should not feel that a standard cycle is second best.'],
          ['Link to the rating', 'Point to the current [HFEA add-ons page](https://www.hfea.gov.uk/treatments/treatment-add-ons/) and check it regularly, because ratings change.'],
          ['Give cost and risk together', 'Put them next to the possible benefit, not on another page.'],
          ['Keep add-ons out of headlines', 'An advert has too little room to explain weak evidence fairly.'],
        ],
      },
      {
        id: 'tone',
        title: 'What tone works for fertility patients?',
        intro: 'Your readers may include people who have had a loss, single people, same-sex couples and donors. One smiling baby photo does not speak to all of them.',
        bullets: [
          'Use pictures of your team and rooms more than pictures of babies.',
          'Treat patient stories as experiences, not as proof that a treatment works.',
          'Write separate pages for donor treatment, egg freezing and treatment for single people, if you offer them.',
          'When recruiting egg donors, do not let the payment dominate. The ASA ruled against ads that gave it large type and a celebratory picture.',
          'Say who will answer an enquiry and when, and keep that promise.',
        ],
      },
      {
        id: 'advertising',
        title: 'What are the limits on fertility ads?',
        intro: 'Google restricts the promotion of fertility services in some locations, so we check the current policy for each country before planning a budget. It also lists infertility treatment as an example of sensitive health content, which limits audience targeting.',
        bullets: [
          'We advertise on what a person is searching for now, not on lists of people who visited a treatment page.',
          'We do not suggest in an ad that we know the reader is struggling to conceive.',
          'We keep health details out of page addresses, analytics events and form tracking.',
        ],
      },
    ],
    faqTitle: 'Questions from fertility clinics',
    faq: [
      ['Can we say we have the best IVF success rates?', 'We would not. A comparison like that needs evidence and context, because clinics treat different groups of patients. Your own rates, clearly explained, are easier to defend.'],
      ['Can we use patient testimonials?', 'Yes, with consent and proof that they are genuine. A testimonial cannot be the evidence that a treatment works, and adding “results may vary” does not fix an unsupported claim.'],
      ['Do these rules apply to clinics abroad that target UK patients?', 'The CMA’s guide says an overseas clinic marketing to UK patients needs to make sure its marketing complies with UK consumer law.'],
      ['Are we responsible for text our agency writes?', 'Yes. The CMA’s guide makes clinics responsible for the information they provide, including material prepared by others. That is why your clinical lead approves each page before we publish it.'],
      ['Can we advertise an IVF open evening?', 'Yes. It is often a gentler first step than a consultation. Say who will speak and what it covers, and do not tie a discount to booking that night.'],
    ],
    sources: [CAP_FERTILITY, CMA_FERTILITY, HFEA_ADDONS, ASA_EGG_DONORS, GOOGLE_HEALTH, GOOGLE_SENSITIVE],
    related: {
      title: 'Read next',
      text: 'Our working hours, reporting and full list of services for clinics are on the [healthcare marketing](/en/healthcare-marketing-agency) page. You can also read about [Kaan Karakaş](/en/kaan-karakas), who founded the agency.',
    },
    cta: { title: 'Start with your success rate or price page', text: 'Send us the link. We will mark what a patient might misread and suggest clearer wording for your clinical team to approve.', button: 'Send a page for review' },
  },
];

export const UK_PATHS = UK_PAGES.map(page => page.path);
