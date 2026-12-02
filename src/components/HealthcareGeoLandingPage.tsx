import { useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { ArrowRight, ClipboardList, Globe2, ScanSearch, Stethoscope } from 'lucide-react';
import { Link } from 'react-router-dom';
import { REFERENCE_LOGOS } from './ReferencesLogos';
import { SEOHead } from './SEOHead';
import './HealthcareGeoLandingPage.css';

type AnalysisReport = {
  summary: { overallScore: number };
  engineScores: { engine: string; score: number }[];
  testedQuestions: { question: string }[];
  prioritySteps: { title: string; desc: string }[];
};

const servicePath = '/hizmetler/geo-generative-engine-optimization';
const simulationNote = 'Rapor, örnek yapay zekâ yanıtlarının simülasyonudur. Skorlar tahminidir, platformlarda canlı arama yapılmaz.';
const scoreIsValid = (score: unknown) =>
  typeof score === 'number' && Number.isFinite(score) && score >= 0 && score <= 100;

function isAnalysisReport(value: AnalysisReport | null | undefined): value is AnalysisReport {
  return Boolean(
    scoreIsValid(value?.summary?.overallScore)
    && Array.isArray(value?.engineScores)
    && value.engineScores.length
    && value.engineScores.every((item) => typeof item?.engine === 'string' && scoreIsValid(item?.score))
    && Array.isArray(value.testedQuestions)
    && value.testedQuestions.length
    && value.testedQuestions.every((item) => typeof item?.question === 'string')
    && Array.isArray(value.prioritySteps)
    && value.prioritySteps.length
    && value.prioritySteps.every((item) => typeof item?.title === 'string' && typeof item?.desc === 'string'),
  );
}

function VisibilityAnalysis() {
  const [step, setStep] = useState<'website' | 'contact'>('website');
  const [siteDetails, setSiteDetails] = useState({ website: '', companyName: '' });
  const [report, setReport] = useState<AnalysisReport | null>(null);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState('');
  const panelHeading = useRef<HTMLHeadingElement>(null);
  const focusPanel = () => requestAnimationFrame(() => panelHeading.current?.focus());

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;

    const form = event.currentTarget;
    const fields = new FormData(form);
    const get = (name: string) => String(fields.get(name) ?? '').trim();
    if (step === 'website') {
      const address = get('website');
      try {
        const website = new URL(/^[a-z][a-z\d+.-]*:\/\//i.test(address) ? address : `https://${address}`);
        if (
          !['http:', 'https:'].includes(website.protocol) ||
          !website.hostname.includes('.') ||
          website.username ||
          website.password ||
          website.port ||
          /^\d+(\.\d+){3}$/.test(website.hostname)
        ) throw new Error('Invalid website');

        setSiteDetails({ website: website.origin + website.pathname, companyName: get('companyName') });
        setStep('contact');
        focusPanel();
      } catch {
        const websiteInput = form.elements.namedItem('website') as HTMLInputElement;
        websiteInput.setCustomValidity('Geçerli bir web sitesi adresi girin (ör. kliniginiz.com).');
        websiteInput.reportValidity();
      }
      return;
    }

    const specialty = get('specialty');
    const market = get('market');
    const sector = ['Sağlık turizmi ve sağlık hizmetleri', specialty, market && `Hedef pazar: ${market}`]
      .filter(Boolean)
      .join(' / ');

    setPending(true);
    setError('');
    try {
      const response = await fetch('/api/geo-visibility', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...siteDetails,
          fullName: get('fullName'),
          phone: get('phone'),
          email: get('email'),
          sector,
        }),
        signal: AbortSignal.timeout(55000),
      });
      if (!response.ok) throw new Error('Analysis request failed');

      const { success, data } = await response.json();
      if (success !== true || !isAnalysisReport(data)) throw new Error('Invalid analysis response');

      setReport(data);
      focusPanel();
    } catch {
      setError('Analiz şu anda tamamlanamadı. Bilgileriniz formda duruyor. Lütfen tekrar deneyin.');
    } finally {
      setPending(false);
    }
  }

  const panelTitle = report
    ? 'Yapay zekâ ön analiz raporunuz'
    : step === 'website' ? 'Ücretsiz görünürlük testi' : 'Analiz ve iletişim bilgileri';

  return (
    <section className="health-geo-panel" id="analiz" aria-labelledby="health-geo-panel-heading">
      <div className="health-geo-panel-top">
        <ScanSearch size={21} aria-hidden="true" />
        <h2 id="health-geo-panel-heading" ref={panelHeading} tabIndex={-1}>
          {panelTitle}
        </h2>
      </div>
      {report ? (
        <div className="health-geo-panel-body health-geo-report">
          <div className="health-geo-score">
            <span><strong>{Math.round(report.summary.overallScore)}</strong> / 100</span>
            <span>Simülasyon skoru</span>
          </div>
          <p className="health-geo-note">{simulationNote}</p>
          <details>
            <summary>Platform bazında tahmini skorlar</summary>
            <ul className="health-geo-scores">
              {report.engineScores.map(({ engine, score }, index) => (
                <li key={index}><span>{engine}</span><strong>{Math.round(score)} / 100</strong></li>
              ))}
            </ul>
          </details>
          <details>
            <summary>Örnek hasta sorguları</summary>
            <ul>{report.testedQuestions.map(({ question }, index) => <li key={index}>{question}</li>)}</ul>
          </details>
          <details open>
            <summary>Öncelikli iyileştirme önerileri</summary>
            <ol>
              {report.prioritySteps.map(({ title, desc }, index) => (
                <li key={index}><strong>{title}</strong><p>{desc}</p></li>
              ))}
            </ol>
          </details>
          <button type="button" className="health-geo-text-link" onClick={() => {
            setSiteDetails({ website: '', companyName: '' });
            setStep('website');
            setReport(null);
            focusPanel();
          }}>
            Yeni analiz yap
          </button>
        </div>
      ) : (
        <form className="health-geo-panel-body" onSubmit={handleSubmit}>
          <fieldset hidden={step !== 'website'} disabled={step !== 'website'} className="health-geo-fields health-geo-site-fields">
            <legend className="sr-only">Web sitesi bilgileri</legend>
            <label>
              Web sitesi adresi
              <input name="website" inputMode="url" autoComplete="url" placeholder="kliniginiz.com" required maxLength={300}
                defaultValue={siteDetails.website} onChange={(event) => event.currentTarget.setCustomValidity('')} />
            </label>
            <label>
              Doktor veya kurum adı
              <input name="companyName" placeholder="Dr. Ad Soyad veya klinik adı" required pattern=".*\S.*"
                maxLength={120} defaultValue={siteDetails.companyName} />
            </label>
          </fieldset>
          <div hidden={step !== 'contact'}>
            <div className="health-geo-site-summary">
              <strong>{siteDetails.companyName}</strong>
              <button type="button" className="health-geo-text-link" disabled={pending} onClick={() => {
                setError('');
                setStep('website');
                focusPanel();
              }}>Site bilgilerini düzenle</button>
            </div>
            <fieldset disabled={step !== 'contact' || pending} className="health-geo-fields">
              <legend className="sr-only">Branş, hedef pazar ve iletişim bilgileri</legend>
              <label>
                Branş veya hizmet <span>(isteğe bağlı)</span>
                <input name="specialty" placeholder="Örn. ağız ve diş sağlığı" maxLength={100} />
              </label>
              <label>
                Hedef pazar <span>(isteğe bağlı)</span>
                <input name="market" placeholder="Örn. Almanya" maxLength={100} />
              </label>
              <label className="health-geo-wide">
                Ad soyad
                <input name="fullName" autoComplete="name" required pattern=".*\S.*" maxLength={120} />
              </label>
              <label>
                E-posta
                <input name="email" type="email" autoComplete="email" required maxLength={254} />
              </label>
              <label>
                Telefon
                <input name="phone" type="tel" autoComplete="tel" required pattern="(?:[+\s\(\).\-]*[0-9]){7,15}[\s\(\).\-]*" maxLength={30} />
              </label>
            </fieldset>
            <p className="health-geo-note">
              Analiz için form bilgileri Yapay Zekâda Reklam altyapısına iletilir. Lütfen hasta bilgisi girmeyin.{' '}
              <Link to="/aydinlatma-metni">Aydınlatma metni</Link>
            </p>
          </div>
          {error && <p className="health-geo-error" role="alert">{error}</p>}
          {step === 'website' ? (
            <button className="health-geo-button" type="submit">
              Analize devam et <ArrowRight size={19} aria-hidden="true" />
            </button>
          ) : (
            <button className="health-geo-button" disabled={pending} type="submit">
              {pending ? 'Rapor hazırlanıyor…' : 'Görünürlüğümü analiz et'} <ArrowRight size={19} aria-hidden="true" />
            </button>
          )}
          <p className="health-geo-note health-geo-method">{simulationNote}</p>
          <p className="sr-only" role="status">{pending ? 'Analiz başladı. Rapor hazır olduğunda bu bölümde görünecek.' : ''}</p>
        </form>
      )}
    </section>
  );
}

