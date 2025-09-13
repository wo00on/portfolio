import React, { useState } from "react";
import TechnicalRadarChart from "./TechnicalRadarChart";
import BusinessRadarChart from "./BusinessRadarChart";
import DocumentRadarChart from "./DocumentRadarChart";

const SkillsSection = () => {
  const [activeChart, setActiveChart] = useState(1);
  const [isHovered, setIsHovered] = useState(false);

  return (
    <section 
      id="skills" 
      className="py-24 bg-white flex flex-col items-center justify-center relative" // 중앙 정렬로 변경
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="w-full flex flex-col items-center px-8 md:px-16 lg:px-24">
        {/* 헤더 */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Skills</h2>
          <p className="text-lg text-gray-600">
            나의 기술적, 사업적, 문서적 역량을 시각화하여 보여줍니다.
          </p>
        </div>

        {/* 차트와 버튼 컨테이너 */}
        <div className="w-full flex flex-col items-center">
          {/* activeChart 상태에 따라 렌더링할 컴포넌트 선택 */}
          {activeChart === 1 ? (
            <TechnicalRadarChart />
          ) : activeChart === 2 ? (
            <BusinessRadarChart />
          ) : (
            <DocumentRadarChart />
          )}
          
          {isHovered && (
            <div className="mt-8 flex justify-center space-x-4 transition-opacity duration-300">
              <button
                className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-base transition-colors duration-300 ${
                  activeChart === 1 ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
                onMouseEnter={() => setActiveChart(1)}
              >
                1
              </button>
              <button
                className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-base transition-colors duration-300 ${
                  activeChart === 2 ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
                onMouseEnter={() => setActiveChart(2)}
              >
                2
              </button>
              <button
                className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-base transition-colors duration-300 ${
                  activeChart === 3 ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
                onMouseEnter={() => setActiveChart(3)}
              >
                3
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;