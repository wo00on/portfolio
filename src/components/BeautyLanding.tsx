import React from 'react';
import Navigation from './Navigation';
import HeroSection from './HeroSection';
import ProjectsSection from './ProjectsSection';
import BusinessSection from './BusinessSection';
import MainSections from './MainSections';

const BeautyLanding: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-100">
      <Navigation />
      <HeroSection />
      <ProjectsSection />
      <BusinessSection />
      <MainSections />
    </div>
  );
};

export default BeautyLanding;