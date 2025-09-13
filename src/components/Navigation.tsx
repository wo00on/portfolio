import React from 'react';

interface NavigationProps {}

const Navigation: React.FC<NavigationProps> = () => {
  return (
    <nav className="flex justify-between items-center px-8 py-6 bg-white shadow-sm">
      {/* 1. 로고 (왼쪽) */}
      <div className="text-2xl font-bold text-gray-900">
        SKJ's Portfolio
      </div>
      
      {/* 2. 네비게이션 링크들 (중앙) */}
      <div className="hidden md:flex space-x-8">
        <a href="#projects" className="font-bold text-gray-600 hover:text-gray-900 transition-colors">Projects & Business</a>
        <a href="#skills" className="font-bold text-gray-600 hover:text-gray-900 transition-colors">Skills</a>
        <a href="#about" className="font-bold text-gray-600 hover:text-gray-900 transition-colors">About</a>
        <a href="#contact" className="font-bold text-gray-600 hover:text-gray-900 transition-colors">Contact</a>
      </div>
      
      {/* 3. 로그인/가입 버튼 (오른쪽) */}
      {/* 원본 코드의 레이아웃을 맞추기 위해 다시 추가했습니다 */}
      <div className="flex space-x-4">
        <button className="text-white hover:text-gray-900 transition-colors">Login</button>
        <button className="text-white hover:text-gray-900 transition-colors">Join</button>
      </div>
    </nav>
  );
};

export default Navigation;