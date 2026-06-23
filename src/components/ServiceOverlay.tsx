import { motion } from 'motion/react';
import { Search, ArrowLeft } from 'lucide-react';
import React from 'react';

interface ServiceOverlayProps {
  onClose: () => void;
}

const projects = [
  // 重大项目
  { category: '重大项目', title: '上海世博会城市足迹馆设计方案', date: '2019.05.30', views: '8,521', image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=600&auto=format&fit=crop' },
  { category: '重大项目', title: '中华艺术宫改建项目', date: '2019.05.30', views: '8,043', image: 'https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=600&auto=format&fit=crop' },
  { category: '重大项目', title: '上海河口科技馆', date: '2019.05.29', views: '9,974', image: 'https://images.unsplash.com/photo-1584467735815-f778f274e296?q=80&w=600&auto=format&fit=crop' },
  { category: '重大项目', title: '上海大世界改造项目', date: '2019.05.28', views: '8,901', image: 'https://images.unsplash.com/photo-1514565131-fce0801e5785?q=80&w=600&auto=format&fit=crop' },
  { category: '重大项目', title: '启动圆陀角旅游度假区总体规划设计', date: '2019.05.10', views: '8,426', image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=600&auto=format&fit=crop' },
  { category: '重大项目', title: '独山子游乐园项目', date: '2019.05.10', views: '6,371', image: 'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?q=80&w=600&auto=format&fit=crop' },
  { category: '重大项目', title: '华师大闵行校区文化中心规划设计', date: '2019.05.05', views: '7,426', image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=600&auto=format&fit=crop' },
  
  // 城市更新
  { category: '城市更新', title: '崇明东平 光明特色小镇规划设计', date: '2019.05.30', views: '5,576', image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?q=80&w=600&auto=format&fit=crop' },
  { category: '城市更新', title: '上海音乐谷规划', date: '2019.05.29', views: '7,301', image: 'https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?q=80&w=600&auto=format&fit=crop' },
  { category: '城市更新', title: '愚园路休闲街区综合改造设计', date: '2019.05.28', views: '5,359', image: 'https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=600&auto=format&fit=crop' },
  { category: '城市更新', title: '设计之都国际交流中心概念设计', date: '2019.05.28', views: '4,930', image: 'https://images.unsplash.com/photo-1505330622279-bf7d7fc918f4?q=80&w=600&auto=format&fit=crop' },
  { category: '城市更新', title: '复旦大学管理学院新院室内设计', date: '2019.05.27', views: '6,181', image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=600&auto=format&fit=crop' },
  { category: '城市更新', title: '半岛1919文化创意休闲产业园规划', date: '2019.05.27', views: '5,569', image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=600&auto=format&fit=crop' },
  
  // 乡村改造
  { category: '乡村改造', title: '黄山市屯溪区滨江路地块改造建设项目建筑设计', date: '2019.05.30', views: '7,459', image: 'https://images.unsplash.com/photo-1605721911519-3dfeb3be25e7?q=80&w=600&auto=format&fit=crop' },
  { category: '乡村改造', title: '印象庐山概念设计', date: '2019.05.30', views: '8,069', image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=600&auto=format&fit=crop' },
  { category: '乡村改造', title: '雁荡山月光小镇展示馆室内设计', date: '2019.05.27', views: '6,851', image: 'https://images.unsplash.com/photo-1428366890462-dd4baecf492b?q=80&w=600&auto=format&fit=crop' },
  { category: '乡村改造', title: '福建尤溪台溪土堡民宿旅游规划', date: '2019.05.25', views: '7,282', image: 'https://images.unsplash.com/photo-1518005020951-eccb494ad742?q=80&w=600&auto=format&fit=crop' },
  { category: '乡村改造', title: '福建尤溪西滨步行街改造设计', date: '2019.05.24', views: '7,099', image: 'https://images.unsplash.com/photo-1497215840243-7fdf00b3e614?q=80&w=600&auto=format&fit=crop' },
  
  // 综合项目
  { category: '综合项目', title: '虹桥机场餐饮空间设计', date: '2019.05.30', views: '5,480', image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=600&auto=format&fit=crop' },
  { category: '综合项目', title: '昆明机场倍可意餐饮空间设计', date: '2019.05.29', views: '5,348', image: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=600&auto=format&fit=crop' },
  { category: '综合项目', title: '昆明机场餐饮空间设计', date: '2019.05.28', views: '5,452', image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=600&auto=format&fit=crop' },
  { category: '综合项目', title: '全能体育上海中骏广场办公楼室内设计', date: '2019.05.27', views: '6,328', image: 'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?q=80&w=600&auto=format&fit=crop' },
  { category: '综合项目', title: '年历', date: '2019.05.26', views: '6,643', image: 'https://images.unsplash.com/photo-1505330622279-bf7d7fc918f4?q=80&w=600&auto=format&fit=crop' },
  { category: '综合项目', title: '中国馆衍生品设计方案', date: '2019.05.25', views: '6,314', image: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=600&auto=format&fit=crop' }
];

export default function ServiceOverlay({ onClose }: ServiceOverlayProps) {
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
            <span className="text-gray-500 text-sm hidden md:inline ml-4 hover:text-black cursor-pointer">Intelligence</span>
          </div>
          <div className="flex items-center gap-3 text-[13px] text-gray-800 font-medium">
            {[
              { label: '重大项目', id: 'section-0' },
              { label: '城市更新', id: 'section-1' },
              { label: '乡村改造', id: 'section-2' },
              { label: '综合项目', id: 'section-3' },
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
          <span className="text-white text-xs font-medium tracking-wide">Intelligence / Projects</span>
        </div>
      </div>

      {/* Hero Section */}
      <div className="px-6 md:px-12 pt-12 pb-24 md:flex gap-12 lg:gap-24">
        {/* Title side */}
        <div className="md:w-1/3 flex flex-col justify-start">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-black uppercase tracking-tighter leading-[0.85] mb-8">
            INTELLIGENCE<br />PROJECTS
          </h1>
          <div className="text-xl md:text-2xl font-bold tracking-tight mt-6" style={{ fontFamily: "'Google Sans', sans-serif" }}>
            智能设计
          </div>
        </div>
        {/* Image side */}
        <div className="md:w-2/3 mt-8 md:mt-0">
          <div className="w-full bg-[#0041ff] p-8 md:p-16 flex justify-center items-center">
             <img src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200&auto=format&fit=crop" alt="Service Projects Overview" className="w-full max-w-2xl object-cover saturate-[0.25] aspect-[16/9]" />
          </div>
        </div>
      </div>

      <div className="h-[1px] w-full bg-gray-200" />

      {/* Separated Project Sections */}
      <div className="w-full pb-24">
        {[
          { category: '重大项目', en: 'MAJOR PROJECTS', items: projects.filter(p => p.category === '重大项目') },
          { category: '城市更新', en: 'URBAN RENEWAL', items: projects.filter(p => p.category === '城市更新') },
          { category: '乡村改造', en: 'RURAL RECONSTRUCTION', items: projects.filter(p => p.category === '乡村改造') },
          { category: '综合项目', en: 'COMPREHENSIVE PROJECTS', items: projects.filter(p => p.category === '综合项目') }
        ].map((group, idx) => (
          <div id={`section-${idx}`} key={idx} className="w-full px-6 md:px-12 py-16 hover:bg-gray-50/50 transition-colors border-b border-gray-200 last:border-b-0">
            <div className="mb-12">
              <div className="inline-block bg-[#0041ff] text-white px-3.5 py-1 text-[10px] font-extrabold uppercase mb-6 tracking-wider">
                Intelligence.
              </div>
              <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tight">
                {group.en}
              </h2>
              <div className="text-sm md:text-base font-bold tracking-tight text-black mt-2">
                {group.category}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 border-t border-l border-gray-200 mt-8">
              {group.items.map((project, i) => (
                <div key={i} className="flex flex-col group cursor-pointer border-r border-b border-gray-200 p-6 md:p-8 hover:bg-white transition-colors bg-[#f9f9f9]">
                  <div className="w-full aspect-[4/3] flex items-center justify-center mb-8 relative overflow-hidden bg-transparent">
                    <img 
                      src={project.image} 
                      alt={project.title} 
                      className="w-[70%] h-[70%] object-contain saturate-[0.15] transition-all duration-700 ease-out group-hover:scale-105 group-hover:saturate-100" 
                    />
                  </div>

                  <div className="flex flex-col mt-auto pb-2 relative">
                    <h3 className="text-[13px] md:text-sm font-medium leading-snug mb-1 line-clamp-2 text-gray-900 min-h-[40px]" style={{ fontFamily: "'Google Sans', sans-serif" }}>
                      {project.title}
                    </h3>
                    <p className="text-xs text-gray-400 mb-8">{project.date}</p>
                    <div className="font-bold text-sm tracking-wide text-gray-900">{project.views}次浏览</div>
                    <button className="absolute bottom-1 right-[-4px] bg-blue-600 text-white text-[11px] font-medium px-4 py-2 hover:bg-blue-700 transition-colors opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 duration-300">
                      查看详情
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Footer Banner */}
      <footer className="w-full bg-black flex justify-center mt-auto">
        <img src="https://i.imgur.com/Jx1OPwB.png" alt="Footer Banner" className="w-full h-auto max-w-[1920px]" />
      </footer>
    </motion.div>
  );
}
