import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  BookOpen, 
  Search, 
  ArrowRight, 
  CheckCircle2, 
  Clock, 
  Tag,
  ShieldCheck,
  TrendingUp,
  Cpu,
  FileCheck
} from 'lucide-react';
import { cardsFor } from '../data/articleCards';
import { SEOHead } from './SEOHead';
import { ArcticBackdrop } from './ui/arctic-backdrop';
import { JsonLdSchema } from './JsonLdSchema';
import { useLanguage } from '../context/LanguageContext';

export const BlogIndexPage: React.FC = () => {
  const { isEn } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCluster, setSelectedCluster] = useState('all');

  // 10 Topic Clusters from Master Prompt
  const clusters = [
    { id: 'all', title: isEn ? "All Guides" : "Tüm Rehberler" },
    { id: 'pazarlama', title: isEn ? "Marketing & Acquisition" : "Sağlık Turizmi Pazarlaması" },
    { id: 'seo-geo', title: isEn ? "SEO & GEO" : "SEO ve GEO" },
    { id: 'reklam', title: isEn ? "Google Ads & Meta" : "Google Ads & Meta Reklamları" },
    { id: 'web-cro', title: isEn ? "Web & Landing Page" : "Web, Landing Page & CRO" },
    { id: 'crm-ai', title: isEn ? "CRM & AI Automation" : "CRM & Yapay Zekâ" },
    { id: 'doktor', title: isEn ? "Doctor Branding" : "Doktor Marka Yönetimi" },
    { id: 'mevzuat', title: isEn ? "Regulations & Incentives" : "Mevzuat & Teşvikler" }
  ];

  // Filter non-academic, high-value articles
  const cleanArticles = cardsFor(isEn).filter(a => 
    !a.url.includes('taban-puanlari') && 
    !a.url.includes('dgs') && 
    !a.url.includes('slayt') && 
    !a.url.includes('tezleri') && 
    !a.url.includes('is-ilanlari') && 
    !a.url.includes('cumhuriyet-universitesi')
  );

  const filteredArticles = cleanArticles.filter(a => {
    const matchesSearch = a.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          a.primaryKeyword.toLowerCase().includes(searchTerm.toLowerCase());
    if (selectedCluster === 'all') return matchesSearch;
    if (selectedCluster === 'mevzuat') {
      return matchesSearch && (a.url.includes('yetki-belgesi') || a.url.includes('tesvik') || a.url.includes('yonetmelik') || a.url.includes('hukuku'));
    }
    if (selectedCluster === 'reklam') {
      return matchesSearch && (a.url.includes('ads') || a.url.includes('reklam'));
    }
    if (selectedCluster === 'seo-geo') {
      return matchesSearch && (a.url.includes('seo') || a.url.includes('geo'));
    }
    if (selectedCluster === 'doktor') {
      return matchesSearch && (a.url.includes('doktor') || a.url.includes('hekim'));
    }
    return matchesSearch;
  });

  return (
    <div className="om-page min-h-screen overflow-x-clip pt-32 pb-24 sm:pt-36">
      <ArcticBackdrop />
      <SEOHead
        title={isEn ? "Healthcare Tourism Knowledge Base & Research Guides | Overseas Marketing" : "Sağlık Turizmi Rehberi ve Bilgi Merkezi | Overseas Marketing"}
        description={isEn
          ? "Comprehensive healthcare tourism marketing knowledge base: SEO, GEO, Google Ads, Meta ads, WhatsApp CRM, and Ministry regulations."
          : "Sağlık turizmi pazarlaması, SEO, GEO, Google Ads reklamları, mevzuat, yetki belgeleri ve hasta kazanımı hakkında kapsamlı rehberler."}
        canonicalUrl="https://www.overseas.marketing/blog"
      />
      <JsonLdSchema type="home" customTitle="Bilgi Merkezi" customUrl="https://www.overseas.marketing/blog" />

      {/* Hero */}
      <section className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 mb-12">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-om-arctic border border-om-blue/20 text-[15px] font-semibold text-om-blue mb-4">
          <BookOpen className="w-3.5 h-3.5" />
          <span>{isEn ? "Strategic Knowledge Base" : "Sağlık Turizmi Bilgi Merkezi"}</span>
        </div>
        <h1 className="mb-6 max-w-4xl text-[clamp(38px,5vw,68px)] font-bold leading-[1.06] text-om-navy text-balance">
          {isEn ? (
            <>Practical guides for <span className="text-om-blue">international patient acquisition</span>.</>
          ) : (
            <>Sağlık turizminde büyümek için <span className="text-om-blue">kapsamlı sektörel rehberler</span>.</>
          )}
        </h1>
        <p className="text-lg text-om-muted max-w-3xl leading-relaxed mb-8">
          {isEn
            ? "Actionable medical marketing research, regulatory checklists, cost calculations, and technical benchmarks produced by Overseas Marketing specialists."
            : "Sağlık Bakanlığı tanıtım mevzuatından Google Ads kampanya kurgularına, çok dilli SEO'dan WhatsApp CRM otomasyonuna kadar kliniğinizi büyütecek içerik kütüphanemiz."}
        </p>

        {/* Search Bar */}
        <div className="relative max-w-xl">
          <Search className="pointer-events-none z-10 w-5 h-5 text-om-muted absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder={isEn ? `Search ${cleanArticles.length} healthcare guides (e.g. authorisation, Google Ads, SEO)...` : `${cleanArticles.length} rehber içinde arama yapın (ör. yetki belgesi, teşvikler, Google Ads)...`}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="om-glass w-full pl-12 pr-4 py-3.5 focus:border-om-blue focus:outline-none text-[17px]"
          />
        </div>
      </section>

      {/* Cluster Filter Buttons */}
      <section className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 mb-12">
        <div className="flex flex-wrap gap-2">
          {clusters.map((cl) => (
            <button
              key={cl.id}
              onClick={() => setSelectedCluster(cl.id)}
              className={`px-4 py-2 rounded-xl text-[16px] font-semibold transition-colors ${
                selectedCluster === cl.id
                  ? 'bg-om-blue text-white'
                  : 'bg-om-arctic/60 border border-om-border text-om-muted hover:text-om-navy hover:border-om-blue'
              }`}
            >
              {cl.title}
            </button>
          ))}
        </div>
      </section>

      {/* Articles Grid */}
      <section className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 mb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredArticles.map((art) => (
            <article
              key={art.id}
              className="om-glass p-8 hover:border-om-blue hover:shadow-lg transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <span className="px-2.5 py-1 rounded-md bg-om-arctic text-om-blue text-[14px] font-semibold">
                    {art.label}
                  </span>
                  <span className="text-[15px] text-om-muted font-medium">
                    {art.readTime}
                  </span>
                </div>

                <h2 className="mb-3 line-clamp-2 text-[22px] font-semibold leading-snug text-om-navy transition-colors group-hover:text-om-blue">
                  {art.title}
                </h2>

                <p className="text-[16px] text-om-muted leading-relaxed mb-6 line-clamp-3">
                  {art.quickAnswer || art.metaDesc}
                </p>
              </div>

              <div className="pt-4 border-t border-om-border flex items-center justify-between">
                <Link
                  to={art.url}
                  className="font-semibold text-[16px] text-om-blue group-hover:text-om-blue flex items-center gap-1.5 transition-colors"
                >
                  <span>{isEn ? "Read Full Guide" : "Rehberi Oku"}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};
