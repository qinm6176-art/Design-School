import { motion } from 'motion/react';
import { ArrowLeft, Plus } from 'lucide-react';
import React from 'react';

interface NewsOverlayProps {
  onClose: () => void;
}

const NEWS_ITEMS = [
  {
    id: '01',
    title: '理论研学拓视野 春日聚力启新程——设计学院开展沉浸式理论学习暨工会春游团建活动',
    date: '2026.04.09',
    views: '445',
    image: 'https://picsum.photos/seed/news01/1200/800'
  },
  {
    id: '02',
    title: '工艺美术研究与论文写作工作营举行',
    date: '2026.03.31',
    views: '656',
    image: 'https://picsum.photos/seed/news02/1200/800'
  },
  {
    id: '03',
    title: '华东师范大学设计学院2026年硕士研究生招生考试复试结果',
    date: '2026.03.30',
    views: '3,455',
    image: 'https://picsum.photos/seed/news03/1200/800'
  }
];

const UPCOMING_EVENTS = [
  {
    id: '01',
    title: '华东师范大学设计学院影像艺术专业师生作品展',
    date: '2022.09.28',
    views: '6,880',
    image: 'https://picsum.photos/seed/upcoming01/1200/800'
  },
  {
    id: '02',
    title: '华东师范大学设计学院2022年优秀大学生夏令营活动报名通知',
    date: '2022.05.16',
    views: '19,182',
    image: 'https://picsum.photos/seed/upcoming02/1200/800'
  },
  {
    id: '03',
    title: '华东师范大学设计学院毕业设计展暨建院15周年特展',
    date: '2019.05.23',
    views: '6,832',
    image: 'https://picsum.photos/seed/upcoming03/1200/800'
  }
];

const ADMISSIONS_INFO = [
  {
    id: '01',
    title: '华东师范大学设计学院2026年硕士研究生招生复试录取实施细则',
    date: '2026.03.20',
    views: '4,619',
    image: 'https://picsum.photos/seed/admin01/1200/800'
  },
  {
    id: '02',
    title: '华东师范大学设计学院2026年招收优秀应届本科毕业生 免试攻读研究生实施细则',
    date: '2025.09.12',
    views: '5,302',
    image: 'https://picsum.photos/seed/admin02/1200/800'
  },
  {
    id: '03',
    title: '华东师范大学设计学院2026年推荐免试研究生预报名通知',
    date: '2025.09.01',
    views: '6,895',
    image: 'https://picsum.photos/seed/admin03/1200/800'
  }
];

