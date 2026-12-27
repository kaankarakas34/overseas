import React from 'react';
import organizationIdentity from '../data/organizationIdentity.json';
import { PROFILE_LINKEDIN, PROFILE_PERSON_ID, PROFILE_TITLE } from '../data/kaanProfile.mjs';
import { Helmet } from 'react-helmet-async';
import { ServiceItem, BranchItem, MarketItem, CityItem } from '../data/masterPlanData';
import { SERVICE_RELATIONS } from '../data/serviceRelations';
import { useLanguage } from '../context/LanguageContext';

export interface BreadcrumbItem {
  name: string;
  item: string;
}

interface JsonLdSchemaProps {
  type?: 'home' | 'service' | 'doctor-branding' | 'branch' | 'market' | 'city' | 'about' | 'policy';
  service?: ServiceItem;
  branch?: BranchItem;
  market?: MarketItem;
  city?: CityItem;
  faqs?: { q: string; a: string }[];
  customTitle?: string;
  customUrl?: string;
  customBreadcrumbs?: BreadcrumbItem[];
}

const DOMAIN = 'https://www.overseas.marketing';

// Kullanıcının 26.12.2026'da bildirdiği hizmet bölgesi; Hakkımızda metniyle aynı kalmalı.
const SERVICE_AREA = ['TR', 'MX', 'TH', 'GB', 'PL', 'PA', 'CH', 'DE', 'CN'];

// Sayfa yolunun İngilizcesi ekranda yazan adla aynıdır (TECH-08).
const EN_NAMES: Record<string, string> = {
  'Ana Sayfa': 'Home', Hizmetler: 'Services', 'Uzmanlık Alanları': 'Specialties', 'Hedef Ülkeler': 'Target Markets',
  'İçerik & Marka': 'Content & Brand', 'Doktor Marka Yönetimi': 'Doctor Brand Management',
  Hakkımızda: 'About Us', Yazarlar: 'Authors', 'Bilgi Merkezi': 'Knowledge Hub', 'Başarı Hikayeleri': 'Success Stories',
  İletişim: 'Contact', 'Teklif Al': 'Get a Quote', Metodoloji: 'Methodology', Referanslar: 'References', Ekibimiz: 'Our Team',
};

