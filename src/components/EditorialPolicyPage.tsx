import React from 'react';
import { Link } from 'react-router-dom';
import { 
  ShieldCheck, 
  FileText, 
  CheckCircle2, 
  Search, 
  AlertTriangle, 
  RefreshCw, 
  Cpu, 
  ArrowRight,
  BookOpen
} from 'lucide-react';
import { SEOHead } from './SEOHead';
import { JsonLdSchema } from './JsonLdSchema';
import { useLanguage } from '../context/LanguageContext';

export const EditorialPolicyPage: React.FC = () => {
  const { isEn } = useLanguage();

  const principles = [
    {
      icon: <ShieldCheck className="w-6 h-6 text-[#446CB5]" />,
      title: isEn ? "Healthcare & Regulatory Compliance" : "Mevzuat ve Tanıtım İlkelerine Uyum",
      desc: isEn
        ? "When a guide explains a rule, it names the law or regulation behind it. We give no medical advice, promise no treatment results and never present a marketing claim as a clinical fact."
        : "Rehberlerde kuralı, dayandığı kanun veya yönetmelikle birlikte yazarız. Tıbbi tavsiye vermez, tedavi sonucu vaat etmez ve pazarlama cümlesini tıbbi gerçek gibi sunmayız."
    },
    {
      icon: <Search className="w-6 h-6 text-[#446CB5]" />,
      title: isEn ? "Primary Source Verification" : "Birincil ve Resmî Kaynak Doğrulaması",
      desc: isEn
        ? "For rules and figures we go first to official sources such as the Official Gazette, the Ministry of Health, USHAŞ and the Ministry of Trade. The sources we use are linked at the end of the guide. When an example calculation is an assumption, we say so."
        : "Mevzuat ve rakamlarda önce Resmî Gazete, Sağlık Bakanlığı, USHAŞ ve Ticaret Bakanlığı gibi resmî kaynaklara bakarız. Kullandığımız kaynakları rehberin sonunda bağlantısıyla veririz. Örnek hesaplar varsayımsa bunu yazarız."
    },
    {
      icon: <Cpu className="w-6 h-6 text-[#446CB5]" />,
      title: isEn ? "Use of AI Tools" : "Yapay Zekâ Kullanımı",
      desc: isEn
        ? "We may use AI tools for research, drafting and translation. An AI answer is not a source: rules and figures are tied to the original document, not to what a tool says."
        : "Araştırma, taslak ve çeviride yapay zekâ araçlarından yararlanabiliriz. Yapay zekâ yanıtı kaynak sayılmaz; kural ve rakamı aracın söylediğine değil, asıl belgeye bağlarız."
    },
    {
      icon: <RefreshCw className="w-6 h-6 text-[#446CB5]" />,
      title: isEn ? "Updates & Corrections" : "Güncelleme ve Düzeltme",
      desc: isEn
        ? "When a rule or figure changes, we correct the guide. The publication date and, if the guide has changed, the last update date are shown under its title."
        : "Kural veya rakam değiştiğinde rehberi düzeltiriz. Yayın tarihi ve sonradan değiştiyse son güncelleme tarihi, rehberin başlığının altında yazar."
    }
  ];

  const editorialSteps = [
    {
      step: "01",
      title: isEn ? "Topic Selection & Search Intent Mapping" : "Konu Belirleme ve Arama Niyeti Tespiti",
      desc: isEn 
        ? "Topics are derived from real clinic challenges, foreign patient inquiries, and regulatory requirements rather than generic keyword stuffing."
        : "Konular anahtar kelime doldurmak için değil; kliniklerin, hekimlerin ve uluslararası hasta adaylarının gerçek soru ve ihtiyaçlarından türetilir."
    },
    {
      step: "02",
      title: isEn ? "Reading the Source" : "Kaynağı Okuma",
      desc: isEn 
        ? "We read the relevant text from the Ministry of Health, USHAŞ, the Ministry of Trade and, where needed, the target country’s own authority."
        : "Sağlık Bakanlığı, USHAŞ, Ticaret Bakanlığı ve gerekiyorsa hedef ülkenin kendi kurumunun ilgili metni okunur."
    },
    {
      step: "03",
      title: isEn ? "Named Author" : "Yazar Adı",
      desc: isEn 
        ? "Each guide carries the name of the person who prepared it. The name links to that person’s profile page."
        : "Her rehberde hazırlayanın adı yazar. Ada tıklayınca kişinin tanıtım sayfası açılır."
    },
    {
      step: "04",
      title: isEn ? "Legal Review" : "Hukuki İnceleme",
      desc: isEn 
        ? "If a lawyer has read a guide, their name appears next to the author. Guides without that line are general information; ask your own adviser before you decide."
        : "Bir rehberi hukukçu okuduysa adı, yazarın yanında yer alır. Bu satırın olmadığı rehberler genel bilgidir; karar vermeden önce danışmanınıza sorun."
    }
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#222222] pt-28 pb-20">
      <SEOHead
        title={isEn ? "Editorial Policy & Publishing Standards | Overseas Marketing" : "Yayın İlkeleri ve Editoryal Politika | Overseas Marketing"}
        description={isEn
          ? "Our editorial policy: How Overseas Marketing researches, fact-checks, authors, and reviews healthcare growth guides and regulatory analysis."
          : "Overseas Marketing yayın ilkeleri: Sağlık turizmi pazarlaması, mevzuat analizleri ve rehberlerimizin hazırlanış, doğrulama ve editoryal denetim süreçleri."}
        canonicalUrl="https://www.overseas.marketing/yayin-ilkeleri"
      />
      <JsonLdSchema 
        type="service" 
        customTitle={isEn ? 'Editorial Policy & Publishing Standards' : 'Yayın İlkeleri ve Editoryal Politika'}
        customUrl="https://www.overseas.marketing/yayin-ilkeleri"
      />

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EEF3FB] border border-[#446CB5]/20 text-xs font-semibold text-[#446CB5] mb-4">
          <BookOpen className="w-3.5 h-3.5" />
          <span>{isEn ? "Editorial Policy" : "Yayın İlkeleri"}</span>
        </div>
        <h1 className="font-['Inter_Tight'] text-3xl sm:text-5xl font-extrabold text-[#16202E] tracking-tight leading-tight mb-6 max-w-4xl">
          {isEn ? (
            <>Our Commitment to <span className="text-[#446CB5]">Truthful, Verifiable & Regulatory-Compliant</span> Knowledge.</>
          ) : (
            <>Doğrulanabilir, Mevzuata Uygun ve <span className="text-[#446CB5]">Şeffaf Bilgi Üretim</span> İlkelerimiz.</>
          )}
        </h1>
        <p className="text-lg text-[#595F69] max-w-3xl leading-relaxed">
          {isEn
            ? "Health tourism and physician communication are sensitive, both ethically and legally. This page explains how we prepare our guides, which sources we use and how we correct mistakes."
            : "Sağlık turizmi ve hekim iletişimi, hem etik hem de yasal açıdan en yüksek hassasiyet gerektiren alanlardandır. Bu sayfada rehberlerimizi nasıl hazırladığımızı, hangi kaynaklara baktığımızı ve hataları nasıl düzelttiğimizi anlatıyoruz."}
        </p>
      </section>

      {/* Direct Answer Summary Block */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="p-6 sm:p-8 rounded-3xl bg-[#EEF3FB] border border-[#446CB5]/20">
          <h2 className="text-xs font-bold uppercase tracking-wider text-[#446CB5] mb-2">
            {isEn ? "Direct Summary / Editorial Standard" : "Özet / Editoryal Standartlarımız"}
          </h2>
          <p className="text-base text-[#16202E] font-medium leading-relaxed">
            {isEn
              ? "Overseas Marketing produces content strictly as a digital marketing, technology, and analytics agency. We do not provide medical services, clinical advice, or patient outcome guarantees. Our content is designed to inform healthcare executives, physicians, and clinic managers on sustainable patient acquisition, international advertising law, and technological infrastructure."
              : "Overseas Marketing, içeriklerini bir dijital pazarlama, yazılım ve veri analitiği ajansı kimliğiyle üretir. Şirketimiz sağlık hizmeti sunmaz, tıbbi tavsiye vermez ve tedavi garantisi vaat etmez. İçeriklerimizin amacı; klinik yöneticileri, hekimler ve sağlık turizmi paydaşlarına sürdürülebilir hasta kazanımı, yasal reklam sınırları, CRM süreçleri ve yapay zekâ teknolojileri konusunda doğru ve tarafsız bilgi sunmaktır."}
          </p>
        </div>
      </section>

      {/* Core Principles Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <h2 className="font-['Inter_Tight'] text-2xl sm:text-3xl font-bold text-[#16202E] mb-10">
          {isEn ? "Four Pillars of Our Editorial Process" : "Editoryal Sürecimizin Dört Temel İlkesi"}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {principles.map((item, idx) => (
            <div key={idx} className="p-8 rounded-3xl bg-white border border-[#DDE2E8] shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-2xl bg-[#EEF3FB] flex items-center justify-center mb-6">
                {item.icon}
              </div>
              <h3 className="font-['Inter_Tight'] text-xl font-bold text-[#16202E] mb-3">
                {item.title}
              </h3>
              <p className="text-[#595F69] text-sm sm:text-base leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Workflow Steps */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="bg-white rounded-3xl border border-[#DDE2E8] p-8 sm:p-12 shadow-sm">
          <h2 className="font-['Inter_Tight'] text-2xl sm:text-3xl font-bold text-[#16202E] mb-8">
            {isEn ? "How a Guide Is Prepared" : "Bir Rehber Nasıl Hazırlanır?"}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {editorialSteps.map((s, idx) => (
              <div key={idx} className="relative">
                <span className="text-4xl font-extrabold text-[#446CB5]/20 block mb-2 font-mono">
                  {s.step}
                </span>
                <h3 className="font-['Inter_Tight'] text-lg font-bold text-[#16202E] mb-2">
                  {s.title}
                </h3>
                <p className="text-sm text-[#595F69] leading-relaxed">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Corrections and Contact */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-10 rounded-3xl bg-[#16202E] text-white flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold mb-2">
              {isEn ? "Notice an Inaccuracy or Regulatory Change?" : "Bir Hata veya Mevzuat Değişikliği mi Fark Ettiniz?"}
            </h2>
            <p className="text-slate-300 text-sm max-w-2xl leading-relaxed">
              {isEn
                ? "We take factual accuracy seriously. If you identify an outdated citation, a legal change, or an unclear statement, please write to us at info@overseas.marketing."
                : "Bilgi doğruluğuna azami önem veriyoruz. Rehberlerimizde güncelliğini yitirmiş bir kaynak, değişen bir yönetmelik maddesi veya düzeltilmesi gereken bir veri tespit ederseniz lütfen info@overseas.marketing adresine yazın."}
            </p>
          </div>
          <Link
            to="/iletisim"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#446CB5] hover:bg-[#355694] text-white font-semibold text-sm transition-colors shrink-0"
          >
            <span>{isEn ? "Contact Us" : "Bize Yazın"}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
};