export default function NewsOverlay({ onClose }: NewsOverlayProps) {
  return (
    <motion.div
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
            <span className="text-gray-500 text-sm hidden md:inline ml-4 hover:text-black cursor-pointer">News</span>
          </div>
          <div className="hidden md:flex items-center gap-4 text-[13px] text-gray-800 font-medium">
             <button 
                onClick={() => document.getElementById('section-latest')?.scrollIntoView({ behavior: 'smooth' })}
                className="cursor-pointer hover:text-blue-600 transition-colors"
                style={{ fontFamily: "'Google Sans', sans-serif" }}
              >
                最新动态
              </button>
              <button 
                onClick={() => document.getElementById('section-upcoming')?.scrollIntoView({ behavior: 'smooth' })}
                className="cursor-pointer hover:text-blue-600 transition-colors"
                style={{ fontFamily: "'Google Sans', sans-serif" }}
              >
                活动预告
              </button>
              <button 
                onClick={() => document.getElementById('section-admissions')?.scrollIntoView({ behavior: 'smooth' })}
                className="cursor-pointer hover:text-blue-600 transition-colors"
                style={{ fontFamily: "'Google Sans', sans-serif" }}
              >
                招生信息
              </button>
          </div>
        </div>
        {/* Blue Bar */}
        <div className="w-full bg-[#0041ff] border-solid px-4 md:px-8 py-2.5">
          <span className="text-white text-xs font-medium tracking-wide">News / Latest Updates</span>
        </div>
      </div>

      {/* Hero Section */}
      <div className="px-6 md:px-12 pt-12 pb-24 md:flex gap-12 lg:gap-24">
        {/* Title side */}
        <div className="md:w-1/3 flex flex-col justify-start">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-black uppercase tracking-tighter leading-[0.85] mb-8">
            LATEST<br />NEWS
          </h1>
          <div className="text-xl md:text-2xl font-bold tracking-tight mt-6" style={{ fontFamily: "'Google Sans', sans-serif" }}>
            学院动态
          </div>
        </div>
        {/* Image side */}
        <div className="md:w-2/3 mt-8 md:mt-0">
          <div className="w-full bg-[#0041ff] p-8 md:p-16 flex justify-center items-center">
             <img src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=1200&auto=format&fit=crop" alt="News Overview" className="w-full max-w-2xl object-cover aspect-[16/9]" />
          </div>
        </div>
      </div>

      <div className="h-[1px] w-full bg-gray-200" />

      {/* Section 1: Latest News */}
      <div id="section-latest" className="px-6 md:px-12 py-24 md:flex gap-12 lg:gap-24">
        <div className="md:w-1/3 mb-10 md:mb-0">
          <div className="sticky top-32">
            <div className="inline-block bg-brand-blue text-white px-3.5 py-1 text-[10px] font-extrabold uppercase mb-6">Latest.</div>
            <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tight">
              LATEST <br />NEWS
            </h2>
            <div className="text-sm md:text-base font-bold tracking-tight text-black mt-2">最新动态</div>
          </div>
        </div>
        <div className="md:w-2/3 max-w-5xl flex flex-col">
          {NEWS_ITEMS.map((item, idx) => (
            <div key={item.id} className="w-full flex flex-col lg:flex-row gap-6 py-6 border-b border-gray-300 group cursor-pointer hover:bg-gray-50 transition-colors">
              <div className="flex-1 flex flex-col justify-between pr-4 lg:pr-12">
                <div>
                  <h3 className="text-[17px] font-bold text-gray-900 leading-snug flex flex-wrap items-baseline gap-2 group-hover:text-blue-600 transition-colors">
                    {item.title}
                  </h3>
                  <div className="text-[12px] font-medium text-gray-500 mt-2 flex items-center gap-3">
                    <span className="font-bold text-gray-900">{item.id}</span>
                    <span>/</span>
                    <span>{item.date}</span>
                    <span>/</span>
                    <span>{item.views} 次浏览</span>
                  </div>
                </div>
                <div className="mt-8 lg:mt-auto pt-4">
                  <Plus size={32} className="text-gray-900 opacity-60 group-hover:opacity-100 group-hover:rotate-90 transition-all duration-300" strokeWidth={1} />
                </div>
              </div>
              <div className="w-full lg:w-[60%] aspect-[16/9] bg-gray-100 overflow-hidden flex-shrink-0 relative">
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover saturate-[.15] opacity-90 group-hover:saturate-100 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 ease-out mix-blend-multiply" 
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="h-[1px] w-full bg-gray-200" />

      {/* Section 2: Upcoming Events */}
      <div id="section-upcoming" className="px-6 md:px-12 py-24 md:flex gap-12 lg:gap-24 bg-gray-50">
        <div className="md:w-1/3 mb-10 md:mb-0">
          <div className="sticky top-32">
            <div className="inline-block bg-[#0041ff] text-white px-3.5 py-1 text-[10px] font-extrabold uppercase mb-6">Upcoming.</div>
            <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tight">
              UPCOMING <br />EVENTS
            </h2>
            <div className="text-sm md:text-base font-bold tracking-tight text-black mt-2">活动预告</div>
          </div>
        </div>
        <div className="md:w-2/3 max-w-5xl flex flex-col">
          {UPCOMING_EVENTS.map((item, idx) => (
            <div key={item.id} className="w-full flex flex-col lg:flex-row gap-6 py-6 border-b border-gray-300 group cursor-pointer hover:bg-gray-100 transition-colors">
              <div className="flex-1 flex flex-col justify-between pr-4 lg:pr-12">
                <div>
                  <h3 className="text-[17px] font-bold text-gray-900 leading-snug flex flex-wrap items-baseline gap-2 group-hover:text-blue-600 transition-colors">
                    {item.title}
                  </h3>
                  <div className="text-[12px] font-medium text-gray-500 mt-2 flex items-center gap-3">
                    <span className="font-bold text-gray-900">{item.id}</span>
                    <span>/</span>
                    <span>{item.date}</span>
                    <span>/</span>
                    <span>{item.views} 次浏览</span>
                  </div>
                </div>
                <div className="mt-8 lg:mt-auto pt-4">
                  <Plus size={32} className="text-gray-900 opacity-60 group-hover:opacity-100 group-hover:rotate-90 transition-all duration-300" strokeWidth={1} />
                </div>
              </div>
              <div className="w-full lg:w-[60%] aspect-[16/9] bg-gray-200 overflow-hidden flex-shrink-0 relative">
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover saturate-[.15] opacity-90 group-hover:saturate-100 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 ease-out mix-blend-multiply" 
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="h-[1px] w-full bg-[#0041ff]" />

      {/* Section 3: Admissions Info */}
      <div id="section-admissions" className="px-6 md:px-12 py-24 md:flex gap-12 lg:gap-24">
        <div className="md:w-1/3 mb-10 md:mb-0">
          <div className="sticky top-32">
            <div className="inline-block bg-[#0041ff] text-white px-3.5 py-1 text-[10px] font-extrabold uppercase mb-6">Admissions.</div>
            <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tight">
              ADMISSIONS <br />INFO
            </h2>
            <div className="text-sm md:text-base font-bold tracking-tight text-black mt-2">招生信息</div>
          </div>
        </div>
        <div className="md:w-2/3 max-w-5xl flex flex-col">
          {ADMISSIONS_INFO.map((item, idx) => (
            <div key={item.id} className="w-full flex flex-col lg:flex-row gap-6 py-6 border-b border-gray-300 group cursor-pointer hover:bg-gray-50 transition-colors">
              <div className="flex-1 flex flex-col justify-between pr-4 lg:pr-12">
                <div>
                  <h3 className="text-[17px] font-bold text-gray-900 leading-snug flex flex-wrap items-baseline gap-2 group-hover:text-blue-600 transition-colors">
                    {item.title}
                  </h3>
                  <div className="text-[12px] font-medium text-gray-500 mt-2 flex items-center gap-3">
                    <span className="font-bold text-gray-900">{item.id}</span>
                    <span>/</span>
                    <span>{item.date}</span>
                    <span>/</span>
                    <span>{item.views} 次浏览</span>
                  </div>
                </div>
                <div className="mt-8 lg:mt-auto pt-4">
                  <Plus size={32} className="text-gray-900 opacity-60 group-hover:opacity-100 group-hover:rotate-90 transition-all duration-300" strokeWidth={1} />
                </div>
              </div>
              <div className="w-full lg:w-[60%] aspect-[16/9] bg-gray-100 overflow-hidden flex-shrink-0 relative">
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover saturate-[.15] opacity-90 group-hover:saturate-100 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 ease-out mix-blend-multiply" 
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer Banner */}
      <footer className="w-full bg-black flex justify-center mt-auto">
        <img src="https://i.imgur.com/Jx1OPwB.png" alt="Footer Banner" className="w-full h-auto max-w-[1920px]" />
      </footer>
    </motion.div>
  );
}
