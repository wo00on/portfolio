import React, { useEffect, useState } from 'react';
// import { ChevronLeft, ChevronRight } from 'lucide-react';

interface HeroSectionProps {}

const typingTexts = [
  "아이디어를 현실로 바꾸는 기술/서비스 기획자",
  "Sollicitudin tempor"
];

const HeroSection: React.FC<HeroSectionProps> = () => {
  const [displayed, setDisplayed] = useState(["", ""]);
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
        setLine((l) => l + 1);
        setChar(0);
      }
    }
  }, [char, line]);

  return (
    <div className="relative h-[calc(100vh-88px)] bg-gray-50 flex items-center">
      {/* 배경 장식 사각형 */}
      {/* <div className="absolute left-16 top-32 w-56 h-56 bg-[#F6DDD0] opacity-40 rounded-xl z-0" />
      <div className="absolute right-32 top-56 w-72 h-40 bg-[#D2E7D3] opacity-40 rounded-xl z-0" /> */}

      {/* 기존 내용 */}
      <div className="container mx-auto px-8 flex items-center justify-between relative z-10">
        {/* Left Content */}
        <div className="flex-1 max-w-lg">
          <h1 className="text-5xl md:text-6xl font-light text-gray-800 leading-tight mb-8">
            {displayed[0]}
            <br />
            <span className="text-gray-700">{displayed[1]}</span>
            <span className="animate-pulse">|</span>
          </h1>
          
          <div className="space-y-4 text-gray-600">
            <p className="text-lg">
              Feugiat in fermentum posuere urna nec tincidunt praesent.
            </p>
            <p className="text-lg">
              Porttitor rhoncus dolor purus non enim praesent elementum facilisis.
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