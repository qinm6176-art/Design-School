import { motion } from 'motion/react';
import { ArrowLeft, Hexagon, Layers, Box, Maximize, Circle, Square, Triangle, Shield, Target, Zap, Activity, Aperture, Component, Map, Compass, Globe, ExternalLink } from 'lucide-react';
import React from 'react';

interface GlobalOverlayProps {
  onClose: () => void;
}

const COUNTRIES = [
  { name: '意大利', schools: ['罗马大学', '都灵理工大学', '威尼斯建筑大学', '威尼斯大学', '意大利米兰新美术学院', '多莫斯设计学院', '马兰戈尼设计学院', '欧洲设计学院', '米兰工业设计学院', '那不勒斯坎帕尼亚大学（原那不勒斯第二大学）室内-建筑专业'] },
  { name: '葡萄牙', schools: ['欧洲大学视觉艺术和企业学院'] },
  { name: '英国', schools: ['金斯顿大学', '诺森比亚大学', '伯明翰城市大学', '西伦敦大学', '英国伦敦大学', '英国创意艺术大学'] },
  { name: '西班牙', schools: ['巴塞罗那大学美术学院', '艾丽莎瓦设计学院', '马德里欧洲大学'] },
  { name: '以色列', schools: ['以色列贝扎雷艺术与设计大学', '以色列霍隆科技大学', '以色列理工大学'] },
  { name: '澳大利亚', schools: ['墨尔本皇家理工大学', '莫纳什大学艺术设计与建筑学院', '托伦斯大学'] },
  { name: '加拿大', schools: ['不列颠哥伦比亚大学'] },
  { name: '印度', schools: ['珀尔时尚管理学院'] },
  { name: '法国', schools: ['巴黎马拉盖国立高等建筑学院', '圣艾蒂安国立高等建筑学院', '高布兰图像学院', '南特大西洋设计学院', '里昂国立美术学院', '康布雷高等艺术与传播学院', '尼姆美术学院'] },
  { name: '德国', schools: ['富克旺根艺术大学', '欧洲应用科学大学', '柏林国际应用技术大学', '奥斯纳布吕克大学', '奥斯纳布吕克应用科学大学'] },
  { name: '荷兰', schools: ['桑伯格艺术研究生院', '里特维尔学院', '荷兰HAS应用科技大学'] },
  { name: '匈牙利', schools: ['莫霍利纳吉艺术与设计大学', '圣伊斯特万大学景观建筑学院'] },
  { name: '捷克', schools: ['西波西米亚大学'] },
  { name: '美国', schools: ['美国马里兰艺术学院', '美国南加州大学', '美国加州艺术学院', '纽约州立大学石溪分校', '美国新建筑与设计学院', '美国北卡罗莱纳大学-格林斯堡分校', '美国特拉华州立大学', '美国科罗拉多州立大学', '美国蒙特克莱尔州立大学', '美国波士顿建筑学院'] },
  { name: '韩国', schools: ['明知大学', '庆星大学'] },
  { name: '芬兰', schools: ['萨沃尼亚应用科技大学'] }
];

