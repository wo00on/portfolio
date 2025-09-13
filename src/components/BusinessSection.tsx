import React from 'react';

interface Service {
  id: number;
  title: string;
  description: string;
  color: string;
}

const BusinessSection: React.FC = () => {
  const services: Service[] = [
    {
      id: 1,
      title: '전략적 컨설팅',
      description: '비즈니스 목표 달성을 위한 맞춤형 전략 수립 및 실행 지원',
      color: 'blue'
    },
    {
      id: 2,
      title: '기술 솔루션',
      description: '최신 기술을 활용한 효율적이고 확장 가능한 시스템 구축',
      color: 'green'
    },
    {
      id: 3,
      title: '지속적 지원',
      description: '프로젝트 완료 후에도 지속적인 유지보수 및 개선 지원',
      color: 'purple'
    }
  ];

  const getColorClass = (color: string) => {
    const colorMap = {
      blue: 'bg-blue-500',
      green: 'bg-green-500',
      purple: 'bg-purple-500'
    };
    return colorMap[color as keyof typeof colorMap] || 'bg-blue-500';
  };

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-light text-gray-800 mb-4">비즈니스</h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            전문적인 서비스와 솔루션으로 고객의 비즈니스 성공을 지원합니다.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <h3 className="text-3xl font-light text-gray-800 mb-6">
              혁신적인 솔루션으로<br />
              비즈니스 성장을 이끕니다
            </h3>
            
            <div className="space-y-6">
              {services.map((service) => (
                <div key={service.id} className="flex items-start space-x-4">
                  <div className={`w-2 h-2 ${getColorClass(service.color)} rounded-full mt-2 flex-shrink-0`}></div>
                  <div>
                    <h4 className="font-medium text-gray-800 mb-2">{service.title}</h4>
                    <p className="text-gray-600">{service.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Image */}
          <div className="flex justify-center">
            <div className="w-full max-w-md h-80 bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg flex items-center justify-center shadow-lg">
              {/* 실제 이미지가 있을 때 */}
              {/* <img 
                src="/images/business.jpg" 
                alt="비즈니스"
                className="w-full h-full object-cover rounded-lg"
              /> */}
              
              {/* 임시 플레이스홀더 */}
              <span className="text-gray-600 font-medium">Business Image</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BusinessSection;