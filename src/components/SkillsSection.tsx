// import React from "react";
import TechnicalRadarChart from "./TechnicalRadarChart";
import BusinessRadarChart from "./BusinessRadarChart";

const SkillsSection = () => (
  <section id="skills" className="py-24 bg-white">
    <h2 className="text-4xl font-bold mb-6 text-center">Skills</h2>
    <div className="flex flex-col items-center gap-16">
      <TechnicalRadarChart />
      <BusinessRadarChart />
    </div>
  </section>
);

export default SkillsSection;