const WORKSHOPS = [
  {
    year: '2023',
    items: [
      '澳大利亚当代摄影工作营',
    ]
  },
  {
    year: '2019',
    items: [
      '顺德家具产品设计工作营(III）',
      '匈牙利邬达克媒体工作营',
      '欧洲设计学院品牌和传媒设计工作营',
      '欧洲设计学院时尚工作营',
      '英国BBC工作营：为移动时代而设计',
      '顺德家具产品设计工作营(IV）',
      '澳大利亚皇家墨尔本理工大学摄影工作营',
      '捷克西波西米亚大学公共艺术工作营',
      '澳大利亚皇家墨尔本理工大学珠宝设计工作营',
      '捷克艺术夏令营(On Site)',
      '丹麦家具设计工作营(I)',
      'ESMODE法式立体剪裁女士衬衫工作营',
      '丹麦家具设计工作营（II）',
      '中德联合工作营“以发为因”',
      '丹麦家具设计工作营（III）',
      '丹麦家具设计工作营（IV）',
    ]
  },
  {
    year: '2018',
    items: [
      '米兰设计电影节工作营',
      '“苗之蓝”非遗项目时尚工作营',
      '帕森斯时尚打版工作营',
      '中意联合：食品设计工作营',
      'Hubb Ubbens产品设计工作营（主题：Crossroad）',
      '米兰设计电影节工作营II',
      '顺德家具产品设计工作营I',
      '帕森斯时尚打版工作营 II',
      '顺德家具产品设计工作营II',
      '外教课程—数码艺术15级课程《交互工作室》',
      '外教课程-时尚设计17级“工作室课程I-时尚设计项目方法论”',
    ]
  },
  {
    year: '2017',
    items: [
      '中法国际联合工作营（半岛1919改造设计项目）',
      '中以国际联合工作营（半岛1919改造设计项目）',
      '中匈国际联合工作营（黄山屯溪老街改造设计项目）',
      '意大利米兰新美术学院“苗之蓝”时尚设计工作营',
      '荷兰一分钟影像工作营',
      '意大利米兰新美术学院“灯具设计”产品设计工作营',
      '意大利米兰新美术学院时尚设计工作营',
      '华东师范大学设计学院与米兰新美术学院“苗之蓝”联合时尚秀工作营',
      '新西兰媒体设计学院“游戏设计入门简介：创造不同寻常的世界”工作营',
      '美国圣地亚哥新建筑与设计学院“批判思维/敏捷设计方法”工作营',
      '葡萄牙视觉艺术和企业学院“设计—从概念到制作”工作营',
      '印度珀尔时尚管理学院“时尚传播”工作营',
      '新西兰媒体设计学院“专题项目”数码艺术课程',
      '意大利米兰新美术学院“产品设计工作室”产品设计课程',
    ]
  },
  {
    year: '2016',
    items: [
      '中法国际联合工作营（福建台溪乡土堡保护与更新设计项目）',
      '中意国际联合工作营（福建省尤溪县西滨镇更新设计项目）',
      '匈牙利圣伊斯特万大学景观与建筑学院“建筑工作营”',
      '瑞士创新创业工作营',
      '荷兰灯光与城市设计工作营',
      '意大利米兰新美术学院“审美与时尚设计”时尚设计课程',
      '意大利米兰新美术学院“立体剪裁”时尚设计课程',
      '意大利米兰新美术学院“建筑初步”景观设计课程',
      '意大利米兰新美术学院“产品设计工作室I”产品设计课程',
      '新西兰媒体设计学院“平面与色彩构成”数码艺术课程',
    ]
  }
];

const EXHIBITIONS = [
  {
    title: '2023设计学院在墨尔本举办影像传播专业师生作品展',
    date: '2023.11.16',
    views: '2,492',
    image: 'https://picsum.photos/seed/exh1/800/600'
  },
  {
    title: '2021年米兰设计周丽塔宫展览开幕',
    date: '2021.09.12',
    views: '1,527',
    image: 'https://picsum.photos/seed/exh2/800/600'
  },
  {
    title: '米兰三年展',
    date: '2019.05.30',
    views: '8,376',
    image: 'https://picsum.photos/seed/exh3/800/600'
  },
  {
    title: '再生与轮回纽约展',
    date: '2019.05.29',
    views: '7,237',
    image: 'https://picsum.photos/seed/exh4/800/600'
  },
  {
    title: '再生与轮回罗马展',
    date: '2019.05.28',
    views: '7,134',
    image: 'https://picsum.photos/seed/exh5/800/600'
  },
  {
    title: '威尼斯双年展',
    date: '2019.05.25',
    views: '7,690',
    image: 'https://picsum.photos/seed/exh6/800/600'
  },
  {
    title: '法国圣埃蒂安设计三年展',
    date: '2019.05.24',
    views: '6,225',
    image: 'https://picsum.photos/seed/exh7/800/600'
  },
  {
    title: '米兰设计周',
    date: '2019.05.23',
    views: '8,881',
    image: 'https://picsum.photos/seed/exh8/800/600'
  },
  {
    title: '上海-都灵交流展',
    date: '2019.05.08',
    views: '8,883',
    image: 'https://picsum.photos/seed/exh9/800/600'
  }
];

