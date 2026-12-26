import { ServiceItem, BranchItem, MarketItem, CityItem } from '../data/masterPlanData';

export const MASTER_SERVICES_EN: ServiceItem[] = [
  {
    id: 'performans-pazarlama',
    title: 'Medical Tourism Ad Management',
    shortDesc: 'Paid advertising on Google, Meta and other platforms for authorised clinics and hospitals, with country checks and inquiry tracking.',
    iconName: 'TrendingUp',
    category: 'Görünürlük',
    h1: 'Medical Tourism Advertising Management',
    seoTitle: 'Medical Tourism Advertising Management | Google & Meta Ads',
    metaDesc: 'Google Ads and Meta advertising management for authorised clinics and hospitals: country checks, landing pages, budget and inquiry measurement.',
    fullDesc: 'We plan and manage Google Ads and Meta campaigns for authorised clinics and hospitals. Each campaign is prepared for one country and one treatment, linked to a matching landing page and measured from the inquiry to the outcome.',
    highlights: [
      'Google Ads (search ads for people looking for a treatment)',
      'Meta Ads (introducing the clinic on Facebook and Instagram)',
      'Yandex Ads (campaigns in Russian for Russian-speaking markets)',
      'LinkedIn Ads (B2B medical tourism partnerships & facilitator outreach)',
      'TikTok Ads (short video ads)'
    ],
    deliverables: [
      'Target Country & Patient Acquisition Budget Strategy',
      'Multilingual Search & Visual Ad Copywriting',
      'Conversion Tracking & Webhook / CRM Integrations',
      'Weekly Qualified Lead Optimization & Attribution',
      'Cost per qualified inquiry report'
    ],
    subChannels: ['Google Ads', 'Meta Ads', 'Yandex Ads', 'LinkedIn Ads', 'TikTok Ads'],
    faq: [
      { q: 'Which advertising channel should we start with?', a: 'If patients already search for the treatment, start with Google. Meta suits introducing the clinic and collecting questions. TikTok is worth testing for clinics that can produce short videos. LinkedIn is for reaching facilitators and institutions, not patients. One channel at the start makes the result easier to read.' },
      { q: 'How does remarketing work in medical tourism?', a: 'Remarketing means reaching people who have already visited your website. In healthcare, platform rules and cookie consent limit it, and the treatment someone viewed may not be used to target them. We check what each account allows first and plan within that.' },
      {
        q: 'What is included in your medical tourism advertising management?',
        a: 'Our scope encompasses end-to-end strategy, target market research, ad creative production, multilingual copy, conversion tracking, CRM integration, and ongoing lead quality optimization.'
      },
      {
        q: 'Which healthcare institutions do you partner with?',
        a: 'Mainly dental clinics, hair transplant centres, aesthetic clinics and hospitals that are authorised to accept international patients.'
      },
      {
        q: 'Do you only run ads or help with the full patient journey?',
        a: 'We also prepare the landing page, the inquiry record and the reply process. Your team has the conversation with the patient, and medical assessment stays with you.'
      },
      {
        q: 'What should be ready before the ads start?',
        a: 'Four things: the health tourism authorisation, a treatment page in the target language, a person who can reply in that language, and one place where every inquiry is recorded. If one is missing, we complete it first. Ads without anyone to reply spend the budget on unanswered inquiries.'
      },
      {
        q: 'How soon do patients arrive after the ads start?',
        a: 'We cannot give an exact day. Inquiries may start once the ads are live, but the patient still needs time to decide, send documents and plan the trip. This differs by treatment and country. In the first weeks we look at whether inquiries come from the right country and for the right treatment, not at the number of patients.'
      },
      {
        q: 'How do you ensure the quality of international patient leads?',
        a: 'We use negative keyword scrubbing, intent-based landing page forms, pre-qualification criteria, and continuous feedback loops with your patient coordinators.'
      },
      {
        q: 'Are campaigns launched in the patient’s native language?',
        a: 'Yes. Ad text, search terms and landing pages are prepared in the language of the target country. Your team also needs someone who can answer in that language.'
      }
    ]
  },
  {
    id: 'uluslararasi-seo-hizmeti',
    title: 'International SEO for Healthcare',
    shortDesc: 'Country selection, URL structure, hreflang and country-level measurement for websites that serve several countries and languages.',
    iconName: 'Search',
    category: 'Görünürlük',
    h1: 'International and Multilingual SEO Service',
    seoTitle: 'International SEO Service | Multilingual & Multi-Country SEO | Overseas',
    metaDesc: 'International SEO for several countries and languages: local search research, URL structure, hreflang, localisation and country-level measurement.',
    fullDesc: 'We help your website be found in your target countries with a page in the right language. We decide together which country comes first, connect the language versions and follow the results of each country separately.',
    highlights: [
      'Country and language priorities agreed together',
      'Research into the terms people really use in each country',
      'Folder, subdomain or country domain decision',
      'Hreflang, canonical and redirect audit',
      'Search Console data read country by country'
    ],
    deliverables: [
      'Target Country and Competitor Analysis',
      'Page Plan by Country and Language',
      'Technical SEO and Hreflang Audit',
      'Localisation and Writing Checklist',
      'Results Report by Country'
    ],
    subChannels: ['Google Search', 'Technical SEO', 'International SEO', 'Hreflang', 'Search Console'],
    faq: [
      { q: 'How many languages should we start with?', a: 'As many as you can keep up to date. For most organisations, one or two is a good start. If nobody can answer questions in that language, it may be too early.' },
      { q: 'Is translating our content enough?', a: 'Usually not. Translation carries a Turkish search into another language, while people in that country may use different words. The text should follow local searches.' },
      { q: 'Do we need a separate domain for each country?', a: 'No. Language folders under one domain are enough for many organisations. A country domain makes sense when that market has its own team and budget.' },
      { q: 'How long does international SEO take?', a: 'We cannot give a fixed time. Site history, competition, the number of languages and publishing speed all matter. The first thing to check is whether the new language pages are indexed.' },
      { q: 'Do you guarantee first place?', a: 'No. Google decides the rankings. We share the work, the deliverables and the measurement in writing.' }
    ]
  },
  {
    id: 'geo-generative-engine-optimization',
    title: 'GEO (Generative Engine Optimization)',
    shortDesc: 'We record how AI answers describe your brand, correct what can be corrected and measure again.',
    iconName: 'Bot',
    category: 'Görünürlük',
    h1: 'GEO agency: AI search optimization and measurement',
    seoTitle: 'GEO Agency | AI Search Optimization & Visibility | Overseas',
    metaDesc: 'GEO consulting: we measure your brand in ChatGPT, Gemini, Perplexity and Google AI answers, fix access and content gaps and report the change.',
    fullDesc: 'We record what AI tools say about your brand. We find the cause of wrong or missing information, correct what can be corrected and ask the same questions again.',
    highlights: [
      'A question list written for your market and language',
      'Dated records of answers, mentions and cited sources',
      'Crawler access and indexing audit',
      'Clear answers with sources on the right pages',
      'Repeat measurement with the same method'
    ],
    deliverables: [
      'Question List',
      'Baseline Report',
      'Access Audit',
      'Prioritised Correction List',
      'Comparison Report'
    ],
    subChannels: ['ChatGPT Search', 'Perplexity', 'Google AI features', 'Gemini', 'Microsoft Copilot'],
    faq: [
      { q: 'How is GEO different from SEO?', a: 'SEO aims for a page that is clicked in search results. GEO aims for correct mentions and citations inside AI answers. Both need a crawlable site and original content.' },
      { q: 'Can you guarantee that ChatGPT will mention us?', a: 'No. The tool creates the answer and it can change. We can improve access, clarity and consistency, then measure what happens.' },
      { q: 'Can we appear in organic ChatGPT answers by advertising?', a: 'No. Advertising and organic answers are separate. This service covers organic answers.' },
      { q: 'What determines the price?', a: 'The number of questions, tools and languages, the pages to correct and how often we measure. We quote after seeing these and list each item.' },
      { q: 'How often should we measure?', a: 'Once a month is enough for most brands. Daily changes can mislead because answers vary on their own.' },
      { q: 'What if another website has wrong information about us?', a: 'We document the source and the wrong statement and prepare the text of a correction request. The decision belongs to that website.' }
    ]
  },
  {
    id: 'web-sitesi-landing-page',
    title: 'Medical Web Design & Landing Pages',
    shortDesc: 'Multilingual, phone-friendly websites and landing pages for clinics and hospitals, with inquiries sent to your CRM.',
    iconName: 'Layout',
    category: 'Dönüşüm',
    h1: 'Medical tourism website and landing page design',
    seoTitle: 'Medical Tourism Website Design & Landing Pages | Overseas',
    metaDesc: 'Medical tourism website design for clinics and hospitals: page plan, multilingual structure, form and CRM connection, speed and inquiry tracking.',
    fullDesc: 'We build websites that answer patients abroad in their own language and make it easy to contact you. One team handles the work from page plan to form connection and measurement.',
    highlights: [
      'A page plan based on patients’ questions',
      'Simple screens designed for the phone first',
      'A separate address, form and messages for each language',
      'Inquiries sent to your CRM with their source',
      'A redirect plan for old addresses'
    ],
    deliverables: [
      'Page and Language Plan',
      'Phone and Desktop Designs',
      'Developed and Tested Website',
      'Form, CRM and Tracking Connections',
      'Redirect List and User Notes'
    ],
    subChannels: ['Corporate Website', 'Landing Page', 'Multilingual Structure', 'CRM Connection', 'Tracking Setup'],
    faq: [
      { q: 'How does a hospital website differ from a clinic website?', a: 'A hospital has many department, physician and unit pages. We first settle the site map and approvals: who approves each department’s text, what happens to the page of a physician who leaves, and which unit receives each inquiry. Design starts after that.' },
      { q: 'What determines the price of a medical tourism website?', a: 'The number of pages and languages, whether the text is ready, the CRM connection and the content to move from the old site. We quote after seeing these and list each item.' },
      { q: 'How long does a website take?', a: 'The number of pages, languages and text approvals affect the time most. We put stages and dates in the quote once the scope is clear.' },
      { q: 'Will we lose our Google position if we renew the site?', a: 'Some movement is possible with any redesign. To reduce the risk we keep pages that receive visits, redirect every changed address and watch for errors after launch.' },
      { q: 'Who writes the content?', a: 'We can prepare the draft. Your physician approves the medical information, and your compliance contact checks it against promotion rules.' },
      { q: 'Can you connect the CRM we already use?', a: 'Yes, if it accepts data from outside. We check its connection options first.' }
    ]
  },
  {
    id: 'saglik-turizmi-crm-yazilimi',
    title: 'Health Tourism CRM Software',
    shortDesc: 'A CRM that shows patient inquiries from forms, WhatsApp and phone in one list, with an owner and a next step.',
    iconName: 'Database',
    category: 'Teknoloji',
    h1: 'Medical tourism CRM software and patient inquiry tracking',
    seoTitle: 'Medical Tourism CRM Software | Patient Inquiry Tracking | Overseas',
    metaDesc: 'Medical tourism CRM for clinics and hospitals: form, WhatsApp and phone inquiries in one list with their owner, stage and source.',
    fullDesc: 'We help you see where inquiries from abroad are waiting. Form, WhatsApp and phone records come together in one list, and each inquiry has an owner and a next step.',
    highlights: [
      'One list for all inquiries',
      'An owner, language and next step on every record',
      'Reminders when a follow-up is due',
      'Access rights based on each person’s role',
      'A report showing which source brings appointments'
    ],
    deliverables: [
      'Inquiry Flow and Stage Definitions',
      'CRM Setup and Screen Layout',
      'Form and Messaging Connections',
      'Access and Retention Table',
      'Team Training and Report Screen'
    ],
    subChannels: ['Web Forms', 'WhatsApp Business', 'Meta Lead Ads', 'Phone Records', 'Reporting'],
    faq: [
      { q: 'Which channels can be connected to the CRM?', a: 'Usually the web form, WhatsApp Business, Meta lead forms and call records. Whether a channel connects directly or through a connector depends on your system. After setup we send a test inquiry from every channel to check that it is recorded correctly.' },
      { q: 'Do we have to replace our current CRM?', a: 'No. We review your current system first. If it covers your stages, permissions and connections, improving it may be enough.' },
      { q: 'What determines the price?', a: 'The number of users and branches, the channels to connect, old records to move and any custom screens. We list setup, licence and maintenance costs separately in the quote.' },
      { q: 'Can we message all our old inquiries?', a: 'Only people who agreed to receive messages, and only within the rules of the channel. We do not send bulk messages to lists without clear permission.' },
      { q: 'Does AI decide whether a patient is suitable for treatment?', a: 'No. AI can help summarise a chat and show missing information. The physician decides on suitability.' },
      { q: 'Will a CRM increase sales?', a: 'Not by itself. It makes forgotten inquiries and late replies visible. The result depends on the team keeping records up to date.' }
    ]
  },
  {
    id: 'yapay-zeka-otomasyon',
    title: 'AI Automation & Voice Call Agents',
    shortDesc: 'AI automation that receives patient messages and calls, records details in your CRM and hands over to a person when needed.',
    iconName: 'Cpu',
    category: 'Teknoloji',
    h1: 'AI automation, chatbots and call agents for medical tourism',
    seoTitle: 'AI Automation & Chatbots for Medical Tourism | Overseas',
    metaDesc: 'AI automation for clinics and hospitals: chatbots, WhatsApp and AI call agents, set up with clear rules for human handover and quality checks.',
    fullDesc: 'We set up chatbots and voice agents so that inquiries after hours or in another language do not go unanswered. AI shares approved information and records notes in the CRM; medical questions and decisions go to your team.',
    highlights: [
      'Separate solutions for messages and phone calls',
      'Answers limited to information you have approved',
      'Human handover rules written before launch',
      'Conversation notes sent to your CRM',
      'Regular quality checks of conversations'
    ],
    deliverables: [
      'List of Tasks to Automate',
      'Approved Answers and Forbidden Topics',
      'Chatbot or Voice Agent Setup',
      'CRM Connection and Handover Rules',
      'Test Records and Quality Report'
    ],
    subChannels: ['Web Chatbot', 'WhatsApp Automation', 'AI Call Agent', 'Email Drafts', 'CRM Connection'],
    faq: [
      { q: 'Does AI replace our patient coordinators?', a: 'No. It handles the first reply and reminders. Building trust, preparing quotes and solving problems remain your team’s work.' },
      { q: 'Can AI give medical advice?', a: 'No. It can share general information you have approved. It does not diagnose or recommend treatment, and it passes personal medical questions to a physician.' },
      { q: 'Which languages does it support?', a: 'That depends on the tool. We test each language with someone who speaks it. If the quality is not good enough, people keep answering in that language.' },
      { q: 'What happens if it gives a wrong answer?', a: 'The risk is never zero. We limit answers to approved information, record conversations and check them regularly, then correct the source of the error.' },
      { q: 'What determines the price?', a: 'The number of channels and languages, conversation volume, the CRM connection and how often quality is checked. Setup and tool usage costs are listed separately.' }
    ]
  },
  {
    id: 'sosyal-medya-yonetimi',
    title: 'Medical Social Media & PR',
    shortDesc: 'Multilingual content planning, physician approval and compliant publishing for clinic and hospital accounts.',
    iconName: 'Share2',
    category: 'İçerik',
    h1: 'Social media management for medical tourism and clinics',
    seoTitle: 'Medical Tourism Social Media Management | Overseas',
    metaDesc: 'Social media management for clinics and hospitals: multilingual content, physician approval, before and after rules and reports focused on inquiries.',
    fullDesc: 'We help patients abroad find accurate information on your accounts. We prepare content in the target country’s language, have physicians approve it and make sure messages reach your coordinator.',
    highlights: [
      'Content prepared in the target country’s language',
      'Physician approval for medical information',
      'Separate plans for Türkiye and abroad',
      'Consent and date checks for patient images',
      'Reports focused on inquiries, not followers'
    ],
    deliverables: [
      'Monthly Multilingual Content Calendar',
      'Post and Short Video Designs',
      'Physician and Clinic Approval List',
      'Message Routing Guide',
      'Monthly Social Media Report'
    ],
    subChannels: ['Instagram', 'YouTube', 'TikTok', 'Facebook', 'LinkedIn'],
    faq: [
      { q: 'Should a hospital keep all departments in one account?', a: 'One corporate account is enough for most hospitals; departments take turns in a shared calendar. Sponsored promotion abroad needs a separate account. When you choose an agency, also ask who tracks physician approval and patient consent.' },
      { q: 'Do you guarantee follower growth?', a: 'No. We do not buy followers or promise numbers. We look at reach and inquiries from the target country.' },
      { q: 'What determines the price?', a: 'The number of accounts and languages, monthly content, filming needs and the scope of message follow-up. The advertising budget is separate and listed separately in the quote.' },
      { q: 'Can one account serve both Türkiye and other countries?', a: 'If you plan sponsored promotion abroad, Turkish regulation requires a separate account or website. We recommend separating them from the start.' },
      { q: 'Do you manage physicians’ personal accounts?', a: 'That is separate work. The physician remains responsible and the rules differ from those for a clinic account, so we agree the scope separately.' },
      { q: 'Can we work with influencers?', a: 'This is risky in healthcare. Hidden advertising is banned in Türkiye, and visual content must be shared by the facility or physician. We do not recommend it without approval from your legal adviser.' }
    ]
  },
  {
    id: 'icerik-produksiyon',
    title: 'Cinematic Clinic & Doctor Video Production',
    shortDesc: 'Physician videos, patient process films, photography and multilingual written content for clinics and hospitals.',
    iconName: 'Video',
    category: 'İçerik',
    h1: 'Content and video production for medical tourism',
    seoTitle: 'Medical Tourism Content & Video Production | Overseas',
    metaDesc: 'Content production for clinics and hospitals: physician videos, clinic shoots and multilingual text, prepared with consent and physician approval.',
    fullDesc: 'We answer the questions of patients abroad with text, photos and video. Topics come from what your team is asked, filming fits around your clinic’s day, and physicians approve the content before it is published.',
    highlights: [
      'A shoot list based on real patient questions',
      'Physicians explaining in their own words',
      'Consents completed before filming',
      'Subtitles checked in the target language',
      'Separate formats for website, social media and ads'
    ],
    deliverables: [
      'Shoot List and Question Flow',
      'Video and Photo Shoot',
      'Editing and Multilingual Subtitles',
      'Horizontal, Vertical and Square Versions',
      'Approval List and Media Archive'
    ],
    subChannels: ['Physician Videos', 'Clinic Photography', 'Short Videos', 'Multilingual Subtitles', 'Written Content'],
    faq: [
      { q: 'Is a hospital film the same as a medical tourism film?', a: 'No. A hospital film introduces the institution in general. A medical tourism film answers the questions of a patient abroad: who will meet me, how long will I stay, who can I reach after I return? If you need both, we make separate edits from one shoot.' },
      { q: 'How does a physician prepare for filming?', a: 'Choosing the three questions patients ask most is enough. Physicians answer in their own words, then watch and approve the video before it is published. Nothing that identifies a patient is used.' },
      { q: 'What if our physicians have no camera experience?', a: 'We use short questions instead of a script to memorise. Physicians can repeat any part, and we use the clearest sections in the edit.' },
      { q: 'Does filming stop the clinic’s work?', a: 'Usually not. We plan areas and times around appointments. We do not film where patient privacy cannot be protected.' },
      { q: 'What determines the price?', a: 'The number of shooting days, the city, the number of videos and languages, and the scope of editing. We list these separately in the quote.' },
      { q: 'Can you use footage we already have?', a: 'Yes, if the sound and picture are good enough. We do not use it when consent or usage rights are unclear.' },
      { q: 'Do you create patient images with AI?', a: 'We do not create images that look like real patients or treatment results. That would mislead patients.' }
    ]
  }
];

