import { motion } from 'motion/react';
import { Search, ArrowLeft } from 'lucide-react';
import React, { useState } from 'react';

const HorizontalImageAccordion = ({ items, images }: { items: { title: string, content: React.ReactNode, indexStr: string }[], images?: string[] }) => {
  const [active, setActive] = useState<number | null>(null);
  
  const defaultImages = images || [
    'https://images.unsplash.com/photo-1541701494587-cb58502866ab?q=80&w=1200&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1503694978374-8a2fa686963a?q=80&w=1200&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1200&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200&auto=format&fit=crop'
  ];

  // Base configurations to make sizes look varied
  const baseConfigs = [
    { flex: 1.5, height: '100%' },
    { flex: 1, height: '85%' },
    { flex: 1.2, height: '90%' },
    { flex: 0.9, height: '75%' }
  ];

  return (
    <div className="flex items-end w-full h-[280px] md:h-[360px] my-8">
      {items.map((item, index) => {
        const isActive = active === index;
        const baseConfig = baseConfigs[index % baseConfigs.length];
        
        return (
          <motion.div
            key={index}
            className="relative overflow-hidden cursor-pointer shrink-0 group flex flex-col justify-end"
            animate={{
              flex: isActive ? 4 : baseConfig.flex,
              height: isActive ? '100%' : baseConfig.height,
            }}
            transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
            onMouseEnter={() => setActive(index)}
            onMouseLeave={() => setActive(null)}
            onClick={() => setActive(isActive ? null : index)}
          >
            <img 
               src={defaultImages[index % defaultImages.length]} 
               alt={item.title} 
               className={`absolute inset-0 w-full h-full object-cover transition-all duration-[1200ms] ease-out ${isActive ? 'saturate-100 scale-105' : 'saturate-[0.25] scale-100'}`} 
            />
            {/* Gradient Overlay */}
            <div className={`absolute inset-0 bg-gradient-to-t pointer-events-none transition-opacity duration-700 ${isActive ? 'from-black/90 via-black/40 to-black/10' : 'from-black/70 via-black/30 to-transparent'}`} />

            <div className="absolute left-0 bottom-0 right-0 p-4 md:p-6 pb-4 md:pb-6 w-full flex flex-col justify-end pointer-events-none z-20">
              <div className="shrink-0 flex flex-col items-start">
                <span className="bg-white text-black text-[10px] uppercase font-black px-2 py-[2px] rounded-[2px] mb-2 inline-block drop-shadow-sm">
                  {item.indexStr}
                </span>
                <h3 className="text-white tracking-tight font-bold text-[15px] md:text-[17px] leading-snug drop-shadow-md" style={{ fontFamily: "'Google Sans', sans-serif" }}>
                  {item.title}
                </h3>
              </div>
              
              <div className="relative w-full h-[100px] md:h-[110px] mt-2">
                <div className={`absolute top-0 left-0 right-0 transition-all duration-700 ease-out ${isActive ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 translate-y-2'}`}>
                   <div className="text-white/90 text-[12px] md:text-[13px] font-medium leading-relaxed drop-shadow-md pb-1">
                    {item.content}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )
      })}
    </div>
  )
}

interface TeachingOverlayProps {
  onClose: () => void;
}

