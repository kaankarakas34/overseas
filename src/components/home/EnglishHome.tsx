import React from 'react';
import { Hero } from '../Hero';
import { PartnerLogos } from '../PartnerLogos';
import { AgencyDecisionFramework } from '../AgencyDecisionFramework';
import { ServicesSection } from '../ServicesSection';
import { AiVisibilitySection } from '../AiVisibilitySection';
import { DoctorBrandingSection } from '../DoctorBrandingSection';
import { GrowthWorkflow } from '../GrowthWorkflow';
import { ReferencesLogos } from '../ReferencesLogos';
import { SpecialtiesSection } from '../SpecialtiesSection';
import { AboutSection } from '../AboutSection';
import { NewArticlesSlider } from '../NewArticlesSlider';
import { BlogSection } from '../BlogSection';
import { ContactSection } from '../ContactSection';

interface EnglishHomeProps {
  onSelectService: (serviceId: string) => void;
  onNavigateDoctorBranding: () => void;
  onOpenConsultation: () => void;
  scrollToSection: (id: string) => void;
}

// İngilizce ana sayfa, yeni tasarımın İngilizce metni hazır olana kadar önceki bölümleri kullanır.
export const EnglishHome: React.FC<EnglishHomeProps> = ({ onSelectService, onNavigateDoctorBranding, onOpenConsultation, scrollToSection }) => (
  <>
    <Hero
      onOpenConsultation={onOpenConsultation}
      onExploreServices={() => scrollToSection('kimler-icin')}
    />

    <PartnerLogos />

    {/* Master 8-Section Strategic Agency Decision Framework */}
    <AgencyDecisionFramework
      onOpenConsultation={onOpenConsultation}
      onSelectService={onSelectService}
    />

    <ServicesSection
      onSelectService={onSelectService}
      onOpenConsultation={onOpenConsultation}
    />

    <AiVisibilitySection />

    <DoctorBrandingSection
      onNavigateDoctorBranding={onNavigateDoctorBranding}
      onOpenConsultation={onOpenConsultation}
    />

    <GrowthWorkflow onOpenConsultation={onOpenConsultation} />

    <ReferencesLogos />

    <SpecialtiesSection onOpenConsultation={onOpenConsultation} />

    <AboutSection onOpenConsultation={onOpenConsultation} />

    {/* Yeni Makaleler & 2026 Mevzuat Slider */}
    <NewArticlesSlider />

    <BlogSection onOpenConsultation={onOpenConsultation} />

    <ContactSection />
  </>
);