export const MASTER_BRANCHES_EN: BranchItem[] = [
  {
    slug: 'sac-ekimi-reklam-ajansi',
    title: 'Hair Transplant Advertising Agency',
    badge: 'Hair Restoration & Aesthetic Surgery',
    seoTitle: 'Hair Transplant Advertising Agency | Overseas Marketing',
    metaDesc: 'Specialized growth agency for hair restoration clinics: Google Ads, Meta Lead Ads, WhatsApp CRM, and high-conversion international patient funnels.',
    h1: 'Hair Transplant Advertising Agency: International Patient Growth',
    lead: 'We design high-conversion patient acquisition systems for hair restoration clinics across the UK, Italy, Spain, and DACH markets.',
    heroStats: [
      { value: '3,200+', label: 'Monthly Patient Inquiries' },
      { value: '£1,450', label: 'Average Package Revenue' },
      { value: '%48', label: 'Lead-to-Consultation Rate' },
      { value: '4 Markets', label: 'Active European Reach' }
    ],
    painPoints: [
      'High volumes of unqualified leads draining sales team time without booking treatments.',
      'Soaring Google Ads costs per click in the UK and European hair restoration keywords.',
      'Skeptical foreign patients hesitating over graft counts, doctor involvement, and clinic safety.'
    ],
    solutionSteps: [
      'Direct-response landing pages emphasizing doctor credentials and graft transparency.',
      'Multi-channel ad funnels combining Google Search Intent with Instagram video proof.',
      'Automated graft estimation calculators integrated directly into WhatsApp CRM.'
    ],
    faqs: [
      {
        q: 'How do you differentiate our hair clinic from thousands of competitors?',
        a: 'We spotlight surgeon involvement, certified clinical standards, and genuine patient transformation journeys rather than competing on low price.'
      },
      {
        q: 'Which countries yield the highest return on ad spend for hair restoration?',
        a: 'The United Kingdom, Italy, Germany, and Spain continue to generate the highest volume of qualified, treatment-ready candidates.'
      }
    ]
  },
  {
    slug: 'dis-klinigi-reklam-ajansi',
    title: 'Dental Clinic Advertising Agency',
    badge: 'Dental Tourism & Oral Health',
    seoTitle: 'Dental Clinic Advertising Agency | Dental Tourism Marketing',
    metaDesc: 'Performance marketing for dental clinics: Implant, All-on-4, and Hollywood Smile campaigns targeting patients across the UK and Europe.',
    h1: 'Dental Tourism Advertising Agency: High-Ticket Patient Growth',
    lead: 'Acquire high-ticket dental implant, All-on-4, and cosmetic dentistry patients from the UK and Europe with multi-channel digital strategies.',
    heroStats: [
      { value: '£3,800', label: 'Average Treatment Value' },
      { value: '68%', label: 'Consultation Conversion' },
      { value: '1.4s', label: 'Landing Page Load Speed' },
      { value: 'NHS Waitlist', label: 'Core UK Marketing Hook' }
    ],
    painPoints: [
      'Patients failing to send panoramic X-rays, stalling treatment quote calculations.',
      'Fierce price competition from dental clinics offering unsustainable discounts.',
      'Unstructured sales pipelines where prospective dental patients drop off before booking flights.'
    ],
    solutionSteps: [
      'Google Ads targeting NHS dental waiting list pain points and cost savings in the UK.',
      'Automated X-ray upload workflows and rapid video consultation scheduling via WhatsApp.',
      'Itemized multi-currency dental proposals displaying hotel and clinic guarantees.'
    ],
    faqs: [
      {
        q: 'How do you target UK patients seeking dental treatments?',
        a: 'We leverage search intent around long NHS waiting times and prohibitive private UK dental fees, offering high-standard care with transparent guarantees.'
      }
    ]
  },
  {
    slug: 'estetik-klinigi-reklam-ajansi',
    title: 'Aesthetic Clinic Advertising Agency',
    badge: 'Medical Aesthetics & Dermatology',
    seoTitle: 'Aesthetic Clinic Advertising Agency | Medical Aesthetic Marketing',
    metaDesc: 'Targeted international advertising for aesthetic clinics: Botox, fillers, skin rejuvenation, and non-surgical body contouring.',
    h1: 'Aesthetic Clinic Advertising Agency: Global Visibility',
    lead: 'Build an international aesthetic brand that commands premium pricing and attracts discerning foreign medical tourists.',
    heroStats: [
      { value: '2.8x', label: 'ROAS Performance' },
      { value: '24/7', label: 'AI Patient Intake' },
      { value: 'E-E-A-T', label: 'Medical Authority' },
      { value: 'Zero', label: 'Compliance Penalties' }
    ],
    painPoints: [
      'Advertising policy restrictions on medical aesthetic treatments on Meta and Google.',
      'Foreign patients demanding high trust and credentials before committing to medical aesthetic trips.'
    ],
    solutionSteps: [
      'Policy-compliant ad creative frameworks highlighting physician expertise and safety protocols.',
      'Multilingual aesthetic landing pages with integrated virtual skin consultation bookings.'
    ],
    faqs: [
      {
        q: 'How do you navigate strict Meta and Google health advertising rules?',
        a: 'We structure ad copy and imagery strictly around medical expertise and approved health terminology, eliminating account ban risks.'
      }
    ]
  },
  {
    slug: 'plastik-cerrahi-reklam-ajansi',
    title: 'Plastic Surgery Advertising Agency',
    badge: 'Cosmetic & Reconstructive Surgery',
    seoTitle: 'Plastic Surgery Advertising Agency | Aesthetic Surgery Marketing',
    metaDesc: 'International patient acquisition for plastic surgeons: Rhinoplasty, Breast Aesthetics, Liposuction, and Mommy Makeover campaigns.',
    h1: 'Plastic Surgery Advertising Agency: High-Value Patient Funnels',
    lead: 'Connecting world-class plastic surgeons with international patients seeking rhinoplasty, body sculpting, and facial aesthetics.',
    heroStats: [
      { value: '£4,500', label: 'Avg. Surgical Package' },
      { value: '41%', label: 'Case Acceptance' },
      { value: 'Top 5', label: 'Google Search Rank' },
      { value: '100%', label: 'Surgeon Centric' }
    ],
    painPoints: [
      'Patients demanding absolute surgical safety and resisting assembly-line clinic vibes.',
      'High consultation dropout rates when surgical explanations lack depth.'
    ],
    solutionSteps: [
      'Surgeon-led documentary videos detailing operating theater standards and surgical philosophy.',
      'Private pre-assessment photo evaluation pipelines ensuring surgeon-patient alignment.'
    ],
    faqs: [
      {
        q: 'Why must plastic surgery marketing center around the surgeon rather than the clinic?',
        a: 'Surgical patients entrust their physical safety to the surgeon’s hands, not a corporate logo. Positioning the surgeon’s authority is the #1 driver of high conversion rates.'
      }
    ]
  },
  {
    slug: 'yuz-cerrahisi-reklam-ajansi',
    title: 'Facial Surgery Advertising Agency',
    badge: 'Facial Surgery',
    heroBadge: 'Facial Surgery',
    seoTitle: 'Facial Surgery Marketing Agency | Rhinoplasty and Facelift | Overseas',
    metaDesc: 'Separate pages, recovery timelines, advertising and inquiry tracking for rhinoplasty, facelift and eyelid surgery.',
    h1: 'Marketing agency for facial surgery clinics in health tourism',
    overview: 'Communication that clearly explains the surgeon, risks and recovery for facial operations.',
    highlights: [],
    faq: [],
  },
  {
    slug: 'obezite-cerrahisi-reklam-ajansi',
    title: 'Bariatric Surgery Advertising Agency',
    badge: 'Bariatric & Metabolic Surgery',
    seoTitle: 'Bariatric Surgery Advertising Agency | Weight Loss Surgery Marketing',
    metaDesc: 'Performance marketing for gastric sleeve and gastric bypass surgeons targeting UK, Irish, and European patients overcoming long waiting lists.',
    h1: 'Bariatric Surgery Advertising Agency: Patient Growth',
    lead: 'Helping bariatric surgeons deliver life-changing weight loss treatments to patients in the UK and Ireland facing multi-year healthcare delays.',
    heroStats: [
      { value: '£3,200', label: 'Avg. Package Value' },
      { value: '3-Year', label: 'NHS Waitlist Offset' },
      { value: 'JCI', label: 'Hospital Standards' },
      { value: '94%', label: 'Patient Satisfaction' }
    ],
    painPoints: [
      'High medical anxiety regarding post-operative nutrition and travel safety.',
      'Complex patient qualification requiring strict BMI and medical history screening.'
    ],
    solutionSteps: [
      'Transparent multilingual guides on bariatric procedures and aftercare nutrition plans.',
      'Automated BMI calculation funnels that instantly qualify surgical candidates.'
    ],
    faqs: [
      {
        q: 'How do you address patient anxiety regarding bariatric surgery abroad?',
        a: 'We provide clear educational videos, verified hospital accreditation credentials, and structured aftercare dietitian support programs.'
      }
    ]
  },
  {
    slug: 'tup-bebek-reklam-ajansi',
    title: 'IVF & Fertility Advertising Agency',
    badge: 'Reproductive Endocrinology & IVF',
    seoTitle: 'IVF Advertising Agency | Fertility Health Tourism Marketing',
    metaDesc: 'Compassionate, ethical, and regulation-compliant digital patient acquisition for IVF centers and fertility specialists.',
    h1: 'IVF & Fertility Clinic Advertising Agency: Global Outreach',
    lead: 'Connecting international couples with accredited fertility centers through empathetic, high-trust digital communication.',
    heroStats: [
      { value: '72%', label: 'Clinical Success Rate' },
      { value: '100%', label: 'Ethical Compliance' },
      { value: '5 Languages', label: 'Multilingual Support' },
      { value: 'Direct Care', label: 'Doctor-Led Intake' }
    ],
    painPoints: [
      'Strict advertising regulations governing reproductive health and IVF promotion.',
      'Deep emotional vulnerability requiring compassionate, discreet communication.'
    ],
    solutionSteps: [
      'Informative, transparent campaigns answering regulatory, legal, and success rate questions.',
      'Discreet, confidential patient onboarding protocols directly connecting couples with coordinators.'
    ],
    faqs: [
      {
        q: 'How do you handle the emotional sensitivity of IVF marketing?',
        a: 'We eliminate transactional language, focusing purely on medical transparency, physician expertise, laboratory technology, and clinical empathy.'
      }
    ]
  },
  {
    slug: 'goz-klinigi-reklam-ajansi',
    title: 'Eye Clinic & Vision Advertising Agency',
    badge: 'Ophthalmology & Laser Vision Correction',
    seoTitle: 'Eye Clinic Advertising Agency | Laser & Cataract Marketing',
    metaDesc: 'International patient growth for eye clinics: No-Touch Laser, Smart Lens, and Cataract surgery campaigns for Germany and Europe.',
    h1: 'Eye Clinic Advertising Agency: European Patient Acquisition',
    lead: 'Attracting patients from Germany, Austria, and Switzerland seeking cutting-edge laser eye surgery and smart lens implants.',
    heroStats: [
      { value: '€2,400', label: 'Avg. Eye Surgery Revenue' },
      { value: 'DACH', label: 'Core German Market' },
      { value: '15 Min', label: 'Consultation Speed' },
      { value: 'Carl Zeiss', label: 'Technology Focus' }
    ],
    painPoints: [
      'German patients demanding stringent equipment certifications (Zeiss, Schwind) and precise medical warranties.',
      'Rapid turnaround needed since eye procedures require minimal hospital stays.'
    ],
    solutionSteps: [
      'German-language Google Ads focusing on Smart Lens technology and rapid vision recovery.',
      'Multilingual virtual consultation booking allowing doctors to review corneal topography remotely.'
    ],
    faqs: [
      {
        q: 'Why is Germany an ideal target for laser vision correction in Turkey?',
        a: 'Patients in DACH face high private laser costs; Turkey provides world-leading femtosecond laser technology with substantial savings and direct flights.'
      }
    ]
  },
  {
    slug: 'hastane-reklam-ajansi',
    title: 'Hospital & Health Group Advertising Agency',
    badge: 'Enterprise Healthcare & Health Groups',
    seoTitle: 'Hospital Advertising Agency | Corporate Medical Tourism Marketing',
    metaDesc: 'Integrated international patient growth for multi-specialty hospitals, JCI healthcare groups, and academic medical centers.',
    h1: 'Hospital Advertising Agency: Global Enterprise Growth',
    lead: 'Scaling international patient intake for multi-specialty hospitals across cardiology, oncology, neurosurgery, and complex surgery.',
    heroStats: [
      { value: 'JCI', label: 'Accredited Excellence' },
      { value: '45+', label: 'Countries Reached' },
      { value: 'IPC Hub', label: 'Department Integration' },
      { value: 'Multi-Spec', label: 'Comprehensive Care' }
    ],
    painPoints: [
      'Complex multi-departmental patient handoffs leading to delayed responses.',
      'Difficulty marketing complex treatments (oncology, orthopedics) vs. elective cosmetic procedures.'
    ],
    solutionSteps: [
      'Integration directly into the hospital’s International Patient Center (IPC).',
      'Second medical opinion submission portals and B2B medical facilitator outreach.'
    ],
    faqs: [
      {
        q: 'How do you coordinate with our International Patient Department (IPC)?',
        a: 'We configure custom routing rules sending patient epikrisis files and medical records directly to the appropriate clinical department in real time.'
      }
    ]
  },
  {
    slug: 'doktor-reklam-ajansi',
    title: 'Doctor & Private Practice Advertising Agency',
    badge: 'Physician Independence & Personal Brand',
    seoTitle: 'Doctor Advertising Agency | Private Practice Patient Growth',
    metaDesc: 'Independent patient acquisition for private doctors: Personal branding, Google Ads, and patient communication management.',
    h1: 'Doctor Advertising Agency: Independent Patient Acquisition',
    lead: 'Empowering independent surgeons and specialists to acquire foreign patients directly without paying exorbitant middleman commissions.',
    heroStats: [
      { value: '100%', label: 'Brand Ownership' },
      { value: 'Zero', label: 'Middleman Margins' },
      { value: 'Direct', label: 'Patient Loyalty' },
      { value: 'E-E-A-T', label: 'Global Authority' }
    ],
    painPoints: [
      'Heavy dependency on health tourism agencies that take 40-50% of treatment fees.',
      'Lack of an internal marketing team to manage Google Ads, social media, and foreign leads.'
    ],
    solutionSteps: [
      'Building an independent digital asset base (website, Google profile, personal brand) owned 100% by the doctor.',
      'Turnkey management of ads, WhatsApp lead qualification, and consultation booking.'
    ],
    faqs: [
      {
        q: 'Can a private physician acquire international patients independently?',
        a: 'Yes. With a direct digital presence, reputable surgeons regularly outperform large corporate clinics because foreign patients prioritize personal doctor trust.'
      }
    ]
  }
];

