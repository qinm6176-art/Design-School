import React, { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { ArrowLeft, X, Search, ChevronDown, ChevronUp, BookOpen } from "lucide-react";
import * as d3 from "d3";

interface GraphOverlayProps {
  onClose: () => void;
}

const rawNodes = [
  { id: "design_basics", labelZh: "设计基础", labelEn: "Design Basics" },
  { id: "visual_comm", labelZh: "视觉传达", labelEn: "Visual Comm" },
  { id: "product_design", labelZh: "产品设计", labelEn: "Product Design" },
  { id: "environment", labelZh: "环境设计", labelEn: "Environment" },
  { id: "public_art", labelZh: "公共艺术", labelEn: "Public Art" },
  { id: "space_exhibition", labelZh: "空间展示", labelEn: "Space Exhibition" },
  { id: "color_theory", labelZh: "色彩理论", labelEn: "Color Theory" },
  { id: "typography", labelZh: "字体排版", labelEn: "Typography" },
  { id: "materials", labelZh: "材料科学", labelEn: "Materials" },
  { id: "ergonomics", labelZh: "人机工程", labelEn: "Ergonomics" },
  { id: "interaction", labelZh: "交互设计", labelEn: "Interaction" },
  { id: "3d_modeling", labelZh: "三维建模", labelEn: "3D Modeling" },
  { id: "ai", labelZh: "人工智能", labelEn: "AI in Design" },
  { id: "sustainability", labelZh: "可持续设计", labelEn: "Sustainability" },
  { id: "social_service", labelZh: "社会实践", labelEn: "Social Practice" },
  { id: "aesthetics", labelZh: "设计美学", labelEn: "Aesthetics" },
  {
    id: "cross_discipline",
    labelZh: "跨学科实验",
    labelEn: "Cross-Discipline",
  },
  { id: "animation", labelZh: "动画艺术", labelEn: "Animation Art" },
  { id: "video_photo", labelZh: "影像传播", labelEn: "Video & Photo" },
  { id: "user_research", labelZh: "用户研究", labelEn: "User Research" },
  { id: "design_history", labelZh: "设计史", labelEn: "Design History" },
  { id: "branding", labelZh: "品牌视觉", labelEn: "Branding Design" },
  { id: "parametric", labelZh: "参数化设计", labelEn: "Parametric" },
  { id: "ux", labelZh: "用户体验", labelEn: "UX Design" },
  { id: "ui", labelZh: "界面设计", labelEn: "UI Design" },
  { id: "illustration", labelZh: "插画叙事", labelEn: "Illustration" },
  { id: "narrative", labelZh: "叙事空间", labelEn: "Narrative Space" },
  { id: "crafts", labelZh: "传统工艺", labelEn: "Traditional Crafts" },
  { id: "kinetic", labelZh: "动态视觉", labelEn: "Kinetic Visuals" },
  { id: "service_design", labelZh: "服务设计", labelEn: "Service Design" },
  { id: "generative_art", labelZh: "生成艺术", labelEn: "Generative Art" },
  { id: "bionics", labelZh: "仿生设计", labelEn: "Bionics" },
  {
    id: "cultural_heritage",
    labelZh: "文化遗产",
    labelEn: "Cultural Heritage",
  },
  { id: "smart_home", labelZh: "智能空间", labelEn: "Smart Environment" },
  { id: "future_cities", labelZh: "未来城市", labelEn: "Future Cities" },
  { id: "ar_vr", labelZh: "虚拟与增强", labelEn: "AR/VR" },
  { id: "data_viz", labelZh: "数据可视化", labelEn: "Data Viz" },
  { id: "critical_design", labelZh: "批判性设计", labelEn: "Critical Design" },
  { id: "inclusive", labelZh: "包容性设计", labelEn: "Inclusive Design" },
  { id: "philosophy", labelZh: "设计哲学", labelEn: "Philosophy" },
];

const nodeDetails: Record<string, { description: string; courses: string[] }> =
  {
    design_basics: {
      description:
        "设计基础是设计教育的基石，涵盖了二维、三维空间的构成法则、色彩理论及形体规律。",
      courses: ["造型基础", "构成原理", "色彩理论"],
    },
    visual_comm: {
      description:
        "视觉传达设计致力于传达信息的视觉表现，包括排版、标志、插写、包装等。",
      courses: ["字体设计", "排版设计", "标志设计", "交互视觉"],
    },
    product_design: {
      description:
        "产品设计专注于研究人与物品、环境之间的关系，探索形态、功能、材料的统一。",
      courses: ["工业设计史", "产品形态学", "人机工程学"],
    },
    environment: {
      description:
        "环境设计研究室内外空间的规划与营建，旨在创造舒适、美观、实用的空间环境。",
      courses: ["室内设计", "景观规划", "建筑制图"],
    },
    public_art: {
      description:
        "公共艺术探讨艺术作品在公共空间中的展现形式及其与社会文化、公众的互动关系。",
      courses: ["城市雕塑", "壁画艺术", "公共设施设计"],
    },
    interaction: {
      description:
        "交互设计研究人与机器、软件系统之间的交互过程，致力于提供流畅、易用的用户体验。",
      courses: ["人机交互技术", "交互原型制作", "用户心理"],
    },
    ai: {
      description:
        "探索人工智能技术在设计领域的应用，涵盖生成式AI、智能辅助设计等前沿探索。",
      courses: ["算法基础", "生成艺术", "AI驱动设计"],
    },
  };

const rawLinks = [
  { source: "design_basics", target: "visual_comm" },
  { source: "design_basics", target: "product_design" },
  { source: "design_basics", target: "environment" },
  { source: "design_basics", target: "public_art" },
  { source: "design_history", target: "design_basics" },
  { source: "philosophy", target: "design_history" },
  { source: "philosophy", target: "critical_design" },

  { source: "visual_comm", target: "color_theory" },
  { source: "visual_comm", target: "typography" },
  { source: "visual_comm", target: "branding" },
  { source: "visual_comm", target: "illustration" },
  { source: "typography", target: "kinetic" },
  { source: "illustration", target: "narrative" },

  { source: "product_design", target: "materials" },
  { source: "product_design", target: "ergonomics" },
  { source: "product_design", target: "3d_modeling" },
  { source: "product_design", target: "bionics" },
  { source: "ergonomics", target: "user_research" },
  { source: "bionics", target: "future_cities" },

  { source: "environment", target: "materials" },
  { source: "environment", target: "space_exhibition" },
  { source: "space_exhibition", target: "narrative" },
  { source: "environment", target: "smart_home" },
  { source: "environment", target: "future_cities" },

  { source: "public_art", target: "social_service" },
  { source: "public_art", target: "cultural_heritage" },
  { source: "public_art", target: "narrative" },
  { source: "cultural_heritage", target: "crafts" },

  { source: "interaction", target: "ux" },
  { source: "interaction", target: "ui" },
  { source: "interaction", target: "user_research" },
  { source: "ux", target: "service_design" },
  { source: "ui", target: "visual_comm" },
  { source: "interaction", target: "ar_vr" },

  { source: "ai", target: "generative_art" },
  { source: "ai", target: "parametric" },
  { source: "ai", target: "data_viz" },
  { source: "ai", target: "interaction" },
  { source: "parametric", target: "3d_modeling" },
  { source: "parametric", target: "environment" },
  { source: "generative_art", target: "kinetic" },

  { source: "sustainability", target: "product_design" },
  { source: "sustainability", target: "environment" },
  { source: "sustainability", target: "materials" },
  { source: "sustainability", target: "future_cities" },

  { source: "animation", target: "3d_modeling" },
  { source: "animation", target: "video_photo" },
  { source: "animation", target: "kinetic" },
  { source: "video_photo", target: "narrative" },

  { source: "cross_discipline", target: "ai" },
  { source: "cross_discipline", target: "sustainability" },
  { source: "cross_discipline", target: "bionics" },
  { source: "cross_discipline", target: "service_design" },

  { source: "social_service", target: "service_design" },
  { source: "social_service", target: "inclusive" },
  { source: "inclusive", target: "ergonomics" },

  { source: "aesthetics", target: "design_basics" },
  { source: "aesthetics", target: "philosophy" },
  { source: "aesthetics", target: "visual_comm" },

  { source: "data_viz", target: "ui" },
  { source: "data_viz", target: "visual_comm" },
  { source: "smart_home", target: "product_design" },
  { source: "smart_home", target: "interaction" },

  { source: "ar_vr", target: "space_exhibition" },
  { source: "ar_vr", target: "animation" },
].map((l) => ({ source: l.source, target: l.target }));

export const LEXICON_CATEGORIES = [
  {
    title: "设计基础与学术理学",
    icon: "📚",
    nodeId: "design_basics",
    words: [
      "视觉传达基础", "色彩理论", "构图与版式设计", "设计心理学", "设计美学", 
      "用户体验理论", "设计史", "设计方法论", "视觉语言", "设计语言体系", 
      "跨文化设计", "设计概念生成", "创意发散", "聚合创新", "设计批判", 
      "设计评估方法", "设计实验", "材料与工艺", "创新思维", "设计心理学实验", 
      "设计教育", "教学法", "设计哲学", "设计模式", "设计符号学", 
      "情境设计", "感知心理学", "手工设计方法", "设计史学派", "实验设计方法", 
      "创意方法工具", "思维导图", "概念图", "设计批判方法", "数字人文", 
      "数字文化", "设计未来方法"
    ]
  },
  {
    title: "视觉传达与品牌建构",
    icon: "🎨",
    nodeId: "visual_comm",
    words: [
      "平面设计", "字体设计", "图形设计", "标志设计", "插画设计", 
      "信息设计", "信息可视化", "品牌设计基础", "包装设计", "平面广告设计", 
      "品牌识别设计", "插画与动画", "信息图表", "数字绘画", "图标设计", 
      "海报设计", "视觉叙事", "多媒体设计", "字体排印", "手绘板艺术", 
      "创意海报", "数字插画", "品牌推广策略", "社交媒体视觉设计", "设计规范", 
      "视觉传达趋势", "数据可视化", "动态数据图", "动态信息设计", "新媒体设计", 
      "参数化艺术"
    ]
  },
  {
    title: "交互系统与用户体验",
    icon: "💻",
    nodeId: "interaction",
    words: [
      "交互设计基础", "用户界面设计", "用户研究", "人机交互理论", "情感设计", 
      "服务设计", "设计伦理", "可持续设计", "创新设计方法", "系统设计", 
      "原型设计", "设计思维", "可用性测试", "设计调研", "用户旅程分析", 
      "体验地图", "设计策略", "情感化交互", "行为设计", "用户需求分析", 
      "包容性设计", "无障碍设计", "服务体验优化", "用户场景分析", "交互式信息可视化", 
      "UI组件库", "交互原型", "动效设计", "体验创新", "服务体验设计", 
      "未来服务设计", "创意算法", "交互算法", "可持续交互"
    ]
  },
  {
    title: "工业结构与制造工学",
    icon: "⚙️",
    nodeId: "product_design",
    words: [
      "产品设计基础", "可持续产品设计", "工业设计", "消费电子设计", "家居产品设计", 
      "医疗器械设计", "智能穿戴设备", "人机接口", "产品原型", "快速成型", 
      "3D打印", "材料创新", "可持续产品", "用户体验优化", "产品生命周期", 
      "产品生态设计", "模块化设计", "产品创新", "产品体验", "可拆解设计", 
      "可回收设计", "产品造型", "工业工程", "交互产品设计", "智能硬件", 
      "可穿戴设备", "智能家居", "IoT产品设计", "产品数字化", "未来产品", 
      "机器人产品", "具身产品", "生物设计", "仿生设计", "生物启发设计", 
      "生物材料设计", "智能穿戴", "可穿戴智能设计"
    ]
  },
  {
    title: "环境艺术与具身空间",
    icon: "🏛️",
    nodeId: "environment",
    words: [
      "环境与展陈设计", "建筑设计基础", "室内设计基础", "服务系统设计", "空间设计基础", 
      "光影设计", "材料实验", "室内设计", "展览设计", "空间规划", 
      "景观设计", "城市公共空间", "空间体验设计", "展陈设计", "交互空间", 
      "虚拟现实空间", "AR空间设计", "未来建筑", "具身空间", "空间行为分析", 
      "空间感知", "灯光设计", "声音设计", "多感官设计", "沉浸式体验", 
      "空间叙事", "可持续空间", "环境装置", "互动装置", "城市雕塑", 
      "互动艺术", "公共空间艺术", "智能城市设计", "环境设计趋势"
    ]
  },
  {
    title: "公共艺术与社会创新",
    icon: "🤝",
    nodeId: "public_art",
    words: [
      "公共艺术", "社会创新设计", "社会参与艺术", "社区艺术", "艺术装置", 
      "数字艺术", "新媒体艺术", "艺术教育", "跨界艺术", "社会创新", 
      "艺术实验", "艺术设计策略", "艺术体验", "体验式艺术", "社会参与设计", 
      "社会互动", "城市未来设计", "创新创业设计", "虚拟艺术", "未来艺术设计", 
      "教学改革", "数字治理设计", "计算社会设计", "未来展览策划", "跨界设计趋势",
      "跨界合作", "创意实验室"
    ]
  },
  {
    title: "AIGC与前沿数字技术",
    icon: "⚡",
    nodeId: "ai",
    words: [
      "AI辅助设计", "人工智能设计生成", "生成式设计", "生成式AI", "ChatGPT设计应用", 
      "大语言模型", "自动化创作", "数据驱动设计", "数据可视化", "数据交互", 
      "机器学习设计", "深度学习", "神经网络", "计算机视觉", "虚拟现实", 
      "增强现实", "混合现实", "XR交互", "具身智能", "人机共生", "人机协作", 
      "机器人设计", "服务机器人", "教育机器人", "陪伴机器人", "医疗机器人", 
      "社交机器人", "仿生设计", "生物启发设计", "生物材料设计", "未来交通", 
      "自动驾驶界面", "智能家居", "智能穿戴", "空间计算", "IoT设计", 
      "交互装置", "参数化设计", "3D打印", "数字制造", "计算创造力", 
      "创新工作坊", "设计实验室", "创新实验", "跨学科设计", "科学设计", 
      "技术艺术", "实验设计", "虚拟实验室", "数字孪生", "数字原型", 
      "人工智能艺术", "赛博美学", "后人类设计", "社会创新设计", "可持续设计", 
      "环境设计趋势", "社会参与设计", "社会互动", "城市未来设计", "未来教育设计", 
      "创新教学方法", "设计系统", "可扩展设计", "开放设计", "创意生成工具", 
      "互动界面", "情感交互", "情绪识别", "感知系统", "多模态交互", 
      "混合媒体", "数字艺术装置", "沉浸式体验", "感官设计", "智能交互", 
      "计算交互", "AI交互设计", "LLM+设计", "人机交互趋势", "HCI", 
      "UI/UX趋势", "数字人文", "数字文化", "虚拟社区", "元宇宙交互", 
      "虚拟展览", "设计可视化", "未来界面设计", "创新界面", "未来产品体验", 
      "体验创新", "服务体验设计", "未来服务设计", "人工智能教育", "创新创业设计", 
      "可穿戴智能设计", "交互原型", "未来实验室", "跨界设计趋势", "新媒体设计", 
      "未来展览策划", "虚拟艺术", "未来艺术设计", "可持续交互", "智能城市设计", 
      "数字治理设计", "计算社会设计", "设计未来方法", "创意算法", "参数化艺术", 
      "交互算法", "AI协作设计", "智能设计助手", "数字生态系统", "合成创造力", 
      "AI创作工具", "自动化工作流程", "未来创意产业", "跨界合作", "创意实验室"
    ]
  }
];

export default function GraphOverlay({ onClose }: GraphOverlayProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<any>(null);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [lexiconSearch, setLexiconSearch] = useState("");
  const [isNavigatorOpen, setIsNavigatorOpen] = useState(false);
  const focusNodeRef = useRef<((id: string) => void) | null>(null);

  // Programmatically construct combined nodes & links to avoid ID conflicts
  const combinedNodes = React.useMemo(() => {
    const nodes = rawNodes.map((d) => ({
      ...d,
      isLexicon: false,
      parentCategoryId: undefined as string | undefined,
    }));

    LEXICON_CATEGORIES.forEach((cat) => {
      // Limit to first 12 highly academic representative terms per category to prevent visual clutter
      const limitedWords = cat.words.slice(0, 12);
      limitedWords.forEach((word) => {
        const isAlreadyRepresented = nodes.some(
          (n) => n.id === word || n.labelZh === word
        );
        if (!isAlreadyRepresented) {
          const nodeId = `lexicon-${word}`;
          nodes.push({
            id: nodeId,
            labelZh: word,
            labelEn: "Term",
            isLexicon: true,
            parentCategoryId: cat.nodeId,
          });
        }
      });
    });
    return nodes;
  }, []);

  const combinedLinks = React.useMemo(() => {
    const links = rawLinks.map((d) => ({ ...d }));
    const groupEnds: string[] = [];

    LEXICON_CATEGORIES.forEach((cat) => {
      // Find the lexicon terms belonging to this category in our active nodes
      const catLexiconNodes = combinedNodes.filter(
        (n) => n.isLexicon && n.parentCategoryId === cat.nodeId
      );

      // We group them into cohesive mini-chains/clouds (e.g., size of 4 keywords physically orbiting together)
      const groupSize = 4;
      for (let i = 0; i < catLexiconNodes.length; i += groupSize) {
        const group = catLexiconNodes.slice(i, i + groupSize);
        if (group.length === 0) continue;

        // Bridge the lead of this semantic group to the core academic category node
        links.push({
          source: cat.nodeId,
          target: group[0].id,
        });

        // Interconnect successive words sequentially to form beautiful chain sub-clouds
        for (let j = 1; j < group.length; j++) {
          links.push({
            source: group[j - 1].id,
            target: group[j].id,
          });
        }

        // Save the tail of this sub-cloud to connect with other category clouds
        groupEnds.push(group[group.length - 1].id);
      }
    });

    // Cross-connect successive tails/groups of small word clouds together to form an interconnected web
    for (let i = 0; i < groupEnds.length; i++) {
      const currentEnd = groupEnds[i];
      const nextEnd = groupEnds[(i + 1) % groupEnds.length];
      if (currentEnd && nextEnd && currentEnd !== nextEnd) {
        links.push({
          source: currentEnd,
          target: nextEnd,
        });
      }

      // Add sparse secondary bridges to weave the sub-clouds together beautifully
      const distantEnd = groupEnds[(i + 3) % groupEnds.length];
      if (currentEnd && distantEnd && currentEnd !== distantEnd && i % 2 === 0) {
        links.push({
          source: currentEnd,
          target: distantEnd,
        });
      }
    }

    return links;
  }, [combinedNodes]);

  useEffect(() => {
    if (!containerRef.current || !svgRef.current) return;

    // Deep copy arrays since D3 mutates objects directly, and assign randomized initial spatial coordinates
    const nodes = combinedNodes.map((d) => {
      const angle = Math.random() * Math.PI * 2;
      const radius = 180 + Math.random() * 300;
      return {
        ...d,
        x: Math.cos(angle) * radius,
        y: Math.sin(angle) * radius,
        vx: 0,
        vy: 0
      };
    });
    const links = combinedLinks.map((d) => ({ ...d }));

    const width = containerRef.current.clientWidth;
    const height = containerRef.current.clientHeight;

    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove();

    // Zoom Setup
    const zoomGroup = svg.append("g");

    const zoom = d3
      .zoom<SVGSVGElement, unknown>()
      .scaleExtent([0.2, 4])
      .on("zoom", (event) => {
        zoomGroup.attr("transform", event.transform);
      });

    svg.call(zoom);
    svg.call(
      zoom.transform,
      d3.zoomIdentity.translate(width / 2, height / 2).scale(0.65)
    );

    // Create custom smooth centering function
    focusNodeRef.current = (id: string) => {
      const targetNode = (nodes as any[]).find((n) => n.id === id);
      if (
        targetNode &&
        typeof targetNode.x === "number" &&
        typeof targetNode.y === "number"
      ) {
        svg
          .transition()
          .duration(1200)
          .ease(d3.easeCubicOut)
          .call(
            zoom.transform,
            d3.zoomIdentity
              .translate(width / 2 - targetNode.x * 1.3, height / 2 - targetNode.y * 1.3)
              .scale(1.3)
          );
      }
    };

    // Draw Links - thinner and clean
    const linkPaths = zoomGroup
      .append("g")
      .selectAll("line")
      .data(links)
      .join("line")
      .attr("stroke", "#f1f5f9")
      .attr("stroke-width", 0.35);

    // Draw Node Groups
    const nodeGroups = zoomGroup
      .append("g")
      .selectAll("g")
      .data(nodes)
      .join("g")
      .style("cursor", "pointer");

    // Customized Force Simulation to support clustered constellation style
    const simulation = d3
      .forceSimulation(nodes as any)
      .alphaDecay(0.01) // slow cooling
      .alphaTarget(0.012) // keep tiny active movement alive perpetually for elegant cosmic drift
      .force(
        "link",
        d3
          .forceLink(links)
          .id((d: any) => d.id)
          .distance((link: any) => {
            const isLexRelation =
              link.source.isLexicon || link.target.isLexicon;
            // Introduce elegant organic variance into orbital distance
            return isLexRelation
              ? (35 + Math.random() * 25)
              : (120 + Math.random() * 70);
          })
      )
      .force(
        "charge",
        d3.forceManyBody().strength((d: any) => (d.isLexicon ? -60 : -400))
      )
      .force(
        "collide",
        d3.forceCollide().radius((d: any) => (d.isLexicon ? 18 : 45))
      )
      .force("center", d3.forceCenter(0, 0));

    // Transparent Hover/Hit areas (generously sized for easy clicking of tiny dots)
    nodeGroups
      .append("circle")
      .attr("r", (d: any) => (d.isLexicon ? 16 : 28))
      .attr("fill", "transparent")
      .attr("class", "node-hit-area");

    // Decorative Circle representing the node - smaller and more refined
    nodeGroups
      .append("circle")
      .attr("r", (d: any) => (d.isLexicon ? 2.5 : 4.5))
      .attr("fill", (d: any) => (d.isLexicon ? "#cbd5e1" : "#94a3b8"))
      .attr("stroke", "#ffffff")
      .attr("stroke-width", (d: any) => (d.isLexicon ? 0.8 : 1.2))
      .attr("class", "node-circle")
      .style("pointer-events", "none");

    // Chinese labels directly mapped to dots - beautifully aligned and sharp
    nodeGroups
      .append("text")
      .text((d: any) => d.labelZh)
      .attr("y", (d: any) => (d.isLexicon ? 10 : 14))
      .attr("text-anchor", "middle")
      .attr("font-size", (d: any) => (d.isLexicon ? "7px" : "9px"))
      .attr("font-weight", (d: any) => (d.isLexicon ? "500" : "700"))
      .attr("fill", (d: any) => (d.isLexicon ? "#94a3b8" : "#64748b"))
      .attr("class", "node-label-zh")
      .style("pointer-events", "none")
      .style("letter-spacing", "0.02em");

    // English labels (only drawn for main academic nodes to maintain negative space)
    nodeGroups
      .append("text")
      .text((d: any) => (d.isLexicon ? "" : d.labelEn))
      .attr("y", 24)
      .attr("text-anchor", "middle")
      .attr("font-size", "7px")
      .attr("font-weight", "500")
      .attr("fill", "#94a3b8")
      .attr("class", "node-label-en")
      .style("pointer-events", "none")
      .style("letter-spacing", "0.05em")
      .style("text-transform", "uppercase");

    // Simulation Tick Updates with slow ambient time-dependent drift velocity
    let timeFactor = 0;
    simulation.on("tick", () => {
      timeFactor += 0.008;
      
      // Inject extremely light continuous drift noise to keep constellation breathing
      nodes.forEach((d: any, index) => {
        const theta = timeFactor + index * 0.35;
        d.x += Math.sin(theta) * 0.04;
        d.y += Math.cos(theta) * 0.04;
      });

      linkPaths
        .attr("x1", (d: any) => d.source.x)
        .attr("y1", (d: any) => d.source.y)
        .attr("x2", (d: any) => d.target.x)
        .attr("y2", (d: any) => d.target.y);

      nodeGroups.attr("transform", (d: any) => `translate(${d.x},${d.y})`);
    });

    // Drag constraints
    const drag = d3
      .drag<SVGGElement, any>()
      .on("start", (event, d) => {
        if (!event.active) simulation.alphaTarget(0.3).restart();
        d.fx = d.x;
        d.fy = d.y;
        d.dragged = false;
      })
      .on("drag", (event, d) => {
        d.fx = event.x;
        d.fy = event.y;
        d.dragged = true;
      })
      .on("end", (event, d) => {
        if (!event.active) simulation.alphaTarget(0.012).restart();
        d.fx = null;
        d.fy = null;
        setTimeout(() => {
          d.dragged = false;
        }, 50);
      });

    nodeGroups.call(drag);

    // Mutual selection click triggers
    nodeGroups.on("click", (event, d: any) => {
      event.stopPropagation();
      if ((d as any).dragged) return;
      setSelectedNodeId((prev) => (prev === d.id ? null : d.id));
    });

    svg.on("click", () => {
      setSelectedNodeId(null);
    });

    // Save handles for styling updates
    (svgRef.current as any).nodeGroups = nodeGroups;
    (svgRef.current as any).linkPaths = linkPaths;

    return () => {
      simulation.stop();
    };
  }, [combinedNodes, combinedLinks]);

  // Handle CSS properties / selection focus styles
  useEffect(() => {
    if (!svgRef.current) return;
    const nodeGroups = (svgRef.current as any).nodeGroups;
    const linkPaths = (svgRef.current as any).linkPaths;

    if (!nodeGroups || !linkPaths) return;

    if (selectedNodeId) {
      const connectedEdges = new Set();
      const connectedNodes = new Set();
      connectedNodes.add(selectedNodeId);

      combinedLinks.forEach((link) => {
        const s =
          typeof link.source === "object"
            ? (link.source as any).id
            : link.source;
        const t =
          typeof link.target === "object"
            ? (link.target as any).id
            : link.target;
        if (s === selectedNodeId || t === selectedNodeId) {
          connectedEdges.add(`${s}-${t}`);
          connectedNodes.add(s);
          connectedNodes.add(t);
        }
      });

      // Highlight active connection strokes
      linkPaths
        .transition()
        .duration(300)
        .attr("stroke", (d: any) => {
          const sId = d.source.id;
          const tId = d.target.id;
          return connectedEdges.has(`${sId}-${tId}`) ? "#2563eb" : "#f1f5f9";
        })
        .attr("stroke-width", (d: any) => {
          const sId = d.source.id;
          const tId = d.target.id;
          return connectedEdges.has(`${sId}-${tId}`) ? 1.5 : 0.4;
        })
        .attr("opacity", (d: any) => {
          const sId = d.source.id;
          const tId = d.target.id;
          return connectedEdges.has(`${sId}-${tId}`) ? 1 : 0.15;
        });

      // Highlight active node circles and labels
      nodeGroups
        .transition()
        .duration(300)
        .style("opacity", (d: any) => (connectedNodes.has(d.id) ? 1 : 0.15));

      nodeGroups
        .selectAll(".node-circle")
        .transition()
        .duration(300)
        .attr("fill", (d: any) =>
          d.id === selectedNodeId
            ? "#2563eb"
            : connectedNodes.has(d.id)
            ? "#60a5fa"
            : d.isLexicon
            ? "#cbd5e1"
            : "#f1f5f9"
        )
        .attr("stroke", (d: any) =>
          d.id === selectedNodeId
            ? "#1d4ed8"
            : connectedNodes.has(d.id)
            ? "#3b82f6"
            : "#cbd5e1"
        );

      nodeGroups
        .selectAll(".node-label-zh")
        .transition()
        .duration(300)
        .attr("fill", (d: any) =>
          d.id === selectedNodeId
            ? "#1d4ed8"
            : connectedNodes.has(d.id)
            ? "#1e40af"
            : "#94a3b8"
        )
        .attr("font-weight", (d: any) =>
          connectedNodes.has(d.id) ? "800" : "500"
        );

      nodeGroups
        .selectAll(".node-label-en")
        .transition()
        .duration(300)
        .attr("fill", (d: any) =>
          connectedNodes.has(d.id) ? "#2563eb" : "#cbd5e1"
        );
    } else {
      // Revert into neutral overview state
      linkPaths
        .transition()
        .duration(300)
        .attr("stroke", "#f1f5f9")
        .attr("stroke-width", 0.35)
        .attr("opacity", 1);

      nodeGroups.transition().duration(300).style("opacity", 1);

      nodeGroups
        .selectAll(".node-circle")
        .transition()
        .duration(300)
        .attr("fill", (d: any) => (d.isLexicon ? "#cbd5e1" : "#94a3b8"))
        .attr("stroke", "#ffffff")
        .attr("stroke-width", (d: any) => (d.isLexicon ? 0.8 : 1.2));

      nodeGroups
        .selectAll(".node-label-zh")
        .transition()
        .duration(300)
        .attr("fill", (d: any) => (d.isLexicon ? "#94a3b8" : "#64748b"))
        .attr("font-weight", (d: any) => (d.isLexicon ? "500" : "700"));

      nodeGroups
        .selectAll(".node-label-en")
        .transition()
        .duration(300)
        .attr("fill", "#94a3b8");
    }
  }, [selectedNodeId, combinedLinks]);

  // Execute coordinates zoom transition on selection update
  useEffect(() => {
    if (selectedNodeId && focusNodeRef.current) {
      focusNodeRef.current(selectedNodeId);
    }
  }, [selectedNodeId]);

  return (
    <motion.div
      className="fixed inset-0 bg-[#fafafa] z-[5000] overflow-hidden flex flex-col"
      initial={{ x: "100%", opacity: 0 }}
      animate={{ x: "0%", opacity: 1 }}
      exit={{ x: "100%", opacity: 0 }}
      transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
    >
      {/* Top Header */}
      <div className="sticky top-0 z-[5200] w-full bg-[#fafafa] flex flex-col">
        <div className="flex justify-between items-center px-4 md:px-8 h-14 border-b border-gray-200/50">
          <div className="flex items-center gap-6">
            <button
              onClick={onClose}
              className="hover:opacity-60 transition-opacity flex items-center gap-2"
            >
              <ArrowLeft size={24} strokeWidth={2} />
            </button>
            <span className="font-extrabold text-xl tracking-tight uppercase">
              ECNU.DESIGN
            </span>
            <span className="text-gray-500 text-sm hidden md:inline ml-4 hover:text-black cursor-pointer tracking-wider">
              Knowledge Graph
            </span>
          </div>
        </div>
      </div>

      <div className="relative flex-1 w-full" ref={containerRef}>
        {/* Info overlay layer over graph */}
        <div className="absolute top-8 left-8 md:top-12 md:left-12 pointer-events-none z-10 text-gray-800">
          <h1 className="text-3xl md:text-5xl font-black tracking-tighter uppercase mb-2">
            DESIGN <br />
            GRAPH
          </h1>
          <p
            className="text-sm md:text-base tracking-tight font-bold text-gray-500"
            style={{ fontFamily: "'Google Sans', sans-serif" }}
          >
            知识图谱探索
          </p>
        </div>

        <svg
          ref={svgRef}
          className="w-full h-full cursor-grab active:cursor-grabbing outline-none"
        />

        {/* 🔍 Floating Search & Academic Constellation Navigator */}
        {!isNavigatorOpen ? (
          <button
            onClick={() => setIsNavigatorOpen(true)}
            id="open-navigator-btn"
            className="absolute top-6 right-4 md:right-8 w-12 h-12 rounded-full bg-white shadow-xl flex items-center justify-center border border-gray-150/80 z-20 pointer-events-auto hover:scale-105 hover:bg-gray-50 active:scale-95 transition-all text-gray-700 cursor-pointer"
            title="查看学术星云与词条"
          >
            <Search size={22} strokeWidth={2} />
          </button>
        ) : (
          <div className="absolute top-6 right-4 md:right-8 w-80 md:w-[340px] bg-white/95 backdrop-blur-md shadow-2xl rounded-2xl border border-gray-150/80 flex flex-col pointer-events-auto z-20 overflow-hidden transition-all duration-300">
            <div className="p-4 border-b border-gray-100 flex items-center gap-2 bg-white/80">
              <Search size={16} className="text-gray-500 shrink-0" />
              <input
                type="text"
                value={lexiconSearch}
                onChange={(e) => setLexiconSearch(e.target.value)}
                placeholder="在宇宙星云中检索词条 (200+)..."
                className="w-full text-xs bg-transparent focus:outline-none font-extrabold text-gray-800 placeholder-gray-400 border-none p-0"
              />
              <button
                onClick={() => setIsNavigatorOpen(false)}
                className="text-gray-400 hover:text-red-500 hover:bg-gray-100 p-1 rounded-lg transition-all"
                title="折叠检索栏"
              >
                <X size={16} />
              </button>
            </div>

            <div className="p-4 max-h-[300px] overflow-y-auto space-y-3">
              {lexiconSearch ? (
                // Search suggestions dropdown
                <div className="space-y-1">
                  <div className="text-[10px] font-sans font-extrabold text-gray-400 uppercase tracking-widest mb-2">
                    搜索结果 (点击自动定位)
                  </div>
                  {combinedNodes
                    .filter(
                      (node) =>
                        node.labelZh.includes(lexiconSearch) ||
                        node.labelEn
                          .toLowerCase()
                          .includes(lexiconSearch.toLowerCase())
                    )
                    .slice(0, 15)
                    .map((node) => {
                      const isSelected = selectedNodeId === node.id;
                      return (
                        <button
                          key={node.id}
                          onClick={() => setSelectedNodeId(node.id)}
                          className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-left transition-all ${
                            isSelected
                              ? "bg-blue-600 text-white"
                              : "hover:bg-gray-100 text-gray-700 font-extrabold"
                          }`}
                        >
                          <div>
                            <p className="text-xs font-black">{node.labelZh}</p>
                            <p
                              className={`text-[9px] uppercase tracking-wide font-mono ${
                                isSelected ? "text-blue-200" : "text-gray-400"
                              }`}
                            >
                              {node.isLexicon ? "词条 / satellite" : "学科大类"}
                            </p>
                          </div>
                          <span className="text-[10px] opacity-60">
                            {node.isLexicon ? "⚬" : "⬤"}
                          </span>
                        </button>
                      );
                    })}
                  {combinedNodes.filter((node) =>
                    node.labelZh.includes(lexiconSearch)
                  ).length === 0 && (
                    <p className="text-xs text-gray-500 py-4 text-center">
                      暂无匹配词条
                    </p>
                  )}
                </div>
              ) : (
                // Structured category hub
                <div className="space-y-3">
                  <div className="text-[10px] font-sans font-extrabold text-gray-400 uppercase tracking-widest">
                    学术领域星云 (点击定位并激活)
                  </div>
                  <div className="grid grid-cols-1 gap-2">
                    {LEXICON_CATEGORIES.map((cat) => {
                      const isSelected = selectedNodeId === cat.nodeId;
                      return (
                        <button
                          key={cat.nodeId}
                          onClick={() => setSelectedNodeId(cat.nodeId)}
                          className={`flex items-center gap-3 px-3 py-2.5 rounded-xl border text-left transition-all ${
                            isSelected
                              ? "bg-blue-600 text-white border-blue-600 shadow-md scale-[1.02]"
                              : "bg-gray-50 hover:bg-gray-100 border-gray-100"
                          }`}
                        >
                          <span className="text-lg">{cat.icon}</span>
                          <div className="flex-1 min-w-0">
                            <p className="text-xs font-black truncate">
                              {cat.title}
                            </p>
                            <p
                              className={`text-[9px] font-extrabold tracking-wide uppercase ${
                                isSelected ? "text-blue-200" : "text-gray-400"
                              }`}
                            >
                              {cat.words.length} 核心词条
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Detail Panel */}
        <motion.div
          className="absolute top-1/2 -translate-y-1/2 right-4 md:right-8 w-80 md:w-96 bg-white shadow-2xl rounded-2xl border border-gray-100 overflow-hidden z-20 pointer-events-auto flex flex-col"
          initial={{ opacity: 0, x: 50, pointerEvents: "none" }}
          animate={
            selectedNodeId
              ? { opacity: 1, x: 0, pointerEvents: "auto" }
              : { opacity: 0, x: 50, pointerEvents: "none" }
          }
          transition={{ duration: 0.4, ease: "easeOut" }}
        >
          {selectedNodeId &&
            (() => {
              const node = combinedNodes.find((n) => n.id === selectedNodeId);
              let title = "";
              let subAndCategory = "";
              let description = "";
              let courses: string[] = [];
              let categoryLabel = "";

              if (node?.isLexicon) {
                const word = node.labelZh;
                const foundCat = LEXICON_CATEGORIES.find((cat) =>
                  cat.words.includes(word)
                );
                title = word;
                categoryLabel = foundCat ? foundCat.title : "智能设计";
                subAndCategory = foundCat
                  ? `${foundCat.title} / 核心词语`
                  : "智能创意词条";
                description = `「${word}」是华东师范大学设计学院【${categoryLabel}】前沿学科与理论研究的核心词条。在当前信息智能化与体验具身化的浪潮下，我们深入探索此方向的高维美学、跨学科交互原型以及在真实社会场景中的设计实验。`;
                courses = [
                  `基础${word}`,
                  `${word}创新探索`,
                  `深度${word}实践`,
                ];
              } else if (node) {
                title = node.labelZh;
                subAndCategory = node.labelEn;
                const details = nodeDetails[node.id] || {
                  description: `这里是关于${node.labelZh}（${node.labelEn}）的详细探讨。在这个前沿领域，我们研究与设计相关的基础理论、创新实践及其核心应用。`,
                  courses: [
                    `${node.labelZh}导论`,
                    `${node.labelZh}理论与实践`,
                    `进阶${node.labelZh}`,
                  ],
                };
                description = details.description;
                courses = details.courses;
              }

              return (
                <div className="flex flex-col h-full max-h-[85vh] overflow-y-auto">
                  <div className="bg-gray-50/80 border-b border-gray-100 p-6 pb-4">
                    <div className="flex justify-between items-start mb-2">
                      <h2
                        className="text-2xl font-black tracking-tight text-gray-900"
                        style={{ fontFamily: "'Google Sans', sans-serif" }}
                      >
                        {title}
                      </h2>
                      <button
                        onClick={() => setSelectedNodeId(null)}
                        className="p-1 hover:bg-gray-200 rounded-full transition-colors text-gray-500"
                      >
                        <X size={20} />
                      </button>
                    </div>
                    <div className="text-xs font-bold tracking-widest text-gray-400 uppercase">
                      {subAndCategory}
                    </div>
                  </div>
                  <div
                    className="p-6 flex flex-col gap-6"
                    style={{ fontFamily: "'Google Sans', sans-serif" }}
                  >
                    <div>
                      <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3">
                        概念介绍
                      </h3>
                      <p className="text-sm text-gray-600 leading-relaxed font-semibold">
                        {description}
                      </p>
                    </div>
                    <div>
                      <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3">
                        相关研究与课程
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {courses.map((course, idx) => (
                          <span
                            key={idx}
                            className="bg-gray-400 text-white border border-transparent px-2.5 py-1 text-[11px] font-extrabold rounded-md uppercase tracking-wider shadow-sm hover:bg-blue-600 hover:scale-105 transition-all cursor-pointer"
                          >
                            {course}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })()}
        </motion.div>
      </div>
    </motion.div>
  );
}
