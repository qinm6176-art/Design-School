import { motion } from 'motion/react';
import {
  ArrowLeft,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Search,
  X,
} from 'lucide-react';
import React from 'react';
import { asset } from '../utils/assets';

interface GalleryOverlayProps {
  onClose: () => void;
}

type Work = {
  id: string;
  title: string;
  englishTitle: string;
  subtitle: string;
  author: string;
  image: string;
  year: string;
  type: string;
  theme: string;
  tech: string;
  major: string;
  categoryName: string;
  statement: string;
};

const WORK_COUNT = 41;
const IMAGE_ORDER = [
  12, 3, 27, 8, 19, 34, 5, 22, 14, 31, 1, 25,
  10, 17, 29, 6, 35, 21, 4, 16, 33, 9, 24, 2,
  30, 13, 20, 7, 28, 15, 32, 11, 26, 18, 23,
];

const YEARBOOK_IMAGES = IMAGE_ORDER.map((imageNumber) => asset(`images/yearbook/work-${`${imageNumber}`.padStart(2, '0')}.jpg`));

const EXTRA_YEARBOOK_IMAGES = [
  asset('images/yearbook/student-archive-36.jpg'),
  asset('images/yearbook/student-archive-37.jpg'),
  asset('images/yearbook/student-archive-38.jpg'),
  asset('images/yearbook/student-archive-39.jpg'),
  asset('images/yearbook/student-archive-40.jpg'),
  asset('images/yearbook/student-archive-41.jpg'),
];

const ALL_IMAGES = [...YEARBOOK_IMAGES, ...EXTRA_YEARBOOK_IMAGES];

const FEATURED_WORK_OVERRIDES: Record<number, Partial<Work>> = {
  35: {
    title: '社区图景采样',
    englishTitle: 'COMMUNITY FIELD ATLAS',
    type: '主题展览',
    theme: 'Smart City',
    tech: 'Digital Fabrication',
    major: '公共艺术',
    categoryName: '研究图谱',
  },
  36: {
    title: '湿地系统图谱',
    englishTitle: 'WETLAND SYSTEM MAP',
    type: '未来设计专题',
    theme: 'Sustainability',
    tech: 'IoT',
    major: '环境设计',
    categoryName: '系统图解',
  },
  37: {
    title: '建筑单元演算',
    englishTitle: 'ARCHITECTURE UNIT STUDY',
    type: '毕业设计',
    theme: 'Future Society',
    tech: '3D Printing',
    major: '环境设计',
    categoryName: '空间研究',
  },
  38: {
    title: '城市界面索引',
    englishTitle: 'URBAN INTERFACE INDEX',
    type: '主题展览',
    theme: 'Digital Culture',
    tech: 'Computer Vision',
    major: '视觉传达',
    categoryName: '版式实验',
  },
  39: {
    title: '服务流程实验室',
    englishTitle: 'SERVICE FLOW LAB',
    type: 'AI设计专题',
    theme: 'Healthcare',
    tech: 'Robotics',
    major: '产品设计',
    categoryName: '服务设计',
  },
  40: {
    title: '开放图书馆结构',
    englishTitle: 'OPEN LIBRARY STRUCTURE',
    type: '毕业设计',
    theme: 'Future Society',
    tech: 'Digital Fabrication',
    major: '基础教学',
    categoryName: '结构图解',
  },
};

const YEARS = ['2026', '2025', '2024', '2023', '2022', '2021', '2020', '2019'];
const TYPES = ['毕业设计', '主题展览', '未来设计专题', '机器人设计专题', 'AI设计专题'];
const THEMES = ['AI', 'Robot', 'XR', 'Future Society', 'Healthcare', 'Smart City', 'Sustainability', 'Digital Culture'];
const TECHS = ['Generative AI', 'Computer Vision', 'Robotics', 'LLM', 'IoT', 'Digital Fabrication', '3D Printing'];
const MAJORS = ['视觉传达', '产品设计', '公共艺术', '环境设计', '基础教学', '毕业设计', '插画设计'];

const TITLES = [
  '桌面光源研究',
  '镜头附件系统',
  '虚拟现实头显',
  '动态装置系统',
  '陶瓷器皿实验',
  '城市记忆采样',
  '导视字段计划',
  '机械臂交互',
  '公共座椅研究',
  '数据海报实验',
  '光线结构研究',
  '材料索引计划',
  '字体样本册',
  '家具单元系统',
  '数字作品集',
  '档案室计划',
];