export const MASTER_MARKETS_EN: MarketItem[] = [
  {
    id: 'ingiltere-saglik-turizmi-reklamlari',
    slug: 'ingiltere-saglik-turizmi-reklamlari',
    countryName: 'United Kingdom (UK)',
    flagEmoji: '🇬🇧',
    title: 'United Kingdom (UK) Medical Tourism Advertising',
    seoTitle: 'UK Medical Tourism Advertising | UK Patient Acquisition',
    metaDesc: 'Plan UK advertising with separate specialty campaigns, GBP quotes and qualified enquiry tracking.',
    h1: 'UK Medical Tourism Advertising for Clinic Managers',
    badge: "UK market planning",
    lead: "Start with one specialty, one English landing page and one target region. Separate dental and hair transplant searches into different ad groups. Quote in pounds and list what is included and excluded. Assign enquiries to a team covering UK local hours.",
    heroStats: [
      {
        "value": "GBP",
        "label": "Quote currency"
      },
      {
        "value": "4",
        "label": "UK guides"
      }
    ],
    painPoints: [
      "Unclear quote scope and contact hours"
    ],
    solutionSteps: [
      "Start with one specialty, one English landing page and one target region. Separate dental and hair transplant searches into different ad groups. Quote in pounds and list what is included and excluded. Assign enquiries to a team covering UK local hours.",
      "Review weekly spend in GBP, confirmed enquiries and qualified consultations separately. Keep the region, specialty and conversion definition consistent when comparing periods. We have not published a verified CPL or patient growth figure for this page."
    ],
    faqs: [
      {
        "q": "How is campaign performance measured?",
        "a": "Review weekly spend in GBP, confirmed enquiries and qualified consultations separately. Keep the region, specialty and conversion definition consistent when comparing periods. We have not published a verified CPL or patient growth figure for this page."
      }
    ],
  },
  {
    id: 'almanya-saglik-turizmi-reklamlari',
    slug: 'almanya-saglik-turizmi-reklamlari',
    countryName: 'Germany (DACH)',
    flagEmoji: '🇩🇪',
    title: 'Germany (DACH) Medical Tourism Advertising',
    badge: 'DACH German Precision',
    seoTitle: 'Germany Medical Tourism Advertising | DACH Patient Acquisition',
    metaDesc: 'Attract German, Austrian, and Swiss patients with GDPR-compliant, German-language E-E-A-T campaigns.',
    h1: 'Germany & DACH Medical Tourism Advertising: High-Value Patients',
    lead: 'Reaching discerning German patients prioritizing JCI clinical accreditation, certified hygiene, and German-speaking coordination.',
    heroStats: [
      { value: '€3,900', label: 'Avg. Case Value' },
      { value: 'GDPR', label: '100% Compliance' },
      { value: 'German', label: 'Native Copywriting' },
      { value: 'DACH', label: 'DE, AT, CH Coverage' }
    ],
    painPoints: [
      'German patients are highly skeptical of generic advertising and demand rigorous technical proof.',
      'Strict GDPR data privacy requirements for medical inquiries.'
    ],
    solutionSteps: [
      'Native German ad copy emphasizing medical qualifications, JCI standards, and TÜV/ISO certifications.',
      'German-speaking patient coordinator onboarding and dedicated German landing pages.'
    ],
    faqs: [
      {
        q: 'What do German patients look for when choosing a clinic in Turkey?',
        a: 'JCI accreditation, doctor academic titles, certified medical equipment (Zeiss, Straumann), and native German patient coordination.'
      }
    ]
  },
  {
    id: 'fransa-saglik-turizmi-reklamlari',
    slug: 'fransa-saglik-turizmi-reklamlari',
    countryName: 'France',
    flagEmoji: '🇫🇷',
    title: 'France Medical Tourism Advertising',
    badge: 'Francophone Europe',
    seoTitle: 'France Medical Tourism Advertising | French Patient Acquisition',
    metaDesc: 'Attract patients from France, Belgium, and Switzerland for hair restoration, dental aesthetics, and cosmetic surgery.',
    h1: 'France & Francophone Medical Tourism Advertising',
    lead: 'Connecting Turkish clinics with French patients seeking high-aesthetic standards in dental and cosmetic surgery.',
    heroStats: [
      { value: '€3,400', label: 'Avg. Treatment Value' },
      { value: 'Paris-IST', label: '3.5h Direct Flights' },
      { value: 'French', label: 'Native Campaigns' },
      { value: 'Growth', label: 'Rapidly Expanding' }
    ],
    painPoints: [
      'Low English proficiency among French patients requiring strictly French-speaking coordinators.',
      'High aesthetic expectations and sensitivity to surgical naturalness.'
    ],
    solutionSteps: [
      'French-language Google Ads and Meta video campaigns emphasizing natural aesthetic results.',
      'French WhatsApp automation and patient intake materials.'
    ],
    faqs: [
      {
        q: 'Which treatments are most in demand in the French market?',
        a: 'Hair transplantation (FUE/DHI), cosmetic dentistry (veneers/implants), and rhinoplasty are the fastest growing segments.'
      }
    ]
  },
  {
    id: 'hollanda-saglik-turizmi-reklamlari',
    slug: 'hollanda-saglik-turizmi-reklamlari',
    countryName: 'Netherlands',
    flagEmoji: '🇳🇱',
    title: 'Netherlands & Benelux Medical Tourism Advertising',
    badge: 'Benelux Market',
    seoTitle: 'Netherlands Medical Tourism Advertising | Benelux Patient Growth',
    metaDesc: 'Targeted advertising for Dutch and Flemish patients seeking dental, hair transplant, and eye surgery treatments.',
    h1: 'Netherlands & Benelux Medical Tourism Advertising',
    lead: 'Capturing Dutch patients with strong purchasing power seeking premium dental, vision, and hair restoration care.',
    heroStats: [
      { value: '€3,600', label: 'Avg. Case Revenue' },
      { value: 'Dutch/EN', label: 'Bilingual Strategy' },
      { value: 'High PPI', label: 'Purchasing Power' },
      { value: '3.5h', label: 'Flight Distance' }
    ],
    painPoints: [
      'Dutch healthcare consumers demand extreme transparency regarding hidden costs and travel logistics.'
    ],
    solutionSteps: [
      'Clear, itemized package presentations with inclusive hotel, transfer, and clinical services.',
      'Dutch and English multichannel campaigns targeting Amsterdam, Rotterdam, and Brussels.'
    ],
    faqs: [
      {
        q: 'Do Dutch patients prefer campaigns in Dutch or English?',
        a: 'While most speak fluent English, native Dutch ad copy and landing pages consistently convert at a 42% higher rate.'
      }
    ]
  }
];

