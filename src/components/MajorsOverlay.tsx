import { motion } from 'motion/react';
import { Search, ArrowLeft } from 'lucide-react';
import React from 'react';

interface MajorsOverlayProps {
  onClose: () => void;
}

export default function MajorsOverlay({ onClose }: MajorsOverlayProps) {
  return (
    <motion.section
      className="fixed inset-0 bg-white z-[5000] overflow-y-auto flex flex-col"
      initial={{ y: '100%', opacity: 0 }}
      animate={{ y: '0%', opacity: 1 }}
      exit={{ y: '100%', opacity: 0 }}
      transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
    >
      {/* Top Header */}
      <div className="sticky top-0 z-[5200] w-full bg-white flex flex-col">
        <div className="flex justify-between items-center px-4 md:px-8 h-14 border-b border-gray-100">
          <div className="flex items-center gap-6">
            <button onClick={onClose} className="hover:opacity-60 transition-opacity flex items-center gap-2">
              <ArrowLeft size={24} strokeWidth={2} />
            </button>
            <span className="font-extrabold text-xl tracking-tight uppercase">ECNU.DESIGN</span>
            <span className="text-gray-500 text-sm hidden md:inline ml-4 hover:text-black cursor-pointer">Majors</span>
          </div>
          <div className="flex items-center gap-3 text-[13px] text-gray-800 font-medium tracking-[0.05em]">
            {[
              { label: '视觉传达与多媒体设计', id: 'section-visual' },
              { label: '产品设计', id: 'section-product' },
              { label: '公共艺术', id: 'section-publicart' },
              { label: '建筑设计', id: 'section-architecture' },
              { label: '空间展示设计', id: 'section-space' },
            ].map((link, idx) => (
              <button 
                key={idx} 
                onClick={() => document.getElementById(link.id)?.scrollIntoView({ behavior: 'smooth' })}
                className="cursor-pointer hover:text-blue-600 transition-colors"
                style={{ fontFamily: "'Google Sans', sans-serif" }}
              >
                {link.label}
              </button>
            ))}
          </div>
        </div>
        {/* Blue Bar */}
        <div className="w-full bg-[#0041ff] border-solid px-4 md:px-8 py-2.5">
          <span className="text-white text-xs font-medium tracking-wide">Academic / All Majors Overviews</span>
        </div>
      </div>

      <div className="bg-white flex-1">
        
        {/* Hero Section */}
        <div className="px-6 md:px-12 pt-12 pb-24 md:flex gap-12 lg:gap-24">
          <div className="md:w-1/3 flex flex-col justify-start">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-black uppercase tracking-tighter leading-[0.85] mb-8">
              ALL<br />ACADEMIC<br />MAJORS
            </h1>
            <div className="text-xl md:text-2xl font-bold tracking-tight mt-6" style={{ fontFamily: "'Google Sans', sans-serif" }}>
              专业介绍
            </div>
          </div>
          <div className="md:w-2/3 mt-8 md:mt-0">
            <div className="w-full bg-[#0041ff] p-8 md:p-16 flex justify-center items-center">
               <img src="https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?q=80&w=1200&auto=format&fit=crop" alt="Majors Overview" className="w-full max-w-2xl object-cover aspect-[16/9]" />
            </div>
          </div>
        </div>

        <div className="h-[1px] w-full bg-gray-200" />

        {/* Visual Communication & Multimedia Design */}
        <div id="section-visual" className="px-6 md:px-12 py-24 md:flex gap-12 lg:gap-24 group">
          <div className="md:w-1/3 mb-10 md:mb-0">
            <div className="sticky top-32">
              <div className="inline-block bg-brand-blue text-white px-3.5 py-1 text-[10px] font-extrabold uppercase mb-6">Visual & Media.</div>
              <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tight">
                VISUAL COMM &<br />MULTIMEDIA DESIGN
              </h2>
              <div className="text-sm md:text-base font-bold tracking-tight text-black mt-2">视觉传达与多媒体设计方向</div>
            </div>
          </div>
          <div className="md:w-2/3 max-w-4xl flex flex-col gap-12">
            <div className="border-t border-gray-200 pt-8 mt-[-32px]">
              <p className="text-[13px] text-gray-400 font-bold mb-6 tracking-widest uppercase">Academic / BFA Program</p>
              <p className="text-[15px] leading-relaxed text-gray-600 mb-8 max-w-2xl">
                探索视觉语言在当代社会中的力量及多媒体应用。本方向致力于通过品牌、排版及跨媒体交互，重构人与信息的连接。
              </p>
              <div className="bg-[#f7f7f7] overflow-hidden relative aspect-[16/10] w-full">
                <img
                  src="https://images.unsplash.com/photo-1605721911519-3dfeb3be25e7?q=80&w=1200&auto=format&fit=crop"
                  className="w-full h-full object-cover saturate-[0.25] transition-[filter] duration-1000 ease-out group-hover:saturate-100"
                  alt="Visual Communication & Multimedia Design"
                />
              </div>
              <div className="flex gap-4 mt-8">
                <span className="text-[11px] font-black underline cursor-pointer hover:text-brand-blue">Faculty</span>
                <span className="text-[11px] font-black underline cursor-pointer hover:text-brand-blue">Curriculum</span>
              </div>
            </div>
          </div>
        </div>

        <div className="h-[1px] w-full bg-gray-200" />

        {/* Product Design */}
        <div id="section-product" className="px-6 md:px-12 py-24 md:flex gap-12 lg:gap-24 group">
          <div className="md:w-1/3 mb-10 md:mb-0">
            <div className="sticky top-32">
              <div className="inline-block bg-brand-blue text-white px-3.5 py-1 text-[10px] font-extrabold uppercase mb-6">Product.</div>
              <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tight">
                PRODUCT<br />DESIGN
              </h2>
              <div className="text-sm md:text-base font-bold tracking-tight text-black mt-2">产品设计方向</div>
            </div>
          </div>
          <div className="md:w-2/3 max-w-4xl flex flex-col gap-12">
            <div className="border-t border-gray-200 pt-8 mt-[-32px]">
              <p className="text-[13px] text-gray-400 font-bold mb-6 tracking-widest uppercase">Academic / MFA Program</p>
              <p className="text-[15px] leading-relaxed text-gray-600 mb-8 max-w-2xl">
                关注人与物的互动体验，通过材料、工艺与形态的创新，设计解决实际问题的产品。
              </p>
              <div className="bg-[#f7f7f7] overflow-hidden relative aspect-[16/10] w-full">
                <img
                  src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1200&auto=format&fit=crop"
                  className="w-full h-full object-cover saturate-[0.25] transition-[filter] duration-1000 ease-out group-hover:saturate-100"
                  alt="Product Design"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="h-[1px] w-full bg-gray-200" />

        {/* Public Art */}
        <div id="section-publicart" className="px-6 md:px-12 py-24 md:flex gap-12 lg:gap-24 group">
          <div className="md:w-1/3 mb-10 md:mb-0">
            <div className="sticky top-32">
              <div className="inline-block bg-brand-blue text-white px-3.5 py-1 text-[10px] font-extrabold uppercase mb-6">Public Art.</div>
              <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tight">
                PUBLIC<br />ART
              </h2>
              <div className="text-sm md:text-base font-bold tracking-tight text-black mt-2">公共艺术方向</div>
            </div>
          </div>
          <div className="md:w-2/3 max-w-4xl flex flex-col gap-12">
            <div className="border-t border-gray-200 pt-8 mt-[-32px]">
              <p className="text-[13px] text-gray-400 font-bold mb-6 tracking-widest uppercase">Academic / BFA Program</p>
              <p className="text-[15px] leading-relaxed text-gray-600 mb-8 max-w-2xl">
                探索艺术介入公共空间的方式，通过雕塑、装置与社区互动，塑造城市文化与场所精神。
              </p>
              <div className="bg-[#f7f7f7] overflow-hidden relative aspect-[16/10] w-full">
                <img
                  src="https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?q=80&w=1200&auto=format&fit=crop"
                  className="w-full h-full object-cover saturate-[0.25] transition-[filter] duration-1000 ease-out group-hover:saturate-100"
                  alt="Public Art"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="h-[1px] w-full bg-gray-200" />

        {/* Architectural Design */}
        <div id="section-architecture" className="px-6 md:px-12 py-24 md:flex gap-12 lg:gap-24 group">
          <div className="md:w-1/3 mb-10 md:mb-0">
            <div className="sticky top-32">
              <div className="inline-block bg-brand-blue text-white px-3.5 py-1 text-[10px] font-extrabold uppercase mb-6">Architecture.</div>
              <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tight">
                ARCHITECTURAL<br />DESIGN
              </h2>
              <div className="text-sm md:text-base font-bold tracking-tight text-black mt-2">建筑设计方向</div>
            </div>
          </div>
          <div className="md:w-2/3 max-w-4xl flex flex-col gap-12">
            <div className="border-t border-gray-200 pt-8 mt-[-32px]">
              <p className="text-[13px] text-gray-400 font-bold mb-6 tracking-widest uppercase">Academic / BFA Program</p>
              <p className="text-[15px] leading-relaxed text-gray-600 mb-8 max-w-2xl">
                关注人居环境与建筑形态，通过空间构建与形式表达，创造适应时代发展与文化传承的建筑空间。
              </p>
              <div className="bg-[#f7f7f7] overflow-hidden relative aspect-[16/10] w-full">
                <img
                  src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200&auto=format&fit=crop"
                  className="w-full h-full object-cover saturate-[0.25] transition-[filter] duration-1000 ease-out group-hover:saturate-100"
                  alt="Architectural Design"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="h-[1px] w-full bg-gray-200" />

        {/* Space & Exhibition Design */}
        <div id="section-space" className="px-6 md:px-12 py-24 md:flex gap-12 lg:gap-24 group">
          <div className="md:w-1/3 mb-10 md:mb-0">
            <div className="sticky top-32">
              <div className="inline-block bg-brand-blue text-white px-3.5 py-1 text-[10px] font-extrabold uppercase mb-6">Space & Exhibition.</div>
              <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tight">
                SPACE &<br />EXHIBITION<br />DESIGN
              </h2>
              <div className="text-sm md:text-base font-bold tracking-tight text-black mt-2">空间展示设计方向</div>
            </div>
          </div>
          <div className="md:w-2/3 max-w-4xl flex flex-col gap-12">
            <div className="border-t border-gray-200 pt-8 mt-[-32px]">
              <p className="text-[13px] text-gray-400 font-bold mb-6 tracking-widest uppercase">Academic / BFA Program</p>
              <p className="text-[15px] leading-relaxed text-gray-600 mb-8 max-w-2xl">
                研究室内空间与展览的交互体验，通过陈设设计和光影控制，营造沉浸式且有叙事性的展示环境。
              </p>
              <div className="bg-[#f7f7f7] overflow-hidden relative aspect-[16/10] w-full">
                <img
                  src="https://images.unsplash.com/photo-1544411047-c45ba52fb7a1?q=80&w=1200&auto=format&fit=crop"
                  className="w-full h-full object-cover saturate-[0.25] transition-[filter] duration-1000 ease-out group-hover:saturate-100"
                  alt="Space & Exhibition Design"
                />
              </div>
            </div>
          </div>
        </div>

      </div>

      <footer className="w-full bg-black flex justify-center mt-auto">
        <img src="https://i.imgur.com/Jx1OPwB.png" alt="Footer Banner" className="w-full h-auto max-w-[1920px]" />
      </footer>
    </motion.section>
  );
}