const ENGLISH_TITLES = [
  'TABLE LAMP STUDY',
  'LENS ACCESSORY SYSTEM',
  'VIRTUAL REALITY HEADSET',
  'MOTION DEVICE SYSTEM',
  'CERAMIC VESSEL EXPERIMENT',
  'URBAN MEMORY SAMPLE',
  'SIGNAGE FIELD PLAN',
  'ROBOTIC ARM INTERACTION',
  'PUBLIC CHAIR RESEARCH',
  'DATA POSTER EXPERIMENT',
  'LIGHT STRUCTURE STUDY',
  'MATERIAL INDEX PLAN',
  'TYPE SPECIMEN BOOK',
  'FURNITURE UNIT SYSTEM',
  'DIGITAL FOLIO',
  'ARCHIVE ROOM PLAN',
];

const AUTHORS = [
  '江一帆',
  '林晓',
  '王川',
  '周雨婷',
  '陈明',
  '陆昊',
  '吴雨妍',
  '郑凯',
  '刘依宁',
  '黄维',
  '赵启',
  '孙悦',
  '徐峰',
  '马良',
  '朱妍',
  '何炯',
];

const THEME_LABELS: Record<string, string> = {
  AI: '人工智能',
  Robot: '机器人',
  XR: '扩展现实',
  'Future Society': '未来社会',
  Healthcare: '健康关怀',
  'Smart City': '智慧城市',
  Sustainability: '可持续设计',
  'Digital Culture': '数字文化',
};

const TECH_LABELS: Record<string, string> = {
  'Generative AI': '生成式人工智能',
  'Computer Vision': '计算机视觉',
  Robotics: '机器人技术',
  LLM: '大语言模型',
  IoT: '物联网',
  'Digital Fabrication': '数字化制造',
  '3D Printing': '三维打印',
};

const WORKS: Work[] = Array.from({ length: WORK_COUNT }).map((_, i) => {
  const year = YEARS[i % YEARS.length];
  const type = TYPES[i % TYPES.length];
  const theme = THEMES[i % THEMES.length];
  const tech = TECHS[i % TECHS.length];
  const major = MAJORS[i % MAJORS.length];
  const categoryName = i % 3 === 0 ? '插画' : i % 3 === 1 ? '设计展板' : '实物实拍';
  const image = ALL_IMAGES[i % ALL_IMAGES.length];
  const override = FEATURED_WORK_OVERRIDES[i];
  const displayType = override?.type ?? type;
  const displayTheme = override?.theme ?? theme;
  const displayTech = override?.tech ?? tech;
  const displayMajor = override?.major ?? major;
  const displayCategoryName = override?.categoryName ?? categoryName;

  return {
    id: `${i + 1}`.padStart(2, '0'),
    title: override?.title ?? TITLES[i % TITLES.length],
    englishTitle: override?.englishTitle ?? ENGLISH_TITLES[i % ENGLISH_TITLES.length],
    subtitle: `${displayMajor} / ${displayType} / ${displayTheme}`,
    author: AUTHORS[(i * 3) % AUTHORS.length],
    image,
    year,
    type: displayType,
    theme: displayTheme,
    tech: displayTech,
    major: displayMajor,
    categoryName: displayCategoryName,
    statement:
      `本作品收录于《ECNU Design Yearbook 2026》学生作品目录，围绕${THEME_LABELS[displayTheme]}、${TECH_LABELS[displayTech]}与${displayMajor}方法展开，呈现从概念研究、材料实验到展示表达的完整设计过程。`,
  };
});

const filterGroups = [
  { key: 'year', label: '年份筛选', all: '全部年份', values: YEARS },
  { key: 'type', label: '类型筛选', all: '全部类型', values: TYPES },
  { key: 'theme', label: '主题筛选', all: '全部主题', values: THEMES },
  { key: 'tech', label: '技术筛选', all: '全部技术', values: TECHS },
] as const;

const categories = ['全部分类', ...MAJORS];

const cardAspect = (index: number) => {
  const pattern = [
    'aspect-[4/5]',
    'aspect-[9/16]',
    'aspect-[16/10]',
    'aspect-[3/4]',
    'aspect-[1/1]',
    'aspect-[5/4]',
    'aspect-[5/7]',
    'aspect-[4/3]',
    'aspect-[2/3]',
    'aspect-[7/10]',
  ];
  return pattern[index % pattern.length];
};

