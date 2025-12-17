import { useState, useEffect } from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import AboutProgram from './components/AboutProgram';
import WhyThisProgram from './components/WhyThisProgram';
import AlternatingSection from './components/AlternatingSection';
import Comparison from "./components/Comparison";
import RoadmapSection from './components/RoadmapSection';
import MegaDrive from './components/MegaDrive';
import JobRoles from './components/JobRoles';
import SkillsSection from './components/SkillsSection';
import Deliverables from './components/Deliverables';
import PlacementJourney from './components/PlacementJourney';
import ProgramFee from './components/ProgramFee';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import FinalCTA from './components/FinalCTA';
import { Footer } from './components/Footer';

// ⭐ Add the animated cursor line


function App() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white">

    

      <Header />
      <HeroSection scrollY={scrollY} />
      <AboutProgram />
      <WhyThisProgram scrollY={scrollY} />
      <AlternatingSection />
      <RoadmapSection />
      <MegaDrive scrollY={scrollY} />
      <JobRoles />
      <SkillsSection />
      <Deliverables />
        <Comparison />
      <PlacementJourney />
      <ProgramFee />
      <Testimonials />
      <FAQ />
      <FinalCTA />
      <Footer />
    </div>
  );
}

export default App;
