import { createContext, useState, useContext, useEffect } from 'react';

const translations = {
    en: {
        "nav-home": "Home", "nav-overview": "Overview", "nav-about": "About", "nav-projects": "Projects", "nav-exp": "Experiences", "nav-contact": "Contact", "nav-resume": "Resume", "nav-edu": "Education", "nav-more": "More", "nav-zhihu": "ZhiHu Post Collection", "nav-zhihu-short": "Zhihu",
        "zhihu-title": "ZhiHu Post Collection",
        "zhihu-subtitle": "A curated collection of articles on Zhihu.",
        "zhihu-empty-title": "Collection Coming Soon",
        "zhihu-empty-desc": "Selected Zhihu posts are being curated and will appear here shortly.",
        "zhihu-read": "Read on Zhihu",
        "zhihu-section-politics": "Politics",
        "zhihu-author-label": "Author",
        "zhihu-article-singular": "Article",
        "zhihu-article-plural": "Articles",
        "hero-hi": "HI, I'M",
        "hero-name": "Shawn Liu",
        "hero-im-a": "I'm a",
        "hero-text-1": "Full Stack Web Developer",
        "hero-text-2": "Currently learning AI agents and LLM",
        "hero-text-3": "Follow me into my world, to learn more about me",
        "hero-view-proj": "View Projects",
        "hero-contact-me": "Contact Me",
        "hero-location": "Vancouver, BC",
        "about-title": "About Me",
        "about-greeting": "Hey, I'm Shawn!",
        "about-hobbies-intro": "Outside of my 9–5, you can find me:",
        "about-hobby-1": "Playing badminton",
        "about-hobby-2": "Jogging along West Dyke Trail or at Minoru Track",
        "about-hobby-3": "Diving into Chinese history",
        "about-hobby-4": "Joining random hackathons (with AI, you can build anything)",
        "about-outro": "Always happy to meet new people and share experiences—let's chat!",
        "proj-title": "Featured Projects",
        "exp-title": "Experiences",
        "edu-title": "Education",
        "edu-courses": "Main Courses: AI, Machine Learning, Algorithms, Computer Vision",
        "edu-gt-school": "Georgia Institute of Technology",
        "edu-gt-degree": "Master of Science in Computer Science",
        "edu-gt-courses": "Main Courses: Artificial Intelligence",
        "edu-uw-school": "University of Waterloo",
        "contact-email": "Email",
        "contact-phone": "Phone",
        "contact-socials": "Socials & Networks",
        "contact-wechat": "WeChat",
        "contact-instagram": "Instagram",
        "footer-btn": "Say Hello",
        "role-fullstack": "Full Stack Web Developer",
        "role-intern": "Software Developer Intern",
        "role-se-intern": "Software Engineering Intern",
        "role-ds-intern": "Data Scientist Intern",
        "role-graduate": "Bachelor's of Honours Computer Science",
        "term-about": "about/",
        "term-proj": "projects/",
        "term-exp": "experiences/",
        "term-edu": "education/",
        "term-resume": "resume/",
        "resume-title": "Resume"
    },
    cn: {
        "nav-home": "首页", "nav-overview": "首页", "nav-about": "关于", "nav-projects": "项目", "nav-exp": "工作经历", "nav-contact": "联系", "nav-resume": "简历", "nav-edu": "教育背景", "nav-more": "更多", "nav-zhihu": "知乎文章合集", "nav-zhihu-short": "知乎",
        "zhihu-title": "知乎文章合集",
        "zhihu-subtitle": "精选知乎文章合集。",
        "zhihu-empty-title": "文章整理中",
        "zhihu-empty-desc": "知乎精选文章正在陆续整理并添加中，敬请期待。",
        "zhihu-read": "前往知乎阅读",
        "zhihu-section-politics": "政治",
        "zhihu-author-label": "作者",
        "zhihu-article-singular": "篇文章",
        "zhihu-article-plural": "篇文章",
        "hero-hi": "你好，我是",
        "hero-name": "刘上达",
        "hero-im-a": "我是一名",
        "hero-text-1": "全栈 Web 开发工程师",
        "hero-text-2": "致力于 AI 智能体与大模型的学习与研发",
        "hero-text-3": "欢迎走进我的世界，了解更多关于我的故事",
        "hero-view-proj": "查看项目",
        "hero-contact-me": "联系我",
        "hero-location": "温哥华, BC",
        "about-title": "关于我",
        "about-greeting": "嘿，我是刘上达（Shawn）！",
        "about-hobbies-intro": "工作之余，你通常可以在这些地方找到我：",
        "about-hobby-1": "打羽毛球",
        "about-hobby-2": "在 West Dyke Trail 或 Minoru Track 慢跑",
        "about-hobby-3": "阅读与探索中国历史",
        "about-hobby-4": "参加各种黑客松（有了 AI，什么都能做出来）",
        "about-outro": "很乐意认识新朋友、分享彼此的经历——欢迎随时聊聊！",
        "proj-title": "项目展示",
        "exp-title": "工作经历",
        "edu-title": "教育背景",
        "edu-courses": "主修课程：人工智能、机器学习、算法、计算机视觉",
        "edu-gt-school": "佐治亚理工学院 (Georgia Tech)",
        "edu-gt-degree": "计算机科学硕士",
        "edu-gt-courses": "主修课程：人工智能",
        "edu-uw-school": "滑铁卢大学 (University of Waterloo)",
        "contact-email": "电子邮箱",
        "contact-phone": "电话号码",
        "contact-socials": "社交账号与网络",
        "contact-wechat": "微信",
        "contact-instagram": "Instagram",
        "footer-btn": "打个招呼",
        "role-fullstack": "全栈 Web 开发工程师",
        "role-intern": "软件开发实习生",
        "role-se-intern": "软件工程实习生",
        "role-ds-intern": "数据科学家实习生",
        "role-graduate": "计算机科学荣誉学士",
        "term-about": "关于我/",
        "term-proj": "项目/",
        "term-exp": "工作经历/",
        "term-edu": "教育背景/",
        "term-resume": "简历/",
        "resume-title": "个人简历"
    }
};

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
    const [lang, setLang] = useState(() => {
        const saved = localStorage.getItem('lang');
        return (saved === 'en' || saved === 'cn') ? saved : 'en';
    });

    const t = (key) => translations[lang][key] || key;

    useEffect(() => {
        document.documentElement.dataset.lang = lang;
        document.documentElement.lang = lang === 'cn' ? 'zh-CN' : 'en';
    }, [lang]);

    const toggleLang = () => {
        const nextLang = lang === 'en' ? 'cn' : 'en';
        setLang(nextLang);
        localStorage.setItem('lang', nextLang);
    };

    return (
        <LanguageContext.Provider value={{ lang, t, toggleLang }}>
            {children}
        </LanguageContext.Provider>
    );
};

export const useLanguage = () => useContext(LanguageContext);
