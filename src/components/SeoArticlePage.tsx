import { buildArticleSchema } from '../data/articleSchema.mjs';
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  Calendar, 
  Clock, 
  UserCheck, 
  ExternalLink, 
  ChevronDown, 
  ChevronUp, 
  CheckCircle2, 
  AlertCircle, 
  Sparkles, 
  ArrowRight,
  Building2,
  FileCheck,
  Share2
} from 'lucide-react';
import type { SeoArticleItem } from '../data/seoArticlesData';
import { AUTHOR_PATHS } from '../data/articleAuthor.mjs';
import { NOINDEX_URLS } from '../data/noindexUrls.mjs';
import { SEOHead } from './SEOHead';
import { ArcticBackdrop } from './ui/arctic-backdrop';
import { PageContents } from './ui/page-contents';
import { Breadcrumbs } from './ui/breadcrumbs';
import { SheenPillButton } from './ui/sheen-pill-button';
import { Helmet } from 'react-helmet-async';

interface SeoArticlePageProps {
  article: SeoArticleItem;
  onOpenConsultation: () => void;
}

export const SeoArticlePage: React.FC<SeoArticlePageProps> = ({ article, onOpenConsultation }) => {
  const navigate = useNavigate();
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [copied, setCopied] = useState(false);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  // Structured JSON-LD Data for Article, Breadcrumb and FAQPage
  const canonicalUrl = `https://www.overseas.marketing${article.url}`;

  const articleSchema = buildArticleSchema(article);

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: article.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.a
      }
    }))
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Ana Sayfa',
        item: 'https://www.overseas.marketing/'
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Sağlık Turizmi Rehberi',
        item: 'https://www.overseas.marketing/blog'
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: article.h1,
        item: canonicalUrl
      }
    ]
  };

  return (
    <div className="om-page min-h-screen overflow-x-clip pt-32 pb-24 sm:pt-36">
      <ArcticBackdrop />
      {/* SEO Head Tags */}
      <SEOHead
        title={article.seoTitle}
        description={article.metaDesc}
        canonicalUrl={canonicalUrl}
        hasEnAlternate={false}
        robots={NOINDEX_URLS.has(article.url) ? 'noindex, follow' : undefined}
      />

      {/* JSON-LD Injections */}
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(articleSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
      </Helmet>

      <div className="mx-auto max-w-[880px] px-5 sm:px-8">
        
        {/* Top Breadcrumbs & Back Button */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8 text-[15px] text-om-muted">
          <Breadcrumbs items={[{ name: 'Ana Sayfa', to: '/' }, { name: 'Sağlık Turizmi Rehberi', to: '/blog' }]} />

          <SheenPillButton
            onClick={() => navigate(-1)}
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Geri Dön</span>
          </SheenPillButton>
        </div>

        {/* Article Header Card */}
        <header className="mb-16 space-y-7">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="px-3 py-1 rounded-full bg-om-arctic border border-om-blue/20 text-[15px] font-semibold text-om-blue">
              {article.category}
            </span>
            <span className="px-2.5 py-0.5 rounded-md bg-white/60 text-om-muted text-[14px] font-medium">
              Odak: {article.primaryKeyword}
            </span>
          </div>

          <h1 className="text-[clamp(34px,5vw,58px)] font-bold leading-[1.08] text-om-navy text-balance">
            {article.h1}
          </h1>

          {/* E-E-A-T Meta Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-om-border text-[15px] text-om-muted">
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-1.5">
                <UserCheck className="w-4 h-4 text-om-blue" />
                <span>Hazırlayan: <Link to={AUTHOR_PATHS.tr} className="font-semibold text-om-blue underline underline-offset-4">{article.author}</Link></span>
              </div>
              {article.reviewer && (
                <>
                  <span>•</span>
                  <div className="flex items-center gap-1.5">
                    <FileCheck className="w-4 h-4 text-om-blue" />
                    <span>İnceleyen: <strong>{article.reviewer}</strong></span>
                  </div>
                </>
              )}
              <span>•</span>
              <div className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-om-blue" />
                <span>{article.readTime}</span>
                <span>· Yayın: {article.publishedDate}</span>
              </div>
            </div>

            <button
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg hover:bg-om-arctic text-om-blue font-semibold transition-colors cursor-pointer"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>{copied ? 'Bağlantı Kopyalandı!' : 'Paylaş'}</span>
            </button>
          </div>

          {/* Fast Direct Answer Callout Box */}
          <div className="p-5 rounded-2xl bg-om-arctic border border-om-blue/30 space-y-2">
            <div className="flex items-center gap-2 text-[15px] font-semibold text-om-blue">
              <Sparkles className="w-4 h-4 text-om-blue" />
              <span>Özet / Doğrudan Cevap</span>
            </div>
            <p className="text-[17px] text-om-navy leading-relaxed font-medium">
              {article.quickAnswer}
            </p>
          </div>
        </header>

        {/* Article Body Content */}
        <main className="space-y-16">
          {article.sections.length > 2 && (
            <PageContents label="İçindekiler" items={article.sections.map((section, idx) => ({ id: `bolum-${idx + 1}`, title: section.heading }))} />
          )}
          {article.sections.map((section, idx) => (
            <section key={idx} id={`bolum-${idx + 1}`} className="scroll-mt-32 space-y-6">
              <div className="space-y-2">
                <h2 className="text-[clamp(26px,3vw,36px)] font-bold leading-[1.15] text-om-navy text-balance">
                  {section.heading}
                </h2>
                {section.subheading && (
                  <p className="text-[16px] text-om-muted">{section.subheading}</p>
                )}
              </div>

              {section.paragraphs.map((p, pIdx) => (
                <p 
                  key={pIdx} 
                  className="text-[17px] text-om-muted leading-relaxed [&_a]:text-om-blue [&_a]:font-semibold [&_a]:underline hover:[&_a]:text-om-blue"
                  dangerouslySetInnerHTML={{ __html: p }}
                />
              ))}

              {/* Bullet Points */}
              {section.bulletPoints && section.bulletPoints.length > 0 && (
                <ul className="space-y-3 pt-2">
                  {section.bulletPoints.map((bp, bIdx) => (
                    <li key={bIdx} className="flex items-start gap-3 text-[17px] text-om-muted leading-relaxed [&_a]:text-om-blue [&_a]:font-semibold [&_a]:underline hover:[&_a]:text-om-blue">
                      <CheckCircle2 className="w-5 h-5 text-om-blue shrink-0 mt-0.5" />
                      <span dangerouslySetInnerHTML={{ __html: bp }} />
                    </li>
                  ))}
                </ul>
              )}

              {/* Comparison Table */}
              {section.table && (
                <div className="overflow-x-auto rounded-2xl border border-om-border mt-4">
                  <table className="w-full text-left border-collapse text-[16px]">
                    <thead>
                      <tr className="bg-om-navy text-white">
                        {section.table.headers.map((h, hIdx) => (
                          <th key={hIdx} className="py-3 px-4 font-semibold">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-om-border">
                      {section.table.rows.map((row, rIdx) => (
                        <tr key={rIdx} className={rIdx % 2 === 0 ? 'bg-white' : 'bg-om-arctic/60'}>
                          {row.map((cell, cIdx) => (
                            <td key={cIdx} className="py-3 px-4 text-om-muted">
                              {cIdx === 0 ? <strong>{cell}</strong> : cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {/* Callout Alert */}
              {section.callout && (
                <div className="p-4 rounded-xl bg-om-arctic border border-om-glacier text-om-navy text-[16px] flex items-start gap-3 mt-4">
                  <AlertCircle className="w-5 h-5 text-om-blue shrink-0 mt-0.5" />
                  <div>
                    <strong className="font-semibold block mb-0.5">{section.callout.title}</strong>
                    <span>{section.callout.text}</span>
                  </div>
                </div>
              )}
            </section>
          ))}

          {/* Official Sources Box (E-E-A-T & Mevzuat Uyumu) */}
          <div className="om-glass p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-2 text-[15px] font-semibold text-om-blue">
              <Building2 className="w-4 h-4 text-om-blue" />
              <span>Kaynaklar</span>
            </div>
            <p className="text-[16px] text-om-muted">
              Bu rehberde yararlanılan kaynaklar:
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              {article.officialSources.map((src, idx) => (
                <a
                  key={idx}
                  href={src.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-om-arctic hover:bg-om-arctic border border-om-border hover:border-om-blue/40 text-[15px] font-semibold text-om-navy transition-all"
                >
                  <span>{src.title}</span>
                  <ExternalLink className="w-3.5 h-3.5 text-om-blue" />
                </a>
              ))}
            </div>
          </div>

          {/* Sıkça Sorulan Sorular (FAQ Accordion) */}
          <div className="om-glass p-6 sm:p-10 space-y-6">
            <div className="space-y-1">
              <span className="text-[15px] font-semibold text-om-blue">
                Soru & Cevap
              </span>
              <h2 className="text-[clamp(26px,3vw,36px)] font-bold leading-[1.15] text-om-navy text-balance">
                Sıkça Sorulan Sorular
              </h2>
            </div>

            <div className="space-y-3">
              {article.faqs.map((faq, fIdx) => (
                <div
                  key={fIdx}
                  className="rounded-2xl border border-om-border overflow-hidden transition-colors"
                >
                  <button
                    aria-expanded={openFaqIndex === fIdx} onClick={() => toggleFaq(fIdx)}
                    className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 font-semibold text-[17px] text-om-navy hover:bg-om-arctic cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    {openFaqIndex === fIdx ? (
                      <ChevronUp className="w-4 h-4 text-om-blue shrink-0" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-om-blue shrink-0" />
                    )}
                  </button>

                  <div hidden={openFaqIndex !== fIdx} className="px-4 sm:px-5 pb-5 pt-1 text-[16px] text-om-muted leading-relaxed border-t border-om-border/60 bg-white/55">
                    {faq.a}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Internal Links Cluster */}
          <div className="om-glass p-6 sm:p-8 space-y-4">
            <h3 className="text-[22px] font-semibold text-om-navy">
              İlgili Sağlık Turizmi Rehberleri
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {article.internalLinks.map((link, lIdx) => (
                <Link
                  key={lIdx}
                  to={link.url}
                  className="p-3.5 rounded-xl bg-om-arctic hover:bg-om-arctic border border-om-border hover:border-om-blue/30 text-[16px] font-semibold text-om-navy hover:text-om-blue transition-all flex items-center justify-between group"
                >
                  <span>{link.title}</span>
                  <ArrowRight className="w-4 h-4 text-om-blue opacity-60 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                </Link>
              ))}
            </div>
          </div>

          {/* High Converting Commercial CTA Card */}
          {(() => {
            const isDoctorArticle = 
              article.url.includes('doktor') || 
              article.url.includes('hekim') || 
              article.category.toLowerCase().includes('doktor') ||
              article.primaryKeyword.toLowerCase().includes('doktor') ||
              article.primaryKeyword.toLowerCase().includes('hekim');

            return (
              <div className="rounded-3xl bg-om-navy p-8 text-center text-white sm:p-12 sm:text-left">
                <div className="max-w-2xl space-y-4">
                  <div className="inline-flex items-center gap-2 text-[15px] font-semibold text-om-glacier">
                    <Sparkles className="w-3.5 h-3.5 text-om-glacier" />
                    <span>{isDoctorArticle ? 'Doktor & Sağlık Kuruluşu Görünürlüğü' : 'Sağlık Kuruluşları İçin Stratejik Büyüme'}</span>
                  </div>
                  <h3 className="text-[clamp(26px,3vw,38px)] font-bold leading-[1.12] text-white text-balance">
                    {isDoctorArticle 
                      ? 'Doktor ve Çalıştığı Kuruluş İçin Dijital Görünürlük Değerlendirmesi İsteyin'
                      : 'Kliniğinizin Yurt Dışı Hasta Kazanım Potansiyelini Birlikte Analiz Edelim'}
                  </h3>
                  <p className="text-[17px] text-white/80 leading-relaxed">
                    {isDoctorArticle
                      ? '12 Kasım 2025 tanıtım yönetmeliğine uygun hekim dijital itibar mimarisi, E-E-A-T içerik stratejisi ve uluslararası hasta görünürlüğü değerlendirmesi için uzmanlarımızla görüşün.'
                      : 'Mevzuata tam uyumlu reklam kurguları, hedef ülke analizleri ve çok dilli CRM altyapımızla büyümenizi şansa bırakmayın.'}
                  </p>
                  <div className="pt-3 flex flex-wrap items-center gap-4 justify-center sm:justify-start">
                    <button
                      onClick={onOpenConsultation}
                      className="om-btn om-btn-primary cursor-pointer"
                    >
                      <span>{isDoctorArticle ? 'Görünürlük Değerlendirmesi İsteyin' : 'Ücretsiz Büyüme Analizi Talep Edin'}</span>
                      <ArrowRight className="w-4 h-4 text-white" />
                    </button>
                    <a
                      href="tel:05363197697"
                      className="om-btn border border-white/30 text-white hover:bg-white/10"
                    >
                      0536 319 76 97
                    </a>
                  </div>
                </div>
              </div>
            );
          })()}

        </main>

      </div>
    </div>
  );
};
