import { motion } from 'motion/react';
import { Search, ArrowLeft } from 'lucide-react';
import React from 'react';
import { asset } from '../utils/assets';

interface ResearchOverlayProps {
  onClose: () => void;
}

export default function ResearchOverlay({ onClose }: ResearchOverlayProps) {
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
            <span className="text-gray-500 text-sm hidden md:inline ml-4 hover:text-black cursor-pointer">Education</span>
          </div>
          <div className="flex items-center gap-3 text-[13px] text-gray-800 font-medium">
            {[
              { label: '科研体制', id: 'section-system' },
              { label: '学术专著', id: 'section-papers' },
              { label: '设计专利', id: 'section-patents' },
              { label: '成果展示', id: 'section-gallery' },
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
          <span className="text-white text-xs font-medium tracking-wide">Academic / Education Achievements</span>
        </div>
      </div>

      {/* Hero Section */}
      <div className="px-6 md:px-12 pt-12 pb-24 md:flex gap-12 lg:gap-24">
        {/* Title side */}
        <div className="md:w-1/3 flex flex-col justify-start">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-black uppercase tracking-tighter leading-[0.85] mb-8">
            EDUCATION<br />ACHIEVE-<br />MENTS
          </h1>
          <div className="text-xl md:text-2xl font-bold tracking-tight mt-6" style={{ fontFamily: "'Google Sans', sans-serif" }}>
            科研成果
          </div>
        </div>
        {/* Image side */}
        <div className="md:w-2/3 mt-8 md:mt-0">
          <div className="w-full bg-[#0041ff] p-8 md:p-16 flex justify-center items-center">
             <img src="https://images.unsplash.com/photo-1532094349884-543bc11b234d?q=80&w=1200&auto=format&fit=crop" alt="ECNU Design Research" className="w-full max-w-2xl object-cover saturate-[0.25] aspect-[16/9]" />
          </div>
        </div>
      </div>

      <div className="h-[1px] w-full bg-gray-200" />

      {/* Section 1: Research Achievements */}
      <div className="px-6 md:px-12 py-24 md:flex gap-12 lg:gap-24 hover:bg-gray-50/50 transition-colors">
        <div className="md:w-1/3 mb-10 md:mb-0">
          <div className="sticky top-32">
            <div className="inline-block bg-brand-blue text-white px-3.5 py-1 text-[10px] font-extrabold uppercase mb-6">Education.</div>
            <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tight">
              SCIENTIFIC<br />EDUCATION
            </h2>
            <div className="text-sm md:text-base font-bold tracking-tight text-black mt-2">科研成果</div>
          </div>
        </div>
        <div className="md:w-2/3 max-w-4xl">
           <ul className="flex flex-col">
            <li id="section-system" className="flex flex-col md:flex-row gap-6 md:gap-12 border-t border-gray-200 py-10">
              <div className="md:w-1/4 font-bold text-lg">科研体制与研究中心</div>
              <div className="md:w-3/4 text-gray-600 text-[15px] leading-relaxed">
                科研工作的改革重点是科研体制的建设，学院设立了以科研工作为主的科研岗位，以保证有科研能力和特长的教师有足够的时间完成科研任务。<br/><br/>
                学院成立了城市与乡村更新设计研究中心和中国近现代设计文献研究中心，取得了丰硕的学术研究成果。学院师生参与了学院承担的新一轮中国城镇化建设中自然村落和乡村风貌保护与更新设计研究、上海近现代商业文化视觉传播系列研究、中国近现代工业设计史论研究、上海及长三角地区创意产业研究、特殊人群设计研究(老年、儿童、残疾人)等 20 多项重大科研课题项目。
              </div>
            </li>
            <li id="section-papers" className="flex flex-col md:flex-row gap-6 md:gap-12 border-t border-gray-200 py-10">
              <div className="md:w-1/4 font-bold text-lg">学术专著与论文</div>
              <div className="md:w-3/4 text-gray-600 text-[15px] leading-relaxed">
                近五年来，学院完成并出版了以《大辞海》(设计分卷)、十卷本《工业设计中国之路》(国家出版基金项目)为代表的一大批学术专著共计 37 部，发表了百余篇专业学术论文，其中包括 C 刊论文 38 篇。中英文版的学术专著《上海制造中的设计》参展法兰克福书展，获得中外学术界的好评。<br/><br/>
                学院积极组织并参加国际院校联合科研课题研究，每年定期主办以中国城镇与乡村更新设计国际学术年会为代表的一系列国际学术论坛与年会。
              </div>
            </li>
            <li id="section-patents" className="flex flex-col md:flex-row gap-6 md:gap-12 border-t border-gray-200 py-10">
              <div className="md:w-1/4 font-bold text-lg">设计专利</div>
              <div className="md:w-3/4 text-gray-600 text-[15px] leading-relaxed flex flex-col">
                <p>近五年学院师生共获得 159 项设计专利，其中发明专利 1 项，实用新型专利 27 项。</p>
                
                <div className="grid grid-cols-2 gap-8 mt-12 pb-6 border-l border-brand-blue pl-6">
                  <div>
                    <div className="text-4xl text-black font-semibold" style={{ fontFamily: "'Google Sans', sans-serif" }}>159<span className="text-xl">项</span></div>
                    <div className="text-xs font-bold text-gray-400 mt-2 tracking-widest uppercase">设计专利总数</div>
                  </div>
                  <div>
                    <div className="text-4xl text-black font-semibold" style={{ fontFamily: "'Google Sans', sans-serif" }}>27<span className="text-xl">项</span></div>
                    <div className="text-xs font-bold text-gray-400 mt-2 tracking-widest uppercase">实用新型专利</div>
                  </div>
                </div>
              </div>
            </li>
            <li id="section-gallery" className="flex flex-col md:flex-row gap-6 md:gap-12 border-t border-gray-200 py-14 border-b">
              <div className="md:w-1/4 font-bold text-lg">科研成果展示</div>
              <div className="md:w-3/4">
                <div className="flex flex-col gap-6">
                  <div className="w-full bg-[#f7f7f7] p-4 md:p-8 flex justify-center items-center hover:bg-gray-100 transition-colors">
                    <img src={asset('images/patent-certificates.png')} alt="科研成果展示 1" className="w-full object-contain max-h-[400px] shadow-sm mix-blend-multiply" />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
                    <div className="w-full bg-[#f7f7f7] p-4 md:p-8 flex justify-center items-center hover:bg-gray-100 transition-colors">
                      <img src={asset('images/interior-design-books.png')} alt="科研成果展示 2" className="w-full object-contain max-h-[300px] shadow-sm mix-blend-multiply" />
                    </div>
                    <div className="w-full bg-[#f7f7f7] p-4 md:p-8 flex justify-center items-center hover:bg-gray-100 transition-colors">
                      <img src={asset('images/landscape-design-books.png')} alt="科研成果展示 3" className="w-full object-contain max-h-[300px] shadow-sm mix-blend-multiply" />
                    </div>
                  </div>
                </div>
              </div>
            </li>
          </ul>
        </div>
      </div>

      {/* Footer Banner */}
      <footer className="w-full bg-black flex justify-center mt-auto">
        <img src="https://i.imgur.com/Jx1OPwB.png" alt="Footer Banner" className="w-full h-auto max-w-[1920px]" />
      </footer>
    </motion.div>
  );
}
