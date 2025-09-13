import React, { useEffect, useState } from "react";

const TechnicalRadarChart = () => {
  const skills: { name: string; value: number }[] = [
    { name: "Front-End", value: 85 },
    { name: "Back-End", value: 78 },
    { name: "DevOps", value: 82 },
    { name: "AI/ML", value: 75 },
    { name: "AI 활용 능력", value: 70 },
  ];
  
  const details = [
    { name: "Front-End", description: "React, Next.js 기반의 복잡한 UI/UX 개발 경험이 풍부하며, CSS/SCSS 및 Tailwind CSS를 활용한 반응형 웹 디자인에 능숙합니다." },
    { name: "Back-End", description: "Node.js와 Express를 활용한 RESTful API 설계 및 개발 경험이 있으며, Firebase, MongoDB 등의 데이터베이스를 다룰 수 있습니다." },
    { name: "DevOps", description: "AWS 기반의 서버리스 아키텍처(Lambda, API Gateway)를 이해하며, CI/CD 파이프라인 구축 경험을 통해 배포 자동화를 효율적으로 관리합니다." },
    { name: "AI/ML", description: "Python 기반의 머신러닝 모델 학습 및 배포 경험이 있으며, TensorFlow와 PyTorch를 활용한 딥러닝 프로젝트에 참여했습니다." },
    { name: "AI 활용 능력", description: "ChatGPT, Midjourney 등 최신 AI 도구를 업무 생산성 향상에 적극적으로 활용하며, AI 기술 동향을 꾸준히 학습하고 있습니다." }
  ];

  const [animationProgress, setAnimationProgress] = useState<number>(0);
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const [showDetails, setShowDetails] = useState<boolean>(false);

  useEffect(() => {
    let frame = 0;
    const steps = 60;
    const intervalTime = 20;
    const interval = setInterval(() => {
      frame++;
      setAnimationProgress(frame / steps);
      if (frame >= steps) {
        clearInterval(interval);
      }
    }, intervalTime);
    return () => clearInterval(interval);
  }, []);

  const svgSize = 500;
  const center = svgSize / 2;
  const radarChartRadius = 200;
  const labelOffset = 30;

  const createRadarPath = (values: number[]): string => {
    const points = values.map((value, index) => {
      const angle = (index * 2 * Math.PI) / 5 - Math.PI / 2;
      const radius = (value / 100) * radarChartRadius * animationProgress;
      const x = center + radius * Math.cos(angle);
      const y = center + radius * Math.sin(angle);
      return `${x},${y}`;
    });
    return `M ${points.join(" L ")} Z`;
  };

  const createGridLines = (levels: number = 5) => {
    const lines = [];

    for (let i = 1; i <= levels; i++) {
      const currentRadius = (i / levels) * radarChartRadius;
      const points = [];
      for (let j = 0; j < 5; j++) {
        const angle = (j * 2 * Math.PI) / 5 - Math.PI / 2;
        const x = center + currentRadius * Math.cos(angle);
        const y = center + currentRadius * Math.sin(angle);
        points.push(`${x},${y}`);
      }
      lines.push(
        <polygon
          key={`grid-${i}`}
          points={points.join(" ")}
          fill="none"
          stroke="#E0E7FF"
          strokeWidth="1"
          strokeDasharray={i === levels ? "0" : "4 2"}
        />
      );
    }

    for (let i = 0; i < 5; i++) {
      const angle = (i * 2 * Math.PI) / 5 - Math.PI / 2;
      const x = center + radarChartRadius * Math.cos(angle);
      const y = center + radarChartRadius * Math.sin(angle);
      lines.push(
        <line
          key={`spoke-${i}`}
          x1={center}
          y1={center}
          x2={x}
          y2={y}
          stroke="#E0E7FF"
          strokeWidth="1"
        />
      );
    }
    return lines;
  };

  const getLabelPosition = (index: number) => {
    const angle = (index * 2 * Math.PI) / 5 - Math.PI / 2;
    const x = center + (radarChartRadius + labelOffset) * Math.cos(angle);
    const y = center + (radarChartRadius + labelOffset) * Math.sin(angle);

    let textAnchor: "start" | "middle" | "end" = "middle";
    if (x > center + 10) textAnchor = "start";
    if (x < center - 10) textAnchor = "end";

    let dy = 0;
    if (y < center - 10) dy = -5;
    if (y > center + 10) dy = 10;
    
    return { x, y, textAnchor, dy };
  };

  return (
    <div className="bg-white flex items-center justify-center">
      <div className="bg-white rounded-3xl py-8 px-8 md:px-16 lg:px-24 w-full">
        <div className="grid lg:grid-cols-2 gap-24 items-start">
          {/* 왼쪽 컨테이너: 레이더 차트 */}
          <div
            className={`flex justify-center transition-transform duration-300 ease-in-out ${
              isHovered ? "scale-105" : "scale-100"
            }`}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            <div className="relative">
              <svg width={svgSize} height={svgSize} className="overflow-visible">
                {createGridLines()}
                <path
                  d={createRadarPath(skills.map((s) => s.value))}
                  fill="rgba(98, 160, 241, 0.2)"
                  stroke="#62A0F1"
                  strokeWidth="2"
                />
                {skills.map((skill, index) => {
                  const angle = (index * 2 * Math.PI) / 5 - Math.PI / 2;
                  const radius = (skill.value / 100) * radarChartRadius * animationProgress;
                  const x = center + radius * Math.cos(angle);
                  const y = center + radius * Math.sin(angle);
                  return (
                    <circle
                      key={index}
                      cx={x}
                      cy={y}
                      r="4"
                      fill="#62A0F1"
                      stroke="white"
                      strokeWidth="2"
                    />
                  );
                })}
                {skills.map((skill, index) => {
                  const { x, y, textAnchor, dy } = getLabelPosition(index);
                  return (
                    <text
                      key={index}
                      x={x}
                      y={y}
                      dy={dy}
                      textAnchor={textAnchor}
                      dominantBaseline="middle"
                      className="text-lg font-bold fill-gray-600"
                    >
                      {skill.name}
                    </text>
                  );
                })}
              </svg>
            </div>
          </div>

          {/* 오른쪽 컨테이너: 헤더, 막대 차트, 더보기 버튼 */}
          <div className="flex flex-col mt-4">
            {/* '기술 역량 프로파일' 헤더를 막대 차트 위에 배치 */}
            <div className="flex flex-col items-center justify-center mb-10">
              <div className="w-16 h-16 bg-[#F0F7FF] rounded-full flex items-center justify-center mb-4">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#62A0F1"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="16 18 22 12 16 6"></polyline>
                  <polyline points="8 6 2 12 8 18"></polyline>
                </svg>
              </div>
              <h1 className="text-3xl font-bold text-gray-800">기술 역량 프로파일</h1>
            </div>
            
            <div className="space-y-6">
              {skills.map((skill, index) => (
                <div key={index} className="flex items-center gap-6">
                  <div className="w-24 text-right">
                    <span className="text-base font-bold text-gray-600">
                      {skill.name}
                    </span>
                  </div>
                  <div className="flex-1 flex items-center gap-4">
                    <div className="flex-1 bg-gray-100 rounded-full h-5 relative overflow-hidden border border-gray-200">
                      <div
                        className="h-full rounded-full transition-all duration-1200 ease-out"
                        style={{
                          background: "#62A0F1",
                          width: `${skill.value * animationProgress}%`,
                          transitionDelay: `${index * 150}ms`,
                        }}
                      />
                    </div>
                    <div className="w-8 text-right">
                      <span className="text-base font-bold text-gray-700">
                        {Math.round(skill.value * animationProgress)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <div 
              className="mt-8 self-end relative"
              onMouseEnter={() => setShowDetails(true)}
              onMouseLeave={() => setShowDetails(false)}
            >
              <button className="px-6 py-2 rounded-full font-bold text-white bg-blue-500 hover:bg-blue-600 transition-colors">
                더보기
              </button>
              
              {showDetails && (
                <div className="absolute -top-1/2 left-1/2 transform -translate-x-1/2 translate-y-full w-[600px] p-8 bg-white rounded-lg shadow-lg border border-gray-200 transition-opacity duration-300 opacity-100">
                  <h3 className="text-xl font-bold text-gray-800 mb-4 text-center">기술 역량 상세</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {details.map((item, index) => (
                      <div key={index} className="bg-gray-50 p-4 rounded-md border border-gray-100">
                        <p className="font-bold text-lg text-gray-700 mb-1">{item.name}</p>
                        <p className="text-sm text-gray-600">{item.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
        
        {/* 이 <p> 태그는 SkillsSection에서 관리됩니다. */}
        <p className="text-gray-500 text-lg leading-relaxed text-center mt-12 max-2xl mx-auto">
          개발 기술과 시스템에 대한 깊은 이해를 바탕으로 한 기술적 전문성을 보여주는 프로파일입니다.
        </p>
      </div>
    </div>
  );
};

export default TechnicalRadarChart;