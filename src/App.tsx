import { useState } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { HeroSection } from './components/sections/HeroSection';
import { MarqueeSection } from './components/sections/MarqueeSection';
import { AboutSection } from './components/sections/AboutSection';
import { ServicesSection } from './components/sections/ServicesSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { CredentialsSection } from './components/sections/CredentialsSection';
import { ContactModal } from './components/ui/ContactModal';
import { ScrollToTopButton } from './components/ui/ScrollToTopButton';

export function App() {
  const [isContactOpen, setIsContactOpen] = useState(false);

  return (
    <div className="bg-[#141415] text-[#ededed] font-sans min-h-screen relative selection:bg-[#232325] selection:text-[#ededed] overflow-x-clip">
      {/* 1. Hero Section */}
      <HeroSection onContactClick={() => setIsContactOpen(true)} />

      {/* 2. Technologies Marquee Section */}
      <MarqueeSection />

      {/* 3. About Section */}
      <AboutSection onContactClick={() => setIsContactOpen(true)} />

      {/* 4. Capabilities / Expertise Section */}
      <ServicesSection />

      {/* 5. Featured Projects Section */}
      <ProjectsSection />

      {/* 6. Credentials & Leadership Section */}
      <CredentialsSection onContactClick={() => setIsContactOpen(true)} />

      {/* Interactive Contact Modal */}
      <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />

      {/* Floating Scroll-To-Top Button */}
      <ScrollToTopButton />

      {/* Vercel Web Analytics */}
      <Analytics />
    </div>
  );
}

export default App;