const ACADEMIC_EXCHANGES = [
  {
    year: '2023',
    items: [
      'Claudio Gambardella “Temporary Architecture”临时建筑讲座',
      'Olga Handford《人工智能在设计调研和战略中的应用》讲座',
      '上海纽约大学交互媒体专业参观暨会谈'
    ]
  },
  {
    year: '2022',
    items: [
      'Dante Donegani“建筑乌托邦”系列讲座（线上）',
      'Dante Donegani“家具设计：战略和趋势”系列讲座（线上）',
      'Marshall Strabala“Less is More，以少变多”讲座'
    ]
  },
  {
    year: '2021',
    items: [
      '意大利米兰设计周丽塔宫展览',
      '“The Cultural Observation of Spaces and Places: An Anthropological Perspective” “空间和场所的文化观察：人类学视角”讲座',
      '“The hidden life of a fashion collection 时尚系列背后的秘密”讲座'
    ]
  },
  {
    year: '2020',
    items: [
      '“人工智能对信息社会的影响”& NABA短期交流项目（线上）'
    ]
  },
  {
    year: '2019',
    items: [
      '设计学院加入全球最大国际设计院校联盟CUMULUS',
      '设计学院建院15周年特展暨毕业展&时尚秀开幕式',
      '人工智能论坛“人工智能和艺术：意外惊喜or运转失灵？”',
      '光明食品设计论坛(2019)'
    ]
  },
  {
    year: '2018',
    items: [
      '全球意大利设计日',
      'Italo Rota学术讲座“艺术&设计讲座：人工智能-思维机器时代的艺术”',
      'Italo Rota 意大利当代设计思维讲座',
      '城市创新体系建设与人才培养模式改革国际论坛',
      '中国城镇与乡村更新设计学术年会',
      'Italo Rota学术讲座《人工智能和家庭生活》'
    ]
  },
  {
    year: '2017',
    items: [
      '全球意大利设计日',
      '教育即艺术国际高校联展闭幕式讲座Italo Rota',
      '中国城镇与乡村更新设计学术年会',
      '上海大奖中意青年驻场艺术家项目',
      '意大利米兰新美术学院“Roomscape”国际研讨会'
    ]
  },
  {
    year: '2016',
    items: [
      '国际设计与艺术交流研讨会',
      '中法国际动画论坛',
      '中国城镇与乡村更新设计学术年会',
      '第16届世界意大利语言文化周系列活动',
      '学术讲座“意大利制造—从设计到手工业的复兴',
      'Italo Rota意大利当代设计思维讲座'
    ]
  }
];

