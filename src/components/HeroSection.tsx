import React, { useEffect, useState } from 'react';
// import { ChevronLeft, ChevronRight } from 'lucide-react';

interface HeroSectionProps {}

const typingTexts = [
  "아이디어를 현실로 바꾸는 \n기술/서비스 기획자 Sollicitudin tempor",
  "기술 구현을 넘어, 티머니와의 성공적인 연계로 사업화 역량을 입증했습니다.",
  "창업과 기술 개발 경험을 통해, 복잡한 문제를 가장 효율적으로 해결합니다."
];

const HeroSection: React.FC<HeroSectionProps> = () => {
  const [displayed, setDisplayed] = useState<string[]>(typingTexts.map(() => ""));
  const [line, setLine] = useState(0);
  const [char, setChar] = useState(0);

  useEffect(() => {
    if (line < typingTexts.length) {
      if (char < typingTexts[line].length) {
        const timeout = setTimeout(() => {
          setDisplayed((prev) => {
            const updated = [...prev];
            updated[line] = typingTexts[line].slice(0, char + 1);
            return updated;
          });
          setChar((c) => c + 1);
        }, 60);
        return () => clearTimeout(timeout);
      } else {
        const lineTimeout = setTimeout(() => {
          setLine((l) => l + 1);
          setChar(0);
        }, 1000); // 1초 지연 후 다음 줄 시작
        return () => clearTimeout(lineTimeout);
      }
    }
  }, [char, line]);

  return (
    <div className="relative h-[calc(100vh-88px)] bg-gray-50 flex items-center">
      {/* 배경 장식 사각형 */}
      {/* <div className="absolute left-16 top-32 w-56 h-56 bg-[#F6DDD0] opacity-40 rounded-xl z-0" />
      <div className="absolute right-32 top-56 w-72 h-40 bg-[#D2E7D3] opacity-40 rounded-xl z-0" /> */}

      {/* 기존 내용 */}
      <div className="container mx-auto px-13 flex items-center justify-between relative z-10">
        {/* Left Content */}
        <div className="flex-1 max-full">
          <h1 className="text-5xl md:text-6xl font-light text-gray-800 leading-tight mb-10 whitespace-pre-wrap">
            {displayed[0]}
            {line === 0 && char < typingTexts[0].length && (
              <span className="animate-pulse">|</span>
            )}
          </h1>
          
          <div className="space-y-4 text-gray-600">
            <p className="text-lg">
              {displayed[1]}
              {line === 1 && char < typingTexts[1].length && (
                <span className="animate-pulse">|</span>
              )}
            </p>
            <p className="text-lg">
              {displayed[2]}
              {line === 2 && char < typingTexts[2].length && (
                <span className="animate-pulse">|</span>
              )}
            </p>
          </div>
        </div>

        {/* Right Image */}
        <div className="flex-1 flex justify-end">
          <div className="relative">
            <img 
              src="./skjphoto.png" 
              alt="Beauty model"
              className="w-96 h-[600px] object-cover rounded-lg"
            />
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2">
        <div className="w-2 h-2 bg-gray-800 rounded-full"></div>
        <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
        <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
      </div>
    </div>
  );
};

export default HeroSection;