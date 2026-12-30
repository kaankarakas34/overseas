// GEO hizmetinin İngilizce gövdesi (ServiceDetailPage). Türkçe metin geoAgencyPage.mjs dosyasındadır; ikisi aynı yöntemi anlatır.

export const GEO_SERVICE_EN = {
  cta: 'Request a GEO measurement plan',
  sections: [
    {
      id: 'geo-nedir',
      kicker: 'Generative Engine Optimization',
      title: 'What is a GEO service?',
      image: 'geo_ai_search',
      text: [
        'Generative Engine Optimization (GEO) is the work of helping AI-generated answers describe a brand correctly and cite its website. It rests on technical access, clearly written content and consistent brand information.',
        'Answer engine optimization (AEO), LLM optimization and ChatGPT optimization are largely different names for the same work. The panel in the image is illustrative and contains no client data.',
      ],
    },
    {
      id: 'teslim',
      kicker: 'Deliverables',
      title: 'What do you receive?',
      image: 'hero_health_tech',
      text: ['Each stage ends with a document you can review.'],
      table: {
        head: ['Document', 'What it contains'],
        rows: [
          ['Question list', 'Questions your customers may ask, grouped by market, language and decision stage'],
          ['Baseline report', 'Tool, date, answer, whether the brand appears and which source is cited'],
          ['Access audit', 'Which crawlers can reach the site and which pages are indexed'],
          ['Correction list', 'Wrong facts, missing answers and conflicting pages, in order of priority'],
          ['Comparison report', 'The same questions measured again, including results that did not improve'],
        ],
      },
    },
    {
      id: 'ornek-sorular',
      kicker: 'Sample questions',
      title: 'Which questions do we ask AI tools?',
      text: [
        'One question does not show where your brand stands. We sort questions into five groups and read each group separately. The examples below use a dental clinic; your list is written for your own services and markets.',
        'It is easier to appear when the question already contains your name. We never merge the rates for questions with and without the brand name.',
      ],
      table: {
        head: ['Question group', 'Sample question', 'What we check in the answer'],
        rows: [
          ['Discovery', 'Which dental clinics in Istanbul treat patients from the UK?', 'Is the brand listed without being named?'],
          ['Selection', 'How should I choose a clinic for dental implants abroad?', 'Which websites does the answer cite?'],
          ['Brand', 'Where is [clinic name] and which treatments does it offer?', 'Are the address, services and doctors correct?'],
          ['Comparison', 'How does [clinic name] differ from similar clinics?', 'Is the difference based on a real fact?'],
          ['Market language', 'The discovery question, asked in the patient’s own language', 'Do both languages give the same facts?'],
        ],
      },
    },
    {
      id: 'tarayicilar',
      kicker: 'Access',
      title: 'Which AI crawler does what?',
      image: 'crm_ai_dashboard',
      text: ['A common mistake is to block all AI crawlers together. Crawlers used for training and crawlers used for search are different and are managed separately in robots.txt.'],
      table: {
        caption: 'Checked against the documentation of OpenAI, Perplexity and Google on 23 December 2026.',
        head: ['Crawler', 'Used for', 'If blocked'],
        rows: [
          ['OAI-SearchBot', 'ChatGPT search results', 'The site is not shown in ChatGPT search answers, though it may appear as a navigation link'],
          ['GPTBot', 'Training OpenAI models', 'Content is not used for training; the search setting is separate'],
          ['PerplexityBot', 'Perplexity search results', 'The site is less likely to appear in results'],
          ['Googlebot', 'Google Search and its AI features', 'Google cannot crawl the page'],
          ['Google-Extended', 'Content permission for Google AI products', 'Google Search is not affected'],
        ],
      },
      sources: [
        ['OpenAI: OAI-SearchBot and GPTBot', 'https://developers.openai.com/api/docs/bots'],
        ['Perplexity: PerplexityBot', 'https://docs.perplexity.ai/guides/bots'],
        ['Google: AI features and your website', 'https://developers.google.com/search/docs/appearance/ai-features'],
        ['Google: common crawlers and Google-Extended', 'https://developers.google.com/crawling/docs/crawlers-fetchers/google-common-crawlers'],
      ],
    },
    {
      id: 'surec',
      kicker: 'Process',
      title: 'How does the work proceed?',
      image: 'aesthetic_case_visual',
      text: ['We record the starting point before changing anything. Without it, nobody can show later what has changed.'],
      steps: [
        ['Measure and open access', 'We ask the agreed questions, save the answers, and remove robots, indexing and server barriers.'],
        ['Correct and write', 'We choose one page for each important question, put a short answer with sources near the top, and align names, addresses and expert details.'],
        ['Measure again', 'We repeat the same questions with the same method and choose the next month’s work from the result.'],
      ],
    },
    {
      id: 'olcum',
      kicker: 'Measurement',
      title: 'How is AI visibility measured?',
      image: 'dental_case_visual',
      text: ['An AI answer can change with the person, the day and the wording. That is why we agree on the measurement rules at the start and look at the whole question list, not at one screenshot.'],
      table: {
        head: ['Indicator', 'Calculation', 'What it does not show alone'],
        rows: [
          ['Mention rate', 'Answers naming the brand / questions asked', 'Whether the information is correct'],
          ['Accuracy rate', 'Answers with correct facts / answers naming the brand', 'Whether the user visits the site'],
          ['Citation rate', 'Answers linking to your site / questions asked', 'Whether the link is clicked'],
          ['Referrals', 'Analytics sessions from AI tools', 'People who see your name and search for it later'],
        ],
      },
    },
    {
      id: 'olcum-kurallari',
      kicker: 'Measurement rules',
      title: 'What stays the same between two measurements?',
      text: [
        'If even one word of a question changes, nobody can tell where the difference came from. We write these rules at the first measurement and keep them.',
        'One measurement does not show a trend. Before we call a change lasting, we wait to see it in the next measurement too.',
      ],
      table: {
        head: ['Rule', 'How we apply it'],
        rows: [
          ['Question text', 'Saved word for word. New questions are reported separately from the original list.'],
          ['Session', 'Each question is asked in a new chat, so one answer does not affect the next.'],
          ['Tool and account', 'We note the tool, whether an account was signed in and, if known, the model. Tools are not merged into one average.'],
          ['Country and language', 'We note where and in which language the question was asked. An answer collected in Türkiye is not presented as what a patient in Germany sees.'],
          ['Record', 'We keep the answer text, the date and the visible source links. You can ask for the record behind any number in the report.'],
          ['Unmeasured questions', 'If a tool asks for a login or gives no answer, we write “not measured”, not “absent”.'],
        ],
      },
    },
    {
      id: 'bulgudan-ise',
      kicker: 'From finding to action',
      title: 'What happens after the measurement?',
      text: ['The report does not end with a score. Each finding is paired with a task and a way to check it.'],
      table: {
        head: ['Finding', 'Task', 'How it is checked'],
        rows: [
          ['A crawler cannot reach the site', 'Correct robots.txt, firewall and server rules', 'Test the page again under the same crawler rule'],
          ['The address or a service is described wrongly', 'Find the source of the error and correct it on the site and in your profiles', 'Ask the same brand question again'],
          ['The brand is known but the site is not cited', 'Answer the question on one page, near the top and with sources', 'Look at the links shown in the answer'],
          ['The brand never appears unless it is named', 'Connect service, city and expertise clearly on one page; review the sites that are cited', 'Repeat the discovery questions in the next measurement'],
          ['Two languages give different facts', 'Compare the language versions and complete missing translations', 'Ask the question again in both languages'],
        ],
      },
    },
    {
      id: 'kendi-olcumumuz',
      kicker: 'Our own case',
      title: 'What did we find when we measured our own brand?',
      text: [
        'We applied the method to ourselves first. On 26 and 30 December 2026 we asked ChatGPT and Gemini about Overseas from Türkiye, with each question in a new chat.',
        'ChatGPT answered “Overseas Marketing nedir?” (“What is Overseas Marketing?”) by explaining the general concept of marketing abroad, not the company. Gemini gave an old address in the first measurement. We clarified the company description and service area on our site on 26 December, and the old address was absent from the answers we read on 30 December.',
        'We almost never appear when people look for an agency without naming us. We do not present that as a success; we keep tracking it.',
        'Gemini was signed in for the first measurement and signed out for the second, so the two results are not a like-for-like comparison. Two measurements four days apart do not prove a lasting change either.',
      ],
      table: {
        head: ['What we asked', 'ChatGPT', 'Gemini'],
        rows: [
          ['26 December: recognised correctly in 5 questions naming the brand', '4 of 5', '5 of 5'],
          ['26 December: mentioned in 15 questions not naming the brand', '0 of 15', '1 of 15'],
          ['30 December: recognised correctly in 5 questions naming the brand', '4 of 5', '5 of 5'],
          ['30 December: mentioned in 1 question not naming the brand', 'Not mentioned', 'Not mentioned'],
        ],
      },
    },
    {
      id: 'sinirlar',
      kicker: 'Limits',
      title: 'What do we not promise?',
      text: [
        'We do not guarantee that ChatGPT or any other tool will recommend you. The tool writes the answer, not the agency.',
        'We do not sell an llms.txt file or structured data alone as a GEO service, and we do not create fake reviews or forum posts.',
        'If your pages are not indexed yet, [international SEO](/hizmetler/uluslararasi-seo-hizmeti) comes first. If you need inquiries soon, [advertising management](/hizmetler/performans-pazarlama) is a better first step.',
      ],
    },
  ],
};
