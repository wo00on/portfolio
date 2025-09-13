import { useEffect, useState } from "react";

const DocumentRadarChart = () => {
  const skills: { name: string; value: number }[] = [
    { name: "문서 작성", value: 95 },
    { name: "자료 수집", value: 80 },
    { name: "논리적 구성", value: 88 },
    { name: "시각화", value: 75 },
    { name: "발표 능력", value: 92 },
  ];

  const [animationProgress, setAnimationProgress] = useState<number>(0);
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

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
        <div className="text-center mb-0">
          <div className="w-16 h-16 bg-[#F0F7FF] rounded-full flex items-center justify-center mx-auto mb-2">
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
          <h1 className="text-3xl font-bold text-gray-800 mb-1">문서 역량 프로파일</h1>
          <p className="text-gray-500 text-xl font-bold max-w-2xl mx-auto leading-relaxed">
            명확하고 효과적인 문서 작성 및 커뮤니케이션 능력을 보여주는 프로파일입니다.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-30 items-center">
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

          <div className="flex flex-col">
            <div className="space-y-10">
              {skills.map((skill, index) => (
                <div key={index} className="flex items-center gap-6">
                  <div className="w-32 text-right">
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
            <div className="mt-8 self-end">
              <button className="px-6 py-2 rounded-full font-bold text-white bg-blue-500 hover:bg-blue-600 transition-colors">
                더보기
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DocumentRadarChart;