import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      "Fleet": "Fleet",
      "Logistics": "Logistics",
      "Oil & Gas": "Oil & Gas",
      "Sustainability": "Sustainability",
      "Investor Relations": "Investor Relations",
      "Client Access": "Client Access",
      "Global Maritime Excellence": "Global Maritime Excellence",
      "Connecting continents with sophisticated logistics solutions.": "Connecting continents with sophisticated logistics solutions.",
      "Smart Port Integration": "Smart Port Integration",
      "Real-time visibility into the world's most critical supply chains.": "Real-time visibility into the world's most critical supply chains.",
      "Sustainable Fleet": "Sustainable Fleet",
      "Leading the industry towards a carbon-neutral shipping future.": "Leading the industry towards a carbon-neutral shipping future.",
      "Explore Services": "Explore Services",
      "Corporate Profile": "Corporate Profile",
      "Sophisticated Solutions for": "Sophisticated Solutions for",
      "Global Trade Networks": "Global Trade Networks",
      "Global Logistics": "Global Logistics",
      "End-to-end supply chain integration across major global hubs.": "End-to-end supply chain integration across major global hubs.",
      "Precision Mapping": "Precision Mapping",
      "Advanced geospatial visibility for fleet optimization.": "Advanced geospatial visibility for fleet optimization.",
      "Asset Protection": "Asset Protection",
      "Rigorous security protocols for valuable industrial cargo.": "Rigorous security protocols for valuable industrial cargo.",
      "Route Analytics": "Route Analytics",
      "Data-driven insights to minimize transit time and fuel cost.": "Data-driven insights to minimize transit time and fuel cost.",
      "Fleet Login": "Fleet Login",
      "Enter your secure vessel tracking identification.": "Enter your secure vessel tracking identification.",
      "Vessel ID": "Vessel ID",
      "Access Tracking Hub": "Access Tracking Hub",
      "Active Vessel": "Active Vessel",
      "Status": "Status",
      "Speed": "Speed",
      "Destination": "Destination",
      "ETA Gateway": "ETA Gateway",
      "Performance Metrics": "Performance Metrics",
      "Transit Log": "Transit Log",
      "Gasoline Party Access": "Gasoline Party Access",
      "Generate Digital Pass": "Generate Digital Pass",
      "The Apex of": "The Apex of",
      "Maritime Intelligence": "Maritime Intelligence",
      "Generate your unique digital pass for the upcoming ultra-exclusive maritime gala. Share your status with the elite community.": "Generate your unique digital pass for the upcoming ultra-exclusive maritime gala. Share your status with the elite community."
    }
  },
  zh: {
    translation: {
      "Fleet": "船队",
      "Logistics": "物流",
      "Oil & Gas": "油气",
      "Sustainability": "可持续发展",
      "Investor Relations": "投资者关系",
      "Client Access": "客户访问",
      "Global Maritime Excellence": "全球航运卓越",
      "Connecting continents with sophisticated logistics solutions.": "通过精密的物流解决方案连接各大洲。",
      "Smart Port Integration": "智能港口集成",
      "Real-time visibility into the world's most critical supply chains.": "实时监控全球最关键的供应链。",
      "Sustainable Fleet": "可持续船队",
      "Leading the industry towards a carbon-neutral shipping future.": "引领行业走向碳中和的航运未来。",
      "Explore Services": "探索服务",
      "Corporate Profile": "企业简介",
      "Sophisticated Solutions for": "精密的解决方案：",
      "Global Trade Networks": "全球贸易网络",
      "Global Logistics": "全球物流",
      "End-to-end supply chain integration across major global hubs.": "主要全球枢纽的端到端供应链集成。",
      "Precision Mapping": "精密制图",
      "Advanced geospatial visibility for fleet optimization.": "为船队优化提供先进的地理空间可见性。",
      "Asset Protection": "资产保护",
      "Rigorous security protocols for valuable industrial cargo.": "针对贵重工业货物的严格安全协议。",
      "Route Analytics": "航线分析",
      "Data-driven insights to minimize transit time and fuel cost.": "通过数据驱动的洞察，最大限度地减少运输时间和燃料成本。",
      "Fleet Login": "船队登录",
      "Enter your secure vessel tracking identification.": "输入您的安全船只追踪标识。",
      "Vessel ID": "船只 ID",
      "Access Tracking Hub": "访问追踪中心",
      "Active Vessel": "活跃船只",
      "Status": "状态",
      "Speed": "速度",
      "Destination": "目的地",
      "ETA Gateway": "预计到达",
      "Performance Metrics": "性能指标",
      "Transit Log": "运输日志",
      "Gasoline Party Access": "Gasoline Party 访问",
      "Generate Digital Pass": "生成数字通行证",
      "The Apex of": "巅峰视角：",
      "Maritime Intelligence": "航运情报",
      "Generate your unique digital pass for the upcoming ultra-exclusive maritime gala. Share your status with the elite community.": "生成您独特的数字通行证，参加即将举行的超级专属海事盛会。向精英社区分享您的地位。"
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
