import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'en' | 'zh';

interface LanguageContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    about: 'ABOUT_US',
    projects: 'PROJECTS',
    contact: 'CONTACT',
    faq: 'FAQ_01',
    status: 'STATUS: OPERATIONAL',
    uplink: 'UPLINK_STABLE // 128.0.0.1',
    hero_boot: 'SYSTEM_INITIALIZED... LOADING_CORE_MODULES... ACCESS_GRANTED.',
    hero_terminal: 'TERMINAL_01 v2.4.0',
    hero_switch: 'Switch Mode',
    hero_night: 'Night',
    hero_day: 'Day',
    mission_title: 'MISSION_STATEMENT',
    mission_desc: 'WE BUILD DIGITAL INFRASTRUCTURE FOR THE NEXT DIMENSION.',
    mission_digital: 'DIGITAL',
    feature_1_title: 'PRECISION_ENGINEERING',
    feature_1_desc: 'Every pixel is calculated. Every interaction is intentional.',
    feature_2_title: 'GLOBAL_NETWORK',
    feature_2_desc: 'Distributed systems for a decentralized future.',
    feature_3_title: 'SECURE_CORE',
    feature_3_desc: 'Military-grade encryption at the heart of our stack.',
    feature_4_title: 'REALTIME_SYNC',
    feature_4_desc: 'Zero latency data streaming across all endpoints.',
    get_in_touch: 'GET_IN_TOUCH',
    footer_ready: 'READY_TO_START_YOUR_NEXT_PROJECT? OUR_TERMINAL_IS_ALWAYS_OPEN.',
    selected_works: 'SELECTED_WORKS',
    bio_label: 'SECTION 02: BIOGRAPHY',
    bio_identity: 'IDENTITY_ID: HSU_CHIA_LING',
    bio_location: 'Yilan Jiaoxi, TW',
    bio_status: 'ACTIVE_LEARNER',
    bio_enrollment: 'FGU_INF_APP',
    bio_class: 'AI_SYSTEM_GROUP_FRESHMAN',
    bio_objective_label: '[ OBJECTIVE ]',
    bio_objective_text: 'Dedicated to reconstructing reality through code. Currently focusing on system architecture optimization and AI implementation, believing that "practice" is the only path to verify logic.',
    bio_strengths_label: '[ CORE_STRENGTHS ]',
    bio_strength_1_title: 'Cross-domain Integration:',
    bio_strength_1_text: 'Skilled in combining EECS logic with UI aesthetics.',
    bio_strength_2_title: 'Practical Evolution:',
    bio_strength_2_text: 'Rapidly tracking and patching technical weaknesses through competitions (e.g., Agent for Truth).',
    bio_strength_3_title: 'Self-Calibration:',
    bio_strength_3_text: 'High self-adjustment capability, maintaining system stability in high-pressure projects.',
    bio_circular: 'EECS FRESHMAN • TECH DREAMER • SYSTEM DESIGNER •',
    bio_phase_1_title: 'Phase 1: The Past (曾經)',
    bio_phase_1_text: 'I used to believe studying was about memorization. I spent hours keeping up, yet felt lost in a sea of data. (迷失、被動、記憶、負荷)',
    bio_phase_2_title: 'Phase 2: The Turning Point (轉折)',
    bio_phase_2_text: 'AI changed everything. I stopped consuming and started designing. I built a learning system focused on logic, not just exams. (設計學習系統、AI 工具、主動出擊)',
    bio_phase_3_title: 'Phase 3: The Present (現在)',
    bio_phase_3_text: 'Now, I am a builder. Exploring cybersecurity vulnerabilities and crafting AI-driven experiences. From CTF challenges to AR concepts. (資安探索、CTF、實戰開發、Animind Reality)',
    bio_phase_4_title: 'Phase 4: The Future (未來)',
    bio_phase_4_text: "My goal isn't a GPA; it's using technology to solve meaningful problems and create value beyond the classroom.",
    skills_label: 'SKILLS_MATRIX',
  },
  zh: {
    about: '關於我們',
    projects: '作品展示',
    contact: '聯繫我們',
    faq: '常見問題',
    status: '狀態：運行中',
    uplink: '上行鏈路穩定 // 128.0.0.1',
    hero_boot: '系統已初始化... 正在加載核心模塊... 訪問已授權。',
    hero_terminal: '終端機_01 v2.4.0',
    hero_switch: '切換模式',
    hero_night: '夜晚',
    hero_day: '白天',
    mission_title: '任務聲明',
    mission_desc: '我們為下一個維度構建數位基礎設施。',
    mission_digital: '數位',
    feature_1_title: '精密工程',
    feature_1_desc: '每個像素都經過計算。每次交互都是刻意為之。',
    feature_2_title: '全球網絡',
    feature_2_desc: '為去中心化未來構建的分佈式系統。',
    feature_3_title: '安全核心',
    feature_3_desc: '我們技術棧核心的軍用級加密。',
    feature_4_title: '實時同步',
    feature_4_desc: '跨所有端點的零延遲數據流。',
    get_in_touch: '取得聯繫',
    footer_ready: '準備好開始您的下一個項目了嗎？我們的終端始終開放。',
    selected_works: '精選作品',
    bio_label: '章節 02：個人傳記',
    bio_identity: '身份識別: HSU_CHIA_LING',
    bio_location: '宜蘭礁溪, 台灣',
    bio_status: '積極學習者',
    bio_enrollment: '佛光大學 資訊應用學系',
    bio_class: 'ai 系統組 大一',
    bio_objective_label: '[ 目標 ]',
    bio_objective_text: '致力於透過程式碼重構現實。目前專注於系統架構優化與 AI 實作，相信「實踐」是驗證邏輯的唯一路徑。',
    bio_strengths_label: '[ 核心優勢 ]',
    bio_strength_1_title: '跨域整合：',
    bio_strength_1_text: '擅長將電資邏輯與 UI 審美結合。',
    bio_strength_2_title: '實戰進化：',
    bio_strength_2_text: '藉由參賽（如 Agent for Truth）快速反向追蹤技術弱點並完成補強。',
    bio_strength_3_title: '自我校準：',
    bio_strength_3_text: '具備高度自我調整能力，能在高度壓力的專案中維持系統穩定。',
    bio_circular: '電機系新生 • 技術追夢者 • 系統設計師 •',
    bio_phase_1_title: '階段 1: 曾經 (The Past)',
    bio_phase_1_text: '我曾經認為學習就是記憶。我花了無數小時追趕，卻在數據的海洋中感到迷失。（迷失、被動、記憶、負荷）',
    bio_phase_2_title: '階段 2: 轉折 (The Turning Point)',
    bio_phase_2_text: 'AI 改變了一切。我停止了被動消費，開始主動設計。我建立了一個專注於邏輯而非考試的學習系統。（設計學習系統、AI 工具、主動出擊）',
    bio_phase_3_title: '階段 3: 現在 (The Present)',
    bio_phase_3_text: '現在，我是一名開發者。探索資安漏洞並打造 AI 驅動的體驗。從 CTF 挑戰到 AR 概念。（資安探索、CTF、實戰開發、Animind Reality）',
    bio_phase_4_title: '階段 4: 未來 (The Future)',
    bio_phase_4_text: '我的目標不是 GPA；而是利用技術解決有意義的問題，並在課堂之外創造價值。',
    skills_label: '技能矩陣',
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [lang, setLang] = useState<Language>('en');

  const t = (key: string) => {
    return translations[lang][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