export default function GlobalOverlay({ onClose }: GlobalOverlayProps) {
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
            <span className="text-gray-500 text-sm hidden md:inline ml-4 hover:text-black cursor-pointer">Global</span>
          </div>
          <div className="hidden md:flex items-center gap-4 text-[13px] text-gray-800 font-medium">
            {[
              { label: '国际交流学校', id: 'section-partnerships' },
              { label: '国际双学位项目', id: 'section-joint-programs' },
              { label: '国际工作营', id: 'section-workshops' },
              { label: '学术交流', id: 'section-exchanges' },
              { label: '国际展览', id: 'section-exhibitions' }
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
          <span className="text-white text-xs font-medium tracking-wide">International Exchange / Partnerships</span>
        </div>
      </div>

      {/* Hero Section */}
      <div className="px-6 md:px-12 pt-12 pb-24 md:flex gap-12 lg:gap-24">
        {/* Title side */}
        <div className="md:w-1/3 flex flex-col justify-start">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-black uppercase tracking-tighter leading-[0.85] mb-8">
            GLOBAL<br />PARTNER<br />SHIPS
          </h1>
          <div className="text-xl md:text-2xl font-bold tracking-tight mt-6" style={{ fontFamily: "'Google Sans', sans-serif" }}>
            国际交流与合作
          </div>
        </div>
        {/* Image side */}
        <div className="md:w-2/3 mt-8 md:mt-0">
          <div className="w-full bg-[#0041ff] p-8 md:p-16 flex justify-center items-center">
             <img src="https://images.unsplash.com/photo-1541888002-39c4384cb322?q=80&w=1200&auto=format&fit=crop" alt="ECNU Design Global Partnerships" className="w-full max-w-2xl object-cover grayscale mix-blend-multiply opacity-80 aspect-[16/9]" />
          </div>
        </div>
      </div>

      <div className="h-[1px] w-full bg-gray-200" />

      {/* Countries Grid Section */}
      <div id="section-partnerships" className="px-6 md:px-12 py-24 md:flex gap-12 lg:gap-24">
        <div className="md:w-1/3 lg:w-1/4 mb-10 md:mb-0">
          <div className="sticky top-32">
            <div className="inline-block bg-[#0041ff] text-white px-3.5 py-1 text-[10px] font-extrabold uppercase mb-6">Partnerships.</div>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-black uppercase tracking-tight">
              PARTNERSHIPS
            </h2>
            <div className="text-sm md:text-base font-bold tracking-tight text-black mt-2">国际交流学校</div>
          </div>
        </div>
        <div className="md:w-2/3 lg:w-3/4 max-w-6xl">
          <div className="columns-1 sm:columns-2 lg:columns-4 gap-x-12">
            {COUNTRIES.map((country, idx) => {
              const ICONS = [Hexagon, Layers, Box, Maximize, Circle, Square, Triangle, Shield, Target, Zap, Activity, Aperture, Component, Map, Compass, Globe];
              const Icon = ICONS[idx % ICONS.length];
              return (
                <div key={idx} className="break-inside-avoid mb-16 flex flex-col border-t border-gray-300 pt-6">
                  <h3 className="text-sm font-bold text-gray-900 uppercase tracking-widest" style={{ fontFamily: "'Google Sans', sans-serif" }}>{country.name}</h3>
                  <div className="mt-6 mb-8 text-[#0041ff]">
                    <Icon size={40} strokeWidth={0.75} />
                  </div>
                  <div className="flex flex-col gap-2.5">
                    {country.schools.map((school, sIdx) => (
                      <div key={sIdx} className="text-[13px] text-gray-600 leading-relaxed font-medium break-words">
                        {school}
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Double Degree Programs Section */}
      <div className="h-[1px] w-full bg-[#0041ff]" />
      
      <div id="section-joint-programs" className="px-6 md:px-12 py-24 md:flex gap-12 lg:gap-24 bg-gray-50">
        <div className="md:w-1/3 lg:w-1/4 mb-10 md:mb-0">
          <div className="sticky top-32">
            <div className="inline-block bg-[#0041ff] text-white px-3.5 py-1 text-[10px] font-extrabold uppercase mb-6">Joint Programs.</div>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-black uppercase tracking-tight">
              JOINT <br /> PROGRAMS
            </h2>
            <div className="text-sm md:text-base font-bold tracking-tight text-black mt-2">国际双学位项目</div>
          </div>
        </div>
        <div className="md:w-2/3 lg:w-3/4 max-w-6xl">
          
          {/* Undergraduate Block */}
          <div className="mb-20">
            <h3 className="text-2xl font-bold text-gray-900 mb-8 border-l-4 border-[#0041ff] pl-4">
              本科“2+2”联合培养双学位项目
              <span className="block text-sm text-gray-500 font-normal mt-2 tracking-wide uppercase">Undergraduate “2+2” Double Degree Joint Program</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { name: '意大利米兰新美术学院', link: 'https://www.naba.it/en', majors: '时尚设计 / 平面设计 / 产品设计 / 数码艺术 / 空间与展览设计(室内)' },
                { name: '美国新建筑与设计学院', link: 'https://newschoolarch.edu/', majors: '产品设计' },
                { name: '美国马里兰艺术学院', link: 'https://www.mica.edu', majors: '公共艺术 / 影像艺术' },
                { name: '美国北卡罗莱纳大学格林斯堡分校', link: 'https://www.uncg.edu/', majors: '公共艺术 / 影像艺术' },
                { name: '新西兰媒体设计学院', link: 'https://www.mediadesignschool.com/', majors: '数码艺术' }
              ].map((prog, i) => (
                <div key={i} className="bg-white p-5 border border-gray-200 hover:border-[#0041ff]/30 hover:shadow-sm transition-all flex flex-col justify-between group">
                  <div>
                    <div className="font-bold text-[14px] mb-1.5 text-gray-900 group-hover:text-[#0041ff] transition-colors">{prog.name}</div>
                    <div className="text-[12px] text-gray-500 mb-5 leading-relaxed font-medium">{prog.majors}</div>
                  </div>
                  <a href={prog.link} target="_blank" rel="noopener noreferrer" className="text-[10px] font-bold tracking-widest text-[#0041ff] opacity-80 group-hover:opacity-100 transition-opacity uppercase flex items-center gap-1 w-fit">
                    <ExternalLink size={12} strokeWidth={2.5} /> VIEW
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* MFA Block */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-8 border-l-4 border-[#0041ff] pl-4">
              MFA硕士”2+1”联合培养双学位项目
              <span className="block text-sm text-gray-500 font-normal mt-2 tracking-wide uppercase">MFA "2+1" Double Degree Joint Program</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { name: '意大利米兰新美术学院', link: 'https://www.naba.it/en', majors: '环境设计 / 产品设计' },
                { name: '意大利那不勒斯坎帕尼亚大学', link: 'http://international.unina2.it/index.php/en/', majors: '环境设计（室内-建筑）' },
                { name: '法国南特大西洋设计学院', link: '#', majors: '下设国际硕士项目 (具体请点击链接)' },
                { name: '澳大利亚墨尔本皇家理工大学', link: 'https://www.rmit.edu.au/', majors: '公共艺术 / 品牌管理 / 摄影' },
                { name: '英国金斯顿大学', link: 'https://www.kingston.ac.uk/', majors: '专业设置参见官网' },
                { name: '英国伯明翰城市大学', link: 'https://www.bcu.ac.uk/', linkTitle: '查看专业', secondaryLink: 'https://www.bcu.ac.uk/courses/search?type=3&perpage=20#results', majors: '专业设置参见官网' },
                { name: '意大利多莫斯设计学院', link: 'http://www.domusacademy.com', linkTitle: '查看专业', secondaryLink: 'http://www.domusacademy.com/programs', majors: '外方文凭为一级硕士文凭' },
                { name: '美国蒙特克莱尔州立大学', link: 'https://www.montclair.edu/', majors: '艺术设计 (外方文凭为艺术家文凭)' },
                { name: '德国欧洲应用科技大学', link: '#', majors: '传播设计 / 摄影' }
              ].map((prog, i) => (
                <div key={i} className="bg-white p-5 border border-gray-200 hover:border-[#0041ff]/30 hover:shadow-sm transition-all flex flex-col justify-between group">
                  <div>
                    <div className="font-bold text-[14px] mb-1.5 text-gray-900 group-hover:text-[#0041ff] transition-colors">{prog.name}</div>
                    <div className="text-[12px] text-gray-500 mb-5 leading-relaxed font-medium">
                      {prog.majors} {prog.secondaryLink && <a href={prog.secondaryLink} target="_blank" rel="noopener noreferrer" className="text-[#0041ff] hover:underline ml-1">详细信息</a>}
                    </div>
                  </div>
                  {prog.link !== '#' ? (
                    <a href={prog.link} target="_blank" rel="noopener noreferrer" className="text-[10px] font-bold tracking-widest text-[#0041ff] opacity-80 group-hover:opacity-100 transition-opacity uppercase flex items-center gap-1 w-fit">
                      <ExternalLink size={12} strokeWidth={2.5} /> VIEW
                    </a>
                  ) : (
                    <span className="text-[10px] font-bold tracking-widest text-gray-400 uppercase flex items-center gap-1">
                      <ExternalLink size={12} strokeWidth={2.5} /> N/A
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
          
        </div>
      </div>

      {/* Workshops Section */}
      
      <div id="section-workshops" className="px-6 md:px-12 py-24 md:flex gap-12 lg:gap-24">
        <div className="md:w-1/3 lg:w-1/4 mb-10 md:mb-0">
          <div className="sticky top-32">
            <div className="inline-block bg-[#0041ff] text-white px-3.5 py-1 text-[10px] font-extrabold uppercase mb-6">Workshops.</div>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-black uppercase tracking-tight">
              WORKSHOPS
            </h2>
            <div className="text-sm md:text-base font-bold tracking-tight text-black mt-2">国际工作营</div>
          </div>
        </div>
        <div className="md:w-2/3 lg:w-3/4 max-w-6xl">
          <div className="flex flex-col gap-16">
            {WORKSHOPS.map((workshopYear, idx) => (
              <div key={idx} className="flex flex-col md:flex-row gap-8 md:gap-16 items-start">
                <div className="text-4xl md:text-5xl font-black text-[#0041ff] md:w-32 flex-shrink-0 tracking-tight" style={{ fontFamily: "'Google Sans', sans-serif" }}>
                  {workshopYear.year}
                </div>
                <div className="flex-1">
                  <div className="h-[2px] w-12 bg-[#0041ff] mb-6"></div>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
                    {workshopYear.items.map((item, idxx) => (
                      <li key={idxx} className="text-[13px] md:text-[14px] text-gray-700 leading-relaxed flex items-start">
                        <span className="text-[#0041ff] mr-3 mt-1.5 opacity-60">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Academic Exchanges Section */}
      <div className="h-[1px] w-full bg-[#0041ff]" />
      
      <div id="section-exchanges" className="px-6 md:px-12 py-24 md:flex gap-12 lg:gap-24 bg-gray-50">
        <div className="md:w-1/3 lg:w-1/4 mb-10 md:mb-0">
          <div className="sticky top-32">
            <div className="inline-block bg-[#0041ff] text-white px-3.5 py-1 text-[10px] font-extrabold uppercase mb-6">Exchanges.</div>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-black uppercase tracking-tight">
              EXCHANGES
            </h2>
            <div className="text-sm md:text-base font-bold tracking-tight text-black mt-2">学术交流</div>
          </div>
        </div>
        <div className="md:w-2/3 lg:w-3/4 max-w-6xl">
          <div className="flex flex-col gap-16">
            {ACADEMIC_EXCHANGES.map((exchangeYear, idx) => (
              <div key={idx} className="flex flex-col md:flex-row gap-8 md:gap-16 items-start">
                <div className="text-4xl md:text-5xl font-black text-[#0041ff] md:w-32 flex-shrink-0 tracking-tight" style={{ fontFamily: "'Google Sans', sans-serif" }}>
                  {exchangeYear.year}
                </div>
                <div className="flex-1">
                  <div className="h-[2px] w-12 bg-[#0041ff] mb-6"></div>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
                    {exchangeYear.items.map((item, idxx) => (
                      <li key={idxx} className="text-[13px] md:text-[14px] text-gray-700 leading-relaxed flex items-start">
                        <span className="text-[#0041ff] mr-3 mt-1.5 opacity-60">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Exhibitions Section */}
      <div className="h-[1px] w-full bg-[#0041ff]" />
      
      <div id="section-exhibitions" className="px-6 md:px-12 py-24 md:flex gap-12 lg:gap-24">
        <div className="md:w-1/3 lg:w-1/4 mb-10 md:mb-0">
          <div className="sticky top-32">
            <div className="inline-block bg-[#0041ff] text-white px-3.5 py-1 text-[10px] font-extrabold uppercase mb-6">Exhibitions.</div>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-black uppercase tracking-tight">
              EXHIBITIONS
            </h2>
            <div className="text-sm md:text-base font-bold tracking-tight text-black mt-2">国际展览</div>
          </div>
        </div>
        <div className="md:w-2/3 lg:w-3/4 max-w-6xl">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-[2px] bg-gray-100">
            {EXHIBITIONS.map((exhibition, idx) => (
              <div key={idx} className="relative flex flex-col bg-[#f9fafb] aspect-[3/4] p-6 group hover:bg-[#f3f4f6] transition-colors cursor-pointer">
                {/* Image */}
                <div className="flex-1 flex items-center justify-center relative mb-4 h-[60%]">
                  <img 
                    src={exhibition.image} 
                    alt={exhibition.title} 
                    className="w-[75%] h-[75%] object-contain mix-blend-multiply saturate-[.15] opacity-90 group-hover:saturate-100 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 ease-out"
                  />
                </div>
                {/* Text Content */}
                <div className="mt-auto flex flex-col gap-2 h-[40%] justify-end pb-2">
                  <h4 className="font-bold text-gray-900 text-[14px] leading-snug break-words">{exhibition.title}</h4>
                  <div className="flex justify-between items-center text-[11px] text-gray-500 tracking-wider font-medium mt-1">
                    <span>{exhibition.date}</span>
                    <span>{exhibition.views} 次浏览</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer Banner */}
      <footer className="w-full bg-black flex justify-center mt-auto">
        <img src="https://i.imgur.com/Jx1OPwB.png" alt="Footer Banner" className="w-full h-auto max-w-[1920px]" />
      </footer>
    </motion.div>
  );
}
