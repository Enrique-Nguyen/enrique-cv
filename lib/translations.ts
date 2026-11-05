export type Language = "vi" | "en" | "ja";

export const translations = {
  // Mode toggle
  modeToggle: {
    light: {
      vi: "Sáng",
      en: "Light",
      ja: "ライト",
    },
    dark: {
      vi: "Tối",
      en: "Dark",
      ja: "ダーク",
    },
    system: {
      vi: "Hệ thống",
      en: "System",
      ja: "システム",
    },
  },
  // Navbar
  navbar: {
    about: {
      vi: "Về tôi",
      en: "About",
      ja: "自己紹介",
    },
    projects: {
      vi: "Dự án",
      en: "Projects",
      ja: "プロジェクト",
    },
    blog: {
      vi: "Blog",
      en: "Blog",
      ja: "ブログ",
    },
    contact: {
      vi: "Liên hệ",
      en: "Contact",
      ja: "連絡先",
    },
    downloadCV: {
      vi: "Tải xuống CV",
      en: "Download CV",
      ja: "履歴書ダウンロード",
    },
    language: {
      vi: "Ngôn ngữ",
      en: "Language",
      ja: "言語",
    },
  },

  // Hero Section
  hero: {
    availableForWork: {
      vi: "Sẵn sàng làm việc",
      en: "Available for work",
      ja: "仕事可能",
    },
    greeting: {
      vi: "👋 Xin chào, mình là",
      en: "👋 Hello, I'm",
      ja: "👋 こんにちは、私は",
    },
    name: {
      vi: "Nguyễn Phú Nguyên",
      en: "Phu Nguyen Nguyen",
      ja: "グエン・フー・グエン",
    },
    role: {
      vi: "Sinh viên IT",
      en: "IT Student",
      ja: "IT学生",
    },
    location: {
      vi: "Hà Nội, Việt Nam • Đang hướng tới Nhật Bản",
      en: "Hanoi, Vietnam • Aiming for Japan",
      ja: "ベトナム、ハノイ • 日本を目指しています",
    },
    description: {
      vi: "Sinh viên chuyên ngành CNTT tại TLU với niềm đam mê xây dựng các ứng dụng phần mềm",
      en: "IT student at TLU with a passion for building software applications",
      ja: "TLUのIT学生で、ソフトウェアアプリケーション構築に情熱を持っています",
    },
    descriptionHighlight: {
      vi: " Web, Mobile ",
      en: " Web, Mobile ",
      ja: " Web、モバイル ",
    },
    descriptionEnd: {
      vi: "sử dụng đa dạng framework và TechStack. Đang tìm kiếm cơ hội thực tập/làm việc tại môi trường Nhật Bản 🇯🇵",
      en: "using various frameworks and tech stacks. Looking for internship/work opportunities in Japan 🇯🇵",
      ja: "様々なフレームワークと技術スタックを使用。日本でのインターンシップ/就職機会を探しています 🇯🇵",
    },
    contactNow: {
      vi: "Liên hệ ngay",
      en: "Contact me",
      ja: "お問い合わせ",
    },
    downloadCV: {
      vi: "Tải xuống CV",
      en: "Download CV",
      ja: "履歴書ダウンロード",
    },
    scrollDown: {
      vi: "Cuộn xuống",
      en: "Scroll down",
      ja: "下へスクロール",
    },
  },

  // Biography Section
  biography: {
    badge: {
      vi: "Về mình",
      en: "About me",
      ja: "自己紹介",
    },
    title: {
      vi: "Tiểu sử & Thành tích",
      en: "Biography & Achievements",
      ja: "経歴と実績",
    },
    subtitle: {
      vi: "Đôi dòng về hành trình học tập và phát triển của mình",
      en: "A few words about my learning and development journey",
      ja: "私の学習と成長の旅について",
    },
    introduction: {
      vi: `Mình là một sinh viên năm 3 đang theo học chuyên ngành Công nghệ Thông tin 
    tại Đại học Thủy Lợi (TLU). Với niềm đam mê mãnh liệt dành cho lập trình và phát triển phần mềm, 
    mình luôn không ngừng học hỏi và trau dồi kỹ năng mỗi ngày.`,
      en: `I am a third-year student majoring in Information Technology 
    at Thuy Loi University (TLU). With a strong passion for programming and software development, 
    I continuously learn and improve my skills every day.`,
      ja: `私はトゥイロイ大学（TLU）で情報技術を専攻する3年生です。
    プログラミングとソフトウェア開発への強い情熱を持ち、
    日々スキルの向上に努めています。`,
    },
    goal: {
      vi: `Mục tiêu của mình là trở thành một Full-stack Developer chuyên nghiệp, 
    có cơ hội làm việc trong môi trường quốc tế, đặc biệt là tại Nhật Bản 🇯🇵`,
      en: `My goal is to become a professional Full-stack Developer, 
    with the opportunity to work in an international environment, especially in Japan 🇯🇵`,
      ja: `私の目標はプロのフルスタック開発者になり、
    国際的な環境、特に日本で働く機会を得ることです 🇯🇵`,
    },
    introductionTitle: {
      vi: "Giới thiệu",
      en: "Introduction",
      ja: "紹介",
    },
    goalTitle: {
      vi: "Mục tiêu",
      en: "Goals",
      ja: "目標",
    },
    interestsTitle: {
      vi: "Sở thích",
      en: "Interests",
      ja: "趣味",
    },
    achievementsTitle: {
      vi: "Thành tích & Cột mốc",
      en: "Achievements & Milestones",
      ja: "実績とマイルストーン",
    },
  },

  // Achievements
  achievements: {
    student: {
      title: {
        vi: "Sinh viên CNTT",
        en: "IT Student",
        ja: "IT学生",
      },
      description: {
        vi: "Đại học Thủy Lợi (TLU)",
        en: "Thuy Loi University (TLU)",
        ja: "トゥイロイ大学（TLU）",
      },
      date: {
        vi: "2023 - Hiện tại",
        en: "2023 - Present",
        ja: "2023年 - 現在",
      },
    },
    academic: {
      title: {
        vi: "Thành tích học tập",
        en: "Academic Achievement",
        ja: "学業成績",
      },
      description: {
        vi: "GPA: 3.76/4.0 - Học bổng khuyến khích học tập 5 kì, 6.5 IELTS, JLPT N3",
        en: "GPA: 3.76/4.0 - Academic scholarship for 5 semesters, IELTS 6.5, JLPT N3",
        ja: "GPA: 3.76/4.0 - 5学期の奨学金、IELTS 6.5、JLPT N3",
      },
    },
    projects: {
      title: {
        vi: "Dự án thực tế",
        en: "Real Projects",
        ja: "実プロジェクト",
      },
      description: {
        vi: "5+ dự án cá nhân & nhóm về đa dạng lĩnh vực như AI, Web, Mobile",
        en: "5+ personal & team projects in various fields like AI, Web, Mobile",
        ja: "AI、Web、モバイルなど様々な分野で5+の個人・チームプロジェクト",
      },
    },
    awards: {
      title: {
        vi: "Hoạt động / Giải thưởng",
        en: "Activities / Awards",
        ja: "活動・受賞",
      },
      description: {
        vi: "Vòng loại quốc gia ICPC (2024), Lab nghiên cứu ứng dụng các hệ thống thông minh TLU (2025), Nghiên cứu khoa học sinh viên (2025)",
        en: "ICPC National Round (2024), TLU Smart Systems Research Lab (2025), Student Research (2025)",
        ja: "ICPC全国大会（2024）、TLUスマートシステム研究室（2025）、学生研究（2025）",
      },
    },
  },

  // Interests
  interests: {
    programming: {
      vi: "Lập trình",
      en: "Programming",
      ja: "プログラミング",
    },
    languages: {
      vi: "Học ngoại ngữ",
      en: "Learning languages",
      ja: "語学学習",
    },
    reading: {
      vi: "Đọc sách",
      en: "Reading",
      ja: "読書",
    },
    music: {
      vi: "Nghe nhạc",
      en: "Listening to music",
      ja: "音楽鑑賞",
    },
    gym: {
      vi: "Gym & Thể thao",
      en: "Gym & Sports",
      ja: "ジム＆スポーツ",
    },
    gaming: {
      vi: "Gaming",
      en: "Gaming",
      ja: "ゲーム",
    },
  },

  // Tech Stack
  techStack: {
    title: {
      vi: "Tech stack",
      en: "Tech stack",
      ja: "技術スタック",
    },
    description: {
      vi: "Những công nghệ mình đã sử dụng trong các dự án",
      en: "Technologies I have used in my projects",
      ja: "プロジェクトで使用した技術",
    },
  },

  // Projects Section
  projectsSection: {
    badge: {
      vi: "Portfolio",
      en: "Portfolio",
      ja: "ポートフォリオ",
    },
    title: {
      vi: "Dự án tiêu biểu",
      en: "Featured Projects",
      ja: "主なプロジェクト",
    },
    description: {
      vi: "Dưới đây là một số dự án cá nhân và bài tập lớn mình đã thực hiện trong quá trình học tập và nghiên cứu.",
      en: "Below are some personal projects and assignments I have completed during my studies and research.",
      ja: "以下は、学習と研究の過程で完成した個人プロジェクトと課題です。",
    },
    viewCode: {
      vi: "Xem mã nguồn",
      en: "View code",
      ja: "コードを見る",
    },
    viewDemo: {
      vi: "Xem demo",
      en: "View demo",
      ja: "デモを見る",
    },
  },

  // Contact Page
  contact: {
    badge: {
      vi: "Liên hệ",
      en: "Contact",
      ja: "連絡先",
    },
    title: {
      vi: "Hãy kết nối với mình",
      en: "Let's connect",
      ja: "つながりましょう",
    },
    description: {
      vi: "Mình luôn sẵn sàng lắng nghe về các cơ hội hợp tác, dự án thú vị, hoặc đơn giản là một cuộc trò chuyện về công nghệ. Đừng ngần ngại liên hệ nhé!",
      en: "I'm always ready to hear about collaboration opportunities, interesting projects, or simply a conversation about technology. Don't hesitate to reach out!",
      ja: "コラボレーションの機会、興味深いプロジェクト、または単に技術についての会話を聞く準備ができています。お気軽にご連絡ください！",
    },
    location: {
      vi: "Hà Nội, Việt Nam • Múi giờ UTC+7",
      en: "Hanoi, Vietnam • Timezone UTC+7",
      ja: "ハノイ、ベトナム • タイムゾーン UTC+7",
    },
    emailPreferred: {
      vi: "Ưu tiên liên hệ qua Email",
      en: "Email is preferred",
      ja: "メールでのご連絡が優先です",
    },
    emailDescription: {
      vi: "Để trao đổi chi tiết về công việc hoặc dự án, email là cách tốt nhất để mình có thể phản hồi đầy đủ và nhanh chóng.",
      en: "For detailed discussions about work or projects, email is the best way for me to respond fully and quickly.",
      ja: "仕事やプロジェクトについての詳細な議論には、メールが最も完全かつ迅速に対応できる方法です。",
    },
    sendEmail: {
      vi: "Gửi email ngay",
      en: "Send email now",
      ja: "今すぐメールを送る",
    },
    responseTime: {
      vi: "⚡ Thường phản hồi trong vòng 24 giờ",
      en: "⚡ Usually responds within 24 hours",
      ja: "⚡ 通常24時間以内に返信します",
    },
    openLink: {
      vi: "Mở liên kết",
      en: "Open link",
      ja: "リンクを開く",
    },
  },

  // Contact Channels
  contactChannels: {
    email: {
      name: {
        vi: "Email",
        en: "Email",
        ja: "メール",
      },
      description: {
        vi: "Gửi email cho mình",
        en: "Send me an email",
        ja: "メールを送る",
      },
    },
    linkedin: {
      name: {
        vi: "LinkedIn",
        en: "LinkedIn",
        ja: "LinkedIn",
      },
      description: {
        vi: "Kết nối chuyên nghiệp",
        en: "Professional connection",
        ja: "プロフェッショナルなつながり",
      },
    },
    github: {
      name: {
        vi: "GitHub",
        en: "GitHub",
        ja: "GitHub",
      },
      description: {
        vi: "Xem các dự án của mình",
        en: "View my projects",
        ja: "プロジェクトを見る",
      },
    },
    zalo: {
      name: {
        vi: "Zalo",
        en: "Zalo",
        ja: "Zalo",
      },
      description: {
        vi: "Chat nhanh qua Zalo",
        en: "Quick chat via Zalo",
        ja: "Zaloでチャット",
      },
    },
    phone: {
      name: {
        vi: "Điện thoại",
        en: "Phone",
        ja: "電話",
      },
      description: {
        vi: "Gọi điện trực tiếp",
        en: "Call directly",
        ja: "直接電話する",
      },
    },
    facebook: {
      name: {
        vi: "Facebook",
        en: "Facebook",
        ja: "Facebook",
      },
      description: {
        vi: "Trang cá nhân Facebook",
        en: "Personal Facebook page",
        ja: "Facebookページ",
      },
    },
  },

  // Language names
  languages: {
    vi: {
      vi: "Tiếng Việt",
      en: "Vietnamese",
      ja: "ベトナム語",
    },
    en: {
      vi: "Tiếng Anh",
      en: "English",
      ja: "英語",
    },
    ja: {
      vi: "Tiếng Nhật",
      en: "Japanese",
      ja: "日本語",
    },
  },

  // Project descriptions (translated)
  projectDescriptions: {
    classpal: {
      vi: "Bài tập lớn môn Phát triển ứng dụng di động - Ứng dụng quản lý học tập cho sinh viên.",
      en: "Mobile Application Development course project - A study management app for students.",
      ja: "モバイルアプリ開発コースプロジェクト - 学生向け学習管理アプリ。",
    },
    ecommerce: {
      vi: "Website thương mại điện tử, phục vụ cho hoạt động khởi nghiệp của bản thân.",
      en: "E-commerce website, serving my own startup activities.",
      ja: "Eコマースウェブサイト、自身のスタートアップ活動のため。",
    },
    portfolio: {
      vi: "Website cá nhân giới thiệu bản thân, tích hợp chế độ tối và đa ngôn ngữ.",
      en: "Personal website introducing myself, integrated with dark mode and multi-language.",
      ja: "自己紹介の個人ウェブサイト、ダークモードと多言語対応。",
    },
    library: {
      vi: "Bài tập lớn môn học Lập trình Windows, sử dụng C# và WPF.",
      en: "Windows Programming course project, using C# and WPF.",
      ja: "Windowsプログラミングコースプロジェクト、C#とWPFを使用。",
    },
    flashcard: {
      vi: "Website học tập bằng flashcard tương tự Anki, bài tập lớn môn học Công nghệ phần mềm.",
      en: "Flashcard learning website similar to Anki, Software Engineering course project.",
      ja: "Ankiに似たフラッシュカード学習サイト、ソフトウェア工学コースプロジェクト。",
    },
    salinityWarning: {
      vi: "Dự án nghiên cứu khoa học cấp trường, xây dựng cơ sở dữ liệu và ứng dụng WebGIS để hiển thị dữ liệu.",
      en: "University research project, building a database and a WebGIS application to visualize data.",
      ja: "大学の研究プロジェクトで、データベースとWebGISアプリを構築してデータを可視化。",
    },
  },

  // Blog Section
  blog: {
    badge: {
      vi: "Blog",
      en: "Blog",
      ja: "ブログ",
    },
    title: {
      vi: "Bài viết của tôi",
      en: "My Blog Posts",
      ja: "私のブログ記事",
    },
    description: {
      vi: "Những bài viết chia sẻ kiến thức, kinh nghiệm và góc nhìn cá nhân về lập trình và công nghệ.",
      en: "Articles sharing knowledge, experiences and personal perspectives on programming and technology.",
      ja: "プログラミングと技術に関する知識、経験、個人的な視点を共有する記事。",
    },
    readMore: {
      vi: "Đọc tiếp",
      en: "Read more",
      ja: "続きを読む",
    },
    backToList: {
      vi: "Quay lại danh sách",
      en: "Back to list",
      ja: "一覧に戻る",
    },
    noPosts: {
      vi: "Chưa có bài viết nào.",
      en: "No posts yet.",
      ja: "まだ記事がありません。",
    },
    publishedOn: {
      vi: "Đăng ngày",
      en: "Published on",
      ja: "公開日",
    },
    minRead: {
      vi: "phút đọc",
      en: "min read",
      ja: "分で読める",
    },
    allTags: {
      vi: "Tất cả",
      en: "All",
      ja: "すべて",
    },
    filterByTag: {
      vi: "Lọc theo thẻ",
      en: "Filter by tag",
      ja: "タグで絞り込み",
    },
    relatedPosts: {
      vi: "Bài viết liên quan",
      en: "Related Posts",
      ja: "関連記事",
    },
    share: {
      vi: "Chia sẻ",
      en: "Share",
      ja: "共有",
    },
    copyLink: {
      vi: "Sao chép liên kết",
      en: "Copy link",
      ja: "リンクをコピー",
    },
    linkCopied: {
      vi: "Đã sao chép!",
      en: "Link copied!",
      ja: "コピーしました！",
    },
  },
};

// Helper function to get translation
export function t(key: string, lang: Language): string {
  const keys = key.split(".");
  let result: unknown = translations;

  for (const k of keys) {
    if (result && typeof result === "object" && k in result) {
      result = (result as Record<string, unknown>)[k];
    } else {
      return key;
    }
  }

  if (result && typeof result === "object" && lang in result) {
    return (result as Record<string, string>)[lang];
  }

  return key;
}
