import { useEffect, useState } from "react";
import type { FC } from "react";
import { Pencil } from "lucide-react";

const images = ["/images/wallet4.png", "/images/wallet2.png", "/images/wallet3.jpg"];
const images2 = ["/images/paypass5.png", "/images/paypass6.png"];

const ProjectsSection: FC = () => {
  const [current, setCurrent] = useState(0);
  const [current2, setCurrent2] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 5000);

    const interval2 = setInterval(() => {
      setCurrent2((prev) => (prev + 1) % images2.length);
    }, 5000);

    return () => {
      clearInterval(interval);
      clearInterval(interval2);
    };
  }, []);

  return (
    <section className="bg-white">
      {/* 첫 번째 섹션 (왼쪽 이미지 / 오른쪽 텍스트) */}
      <div className="relative py-24 overflow-hidden"> {/* py-50을 py-24로 수정 */}
        <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-10 items-center">
          {/* 왼쪽 이미지 */}
          <div className="relative md:col-span-1 w-full h-[450px] max-w-3xl aspect-[4/3] mx-auto overflow-hidden bg-white shadow-xl flex items-center justify-center">
            <img
              src={images[current]}
              alt={`Slide ${current + 1}`}
              className="w-full h-full object-cover transition-opacity duration-700"
            />
          </div>

          {/* 오른쪽 텍스트 */}
          <div className="md:col-span-2">
            <h2 className="text-5xl font-bold mb-6">The work we loves</h2>
            <p className="text-gray-600 mb-12 leading-relaxed text-lg">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius
              enim in eros elementum tristique. Duis cursus, mi quis viverra ornare, eros
              dolor interdum nulla, ut commodo diam libero vitae erat.
            </p>

            <div className="grid grid-cols-2 gap-10">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="flex flex-col items-start space-y-2">
                  <Pencil className="text-blue-500 w-7 h-7" />
                  <h3 className="text-xl font-semibold">Suspendisse varius</h3>
                  <p className="text-gray-500 text-base">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 두 번째 섹션 (오른쪽 이미지 / 왼쪽 텍스트) */}
      <div className="relative py-24 overflow-hidden"> {/* py-50을 py-24로 수정 */}
        <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-10 items-center">
          {/* 왼쪽 텍스트 */}
          <div className="md:col-span-2">
            <h2 className="text-5xl font-bold mb-6">Another work we do</h2>
            <p className="text-gray-600 mb-12 leading-relaxed text-lg">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius
              enim in eros elementum tristique. Duis cursus, mi quis viverra ornare, eros
              dolor interdum nulla, ut commodo diam libero vitae erat.
            </p>

            <div className="grid grid-cols-2 gap-10">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="flex flex-col items-start space-y-2">
                  <Pencil className="text-blue-500 w-7 h-7" />
                  <h3 className="text-xl font-semibold">Suspendisse varius</h3>
                  <p className="text-gray-500 text-base">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* 오른쪽 이미지 */}
          <div className="relative md:col-span-1 w-full h-[600px] max-w-3xl aspect-[4/3] mx-auto overflow-hidden bg-white flex items-center justify-center">
            <img
              src={images2[current2]}
              alt={current2 === 0 ? "Paypass 5" : "Paypass 6"}
              className="w-full h-full object-cover transition-opacity duration-700 animate-[float_3s_ease-in-out_infinite]"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;