const geoServices = [
  {
    icon: Stethoscope,
    title: 'Hekim ve klinik bilgilerini doğrulanabilir kılın',
    text: 'Hekim profillerini, uzmanlık alanlarını, kurum bilgilerini ve tedavi sayfalarını birbiriyle ilişkilendiriyoruz. Yazarlık, kaynaklar ve Schema.org verileriyle içeriklerin kime ait olduğunu açıkça gösteriyoruz.',
  },
  {
    icon: Globe2,
    title: 'Her hedef pazarda gerçek hasta sorularını yanıtlayın',
    text: 'Hedef ülkeye ve dile göre hasta sorgularını araştırıyoruz. Tedavi süreci, seyahat hazırlığı ve takip randevuları gibi konulara odaklanan çok dilli bir içerik planı hazırlıyoruz.',
  },
  {
    icon: ClipboardList,
    title: 'Görünürlüğü aynı sorgularla takip edin',
    text: 'GEO çalışmasında seçili sorguları düzenli aralıklarla tekrarlarız. Marka bahsini, sitenize verilen kaynak bağlantılarını ve yapay zekâ yönlendirmelerinden gelen trafiği izleriz.',
  },
];

export function HealthcareGeoLandingPage({ onOpenConsultation }: { onOpenConsultation: () => void }) {
  return (
    <div className="health-geo" lang="tr">
      <SEOHead
        title="Doktorlar ve Sağlık Turizmi İçin Yapay Zekâ Görünürlük Testi | Overseas Marketing"
        description="Doktor ve klinik web siteleri için ücretsiz GEO ön analizi. Örnek hasta sorgularını ve yapay zekâ görünürlüğü için iyileştirme önerilerini görün."
        canonicalUrl="https://www.overseas.marketing/saglik-turizmi-yapay-zeka-gorunurluk-testi"
        robots="noindex, follow"
        hasEnAlternate={false}
      />
      <section className="health-geo-hero" aria-labelledby="health-geo-title">
        <div className="health-geo-shell health-geo-hero-grid">
          <div className="health-geo-intro">
            <p className="health-geo-audience">Doktorlar ve sağlık turizmi ekipleri için</p>
            <h1 id="health-geo-title">Kliniğiniz yapay zekâ aramalarında görünüyor mu?</h1>
            <p className="health-geo-lede">Web sitenizi test edin ve branşınıza, hedef pazarınıza özel GEO önerileri alın.</p>
            <div className="health-geo-example">
              <ScanSearch size={20} aria-hidden="true" />
              <div>
                <p>Örnek hasta sorgusu</p>
                <blockquote>“Türkiye’de diş kliniği seçerken hangi bilgilere bakmalıyım?”</blockquote>
              </div>
            </div>
          </div>
          <VisibilityAnalysis />
        </div>
      </section>

      <section className="health-geo-references" aria-labelledby="health-geo-references-title">
        <div className="health-geo-shell">
          <div className="health-geo-reference-heading">
            <h2 id="health-geo-references-title">Sağlık alanındaki çalışmalarımız</h2>
            <Link className="health-geo-text-link" to="/referanslar">Tüm referanslar <ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
          <ul>
            {REFERENCE_LOGOS.slice(0, 6).map(({ src, alt }) => (
              <li key={src}><img src={src} alt={alt} width={144} height={65} loading="lazy" decoding="async" /></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="health-geo-shell health-geo-information" aria-labelledby="health-geo-information-title">
        <div>
          <h2 id="health-geo-information-title">Sağlık turizminde GEO nasıl çalışır?</h2>
          <p>Generative Engine Optimization (GEO), hekim ve klinik bilgilerinizin yapay zekâ aramalarında anlaşılmasını ve kaynak olarak kullanılabilmesini hedefler.</p>
          <Link className="health-geo-text-link" to={servicePath}>GEO hizmetini inceleyin <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
        <ul>
          {geoServices.map(({ icon: Icon, title, text }) => (
            <li key={title}>
              <Icon size={24} aria-hidden="true" />
              <div><h3>{title}</h3><p>{text}</p></div>
            </li>
          ))}
        </ul>
      </section>

      <section className="health-geo-next" aria-labelledby="health-geo-next-title">
        <div className="health-geo-shell">
          <div>
            <h2 id="health-geo-next-title">Kliniğiniz için bir GEO planı oluşturalım</h2>
            <p>Hangi hasta sorularından ve hedef pazarlardan başlayacağınızı birlikte belirleyelim.</p>
          </div>
          <button className="health-geo-button" type="button" onClick={onOpenConsultation}>
            GEO görüşmesi isteyin <ArrowRight size={18} aria-hidden="true" />
          </button>
        </div>
      </section>
    </div>
  );
}