const cardHeightWeight = (index: number) => {
  const pattern = [1.25, 1.78, 0.63, 1.33, 1, 0.8, 1.4, 0.75, 1.5, 1.43];
  return pattern[index % pattern.length];
};

const createMasonryColumns = (works: Work[]) => {
  const columns: { work: Work; visualIndex: number }[][] = Array.from({ length: 5 }, () => []);
  const heights = Array.from({ length: 5 }, () => 0);

  works.forEach((work) => {
    const visualIndex = Number(work.id) - 1;
    const targetColumn = heights.indexOf(Math.min(...heights));
    columns[targetColumn].push({ work, visualIndex });
    heights[targetColumn] += cardHeightWeight(visualIndex) + 0.38;
  });

  return columns;
};

export default function GalleryOverlay({ onClose }: GalleryOverlayProps) {
  const [selectedCategory, setSelectedCategory] = React.useState('全部分类');
  const [searchQuery, setSearchQuery] = React.useState('');
  const [selectedYear, setSelectedYear] = React.useState('全部年份');
  const [selectedType, setSelectedType] = React.useState('全部类型');
  const [selectedTheme, setSelectedTheme] = React.useState('全部主题');
  const [selectedTech, setSelectedTech] = React.useState('全部技术');
  const [activeDropdown, setActiveDropdown] = React.useState<string | null>(null);
  const [selectedWork, setSelectedWork] = React.useState<Work | null>(null);
  const [activeSlideIndex, setActiveSlideIndex] = React.useState(0);

  const filters = {
    year: [selectedYear, setSelectedYear] as const,
    type: [selectedType, setSelectedType] as const,
    theme: [selectedTheme, setSelectedTheme] as const,
    tech: [selectedTech, setSelectedTech] as const,
  };

  const filteredWorks = React.useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return WORKS.filter((work) => {
      const matchesCategory = selectedCategory === '全部分类' || work.major === selectedCategory || work.categoryName === selectedCategory;
      const matchesYear = selectedYear === '全部年份' || work.year === selectedYear;
      const matchesType = selectedType === '全部类型' || work.type === selectedType;
      const matchesTheme = selectedTheme === '全部主题' || work.theme === selectedTheme;
      const matchesTech = selectedTech === '全部技术' || work.tech === selectedTech;
      const matchesSearch =
        query.length === 0 ||
        work.title.toLowerCase().includes(query) ||
        work.englishTitle.toLowerCase().includes(query) ||
        work.subtitle.toLowerCase().includes(query) ||
        work.author.toLowerCase().includes(query);

      return matchesCategory && matchesYear && matchesType && matchesTheme && matchesTech && matchesSearch;
    });
  }, [searchQuery, selectedCategory, selectedTech, selectedTheme, selectedType, selectedYear]);

  const displayedWorks = filteredWorks.length > 0 ? filteredWorks : WORKS.slice(0, 6);
  const masonryColumns = React.useMemo(() => createMasonryColumns(displayedWorks), [displayedWorks]);

  const clearFilters = () => {
    setSelectedCategory('全部分类');
    setSelectedYear('全部年份');
    setSelectedType('全部类型');
    setSelectedTheme('全部主题');
    setSelectedTech('全部技术');
    setSearchQuery('');
  };

  const getWorkImages = (work: Work) => {
    const baseIndex = WORKS.findIndex((item) => item.id === work.id);
    return [
      work.image,
      ALL_IMAGES[(baseIndex + 5) % ALL_IMAGES.length],
      ALL_IMAGES[(baseIndex + 11) % ALL_IMAGES.length],
      ALL_IMAGES[(baseIndex + 17) % ALL_IMAGES.length],
    ];
  };

  return (
    <motion.section
      className="fixed inset-0 z-[5000] flex flex-col overflow-y-auto bg-[#fbfbfa] font-sans text-[#101010]"
      initial={{ y: '100%', opacity: 0 }}
      animate={{ y: '0%', opacity: 1 }}
      exit={{ y: '100%', opacity: 0 }}
      transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
    >
      <header className="sticky top-0 z-[5200] w-full bg-[#fbfbfa]/95 backdrop-blur-sm">
        <div className="flex h-14 items-center justify-between border-b border-black/10 px-4 md:px-8">
          <div className="flex items-center gap-6">
            <button onClick={onClose} className="flex cursor-pointer items-center gap-2 transition-opacity hover:opacity-55">
              <ArrowLeft size={24} strokeWidth={2} />
            </button>
            <span className="text-xl font-extrabold uppercase tracking-tight">ECNU.DESIGN</span>
            <span className="hidden text-sm text-black/45 md:inline">Catalogue</span>
          </div>
          <button
            onClick={() => document.getElementById('section-gallery')?.scrollIntoView({ behavior: 'smooth' })}
            className="cursor-pointer text-[12px] font-bold tracking-[0.08em] text-[#0D42FF] transition-colors hover:text-black"
          >
            学生作品
          </button>
        </div>
        <div className="w-full bg-[#0D42FF] px-4 py-2.5 md:px-8">
          <span className="text-xs font-medium tracking-wide text-white">Catalogue / Design Yearbook / Student Works</span>
        </div>
      </header>

      <main className="flex-1">
        <section className="border-b border-black/10 px-5 pb-9 pt-8 md:px-10 md:pb-12 md:pt-11">
          <div className="mx-auto grid max-w-[1680px] grid-cols-12 gap-x-5 gap-y-10">
            <div className="col-span-12 border-t border-black pt-4 md:col-span-3">
              <div className="grid grid-cols-2 gap-4 text-[11px] font-bold uppercase leading-tight tracking-[0.08em] text-black/55">
                <span>ECNU School of Design</span>
                <span className="text-right">Archive No. 2026</span>
                <span>Shanghai</span>
                <span className="text-right">Digital Catalogue</span>
              </div>
            </div>

            <div className="col-span-12 md:col-span-9">
              <div className="grid grid-cols-12 gap-x-5 gap-y-8">
                <h1 className="col-span-12 text-[15vw] font-black uppercase leading-[0.76] tracking-[-0.08em] text-black md:text-[9.4vw] xl:text-[8.25rem]">
                  Design<br />
                  Yearbook<br />
                  2026
                </h1>
                <div className="col-span-12 grid grid-cols-12 border-t border-black pt-5">
                  <p className="col-span-12 max-w-[48ch] text-[15px] font-medium leading-relaxed text-black/70 md:col-span-6">
                    A catalogue of student works, studio processes and exhibition fragments from ECNU Design. The interface is treated as a digital annual, with quiet hierarchy and publication-grade spacing.
                  </p>
                  <div className="col-span-12 mt-8 flex items-end justify-between md:col-span-6 md:mt-0 md:pl-10">
                    <span className="text-[12px] font-bold uppercase tracking-[0.18em] text-[#0D42FF]">Student Works</span>
                    <span className="text-[12px] font-bold uppercase tracking-[0.18em] text-black/45">{WORKS.length} entries</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="section-gallery" className="pb-6 pt-20 md:pt-32">
          <div className="max-w-none">
            <div className="mx-5 grid grid-cols-12 gap-x-5 gap-y-5 border-b border-black/10 pb-6 md:mx-10">
              <div className="col-span-12 flex flex-wrap gap-2 md:col-span-8">
                {filterGroups.map((group) => {
                  const [value, setter] = filters[group.key];
                  const isActive = value !== group.all;
                  return (
                    <div key={group.key} className="relative">
                      <button
                        onClick={(event) => {
                          event.stopPropagation();
                          setActiveDropdown(activeDropdown === group.key ? null : group.key);
                        }}
                        className={`flex h-10 min-w-[132px] cursor-pointer items-center justify-between gap-4 rounded-[3px] border px-4 text-[12px] font-bold tracking-[0.06em] transition-colors ${
                          isActive
                            ? 'border-[#0D42FF] bg-[#0D42FF] text-white'
                            : 'border-black/15 bg-white text-black hover:border-black'
                        }`}
                      >
                        <span>{isActive ? value : group.label}</span>
                        <ChevronDown size={13} strokeWidth={2} />
                      </button>
                      {activeDropdown === group.key && (
                        <div className="absolute left-0 top-full z-[6000] mt-2 w-64 rounded-[3px] border border-black/15 bg-[#fbfbfa] p-2 shadow-none">
                          <button
                            onClick={() => {
                              setter(group.all);
                              setActiveDropdown(null);
                            }}
                            className={`block w-full cursor-pointer rounded-[2px] px-3 py-2 text-left text-[12px] font-bold ${
                              value === group.all ? 'bg-black text-white' : 'text-black hover:bg-black/5'
                            }`}
                          >
                            {group.all}
                          </button>
                          {group.values.map((item) => (
                            <button
                              key={item}
                              onClick={() => {
                                setter(item);
                                setActiveDropdown(null);
                              }}
                              className={`block w-full cursor-pointer rounded-[2px] px-3 py-2 text-left text-[12px] font-bold ${
                                value === item ? 'bg-[#0D42FF] text-white' : 'text-black hover:bg-black/5'
                              }`}
                            >
                              {item}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="col-span-12 flex items-center gap-4 md:col-span-4">
                <span className="hidden whitespace-nowrap text-[12px] font-bold tracking-[0.08em] text-black/45 xl:inline">
                  已检索到 {filteredWorks.length} 个结果
                </span>
                <div className="relative min-w-[220px] flex-1">
                  <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-black/35" />
                  <input
                    value={searchQuery}
                    onChange={(event) => setSearchQuery(event.target.value)}
                    placeholder="搜索作品..."
                    className="h-10 w-full rounded-[3px] border border-black/15 bg-white pl-9 pr-4 text-[12px] font-bold tracking-[0.04em] outline-none transition-colors placeholder:text-black/30 focus:border-[#0D42FF]"
                  />
                </div>
              </div>
            </div>

            <div className="mx-5 flex flex-wrap items-center gap-x-8 gap-y-3 border-b border-black/10 py-5 md:mx-10">
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-black/45">专业分类</span>
              {categories.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`cursor-pointer border-b py-1 text-[12px] font-bold tracking-[0.08em] transition-colors ${
                      isActive
                        ? 'border-[#0D42FF] text-[#0D42FF]'
                        : 'border-transparent text-black/60 hover:border-black hover:text-black'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
              {(selectedYear !== '全部年份' ||
                selectedType !== '全部类型' ||
                selectedTheme !== '全部主题' ||
                selectedTech !== '全部技术' ||
                selectedCategory !== '全部分类' ||
                searchQuery) && (
                <button
                  onClick={clearFilters}
                  className="ml-auto cursor-pointer rounded-[3px] border border-black/15 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-black/55 transition-colors hover:border-black hover:text-black"
                >
                  清除筛选
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 gap-4 pb-8 pt-6 md:grid-cols-2 md:pt-8 xl:grid-cols-5">
              {masonryColumns.map((column, columnIndex) => {
                const columnOffset = ['', 'xl:pt-7', 'xl:pt-2', 'xl:pt-12', 'xl:pt-5'][columnIndex];

                return (
                  <div key={columnIndex} className={`flex min-w-0 flex-col gap-4 ${columnOffset}`}>
                    {column.map(({ work, visualIndex }) => (
                      <article
                        key={work.id}
                        onClick={() => {
                          setSelectedWork(work);
                          setActiveSlideIndex(0);
                        }}
                        className="group w-full cursor-pointer rounded-[3px] border border-black/12 bg-[#fbfbfa] p-3 transition-colors hover:border-[#0D42FF]"
                      >
                        <div className="mb-3 flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.12em] text-black/45">
                          <span>No.{work.id}</span>
                          <span>{work.year}</span>
                        </div>
                        <div className={`relative mb-4 overflow-hidden rounded-[2px] bg-[#f2f2f0] ${cardAspect(visualIndex)}`}>
                          <img
                            src={work.image}
                            alt={work.title}
                            className="h-full w-full object-cover saturate-[0.92] transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                            loading="lazy"
                          />
                        </div>
                        <div className="grid grid-cols-12 gap-x-3 border-t border-black/10 pt-3">
                          <div className="col-span-8">
                            <h2 className="text-[18px] font-black uppercase leading-none tracking-[-0.04em] text-black transition-colors group-hover:text-[#0D42FF]">
                              {work.title}
                            </h2>
                            <p className="mt-2 text-[11px] font-bold uppercase leading-relaxed tracking-[0.08em] text-black/45">
                              {work.major} / {THEME_LABELS[work.theme]} / {TECH_LABELS[work.tech]}
                            </p>
                          </div>
                          <div className="col-span-4 text-right text-[11px] font-bold uppercase leading-relaxed tracking-[0.08em] text-black/55">
                            <span>{work.author}</span>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      {selectedWork && (
        <div
          className="fixed inset-0 z-[9500] flex items-center justify-center bg-black/55 p-4 backdrop-blur-sm"
          onClick={() => setSelectedWork(null)}
        >
          <motion.div
            className="grid max-h-[88dvh] w-full max-w-6xl cursor-default grid-cols-1 overflow-hidden rounded-[3px] bg-[#fbfbfa] md:grid-cols-12"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex h-8 items-center bg-[#0D42FF] px-5 text-[10px] font-bold uppercase tracking-[0.18em] text-white md:col-span-12">
              ECNU Design Yearbook / Work Detail
            </div>

            <div className="relative border-b border-black/10 bg-[#f2f2f0] p-5 md:col-span-7 md:border-b-0 md:border-r">
              <button
                onClick={() => setSelectedWork(null)}
                className="absolute left-5 top-5 z-20 flex h-9 w-9 cursor-pointer items-center justify-center rounded-[3px] border border-black/15 bg-[#fbfbfa] text-black transition-colors hover:border-black"
              >
                <X size={17} strokeWidth={2} />
              </button>

              <div className="flex h-[48dvh] items-center justify-center md:h-[70dvh]">
                <img
                  src={getWorkImages(selectedWork)[activeSlideIndex]}
                  alt={`${selectedWork.title} 第 ${activeSlideIndex + 1} 张`}
                  className="max-h-full max-w-full rounded-[2px] object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>

              <button
                onClick={() => {
                  const images = getWorkImages(selectedWork);
                  setActiveSlideIndex((current) => (current === 0 ? images.length - 1 : current - 1));
                }}
                className="absolute left-5 top-1/2 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-[3px] border border-black/15 bg-[#fbfbfa] transition-colors hover:border-black"
              >
                <ChevronLeft size={18} strokeWidth={2} />
              </button>
              <button
                onClick={() => {
                  const images = getWorkImages(selectedWork);
                  setActiveSlideIndex((current) => (current === images.length - 1 ? 0 : current + 1));
                }}
                className="absolute right-5 top-1/2 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-[3px] border border-black/15 bg-[#fbfbfa] transition-colors hover:border-black"
              >
                <ChevronRight size={18} strokeWidth={2} />
              </button>
            </div>

            <aside className="flex flex-col overflow-y-auto p-6 md:col-span-5 md:p-8">
              <div className="mb-8 flex items-start justify-between border-b border-black pb-5">
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#0D42FF]">
                    作品目录 No.{selectedWork.id}
                  </div>
                  <div className="mt-5 text-left">
                    <h2 className="text-[44px] font-black uppercase leading-[0.84] tracking-[-0.06em] text-black md:text-[56px]">
                      {selectedWork.englishTitle}
                    </h2>
                    <div className="mt-3 text-xl font-black leading-none tracking-[-0.04em] text-black/65 md:text-2xl">
                      {selectedWork.title}
                    </div>
                  </div>
                </div>
              </div>

              <dl className="grid grid-cols-2 gap-x-6 gap-y-5 border-b border-black/10 pb-7 text-[12px]">
                {[
                  ['作者', selectedWork.author],
                  ['年份', selectedWork.year],
                  ['专业方向', selectedWork.major],
                  ['作品类型', selectedWork.type],
                  ['主题', THEME_LABELS[selectedWork.theme]],
                  ['技术方法', TECH_LABELS[selectedWork.tech]],
                ].map(([label, value]) => (
                  <div key={label}>
                    <dt className="mb-1 font-bold uppercase tracking-[0.14em] text-black/35">{label}</dt>
                    <dd className="font-bold leading-snug text-black">{value}</dd>
                  </div>
                ))}
              </dl>

              <div className="py-7">
                <div className="mb-3 text-[11px] font-bold uppercase tracking-[0.16em] text-black/35">
                  作品说明
                </div>
                <p className="max-w-[54ch] text-[14px] font-medium leading-relaxed text-black/65">
                  {selectedWork.statement} 该条目以数字年鉴的方式记录作品图像、方法关键词与创作背景，用于呈现学生在学院展览与课程实践中的阶段性成果。
                </p>
              </div>

              <div className="mt-auto border-t border-black/10 pt-5 text-[11px] font-bold uppercase tracking-[0.14em] text-black/45">
                ECNU Design School / Digital Yearbook / 2026
              </div>
            </aside>
          </motion.div>
        </div>
      )}
    </motion.section>
  );
}
