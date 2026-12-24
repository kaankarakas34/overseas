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
