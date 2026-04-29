import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Brain, ChevronDown, CheckCircle2, ArrowRight,
  Briefcase, Code, Palette, LineChart, Stethoscope, GraduationCap,
  Globe, Users, Shield, Zap, Languages, TrendingUp, BookOpen, ThumbsUp, Moon, Sun
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, EffectFade } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';
import { useApp } from '../AppContext';

const Presentation = () => {
  const navigate = useNavigate();
  const { user, theme, toggleTheme, language, setLanguage, t } = useApp();
  const [isScrolled, setIsScrolled] = useState(false);
  const [showLangMenu, setShowLangMenu] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const slides = {
    tg: [
      { title: "Ояндаи касбии", titleAccent: "худро созед", desc: "Аввалин платформаи касбии AI дар Тоҷикистон.", badge: "AI Ёрдамчӣ", img: "/ai_career_assistant_slide_1776929157566.png" },
      { title: "Мутобиқати кори", titleAccent: "беҳтарин", desc: "Алгоритмҳои AI кори мувофиқро пайдо мекунанд.", badge: "Мутобиқати Зирак", img: "/job_matching_slide_1776929189662.png" },
      { title: "Тасдиқи малака", titleAccent: "ва сертификатсия", desc: "Малакаҳои худро бо AI тасдиқ кунед.", badge: "Пайгирии малака", img: "/skill_tracking_slide_1776929308858.png" },
      { title: "Шабакаи касбии", titleAccent: "мутахассисон", desc: "Бо беҳтарин мутахассисон пайваст шавед.", badge: "Шабакаи Ҷаҳонӣ", img: "/networking_slide_v2_1776929716326.png" },
      { title: "Омӯзиши", titleAccent: "муосири IT", desc: "Дастрасӣ ба беҳтарин курсҳои барномасозӣ ва дизайн.", badge: "Курсҳои IT", img: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1471&auto=format&fit=crop" },
      { title: "Дарёфти", titleAccent: "лоиҳаҳои нав", desc: "Бо ширкатҳои ҷаҳонӣ дар лоиҳаҳои воқеӣ кор кунед.", badge: "Фриланс", img: "https://images.unsplash.com/photo-1531496730074-83b638c0a7ac?q=80&w=1374&auto=format&fit=crop" },
      { title: "Рушди", titleAccent: "касбии шумо", desc: "Менторони ботаҷриба ба шумо роҳи дурустро нишон медиҳанд.", badge: "Менторӣ", img: "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1470&auto=format&fit=crop" }
    ],
    ru: [
      { title: "Постройте свое", titleAccent: "карьерное будущее", desc: "Первая ИИ платформа в Таджикистане.", badge: "ИИ Помощник", img: "/ai_career_assistant_slide_1776929157566.png" },
      { title: "Идеальное", titleAccent: "совпадение", desc: "Наш ИИ подберет вам лучшую работу.", badge: "Умный Подбор", img: "/job_matching_slide_1776929189662.png" },
      { title: "Подтверждение", titleAccent: "навыков", desc: "Подтвердите свои навыки с помощью ИИ.", badge: "Трекинг навыков", img: "/skill_tracking_slide_1776929308858.png" },
      { title: "Профессиональная", titleAccent: "сеть", desc: "Общайтесь с профессионалами своего дела.", badge: "Глобальная Сеть", img: "/networking_slide_v2_1776929716326.png" },
      { title: "Современное", titleAccent: "IT обучение", desc: "Доступ к лучшим курсам по программированию и дизайну.", badge: "IT Курсы", img: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1471&auto=format&fit=crop" },
      { title: "Поиск", titleAccent: "новых проектов", desc: "Работайте над реальными проектами с мировыми компаниями.", badge: "Фриланс", img: "https://images.unsplash.com/photo-1531496730074-83b638c0a7ac?q=80&w=1374&auto=format&fit=crop" },
      { title: "Ваш", titleAccent: "карьерный рост", desc: "Опытные менторы покажут вам правильный путь.", badge: "Менторство", img: "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1470&auto=format&fit=crop" }
    ],
    en: [
      { title: "Build Your", titleAccent: "Career Future", desc: "The first AI professional platform in Tajikistan.", badge: "AI Assistant", img: "/ai_career_assistant_slide_1776929157566.png" },
      { title: "Perfect", titleAccent: "Job Match", desc: "Our AI algorithm finds the best job for you.", badge: "Smart Match", img: "/job_matching_slide_1776929189662.png" },
      { title: "Validate", titleAccent: "Your Skills", desc: "Verify your skills with AI tests.", badge: "Skill Tracking", img: "/skill_tracking_slide_1776929308858.png" },
      { title: "Professional", titleAccent: "Network", desc: "Connect with the best professionals.", badge: "Global Network", img: "/networking_slide_v2_1776929716326.png" },
      { title: "Modern", titleAccent: "IT Education", desc: "Access the best programming and design courses.", badge: "IT Courses", img: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1471&auto=format&fit=crop" },
      { title: "Find", titleAccent: "New Projects", desc: "Work on real projects with global companies.", badge: "Freelance", img: "https://images.unsplash.com/photo-1531496730074-83b638c0a7ac?q=80&w=1374&auto=format&fit=crop" },
      { title: "Your", titleAccent: "Career Growth", desc: "Experienced mentors will guide you on the right path.", badge: "Mentorship", img: "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1470&auto=format&fit=crop" }
    ]
  };

  const navLinks = {
    tg: ['Курсҳо / Самтҳо', 'Дар бораи мо', 'Тамос'],
    ru: ['Курсы / Направления', 'О нас', 'Контакты'],
    en: ['Courses / Paths', 'About Us', 'Contact']
  };

  const categories = {
    tg: [
      { title: 'Технология', desc: 'Барномасозӣ ва AI', icon: <Code className="w-8 h-8" />, color: 'bg-red-50 dark:bg-[#4a2b2f]', hoverColor: 'hover:border-red-500', iconBg: 'bg-red-100 dark:bg-red-500/20 text-red-500 dark:text-red-400', time: '1 моҳ' },
      { title: 'Дизайн', desc: 'UI/UX ва Motion', icon: <Palette className="w-8 h-8" />, color: 'bg-green-50 dark:bg-[#3d422a]', hoverColor: 'hover:border-green-500', iconBg: 'bg-green-100 dark:bg-green-500/20 text-green-600 dark:text-green-400', time: '2 моҳ' },
      { title: 'Маркетинг', desc: 'SMM ва SEO', icon: <LineChart className="w-8 h-8" />, color: 'bg-yellow-50 dark:bg-[#403920]', hoverColor: 'hover:border-yellow-500', iconBg: 'bg-yellow-100 dark:bg-yellow-500/20 text-yellow-600 dark:text-yellow-400', time: '3 моҳ' },
      { title: 'Тиб', desc: 'Кори тиббӣ', icon: <Stethoscope className="w-8 h-8" />, color: 'bg-blue-50 dark:bg-[#203442]', hoverColor: 'hover:border-blue-500', iconBg: 'bg-blue-100 dark:bg-blue-500/20 text-blue-600 dark:text-blue-400', time: 'Давомдор' },
    ],
    ru: [
      { title: 'Технологии', desc: 'Программирование и ИИ', icon: <Code className="w-8 h-8" />, color: 'bg-red-50 dark:bg-[#4a2b2f]', hoverColor: 'hover:border-red-500', iconBg: 'bg-red-100 dark:bg-red-500/20 text-red-500 dark:text-red-400', time: '1 мес' },
      { title: 'Дизайн', desc: 'UI/UX и Графика', icon: <Palette className="w-8 h-8" />, color: 'bg-green-50 dark:bg-[#3d422a]', hoverColor: 'hover:border-green-500', iconBg: 'bg-green-100 dark:bg-green-500/20 text-green-600 dark:text-green-400', time: '2 мес' },
      { title: 'Маркетинг', desc: 'SMM и Цифровой', icon: <LineChart className="w-8 h-8" />, color: 'bg-yellow-50 dark:bg-[#403920]', hoverColor: 'hover:border-yellow-500', iconBg: 'bg-yellow-100 dark:bg-yellow-500/20 text-yellow-600 dark:text-yellow-400', time: '3 мес' },
      { title: 'Медицина', desc: 'Здравоохранение', icon: <Stethoscope className="w-8 h-8" />, color: 'bg-blue-50 dark:bg-[#203442]', hoverColor: 'hover:border-blue-500', iconBg: 'bg-blue-100 dark:bg-blue-500/20 text-blue-600 dark:text-blue-400', time: 'Всегда' },
    ],
    en: [
      { title: 'Technology', desc: 'Coding and AI', icon: <Code className="w-8 h-8" />, color: 'bg-red-50 dark:bg-[#4a2b2f]', hoverColor: 'hover:border-red-500', iconBg: 'bg-red-100 dark:bg-red-500/20 text-red-500 dark:text-red-400', time: '1 month' },
      { title: 'Design', desc: 'UI/UX and Graphics', icon: <Palette className="w-8 h-8" />, color: 'bg-green-50 dark:bg-[#3d422a]', hoverColor: 'hover:border-green-500', iconBg: 'bg-green-100 dark:bg-green-500/20 text-green-600 dark:text-green-400', time: '2 months' },
      { title: 'Marketing', desc: 'SMM and Digital', icon: <LineChart className="w-8 h-8" />, color: 'bg-yellow-50 dark:bg-[#403920]', hoverColor: 'hover:border-yellow-500', iconBg: 'bg-yellow-100 dark:bg-yellow-500/20 text-yellow-600 dark:text-yellow-400', time: '3 months' },
      { title: 'Healthcare', desc: 'Medical jobs', icon: <Stethoscope className="w-8 h-8" />, color: 'bg-blue-50 dark:bg-[#203442]', hoverColor: 'hover:border-blue-500', iconBg: 'bg-blue-100 dark:bg-blue-500/20 text-blue-600 dark:text-blue-400', time: 'Ongoing' },
    ]
  };

  const features = {
    tg: [
      { desc: 'Платформа бо забонҳои тоҷикӣ, русӣ ва англисӣ дастрас аст.', icon: <Languages className="w-6 h-6 text-emerald-500 dark:text-emerald-400" />, borderCol: 'border-emerald-500/50 bg-emerald-50 dark:bg-transparent' },
      { desc: 'AI-и мо малакаҳои шуморо таҳлил карда, кори воқеиро пайдо мекунад.', icon: <Code className="w-6 h-6 text-red-500 dark:text-red-400" />, borderCol: 'border-red-500/50 bg-red-50 dark:bg-transparent' },
      { desc: 'Пас аз сохтани профил, шумо резюме ва портфолиои қавӣ мегиред.', icon: <Briefcase className="w-6 h-6 text-cyan-500 dark:text-cyan-400" />, borderCol: 'border-cyan-500/50 bg-cyan-50 dark:bg-transparent' },
      { desc: 'Дар платформа беҳтарин мутахассисони соҳа ҷамъ омадаанд.', icon: <GraduationCap className="w-6 h-6 text-green-500 dark:text-green-400" />, borderCol: 'border-green-500/50 bg-green-50 dark:bg-transparent' },
      { desc: 'Шумо пешрафти касбии худро дар дашборд мебинед.', icon: <TrendingUp className="w-6 h-6 text-blue-500 dark:text-blue-400" />, borderCol: 'border-blue-500/50 bg-blue-50 dark:bg-transparent' },
      { desc: 'Мо шуморо бо ширкатҳои беҳтарини ҷаҳонӣ мепайвандем.', icon: <Globe className="w-6 h-6 text-indigo-500 dark:text-indigo-400" />, borderCol: 'border-indigo-500/50 bg-indigo-50 dark:bg-transparent' }
    ],
    ru: [
      { desc: 'Обучение ведется на английском, русском и таджикском языках.', icon: <Languages className="w-6 h-6 text-emerald-500 dark:text-emerald-400" />, borderCol: 'border-emerald-500/50 bg-emerald-50 dark:bg-transparent' },
      { desc: 'Во время курсов вы будете работать над реальными проектами.', icon: <Code className="w-6 h-6 text-red-500 dark:text-red-400" />, borderCol: 'border-red-500/50 bg-red-50 dark:bg-transparent' },
      { desc: 'После завершения курса у вас будет сильное портфолио.', icon: <Briefcase className="w-6 h-6 text-cyan-500 dark:text-cyan-400" />, borderCol: 'border-cyan-500/50 bg-cyan-50 dark:bg-transparent' },
      { desc: 'Наши преподаватели — опытные практикующие специалисты.', icon: <GraduationCap className="w-6 h-6 text-green-500 dark:text-green-400" />, borderCol: 'border-green-500/50 bg-green-50 dark:bg-transparent' },
      { desc: 'Вы сами увидите прогресс - экзамен каждую субботу.', icon: <TrendingUp className="w-6 h-6 text-blue-500 dark:text-blue-400" />, borderCol: 'border-blue-500/50 bg-blue-50 dark:bg-transparent' },
      { desc: 'Мы преподаем востребованные за рубежом технологии.', icon: <Globe className="w-6 h-6 text-indigo-500 dark:text-indigo-400" />, borderCol: 'border-indigo-500/50 bg-indigo-50 dark:bg-transparent' }
    ],
    en: [
      { desc: 'Training is conducted in English, Russian, and Tajik.', icon: <Languages className="w-6 h-6 text-emerald-500 dark:text-emerald-400" />, borderCol: 'border-emerald-500/50 bg-emerald-50 dark:bg-transparent' },
      { desc: 'During courses, you will work on real projects.', icon: <Code className="w-6 h-6 text-red-500 dark:text-red-400" />, borderCol: 'border-red-500/50 bg-red-50 dark:bg-transparent' },
      { desc: 'After completion, you will have a strong portfolio.', icon: <Briefcase className="w-6 h-6 text-cyan-500 dark:text-cyan-400" />, borderCol: 'border-cyan-500/50 bg-cyan-50 dark:bg-transparent' },
      { desc: 'Our teachers are experienced practitioners.', icon: <GraduationCap className="w-6 h-6 text-green-500 dark:text-green-400" />, borderCol: 'border-green-500/50 bg-green-50 dark:bg-transparent' },
      { desc: 'You will see your progress - exams every week.', icon: <TrendingUp className="w-6 h-6 text-blue-500 dark:text-blue-400" />, borderCol: 'border-blue-500/50 bg-blue-50 dark:bg-transparent' },
      { desc: 'We teach globally demanded technologies.', icon: <Globe className="w-6 h-6 text-indigo-500 dark:text-indigo-400" />, borderCol: 'border-indigo-500/50 bg-indigo-50 dark:bg-transparent' }
    ]
  };

  const stats = {
    tg: [
      { val: '+4 сол', label: 'Таҷрибаи бозор', icon: <BookOpen className="w-20 h-20 text-orange-500 dark:text-orange-400" strokeWidth={1.5} /> },
      { val: '+1,000', label: 'Шумораи хатмкунандагон', icon: <GraduationCap className="w-20 h-20 text-yellow-500 dark:text-yellow-400" strokeWidth={1.5} /> },
      { val: '+74%', label: 'Ба кор даромадагон', icon: <Briefcase className="w-20 h-20 text-blue-600 dark:text-blue-500" strokeWidth={1.5} /> },
      { val: '98%', label: 'Омодаанд тавсия диҳанд', icon: <ThumbsUp className="w-20 h-20 text-green-500 dark:text-green-400" strokeWidth={1.5} /> }
    ],
    ru: [
      { val: '+4 года', label: 'Опыт преподавания', icon: <BookOpen className="w-20 h-20 text-orange-500 dark:text-orange-400" strokeWidth={1.5} /> },
      { val: '+1,000', label: 'Количество выпускников', icon: <GraduationCap className="w-20 h-20 text-yellow-500 dark:text-yellow-400" strokeWidth={1.5} /> },
      { val: '+74%', label: 'Трудоустроены в IT', icon: <Briefcase className="w-20 h-20 text-blue-600 dark:text-blue-500" strokeWidth={1.5} /> },
      { val: '98%', label: 'Готовы рекомендовать', icon: <ThumbsUp className="w-20 h-20 text-green-500 dark:text-green-400" strokeWidth={1.5} /> }
    ],
    en: [
      { val: '+4 years', label: 'Teaching experience', icon: <BookOpen className="w-20 h-20 text-orange-500 dark:text-orange-400" strokeWidth={1.5} /> },
      { val: '+1,000', label: 'Number of graduates', icon: <GraduationCap className="w-20 h-20 text-yellow-500 dark:text-yellow-400" strokeWidth={1.5} /> },
      { val: '+74%', label: 'Employed in IT', icon: <Briefcase className="w-20 h-20 text-blue-600 dark:text-blue-500" strokeWidth={1.5} /> },
      { val: '98%', label: 'Ready to recommend', icon: <ThumbsUp className="w-20 h-20 text-green-500 dark:text-green-400" strokeWidth={1.5} /> }
    ]
  };

  const steps = {
    tg: [
      { num: '01', title: 'Профил созед', desc: 'Резюмеро боргузорӣ кунед.' },
      { num: '02', title: 'Мутобиқат бо AI', desc: 'Худкор беҳтарин вазифаҳоро гиред.' },
      { num: '03', title: 'Кори орзуҳо', desc: 'Ба ширкатҳои калон дохил шавед.' }
    ],
    ru: [
      { num: '01', title: 'Создайте профиль', desc: 'Загрузите резюме.' },
      { num: '02', title: 'ИИ Подбор', desc: 'Получите лучшие вакансии.' },
      { num: '03', title: 'Работа мечты', desc: 'Устройтесь в топ компании.' }
    ],
    en: [
      { num: '01', title: 'Create profile', desc: 'Upload your resume.' },
      { num: '02', title: 'AI Match', desc: 'Get the best job offers.' },
      { num: '03', title: 'Dream Job', desc: 'Join top companies.' }
    ]
  };

  const aboutData = {
    tg: {
      title: "Чаро маҳз ",
      titleHighlight: "AII JOB?",
      desc: "AII JOB — ин танҳо як сайти эълонҳои кор нест. Ин як экосистемаи муосири сунъист, ки барои пайваст кардани истеъдодҳои беҳтарин бо ширкатҳои пешрафта сохта шудааст. Мо раванди пайдо кардани кор ва кормандро бо ёрии AI то 10 маротиба зудтар ва дақиқтар кардем.",
      bullets: [
        { text: "Таҳлили автоматии резюме ва малакаҳо", icon: <Brain className="w-5 h-5 text-blue-400" /> },
        { text: "Алгоритми 100% мутобиқат бо вазифа", icon: <Zap className="w-5 h-5 text-yellow-400" /> },
        { text: "Амнияти баланди маълумоти шахсӣ", icon: <Shield className="w-5 h-5 text-green-400" /> }
      ]
    },
    ru: {
      title: "Почему именно ",
      titleHighlight: "AII JOB?",
      desc: "AII JOB — это не просто сайт вакансий. Это современная ИИ-экосистема, созданная для соединения лучших талантов с передовыми компаниями. Мы сделали процесс поиска работы и сотрудников в 10 раз быстрее и точнее с помощью нейросетей.",
      bullets: [
        { text: "Автоматический анализ резюме и навыков", icon: <Brain className="w-5 h-5 text-blue-400" /> },
        { text: "Алгоритм 100% совпадения с вакансией", icon: <Zap className="w-5 h-5 text-yellow-400" /> },
        { text: "Высокая безопасность личных данных", icon: <Shield className="w-5 h-5 text-green-400" /> }
      ]
    },
    en: {
      title: "Why choose ",
      titleHighlight: "AII JOB?",
      desc: "AII JOB is not just a job board. It's a modern AI ecosystem built to connect top talent with leading companies. We made the hiring and job search process 10x faster and more accurate using advanced neural networks.",
      bullets: [
        { text: "Automated CV and skills analysis", icon: <Brain className="w-5 h-5 text-blue-400" /> },
        { text: "100% role matching algorithm", icon: <Zap className="w-5 h-5 text-yellow-400" /> },
        { text: "High security of personal data", icon: <Shield className="w-5 h-5 text-green-400" /> }
      ]
    }
  };

  const currentLang = (language || 'en') as 'en' | 'ru' | 'tg';

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0b1120] text-slate-900 dark:text-white font-sans selection:bg-[#0057b7] selection:text-white transition-colors duration-300">
      
      {/* Premium Navbar */}
      <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'py-4 bg-white/90 dark:bg-[#0b1120]/90 backdrop-blur-md border-b border-slate-200 dark:border-white/5 shadow-xl' : 'py-6 bg-transparent'}`}>
        <div className="max-w-[1400px] mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer group" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="w-10 h-10 bg-[#0057b7] rounded flex items-center justify-center transform group-hover:rotate-12 transition-transform duration-300 shadow-lg shadow-blue-500/20">
              <Brain className="text-white w-6 h-6" />
            </div>
            <div className="flex flex-col">
               <span className="text-2xl font-black tracking-tighter leading-none text-slate-900 dark:text-white">AII JOB</span>
               <span className="text-[9px] font-bold text-blue-600 dark:text-blue-400 tracking-[0.2em] uppercase">Professional AI</span>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-8">
             {navLinks[currentLang].map((link, idx) => (
                <a key={idx} href="#" className="text-sm font-semibold text-slate-600 dark:text-white/60 hover:text-[#0057b7] dark:hover:text-white transition-colors">
                  {link}
                </a>
             ))}
          </div>

          <div className="flex items-center gap-3">
             {/* Theme Toggle */}
             <button 
               onClick={toggleTheme} 
               className="w-10 h-10 flex items-center justify-center rounded-xl border border-slate-300 dark:border-white/10 hover:bg-slate-200 dark:hover:bg-white/5 transition-all text-slate-600 dark:text-white/80"
             >
               {theme === 'dark' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
             </button>

             {/* Language Selector */}
             <div className="relative">
                <button 
                  onClick={() => setShowLangMenu(!showLangMenu)} 
                  className="flex items-center gap-2 h-10 px-4 rounded-xl border border-slate-300 dark:border-white/10 hover:bg-slate-200 dark:hover:bg-white/5 transition-all"
                >
                  <img 
                    src={language === 'ru' ? 'https://flagcdn.com/w40/ru.png' : language === 'en' ? 'https://flagcdn.com/w40/us.png' : 'https://flagcdn.com/w40/tj.png'} 
                    alt="flag" 
                    className="w-4 h-4 rounded-full object-cover" 
                  />
                  <span className="text-sm font-semibold text-slate-700 dark:text-white/90 capitalize">
                    {language === 'tg' ? 'Tg' : language === 'ru' ? 'Ru' : 'En'}
                  </span>
                </button>
                <AnimatePresence>
                  {showLangMenu && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }} 
                      animate={{ opacity: 1, y: 0 }} 
                      exit={{ opacity: 0, y: 10 }} 
                      className="absolute right-0 mt-2 w-32 bg-white dark:bg-[#1e293b] border border-slate-200 dark:border-white/10 rounded-xl shadow-2xl overflow-hidden z-50"
                    >
                      {['en', 'ru', 'tg'].map(lang => (
                        <button 
                          key={lang} 
                          onClick={() => { setLanguage(lang as any); setShowLangMenu(false); }} 
                          className="w-full px-4 py-3 text-sm font-semibold text-left hover:bg-slate-100 dark:hover:bg-white/10 transition-colors flex items-center gap-3 text-slate-800 dark:text-white"
                        >
                          <img 
                            src={lang === 'ru' ? 'https://flagcdn.com/w40/ru.png' : lang === 'en' ? 'https://flagcdn.com/w40/us.png' : 'https://flagcdn.com/w40/tj.png'} 
                            alt="flag" 
                            className="w-4 h-4 rounded-full object-cover" 
                          />
                          <span className="capitalize">{lang === 'tg' ? 'Tg' : lang === 'ru' ? 'Ru' : 'En'}</span>
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
             </div>

             {/* Login Button */}
             <button 
               onClick={() => navigate(user ? '/dashboard' : '/login')} 
               className="h-10 px-6 rounded-xl border border-slate-300 dark:border-white/10 hover:border-[#0057b7] dark:hover:border-[#0099ff]/50 hover:bg-[#0057b7]/10 dark:hover:bg-[#0099ff]/10 text-[#0057b7] dark:text-[#0099ff] font-semibold text-sm transition-all"
             >
               {user ? (language === 'ru' ? 'Дашборд' : language === 'en' ? 'Dashboard' : 'Дашборд') : (language === 'ru' ? 'Войти' : language === 'en' ? 'Login' : 'Воридшавӣ')}
             </button>
          </div>
        </div>
      </nav>

      {/* Hero Swiper Section - 3 Seconds Interval, Premium UI */}
      <section className="pt-[100px] pb-10">
         <div className="w-full lg:w-[90%] max-w-[1600px] mx-auto px-4 md:px-0">
            <div className="bg-[#020617] rounded-[2.5rem] border border-slate-800 dark:border-white/10 overflow-hidden shadow-[0_30px_80px_-20px_rgba(0,87,183,0.5)] relative group">
               
               {/* Ambient Glows */}
               <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] bg-[#0057b7]/30 blur-[120px] rounded-full pointer-events-none z-0" />
               <div className="absolute -bottom-[20%] right-[10%] w-[40%] h-[40%] bg-cyan-500/20 blur-[100px] rounded-full pointer-events-none z-0" />

               <Swiper
                 modules={[Autoplay, Pagination, EffectFade]}
                 effect="fade"
                 fadeEffect={{ crossFade: true }}
                 autoplay={{ delay: 3000, disableOnInteraction: false }}
                 pagination={{ clickable: true, bulletClass: 'swiper-custom-bullet', bulletActiveClass: 'swiper-custom-bullet-active' }}
                 loop={true}
                 className="w-full h-[600px] md:h-[800px] hero-swiper relative z-10"
               >
                 {slides[currentLang].map((slide, index) => (
                   <SwiperSlide key={index}>
                     <div className="w-full h-full flex bg-[#060B19] relative">
                        
                        {/* Text Content (Left Side) */}
                        <div className="relative z-20 w-full lg:w-[50%] h-full flex flex-col justify-center px-10 md:px-20">
                           <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
                              
                              {/* Badge */}
                              <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-[#0057b7]/30 mb-8">
                                 <Brain className="w-4 h-4 text-[#0099ff]" />
                                 <span className="text-[11px] font-black text-[#0099ff] uppercase tracking-widest">{slide.badge}</span>
                              </div>
                              
                              {/* Title */}
                              <h1 className="text-5xl md:text-[64px] font-black tracking-tighter leading-[1.05] mb-6 text-white">
                                 {slide.title} <br />
                                 <span className="text-[#0099ff]">
                                   {slide.titleAccent}
                                 </span>
                              </h1>
                              
                              {/* Description */}
                              <p className="text-lg md:text-xl text-slate-300 font-medium max-w-sm mb-12">
                                 {slide.desc}
                              </p>
                              
                              {/* Button */}
                              <div className="flex gap-4">
                                 <button onClick={() => navigate('/login')} className="bg-[#0057b7] text-white px-8 py-4 rounded-xl font-black text-sm hover:bg-blue-600 transition-colors shadow-lg flex items-center gap-3">
                                    <span>{language === 'ru' ? 'Начать' : language === 'en' ? 'Get Started' : 'Оғоз кунед'}</span> 
                                    <ArrowRight className="w-5 h-5" />
                                 </button>
                              </div>

                           </motion.div>
                        </div>

                        {/* Image (Right Side) with Smooth Gradient Fade */}
                        <div className="absolute inset-0 lg:static lg:w-[50%] h-full z-0 pointer-events-none">
                           <div className="relative w-full h-full">
                              {/* Gradient overlay to smoothly blend image into the dark background */}
                              <div className="absolute inset-0 bg-gradient-to-r from-[#060B19] via-[#060B19]/80 to-transparent z-10 lg:w-[40%]" />
                              <div className="absolute inset-0 bg-gradient-to-t from-[#060B19] via-transparent to-transparent z-10 md:hidden" />
                              <img 
                                src={slide.img} 
                                alt={slide.title} 
                                className="absolute inset-0 w-full h-full object-cover object-center lg:object-right opacity-30 lg:opacity-100"
                              />
                           </div>
                        </div>

                     </div>
                   </SwiperSlide>
                 ))}
               </Swiper>
            </div>
         </div>
      </section>

      {/* Features Grid - Exact Screenshot Layout */}
      <section className="py-10 px-6 mt-10">
         <div className="max-w-[1200px] mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
               {features[currentLang].map((feature, idx) => (
                 <div key={idx} className="bg-white dark:bg-[#162032] rounded-xl p-6 border border-slate-200 dark:border-white/5 hover:border-slate-300 dark:hover:border-white/10 shadow-sm dark:shadow-none transition-colors flex items-center gap-5">
                    <div className={`w-14 h-14 rounded-2xl border flex items-center justify-center shrink-0 ${feature.borderCol}`}>
                       {feature.icon}
                    </div>
                    <div>
                       <p className="text-[13px] font-bold text-slate-700 dark:text-white leading-relaxed">{feature.desc}</p>
                    </div>
                 </div>
               ))}
            </div>
         </div>
      </section>

      {/* Trusted Companies Marquee */}
      <section className="py-12 border-y border-slate-200 dark:border-white/5 bg-slate-100 dark:bg-[#060a16] overflow-hidden flex flex-col items-center">
         <p className="text-xs font-bold text-slate-500 dark:text-white/40 uppercase tracking-widest mb-8">
            {language === 'ru' ? 'С нами работают ведущие компании' : language === 'en' ? 'Top companies work with us' : 'Ширкатҳои пешрафта бо мо кор мекунанд'}
         </p>
         <div className="w-full flex overflow-hidden mask-image-fade">
            <motion.div 
              animate={{ x: [0, -1035] }} 
              transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
              className="flex items-center gap-16 whitespace-nowrap"
            >
               {[...Array(2)].map((_, i) => (
                 <React.Fragment key={i}>
                    {['Google', 'Microsoft', 'Amazon', 'SoftClub', 'Tcell', 'Babilon', 'Orienbank', 'Alif', 'Somon'].map((company, j) => (
                      <span key={j} className="text-2xl font-black text-slate-300 dark:text-white/20 uppercase tracking-tighter hover:text-[#0057b7] dark:hover:text-[#0057b7] transition-colors cursor-default">
                         {company}
                      </span>
                    ))}
                 </React.Fragment>
               ))}
            </motion.div>
         </div>
      </section>

      {/* Categories / Services (SoftClub Style) */}
      <section className="py-20 px-6 bg-slate-50 dark:bg-[#0b1120]">
        <div className="max-w-[1400px] mx-auto">
           <h2 className="text-4xl font-black mb-12 text-center text-slate-900 dark:text-white">
              {language === 'ru' ? 'Основные ' : language === 'en' ? 'Core ' : 'Имкониятҳои '}
              <span className="text-[#0057b7]">{language === 'ru' ? 'Возможности' : language === 'en' ? 'Features' : 'Асосӣ'}</span>
           </h2>
           
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {categories[currentLang].map((cat, idx) => (
                <div key={idx} className={`${cat.color} rounded-[2rem] p-8 border border-transparent ${cat.hoverColor} transition-all duration-300 cursor-pointer group hover:-translate-y-2`}>
                   <h3 className="text-2xl font-black mb-4 text-slate-900 dark:text-white">{cat.title}</h3>
                   <p className="text-slate-600 dark:text-white/60 text-sm mb-12 h-10">{cat.desc}</p>
                   <div className="flex items-end justify-between">
                      <div className="flex items-center gap-2">
                         <div className="w-2 h-2 rounded-full bg-slate-300 dark:bg-white/30" />
                         <span className="text-xs font-bold text-slate-500 dark:text-white/50">{cat.time}</span>
                      </div>
                      <div className={`w-14 h-14 rounded-2xl ${cat.iconBg} flex items-center justify-center transform group-hover:rotate-12 transition-transform`}>
                         {cat.icon}
                      </div>
                   </div>
                </div>
              ))}
           </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section className="py-24 px-6 bg-white dark:bg-[#0b1120]">
        <div className="max-w-[1200px] mx-auto">
          <h2 className="text-4xl font-black text-center mb-16 text-slate-900 dark:text-white">
             {language === 'ru' ? 'Как это ' : language === 'en' ? 'How it ' : 'Чӣ тавр '}
             <span className="text-[#0057b7]">{language === 'ru' ? 'работает?' : language === 'en' ? 'works?' : 'кор мекунад?'}</span>
          </h2>
          <div className="grid md:grid-cols-3 gap-8 relative">
             <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-[#0057b7]/50 to-transparent -translate-y-1/2 z-0" />
             
             {steps[currentLang].map((step, i) => (
                <div key={i} className="relative z-10 bg-slate-50 dark:bg-[#1e293b] p-8 rounded-[2rem] border border-slate-200 dark:border-white/5 text-center group hover:border-[#0057b7] transition-all duration-300 hover:-translate-y-2 shadow-xl dark:shadow-none">
                   <div className="w-16 h-16 bg-[#0057b7] rounded-full flex items-center justify-center mx-auto mb-6 text-xl font-black text-white shadow-[0_0_20px_rgba(0,87,183,0.4)] group-hover:scale-110 transition-transform">
                      {step.num}
                   </div>
                   <h3 className="text-xl font-bold mb-3 text-slate-900 dark:text-white">{step.title}</h3>
                   <p className="text-sm text-slate-600 dark:text-white/60">{step.desc}</p>
                </div>
             ))}
          </div>
        </div>
      </section>

      {/* Mind Map / Ecosystem Section */}
      <section className="py-32 px-6 bg-slate-100 dark:bg-[#060a16] relative overflow-hidden">
         <div className="max-w-[1200px] mx-auto text-center relative z-10">
            <h2 className="text-4xl font-black tracking-tighter text-slate-900 dark:text-white mb-24">
               {language === 'ru' ? 'Экосистема ' : language === 'en' ? 'Ecosystem of ' : 'Экосистемаи '}
               <span className="text-[#0057b7]">AII JOB</span>
            </h2>
            
            <div className="relative h-[500px] flex items-center justify-center">
               <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-40">
                 <path d="M 600 250 Q 400 100 200 150" fill="none" stroke="url(#lineGrad1)" strokeWidth="1.5" />
                 <path d="M 600 250 Q 400 250 150 250" fill="none" stroke="url(#lineGrad2)" strokeWidth="1.5" />
                 <path d="M 600 250 Q 400 400 200 350" fill="none" stroke="url(#lineGrad3)" strokeWidth="1.5" />
                 
                 <path d="M 600 250 Q 800 100 1000 150" fill="none" stroke="url(#lineGrad4)" strokeWidth="1.5" />
                 <path d="M 600 250 Q 800 250 1050 250" fill="none" stroke="url(#lineGrad5)" strokeWidth="1.5" />
                 <path d="M 600 250 Q 800 400 1000 350" fill="none" stroke="url(#lineGrad6)" strokeWidth="1.5" />

                 <defs>
                   <linearGradient id="lineGrad1" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#3b82f6" /><stop offset="100%" stopColor={theme === 'dark' ? "#0f172a" : "#f1f5f9"} /></linearGradient>
                   <linearGradient id="lineGrad2" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#3b82f6" /><stop offset="100%" stopColor={theme === 'dark' ? "#0f172a" : "#f1f5f9"} /></linearGradient>
                   <linearGradient id="lineGrad3" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#3b82f6" /><stop offset="100%" stopColor={theme === 'dark' ? "#0f172a" : "#f1f5f9"} /></linearGradient>
                   <linearGradient id="lineGrad4" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor={theme === 'dark' ? "#0f172a" : "#f1f5f9"} /><stop offset="100%" stopColor="#3b82f6" /></linearGradient>
                   <linearGradient id="lineGrad5" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor={theme === 'dark' ? "#0f172a" : "#f1f5f9"} /><stop offset="100%" stopColor="#3b82f6" /></linearGradient>
                   <linearGradient id="lineGrad6" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor={theme === 'dark' ? "#0f172a" : "#f1f5f9"} /><stop offset="100%" stopColor="#3b82f6" /></linearGradient>
                 </defs>
               </svg>

               <div className="relative z-20 w-32 h-32 bg-white dark:bg-[#060a16] rounded-full flex items-center justify-center border-2 border-blue-500/30 shadow-[0_0_50px_rgba(0,87,183,0.3)]">
                  <div className="flex items-center gap-2">
                     <Brain className="w-8 h-8 text-[#0057b7]" />
                     <span className="text-xl font-black text-slate-900 dark:text-white">AII<span className="text-[#0057b7]">JOB</span></span>
                  </div>
                  <div className="absolute inset-0 rounded-full border border-[#0057b7]/20 animate-ping" />
               </div>

               <div className="absolute inset-0 flex items-center justify-center">
                  {[
                    { label: language === 'en' ? 'CV Analysis' : 'Анализ резюме', x: -400, y: -100, icon: <Brain className="w-6 h-6 text-blue-500 dark:text-blue-400" /> },
                    { label: language === 'en' ? 'Job Match' : 'Подбор вакансий', x: -450, y: 0, icon: <Briefcase className="w-6 h-6 text-blue-500 dark:text-blue-400" /> },
                    { label: language === 'en' ? 'Career Bot' : 'Карьерный бот', x: -400, y: 100, icon: <Zap className="w-6 h-6 text-cyan-500 dark:text-cyan-400" /> },
                    { label: language === 'en' ? 'Networking' : 'Нетворкинг', x: 400, y: -100, icon: <Users className="w-6 h-6 text-orange-500 dark:text-orange-400" /> },
                    { label: language === 'en' ? 'AI Learning' : 'Обучение ИИ', x: 450, y: 0, icon: <GraduationCap className="w-6 h-6 text-purple-500 dark:text-purple-400" /> },
                    { label: language === 'en' ? 'Skill Track' : 'Трекинг навыков', x: 400, y: 100, icon: <LineChart className="w-6 h-6 text-green-500 dark:text-green-400" /> },
                  ].map((node, i) => (
                    <div 
                      key={i}
                      className="absolute group flex flex-col items-center gap-3"
                      style={{ transform: `translate(${node.x}px, ${node.y}px)` }}
                    >
                       <div className="w-16 h-16 bg-white dark:bg-[#0f172a] border border-blue-500/30 rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(0,87,183,0.2)] group-hover:scale-110 group-hover:border-blue-500 transition-all duration-300">
                          {node.icon}
                       </div>
                       <span className="text-xs font-bold text-slate-600 dark:text-white/80 group-hover:text-slate-900 dark:group-hover:text-white transition-colors">{node.label}</span>
                    </div>
                  ))}
               </div>
            </div>
         </div>
      </section>

      {/* Stats Section - Exact Screenshot Layout */}
      <section className="py-10 px-6 relative mb-20 bg-slate-50 dark:bg-transparent">
         <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats[currentLang].map((stat, idx) => (
              <div key={idx} className="bg-white dark:bg-[#162032] rounded-[20px] p-8 border border-slate-200 dark:border-white/5 hover:border-slate-300 dark:hover:border-white/10 shadow-sm dark:shadow-none transition-colors flex flex-col h-[280px]">
                 <h4 className="text-[32px] font-black text-[#0099ff] mb-4">{stat.val}</h4>
                 <p className="text-[13px] font-bold text-slate-700 dark:text-white mb-auto leading-snug">{stat.label}</p>
                 <div className="self-center mt-6 drop-shadow-[0_15px_15px_rgba(0,0,0,0.2)] dark:drop-shadow-[0_15px_15px_rgba(0,0,0,0.5)] transform group-hover:scale-110 transition-transform duration-300">
                    {stat.icon}
                 </div>
              </div>
            ))}
         </div>
      </section>

      {/* About AII JOB Presentation Section */}
      <section className="py-24 px-6 relative overflow-hidden bg-slate-50 dark:bg-[#060a16]">
         {/* Background Glow */}
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-500/10 dark:bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />

         <div className="max-w-[1400px] mx-auto relative z-10">
            <div className="bg-white dark:bg-[#0f172a] rounded-[3rem] border border-slate-200 dark:border-blue-500/20 shadow-2xl overflow-hidden">
               <div className="grid lg:grid-cols-2">
                  
                  {/* Left Side: Text */}
                  <div className="p-12 md:p-20 flex flex-col justify-center">
                     <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 dark:bg-blue-500/10 border border-blue-200 dark:border-blue-500/20 mb-8 w-fit">
                        <span className="relative flex h-3 w-3">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-3 w-3 bg-blue-500"></span>
                        </span>
                        <span className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-widest">About Platform</span>
                     </div>
                     
                     <h2 className="text-4xl md:text-5xl font-black mb-6 leading-tight text-slate-900 dark:text-white">
                        {aboutData[currentLang].title}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500 dark:from-blue-400 dark:to-cyan-400">
                           {aboutData[currentLang].titleHighlight}
                        </span>
                     </h2>
                     
                     <p className="text-lg text-slate-600 dark:text-white/70 mb-10 leading-relaxed font-medium">
                        {aboutData[currentLang].desc}
                     </p>

                     <div className="flex flex-col gap-5">
                        {aboutData[currentLang].bullets.map((bullet, idx) => (
                           <div key={idx} className="flex items-center gap-4 bg-slate-50 dark:bg-[#162032] p-4 rounded-2xl border border-slate-100 dark:border-white/5 hover:border-blue-200 dark:hover:border-blue-500/30 transition-colors group cursor-default">
                              <div className="w-12 h-12 rounded-xl bg-white dark:bg-[#0b1120] border border-slate-200 dark:border-white/5 flex items-center justify-center shrink-0 shadow-sm group-hover:scale-110 transition-transform">
                                 {bullet.icon}
                              </div>
                              <span className="font-bold text-slate-700 dark:text-white/90 text-[15px]">{bullet.text}</span>
                           </div>
                        ))}
                     </div>
                  </div>

                  {/* Right Side: Visual Graphic */}
                  <div className="relative bg-slate-100 dark:bg-[#0b1120] p-12 min-h-[500px] flex items-center justify-center border-l border-slate-200 dark:border-white/5 overflow-hidden">
                     {/* Decorative Elements */}
                     <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />
                     
                     <div className="relative z-10 w-full max-w-md">
                        {/* Mock Glass Card */}
                        <div className="relative bg-white/80 dark:bg-white/5 backdrop-blur-xl border border-white dark:border-white/10 rounded-3xl p-8 shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500">
                           <div className="flex items-center justify-between mb-8">
                              <div className="flex items-center gap-3">
                                 <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center shadow-lg">
                                    <Brain className="w-6 h-6 text-white" />
                                 </div>
                                 <div>
                                    <div className="h-4 w-24 bg-slate-200 dark:bg-white/20 rounded-md mb-2" />
                                    <div className="h-3 w-16 bg-slate-100 dark:bg-white/10 rounded-md" />
                                 </div>
                              </div>
                              <div className="px-3 py-1 bg-green-100 dark:bg-green-500/20 text-green-600 dark:text-green-400 rounded-full text-xs font-bold">
                                 99% Match
                              </div>
                           </div>

                           <div className="space-y-4">
                              <div className="h-2 w-full bg-slate-200 dark:bg-white/10 rounded-full overflow-hidden">
                                 <motion.div initial={{ width: 0 }} whileInView={{ width: '80%' }} transition={{ duration: 1, delay: 0.2 }} className="h-full bg-blue-500" />
                              </div>
                              <div className="h-2 w-full bg-slate-200 dark:bg-white/10 rounded-full overflow-hidden">
                                 <motion.div initial={{ width: 0 }} whileInView={{ width: '60%' }} transition={{ duration: 1, delay: 0.4 }} className="h-full bg-purple-500" />
                              </div>
                              <div className="h-2 w-full bg-slate-200 dark:bg-white/10 rounded-full overflow-hidden">
                                 <motion.div initial={{ width: 0 }} whileInView={{ width: '95%' }} transition={{ duration: 1, delay: 0.6 }} className="h-full bg-green-500" />
                              </div>
                           </div>

                           <div className="mt-8 flex justify-end">
                              <div className="w-10 h-10 bg-blue-100 dark:bg-blue-500/20 rounded-full flex items-center justify-center animate-bounce">
                                 <CheckCircle2 className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                              </div>
                           </div>
                        </div>

                        {/* Floating elements */}
                        <div className="absolute -top-10 -right-10 w-24 h-24 bg-purple-100 dark:bg-purple-500/10 border border-purple-200 dark:border-purple-500/20 rounded-2xl backdrop-blur-md flex items-center justify-center shadow-xl animate-[bounce_4s_infinite]">
                           <TrendingUp className="w-10 h-10 text-purple-600 dark:text-purple-400" />
                        </div>
                        <div className="absolute -bottom-10 -left-10 w-20 h-20 bg-green-100 dark:bg-green-500/10 border border-green-200 dark:border-green-500/20 rounded-full backdrop-blur-md flex items-center justify-center shadow-xl animate-[bounce_5s_infinite_reverse]">
                           <Shield className="w-8 h-8 text-green-600 dark:text-green-400" />
                        </div>
                     </div>

                  </div>
               </div>
            </div>
         </div>
      </section>

      {/* Custom Styles for Swiper Pagination */}
      <style dangerouslySetInnerHTML={{__html: `
        .hero-swiper .swiper-pagination {
          text-align: left !important;
          padding-left: 5rem !important;
          bottom: 2rem !important;
        }
        @media (max-width: 768px) {
          .hero-swiper .swiper-pagination {
            padding-left: 2.5rem !important;
          }
        }
        .swiper-custom-bullet {
          width: 30px;
          height: 4px;
          display: inline-block;
          border-radius: 2px;
          background: rgba(255, 255, 255, 0.2);
          margin: 0 4px;
          cursor: pointer;
          transition: all 0.3s ease;
        }
        .swiper-custom-bullet-active {
          background: #0057b7;
          width: 50px;
        }
        .mask-image-fade {
          -webkit-mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
          mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
        }
      `}} />

    </div>
  );
};

export default Presentation;