export default function TeachingOverlay({ onClose }: TeachingOverlayProps) {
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
            <span className="text-gray-500 text-sm hidden md:inline ml-4 hover:text-black cursor-pointer">Teaching Reform</span>
          </div>
          <div className="flex items-center gap-3 text-[13px] text-gray-800 font-medium">
            {[
              { label: '总体改革', id: 'section-reform' },
              { label: '课程与教学', id: 'section-curriculum' },
              { label: '国际化办学', id: 'section-international' },
              { label: '双创平台', id: 'section-innovation' },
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
          <span className="text-white text-xs font-medium tracking-wide">Academic / Teaching Reform</span>
        </div>
      </div>

      <div className="bg-white">
        {/* Hero Section */}
        <div className="px-6 md:px-12 pt-12 pb-24 md:flex gap-12 lg:gap-24">
          <div className="md:w-1/3 flex flex-col justify-start">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-black uppercase tracking-tighter leading-[0.85] mb-8">
              TEACHING<br />REFORM
            </h1>
            <div className="text-xl md:text-2xl font-bold tracking-tight mt-6" style={{ fontFamily: "'Google Sans', sans-serif" }}>
              教学改革
            </div>
          </div>
          <div className="md:w-2/3 mt-8 md:mt-0">
            <div className="w-full bg-[#0041ff] p-8 md:p-16 flex justify-center items-center">
               <img src="https://images.unsplash.com/photo-1577896851231-70ef18881754?q=80&w=1200&auto=format&fit=crop" alt="Teaching Reform" className="w-full max-w-2xl object-cover saturate-[0.25] aspect-[16/9]" />
            </div>
          </div>
        </div>

        <div className="h-[1px] w-full bg-gray-200" />

        {/* Intro */}
        <div id="section-reform" className="px-6 md:px-12 py-24 md:flex gap-12 lg:gap-24">
          <div className="md:w-1/3 mb-10 md:mb-0">
             <div className="sticky top-32">
               <div className="inline-block bg-brand-blue text-white px-3.5 py-1 text-[10px] font-extrabold uppercase mb-6">Reform.</div>
               <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tight">
                 OVERALL <br />REFORM
               </h2>
               <div className="text-sm md:text-base font-bold tracking-tight text-black mt-2">总体改革</div>
             </div>
          </div>
          <div className="md:w-2/3 max-w-3xl flex flex-col mt-12 md:mt-[4.5rem]">
            <div className="text-sm font-bold tracking-[0.2em] text-gray-400 uppercase mb-8">
              TEACHING / OVERALL REFORM
            </div>
            <p className="text-gray-600 text-[16px] md:text-[18px] leading-[1.8] tracking-wide mb-8">
              教学与人才培养模式改革是华东师范大学设计学院工作的重点，始终走在国内艺术与设计院校的前列。
            </p>

            <div className="flex flex-col w-full">
              <HorizontalImageAccordion 
                images={[
                  'https://images.unsplash.com/photo-1541701494587-cb58502866ab?q=80&w=1200&auto=format&fit=crop',
                  'https://images.unsplash.com/photo-1503694978374-8a2fa686963a?q=80&w=1200&auto=format&fit=crop',
                  'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1200&auto=format&fit=crop'
                ]}
                items={[
                {
                  indexStr: '01',
                  title: '1+1+1 培养模式',
                  content: '“课程体系、教学模式、教学质量管理体系改革”+“国际化办学”+“以项目实践为载体的大学生双创平台建设”的中国艺术设计教育体系与模式。'
                },
                {
                  indexStr: '02',
                  title: '屡获殊荣的教学成果',
                  content: '设计学院教学与人才培养模式改革工作先后两次获得上海市教委教学成果一等奖，取得了卓著的教学成果，广受业界一致好评。'
                },
                {
                  indexStr: '03',
                  title: '国内首创教改举措',
                  content: '本科教学全课程评价体系、双学位中外联合培养本硕专业全覆盖、大学生双创课程及双创平台建设、MFA实践课程改革等均走在时代前列。'
                }
              ]} />
            </div>
          </div>
        </div>

        <div className="h-[1px] w-full bg-gray-200" />

        {/* Section 1 */}
        <div id="section-curriculum" className="px-6 md:px-12 py-24 md:flex gap-12 lg:gap-24 hover:bg-gray-50/50 transition-colors">
          <div className="md:w-1/3 mb-10 md:mb-0">
            <div className="sticky top-32">
              <div className="inline-block bg-brand-blue text-white px-3.5 py-1 text-[10px] font-extrabold uppercase mb-6">Curriculum.</div>
              <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tight">
                CURRICULUM &<br />TEACHING
              </h2>
              <div className="text-sm md:text-base font-bold tracking-tight text-black mt-2">课程体系与教学模式</div>
            </div>
          </div>
          <div className="md:w-2/3 max-w-3xl flex flex-col mt-12 md:mt-[4.5rem]">
            <div className="text-sm font-bold tracking-[0.2em] text-gray-400 uppercase mb-8">
              TEACHING / CURRICULUM
            </div>
            <p className="text-gray-600 text-[16px] md:text-[18px] leading-[1.8] tracking-wide mb-8">
              针对目前国内设计人才培养方面存在的主要问题，结合国家与市场对人才的需求，建立全新设计人才培养模式及教学体系。
            </p>

            <div className="flex flex-col w-full">
              <HorizontalImageAccordion
                images={[
                  'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200&auto=format&fit=crop',
                  'https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1200&auto=format&fit=crop',
                  'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=1200&auto=format&fit=crop'
                ]}
                items={[
                {
                  indexStr: '01',
                  title: '模块化课程体系',
                  content: '以人文艺术和现代科技教育为主体的学院公共课程体系建设，专业基础理论课程体系建设，实验类教学课程体系建设。'
                },
                {
                  indexStr: '02',
                  title: '教学模式改革',
                  content: (
                    <div className="flex flex-col gap-0.5">
                      <div className="flex gap-2"><span>A.</span><span>小班制教学改革</span></div>
                      <div className="flex gap-2"><span>B.</span><span>研讨式教学改革</span></div>
                      <div className="flex gap-2"><span>C.</span><span>体验式教学改革</span></div>
                    </div>
                  )
                },
                {
                  indexStr: '03',
                  title: '质量监督与评价',
                  content: (
                    <div className="flex flex-col gap-0.5">
                      <div className="flex gap-2"><span>A.</span><span>教学督导制建设</span></div>
                      <div className="flex gap-2"><span>B.</span><span>教学全过程记录制度建设</span></div>
                      <div className="flex gap-2"><span>C.</span><span>全课程评价体系建设</span></div>
                    </div>
                  )
                }
              ]} />
            </div>

            <div className="mt-12 pt-12 border-t border-gray-200">
               <div className="text-sm font-bold tracking-[0.2em] text-gray-400 uppercase mb-8">
                 TEACHING / FEATURES
               </div>
               <div className="flex flex-col gap-6 max-w-3xl">
                 <FeatureItem letter="A" title="系统学习" text="针对传统课程体系碎片化的知识传播弊端，以模块化的课程体系强调学习的系统性，尤其注重课程之间的衔接关系。" />
                 <FeatureItem letter="B" title="逻辑关系" text="课程教学强调概念、过程、结果之间的逻辑关系。" />
                 <FeatureItem letter="C" title="自主选课" text="鼓励学生自主选课激发学生的学习兴趣和学习主动性。" />
                 <FeatureItem letter="D" title="体系建设" text="加强人文艺术、现代科技课程体系与实践类课程教学体系的建设。" />
               </div>
            </div>

          </div>
        </div>

        <div className="h-[1px] w-full bg-gray-200" />

        {/* Section 2 */}
        <div id="section-international" className="px-6 md:px-12 py-24 md:flex gap-12 lg:gap-24 hover:bg-gray-50/50 transition-colors">
          <div className="md:w-1/3 mb-10 md:mb-0">
            <div className="sticky top-32">
              <div className="inline-block bg-brand-blue text-white px-3.5 py-1 text-[10px] font-extrabold uppercase mb-6">International.</div>
              <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tight">
                INTERNATIONAL<br />EDUCATION
              </h2>
              <div className="text-sm md:text-base font-bold tracking-tight text-black mt-2">国际化办学</div>
            </div>
          </div>
          <div className="md:w-2/3 max-w-3xl flex flex-col mt-12 md:mt-[4.5rem]">
             <div className="text-sm font-bold tracking-[0.2em] text-gray-400 uppercase mb-8">
               TEACHING / INTERNATIONAL
             </div>
             <p className="text-gray-600 text-[16px] md:text-[18px] leading-[1.8] tracking-wide mb-8">
              2015年学院与全球五所一流艺术院校合作建立了全球艺术与设计大学联盟(GADA)，实现全方位国际合作。
            </p>

             <div className="flex flex-col w-full">
              <HorizontalImageAccordion
                images={[
                  'https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=1200&auto=format&fit=crop',
                  'https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=1200&auto=format&fit=crop',
                  'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?q=80&w=1200&auto=format&fit=crop'
                ]}
                items={[
                {
                  indexStr: '01',
                  title: '双学位全覆盖',
                  content: '“2+2”双学位国际联合培养专业全覆盖，实现了课程、学分对接及教师资源的互换对接。'
                },
                {
                  indexStr: '02',
                  title: '全球短交互换',
                  content: '学生国际院校互换及短期交流项目，与全球27所顶尖设计院校签订深层合作。'
                },
                {
                  indexStr: '03',
                  title: '国际工作营',
                  content: '国际工作营+海外暑期学校的制度化建设，通过短期交流、国际参展参赛全面提升国际视野。'
                }
              ]} />
            </div>

             <div className="mt-12 pt-12 border-t border-gray-200">
               <div className="text-sm font-bold tracking-[0.2em] text-gray-400 uppercase mb-8">
                 TEACHING / CHARACTERISTICS
               </div>
               <div className="flex flex-col gap-6 max-w-3xl">
                 <FeatureItem letter="A" title="首创双学位" text="联盟(GADA)实现了本科2+2与研究生2+1中外合作双学位的全面覆盖；此项改革为国内首创。" />
                 <FeatureItem letter="B" title="深层内涵" text="引入国际教学团队直接参与教学管理与评估质量环节，大大提升了国际化内涵和深度。" />
                 <FeatureItem letter="C" title="海外体验" text="通过多种形式为所有学生提供沉浸式海外学习和交流体验体系。" />
               </div>
            </div>

          </div>
        </div>

        <div className="h-[1px] w-full bg-gray-200" />

        {/* Section 3 */}
        <div id="section-innovation" className="px-6 md:px-12 py-24 md:flex gap-12 lg:gap-24 hover:bg-gray-50/50 transition-colors">
          <div className="md:w-1/3 mb-10 md:mb-0">
            <div className="sticky top-32">
              <div className="inline-block bg-brand-blue text-white px-3.5 py-1 text-[10px] font-extrabold uppercase mb-6">Innovation.</div>
              <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tight break-words">
                INNOVATION &<br />ENTREPRENEURSHIP
              </h2>
              <div className="text-sm md:text-base font-bold tracking-tight text-black mt-2">大学生双创平台建设</div>
            </div>
          </div>
          <div className="md:w-2/3 max-w-3xl flex flex-col mt-12 md:mt-[4.5rem]">
            <div className="text-sm font-bold tracking-[0.2em] text-gray-400 uppercase mb-8">
              TEACHING / INNOVATION
            </div>
            <p className="text-gray-600 text-[16px] md:text-[18px] leading-[1.8] tracking-wide mb-8">
              以产学研结合项目为基础载体，建设完善的设计学科“第二教学系统”。
            </p>

             <div className="flex flex-col w-full">
              <HorizontalImageAccordion
                images={[
                  'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?q=80&w=1200&auto=format&fit=crop',
                  'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200&auto=format&fit=crop',
                  'https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?q=80&w=1200&auto=format&fit=crop'
                ]}
                items={[
                {
                  indexStr: '01',
                  title: '双创中心建设',
                  content: '大学生双创中心实体建设，提供各类孵化平台与设计研发生态链。'
                },
                {
                  indexStr: '02',
                  title: '课程体系建设',
                  content: '将真实的产学研项目实践充分融入第二课堂及实践类课程体系之中。'
                },
                {
                  indexStr: '03',
                  title: '平台孵化机制',
                  content: '以双创成果转换为核心机制，培养符合市场运作客观规律的一线团队。'
                }
              ]} />
            </div>

            <div className="mt-16 border-t border-gray-200 pt-16">
               <h3 className="text-[12px] font-black uppercase text-gray-500 tracking-[0.2em] mb-12">DIRECT RESULTS / 直接成果</h3>
               <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
                 <div className="flex flex-col gap-4 border-l border-brand-blue pl-6">
                    <div className="text-5xl lg:text-6xl font-normal text-black" style={{ fontFamily: "'Google Sans', sans-serif" }}>21</div>
                    <div className="text-sm font-medium text-gray-500 uppercase tracking-wide leading-relaxed">红点奖数量<br/>(近五年累计)</div>
                 </div>
                 <div className="flex flex-col gap-4 border-l border-brand-blue pl-6">
                    <div className="text-5xl lg:text-6xl font-normal text-black" style={{ fontFamily: "'Google Sans', sans-serif" }}>159</div>
                    <div className="text-sm font-medium text-gray-500 uppercase tracking-wide leading-relaxed">合计设计专利<br/><span className="text-[11px] text-gray-400">发明1项，实用新型27项</span></div>
                 </div>
                 <div className="flex flex-col gap-4 border-l border-brand-blue pl-6">
                    <div className="text-5xl lg:text-6xl font-normal text-black" style={{ fontFamily: "'Google Sans', sans-serif" }}>17M<span className="text-xl">¥</span></div>
                    <div className="text-sm font-medium text-gray-500 uppercase tracking-wide leading-relaxed">科研转化成果<br/>(总金额突破)</div>
                 </div>
               </div>
            </div>

          </div>
        </div>

      </div>

      {/* Footer Banner */}
      <footer className="w-full bg-black flex justify-center mt-auto border-t border-gray-800">
        <img src="https://i.imgur.com/Jx1OPwB.png" alt="Footer Banner" className="w-full h-auto max-w-[1920px]" />
      </footer>

    </motion.div>
  );
}

// Helpers

function FeatureItem({ letter, title, text }: { letter: string, title: string, text: string }) {
  return (
    <div className="flex flex-col gap-2 border-b border-gray-100 pb-6 last:border-b-0 last:pb-0">
      <div className="flex items-center gap-3">
        <span className="text-[10px] font-black bg-gray-100 text-gray-600 px-2 py-0.5 rounded-sm">{letter}</span>
        <span className="text-[15px] font-bold tracking-tight text-gray-900">{title}</span>
      </div>
      <p className="text-[14px] md:text-[15px] text-gray-500 leading-relaxed font-medium pl-10">
        {text}
      </p>
    </div>
  );
}