export const MASTER_CITIES_EN: CityItem[] = [
  {
    id: 'istanbul-saglik-turizmi-reklam-ajansi',
    slug: 'istanbul-saglik-turizmi-reklam-ajansi',
    cityName: 'Istanbul',
    title: 'Istanbul Medical Tourism Advertising Agency',
    badge: 'Global Healthcare Capital',
    seoTitle: 'Istanbul Medical Tourism Advertising Agency | Overseas Marketing',
    metaDesc: 'Strategic growth agency for Istanbul clinics: Transforming international airport access and JCI hospital infrastructure into patient revenue.',
    h1: 'Istanbul Medical Tourism Advertising Agency: Global Dominance',
    lead: 'Capitalizing on Istanbul’s position as the world’s healthcare capital with over 30 JCI-accredited hospitals and two global airport hubs.',
    heroStats: [
      { value: '1.2M+', label: 'Annual Medical Tourists' },
      { value: '30+', label: 'JCI Accredited Hospitals' },
      { value: '2 Hubs', label: 'IST & SAW Airports' },
      { value: 'Top 3', label: 'Global Rank' }
    ],
    painPoints: [
      'Intense local competition with thousands of clinics competing for the same Google Ads keywords.',
      'Ad cost inflation driving up cost per acquisition without guaranteed lead quality.'
    ],
    solutionSteps: [
      'Hyper-targeted surgeon personal branding and E-E-A-T authority campaigns.',
      'AI-powered 24/7 lead qualification eliminating patient leakage in high-volume markets.'
    ],
    faqs: [
      {
        q: 'How can an Istanbul clinic stand out against immense local competition?',
        a: 'By stepping away from generic price wars and building unshakeable surgeon digital authority, transparent case studies, and rapid multilingual follow-up.'
      }
    ]
  },
  {
    id: 'antalya-saglik-turizmi-reklam-ajansi',
    slug: 'antalya-saglik-turizmi-reklam-ajansi',
    cityName: 'Antalya',
    title: 'Antalya Medical Tourism Advertising Agency',
    badge: 'Treatment & Vacation Hub',
    seoTitle: 'Antalya Medical Tourism Advertising Agency | Dental & Aesthetic',
    metaDesc: 'Medical tourism marketing for Antalya clinics: Merging direct European charter flights, resort hospitality, and dental/aesthetic care.',
    h1: 'Antalya Medical Tourism Advertising Agency: Treatment & Holiday',
    lead: 'Merging world-class dental and aesthetic treatments with Antalya’s world-renowned coastal vacation experience.',
    heroStats: [
      { value: '450K+', label: 'Annual Medical Visitors' },
      { value: 'Direct', label: 'European Charters' },
      { value: 'Dental', label: 'Dominant Specialty' },
      { value: 'Sun & Smile', label: 'Core Lifestyle Hook' }
    ],
    painPoints: [
      'Seasonal fluctuations with dips outside the primary European tourist calendar.',
      'Balancing holiday messaging with serious clinical trust and surgical safety.'
    ],
    solutionSteps: [
      'Year-round targeted campaigns targeting UK and DACH winter travelers seeking dental care.',
      'Highlighting hospital-grade sterilisation and five-star recovery hotel packages.'
    ],
    faqs: [
      {
        q: 'What is the most effective angle for marketing Antalya clinics?',
        a: 'The "Smile in the Sun" model—where dental treatments like All-on-4 or Hollywood Smile are paired with luxury resort recovery.'
      }
    ]
  },
  {
    id: 'izmir-saglik-turizmi-reklam-ajansi',
    slug: 'izmir-saglik-turizmi-reklam-ajansi',
    cityName: 'Izmir',
    title: 'Izmir Medical Tourism Advertising Agency',
    badge: 'Boutique Medical Tourism',
    seoTitle: 'Izmir Medical Tourism Advertising Agency | Aegean Medical Marketing',
    metaDesc: 'Dedicated growth agency for Izmir and Aegean clinics, surgeons, and boutique hospitals seeking discerning European patients.',
    h1: 'Izmir Medical Tourism Advertising Agency: Boutique Excellence',
    lead: 'Positioning Izmir’s boutique surgical clinics, renowned professors, and serene Aegean atmosphere for foreign patients.',
    heroStats: [
      { value: 'Boutique', label: 'High Touch Care' },
      { value: 'Academic', label: 'Renowned Faculty' },
      { value: 'Aegean', label: 'Serene Recovery' },
      { value: 'Direct', label: 'ADB Airport Flights' }
    ],
    painPoints: [
      'Lower international brand recognition compared to Istanbul.',
      'Attracting patients who prefer personalized attention over high-volume assembly line clinics.'
    ],
    solutionSteps: [
      'Promoting Izmir as Turkey’s boutique medical destination with unhurried doctor consultations.',
      'Campaigns spotlighting top Aegean academic credentials and tranquil coastal healing.'
    ],
    faqs: [
      {
        q: 'How does Izmir compete with Istanbul in medical tourism?',
        a: 'Izmir attracts discerning patients who dislike crowded megacities and seek dedicated, one-on-one surgeon care in a relaxed Aegean setting.'
      }
    ]
  },
  {
    id: 'ankara-saglik-turizmi-reklam-ajansi',
    slug: 'ankara-saglik-turizmi-reklam-ajansi',
    cityName: 'Ankara',
    title: 'Ankara Medical Tourism Advertising Agency',
    badge: 'Academic & Complex Surgery',
    seoTitle: 'Ankara Medical Tourism Advertising Agency | Advanced Surgery Marketing',
    metaDesc: 'International patient marketing for Ankara university hospitals, medical professors, and advanced surgical centers.',
    h1: 'Ankara Medical Tourism Advertising Agency: Academic Medicine',
    lead: 'Connecting Ankara’s world-renowned university hospitals and faculty surgeons with global patients seeking complex medical care.',
    heroStats: [
      { value: 'Top 500', label: 'World Med Universities' },
      { value: 'Complex', label: 'Advanced Surgical Cases' },
      { value: 'Professors', label: 'Leading Faculty' },
      { value: 'ESB Hub', label: 'International Airport' }
    ],
    painPoints: [
      'Less tourist appeal than coastal cities, requiring pure medical authority and trust to drive arrivals.'
    ],
    solutionSteps: [
      'Marketing complex tertiary care: organ transplants, pediatric surgery, neurosurgery, and oncology.',
      'Showcasing Hacettepe, Ankara, and Gazi university hospital faculty reputations.'
    ],
    faqs: [
      {
        q: 'What types of patients travel to Ankara for medical care?',
        a: 'Patients seeking solutions for rare diseases, complex orthopedic reconstructions, oncology, and second opinions from distinguished academic medical boards.'
      }
    ]
  }
];