export const JsonLdSchema: React.FC<JsonLdSchemaProps> = ({
  type = 'home',
  service,
  branch,
  market,
  city,
  faqs,
  customTitle,
  customUrl,
  customBreadcrumbs
}) => {
  const { isEn } = useLanguage();
  // 1. Organization & ProfessionalService Schema
  const organizationSchema = {
    ...organizationIdentity,
    alternateName: 'Overseas Marketing Sağlık Turizmi Reklam Ajansı',
    image: `${DOMAIN}/images/hero_health_tech.jpg`,
    description: 'Overseas Marketing, İstanbul’da çalışan bir sağlık turizmi dijital pazarlama ve reklam ajansıdır. Klinik, hastane ve hekimler için reklam yönetimi, SEO, GEO, web sitesi, sosyal medya, CRM ve yapay zekâ otomasyonu hizmeti verir.',
    telephone: '+90 536 319 76 97',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Çeliktepe Mah. İsmet İnönü Cd. No:11/501',
      postalCode: '34413',
      addressLocality: 'Kağıthane',
      addressRegion: 'İstanbul',
      addressCountry: 'TR',
    },
    founder: {
      '@type': 'Person',
      '@id': PROFILE_PERSON_ID,
      name: 'Kaan Karakaş',
      jobTitle: PROFILE_TITLE,
      sameAs: [PROFILE_LINKEDIN]
    },
    sameAs: [
      'https://www.linkedin.com/company/overseas-marketing',
      'https://www.instagram.com/overseas.marketing/'
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Sağlık Turizmi Dijital Büyüme ve Pazarlama Hizmetleri',
      itemListElement: [
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Sağlık Turizmi Performans Pazarlama' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Uluslararası Sağlık Turizmi SEO ve GEO' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Saç Ekimi Reklam Ajansı Hizmeti' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Diş Kliniği Reklam Ajansı Hizmeti' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Doktor Marka Yönetimi' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Sağlık Turizmi CRM ve Yapay Zekâ Otomasyonu' } }
      ]
    },
    knowsAbout: [
      'Sağlık Turizmi Reklam Yönetimi',
      'Saç Ekimi Reklam Ajansı',
      'Diş Kliniği Reklam Ajansı',
      'Uluslararası SEO Hizmeti',
      'Generative Engine Optimization (GEO)',
      'Doktor Marka Yönetimi',
      'Sağlık Turizmi CRM ve Yapay Zekâ Otomasyonu',
      '2026 Sağlık Bakanlığı Sağlık Turizmi Tanıtım Mevzuatı'
    ],
  };

  // 2. Service Schema
  let serviceSchema = null;
  let activeTitle = customTitle || '';
  let activeUrl = customUrl || DOMAIN;

  if (type === 'service' && service) {
    activeTitle = service.title;
    activeUrl = customUrl || `${DOMAIN}/hizmetler/${service.id}`;
    serviceSchema = {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: service.title,
      description: service.metaDesc || service.shortDesc,
      provider: { '@type': 'ProfessionalService', '@id': organizationIdentity['@id'], name: 'Overseas Marketing', url: DOMAIN },
      areaServed: SERVICE_AREA,
      serviceType: service.category,
      url: activeUrl,
    };
  } else if (type === 'branch' && branch) {
    activeTitle = branch.title;
    activeUrl = `${DOMAIN}/${branch.slug}`;
    serviceSchema = {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: branch.title,
      description: branch.metaDesc || branch.shortDesc,
      provider: { '@type': 'ProfessionalService', '@id': organizationIdentity['@id'], name: 'Overseas Marketing', url: DOMAIN },
      areaServed: SERVICE_AREA,
      serviceType: 'Sağlık Turizmi Branş Pazarlaması',
      url: activeUrl,
    };
  } else if (type === 'market' && market) {
    activeTitle = market.title;
    activeUrl = `${DOMAIN}/${market.slug}`;
  } else if (type === 'city' && city) {
    activeTitle = city.title;
    activeUrl = `${DOMAIN}/${city.slug}`;
  }

  // 3. FAQ Schema
  const activeFaqs = faqs || service?.faq || branch?.faq || market?.faq || city?.faq || [];
  let faqSchema = null;
  if (activeFaqs && activeFaqs.length > 0) {
    faqSchema = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: activeFaqs.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.a,
        },
      })),
    };
  }

  // 4. Breadcrumb Schema (Standardized 2026 Hierarchy)
  let breadcrumbItems: { '@type': string; position: number; name: string; item: string }[] = [];

  if (customBreadcrumbs && customBreadcrumbs.length > 0) {
    breadcrumbItems = customBreadcrumbs.map((b, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: b.name,
      item: b.item.startsWith('http') ? b.item : `${DOMAIN}${b.item.startsWith('/') ? b.item : `/${b.item}`}`,
    }));
  } else {
    breadcrumbItems = [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Ana Sayfa',
        item: DOMAIN,
      },
    ];

    if (type === 'service' && service) {
      const rel = SERVICE_RELATIONS[service.id];
      breadcrumbItems.push({
        '@type': 'ListItem',
        position: 2,
        name: 'Hizmetler',
        item: `${DOMAIN}/hizmetler`,
      });

      if (rel && rel.parentHub) {
        breadcrumbItems.push({
          '@type': 'ListItem',
          position: 3,
          name: isEn ? rel.parentHub.titleEn : rel.parentHub.title,
          item: `${DOMAIN}${rel.parentHub.url}`,
        });
        breadcrumbItems.push({
          '@type': 'ListItem',
          position: 4,
          name: service.title,
          item: activeUrl,
        });
      } else {
        breadcrumbItems.push({
          '@type': 'ListItem',
          position: 3,
          name: service.title,
          item: activeUrl,
        });
      }
    } else if (type === 'doctor-branding') {
      breadcrumbItems.push(
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Hizmetler',
          item: `${DOMAIN}/hizmetler`,
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'İçerik & Marka',
          item: `${DOMAIN}/hizmetler/icerik-marka-yonetimi`,
        },
        {
          '@type': 'ListItem',
          position: 4,
          name: 'Doktor Marka Yönetimi',
          item: `${DOMAIN}/doktor-marka-yonetimi`,
        }
      );
    } else if (type === 'branch' && branch) {
      breadcrumbItems.push(
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Uzmanlık Alanları',
          item: `${DOMAIN}/sektorler`,
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: branch.title,
          item: `${DOMAIN}/${branch.slug}`,
        }
      );
    } else if (type === 'market' && market) {
      breadcrumbItems.push(
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Hedef Ülkeler',
          item: `${DOMAIN}/ulkeler`,
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: market.title,
          item: `${DOMAIN}/${market.slug}`,
        }
      );
    } else if (type === 'city' && city) {
      breadcrumbItems.push(
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Hizmetler',
          item: `${DOMAIN}/hizmetler`,
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: city.title,
          item: `${DOMAIN}/${city.slug}`,
        }
      );
    } else if (activeTitle && activeUrl !== DOMAIN) {
      breadcrumbItems.push({
        '@type': 'ListItem',
        position: 2,
        name: activeTitle,
        item: activeUrl,
      });
    }
  }

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: isEn ? breadcrumbItems.map(item => ({ ...item, name: EN_NAMES[item.name] ?? item.name })) : breadcrumbItems,
  };

  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(organizationSchema)}</script>
      {serviceSchema && <script type="application/ld+json">{JSON.stringify(serviceSchema)}</script>}
      {faqSchema && <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>}
      {breadcrumbItems.length > 1 && <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>}
    </Helmet>
  );
};