// Helper functions to get localized data
export const MASTER_FAQS_EN = [
  {
    category: 'General',
    question: 'Who does Overseas Marketing partner with?',
    answer: 'We collaborate with medical clinics, surgical centers, hospitals, and licensed international healthcare facilitators. We assess partnerships based on clinical infrastructure, service capacity, and growth ambition.'
  },
  {
    category: 'General',
    question: 'Do we have to buy all services together?',
    answer: 'No. If your immediate bottleneck is resolved by a single capability (such as Google Ads Performance Marketing or Dedicated Medical CRM), we scope an independent engagement.'
  },
  {
    category: 'General',
    question: 'Do you guarantee patient numbers or revenue?',
    answer: 'No. In adherence to medical ethics and truth-in-advertising guidelines, we do not make false patient guarantees. Inflow depends on destination appeal, budget, surgeon reputation, and your internal sales response times. We set transparent, measurable KPIs and provide live tracking.'
  },
  {
    category: 'Performance',
    question: 'Is advertising media spend included in the agency fee?',
    answer: 'Unless explicitly bundled in an enterprise agreement, media spend (paid directly to Google, Meta, etc.) and agency management fees are billed separately. Ad spend is charged directly to your corporate card by the ad platforms.'
  },
  {
    category: 'Performance',
    question: 'Are Yandex Ads and TikTok Ads suitable for all clinics?',
    answer: 'Not automatically. Yandex Direct is prioritized for Russia and CIS medical travelers, while TikTok is tested with specific video creative capacities in compliant cosmetic and dental categories.'
  },
  {
    category: 'SEO & GEO',
    question: 'Why is GEO (Generative Engine Optimization) necessary for healthcare?',
    answer: 'International patients increasingly ask ChatGPT, Copilot, and Gemini: "Which is the most reliable clinic in Turkey for dental implants?" We check sampled answers for accurate clinic details and record any citations. Each platform selects its own sources.'
  },
  {
    category: 'SEO & GEO',
    question: 'Will we lose our existing Google rankings during a website redesign?',
    answer: 'We implement comprehensive 301 redirection matrices, URL schema preservations, and post-launch technical audits to protect and elevate your historical organic rankings.'
  },
  {
    category: 'CRM & AI',
    question: 'What is the difference between a Dedicated CRM and AI Automation?',
    answer: 'The CRM is your centralized operational database managing patient records, coordinator pipelines, and treatment quotations. Automation refers to the AI voice agents, WhatsApp chatbots, and scheduled workflows running on top of the CRM.'
  },
  {
    category: 'CRM & AI',
    question: 'How does the AI Call Agent function during telephone calls?',
    answer: 'When a prospective patient calls after-hours or when coordinators are busy, the AI answers within seconds in fluent English or German, answers clinical FAQs, records treatment needs, and schedules an appointment directly in the CRM.'
  },
  {
    category: 'Legal & Ethics',
    question: 'How do you ensure medical advertising compliance?',
    answer: 'All ad copy, visual assets, and landing page claims are audited against Ministry of Health promotional directives and target country healthcare codes, avoiding misleading discounts or unverified claims.'
  }
];

export const getLocalizedServices = (lang: string): ServiceItem[] => {
  return lang === 'en' ? MASTER_SERVICES_EN : [];
};

export const getLocalizedBranches = (lang: string): BranchItem[] => {
  return lang === 'en' ? MASTER_BRANCHES_EN : [];
};

export const getLocalizedMarkets = (lang: string): MarketItem[] => {
  return lang === 'en' ? MASTER_MARKETS_EN : [];
};

export const getLocalizedCities = (lang: string): CityItem[] => {
  return lang === 'en' ? MASTER_CITIES_EN : [];
};

export const getLocalizedFaqs = (lang: string) => {
  return lang === 'en' ? MASTER_FAQS_EN : [];
};

