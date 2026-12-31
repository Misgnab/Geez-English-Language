import { useState, useEffect, createContext, useContext } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BookOpen,
  Globe,
  Monitor,
  Users,
  Award,
  Clock,
  ChevronRight,
  ChevronDown,
  Star,
  Phone,
  Mail,
  MapPin,
  Menu,
  X,
  GraduationCap,
  Sparkles,
  Heart,
  CheckCircle,
  ArrowRight,
  Moon,
  Sun,
  Play,
  Quote,
  Send,
  Calendar,
  DollarSign,
  Shield,
  Zap,
  Coffee,
  Wifi,
} from 'lucide-react';

// ==================== LANGUAGE CONTEXT ====================
type Language = 'en' | 'am';

interface Translations {
  [key: string]: { en: string; am: string };
}

const translations: Translations = {
  'nav.home': { en: 'Home', am: 'መነሻ' },
  'nav.about': { en: 'About', am: 'ስለ እኛ' },
  'nav.services': { en: 'Services', am: 'አገልግሎቶች' },
  'nav.pricing': { en: 'Pricing', am: 'ዋጋ' },
  'nav.gallery': { en: 'Gallery', am: 'ማዕከለ-ስዕሎች' },
  'nav.team': { en: 'Team', am: 'ቡድን' },
  'nav.faq': { en: 'FAQ', am: 'ጥያቄዎች' },
  'nav.contact': { en: 'Contact', am: 'አግኙን' },
  'nav.enroll': { en: 'Enroll Now', am: 'አሁን ይመዝገቡ' },
  'hero.badge': { en: 'Empowering Through Education', am: 'በትምህርት ማስቻል' },
  'hero.title1': { en: 'Bridging', am: 'ድልድይ' },
  'hero.title2': { en: 'Languages', am: 'ቋንቋዎች' },
  'hero.title3': { en: '&', am: 'እና' },
  'hero.title4': { en: 'Technology', am: 'ቴክኖሎጂ' },
  'hero.desc': { en: 'Master the ancient Geez script, excel in English, and build essential computer skills — all in one place.', am: 'ጥንታዊውን የግዕዝ ጽሑፍ ይማሩ፣ በእንግሊዝኛ ይሻሻሉ፣ እና አስፈላጊ የኮምፒውተር ክህሎቶችን ይገንቡ — ሁሉም በአንድ ቦታ።' },
  'hero.explore': { en: 'Explore Courses', am: 'ኮርሶችን ያስሱ' },
  'hero.learn': { en: 'Learn More', am: 'ተጨማሪ ይወቁ' },
  'hero.students': { en: 'Students', am: 'ተማሪዎች' },
  'hero.courses': { en: 'Courses', am: 'ኮርሶች' },
  'hero.satisfaction': { en: 'Satisfaction', am: 'እርካታ' },
  'about.tag': { en: 'About Us', am: 'ስለ እኛ' },
  'about.title1': { en: 'Empowering Communities Through', am: 'ማህበረሰቦችን ማስቻል በ' },
  'about.title2': { en: 'Education', am: 'ትምህርት' },
  'about.desc1': { en: 'Geez English Digital Bridge is dedicated to preserving cultural heritage while preparing students for the modern world. We believe that mastering both ancient wisdom and contemporary skills creates well-rounded individuals ready to excel.', am: 'ግዕዝ እንግሊዝ ዲጂታል ድልድይ ባህላዊ ቅርስን ለመጠበቅ እና ተማሪዎችን ለዘመናዊው ዓለም ለማዘጋጀት ቁርጠኛ ነው። ጥንታዊ ጥበብን እና ዘመናዊ ክህሎቶችን ማቀናጀት ሙሉ ግለሰቦችን ይፈጥራል።' },
  'about.desc2': { en: 'Our expert instructors combine traditional teaching methods with modern technology to deliver an engaging, effective learning experience for students of all ages and backgrounds.', am: 'የእኛ ባለሙያ አስተማሪዎች ባህላዊ የማስተማር ዘዴዎችን ከዘመናዊ ቴክኖሎጂ ጋር ያጣምራሉ። ለሁሉም ዕድሜ እና ዳራ ያላቸው ተማሪዎች ማራኪ፣ ውጤታማ የመማር ልምድ ያቀርባሉ።' },
  'about.f1': { en: 'Expert instructors with years of experience', am: 'ብዙ ዓመት ልምድ ያላቸው ባለሙያ አስተማሪዎች' },
  'about.f2': { en: 'Flexible schedules for working professionals', am: 'ለሚሰሩ ባለሙያዎች ተለዋዋጭ ሰሌዳዎች' },
  'about.f3': { en: 'Small class sizes for personalized attention', am: 'ለግላዊ ትኩረት ትንሽ ክፍሎች' },
  'about.f4': { en: 'Modern facilities with up-to-date equipment', am: 'ዘመናዊ ምህዳሮች ከዘመናዊ መሳሪያዎች ጋር' },
  'services.tag': { en: 'Our Services', am: 'አገልግሎቶቻችን' },
  'services.title1': { en: 'What We', am: 'ምን' },
  'services.title2': { en: 'Offer', am: 'እናቀርባለን' },
  'services.desc': { en: 'Comprehensive training programs designed to bridge the gap between traditional knowledge and modern skills.', am: 'በባህላዊ እውቀት እና ዘመናዊ ክህሎቶች መካከል ያለውን ክፍተት ለመሙላት የተነደፉ ሁሉን አቀፍ የሥልጠና ፕሮግራሞች።' },
  'services.more': { en: 'Learn More', am: 'ተጨማሪ ይወቁ' },
  'pricing.tag': { en: 'Pricing Plans', am: 'የዋጋ እቅዶች' },
  'pricing.title1': { en: 'Invest in Your', am: 'በእርስዎ' },
  'pricing.title2': { en: 'Future', am: 'ወደፊት ያዋጡ' },
  'pricing.desc': { en: 'Affordable plans for every learner. Choose the package that fits your goals.', am: 'ለእያንዳንዱ ተማሪ ተመጣጣኝ እቅዶች። ለግቦችዎ የሚስማማውን ፓኬጅ ይምረጡ።' },
  'pricing.perMonth': { en: '/month', am: '/ወር' },
  'pricing.popular': { en: 'Most Popular', am: 'በጣም ታዋቂ' },
  'pricing.getStarted': { en: 'Get Started', am: 'ይጀምሩ' },
  'pricing.contactUs': { en: 'Contact Us', am: 'አግኙን' },
  'gallery.tag': { en: 'Our Gallery', am: 'ማዕከለ-ስዕሎቻችን' },
  'gallery.title1': { en: 'See Our', am: 'የእኛን' },
  'gallery.title2': { en: 'Facilities', am: 'ምህዳሮች ይመልከቱ' },
  'gallery.desc': { en: 'Modern, comfortable learning spaces designed for focus and collaboration.', am: 'ለትኩረት እና ለትብብር የተነደፉ ዘመናዊ፣ ምቹ የመማሪያ ቦታዎች።' },
  'team.tag': { en: 'Our Team', am: 'ቡድናችን' },
  'team.title1': { en: 'Meet Our', am: 'የእኛን' },
  'team.title2': { en: 'Expert Instructors', am: 'ባለሙያ አስተማሪዎች ይወቁ' },
  'team.desc': { en: 'Passionate educators dedicated to helping you succeed in your learning journey.', am: 'የመማር ጉዞዎን ለማሳካት ቁርጠኞች የሆኑ ባለሙያ አስተማሪዎች።' },
  'faq.tag': { en: 'FAQ', am: 'ጥያቄዎች' },
  'faq.title1': { en: 'Frequently Asked', am: 'በተደጋጋሚ የሚጠየቁ' },
  'faq.title2': { en: 'Questions', am: 'ጥያቄዎች' },
  'faq.desc': { en: 'Find answers to common questions about our programs and services.', am: 'ስለ ፕሮግራሞቻችን እና አገልግሎቶቻችን ስለሚጠየቁ ጥያቄዎች መልስ ያግኙ።' },
  'testimonials.tag': { en: 'Testimonials', am: 'ምስክርነቶች' },
  'testimonials.title1': { en: 'What Our', am: 'የእኛ' },
  'testimonials.title2': { en: 'Students Say', am: 'ተማሪዎች ምን ይላሉ' },
  'testimonials.desc': { en: 'Real stories from real students who transformed their lives through our programs.', am: 'በፕሮግራሞቻችን ህይወታቸውን የቀየሩ ተማሪዎች እውነተኛ ታሪኮች።' },
  'contact.tag': { en: 'Get In Touch', am: 'አግኙን' },
  'contact.title1': { en: 'Start Your', am: 'ጉዞዎን' },
  'contact.title2': { en: 'Journey Today', am: 'ዛሬ ይጀምሩ' },
  'contact.desc': { en: 'Ready to learn? Contact us to enroll or ask any questions. We\'re here to help you succeed.', am: 'ለመማር ዝግጁ ነዎት? ለመመዝገብ ወይም ማንኛውንም ጥያቄ ለመጠየቅ አግኙን። ለማሳካት እዚህ ነን።' },
  'contact.info': { en: 'Contact Information', am: 'የመገናኛ መረጃ' },
  'contact.phone': { en: 'Phone', am: 'ስልክ' },
  'contact.email': { en: 'Email', am: 'ኢሜይል' },
  'contact.location': { en: 'Location', am: 'አድራሻ' },
  'contact.hours': { en: 'Office Hours', am: 'የቢሮ ሰዓቶች' },
  'contact.name': { en: 'Full Name', am: 'ሙሉ ስም' },
  'contact.namePh': { en: 'Your name', am: 'ስምዎ' },
  'contact.emailPh': { en: 'your@email.com', am: 'email@ሀ.ኮም' },
  'contact.phonePh': { en: '+251 ...', am: '+251 ...' },
  'contact.course': { en: 'Course Interest', am: 'የኮርስ ፍላጎት' },
  'contact.selectCourse': { en: 'Select a course', am: 'ኮርስ ይምረጡ' },
  'contact.message': { en: 'Message', am: 'መልእክት' },
  'contact.messagePh': { en: 'Tell us about your learning goals...', am: 'ስለ የመማር ግቦችዎ ይንገሩን...' },
  'contact.send': { en: 'Send Message', am: 'መልእክት ይላኩ' },
  'contact.success': { en: 'Message sent successfully! We\'ll contact you soon.', am: 'መልእክት በተሳካ ሁኔታ ተልኳል! በቅርቡ እናገኝዎታለን።' },
  'footer.desc': { en: 'Bridging languages and technology to empower communities through quality education.', am: 'ቋንቋዎችን እና ቴክኖሎጂን በማገናኘት ማህበረሰቦችን በጥራት ያለው ትምህርት ማስቻል።' },
  'footer.quick': { en: 'Quick Links', am: 'ፈጣን ማገናኛዎች' },
  'footer.courses': { en: 'Courses', am: 'ኮርሶች' },
  'footer.stay': { en: 'Stay Updated', am: 'ተረጋግጠው ይቆዩ' },
  'footer.subscribe': { en: 'Subscribe for course updates and learning tips.', am: 'ለኮርስ ዝመኖች እና የመማር ምክሮች ይመዝገቡ።' },
  'footer.emailPh': { en: 'Your email', am: 'ኢሜይልዎ' },
};

const LanguageContext = createContext<{
  lang: Language;
  setLang: (l: Language) => void;
  t: (key: string) => string;
}>({ lang: 'en', setLang: () => {}, t: (k) => k });

function useLang() {
  return useContext(LanguageContext);
}

// ==================== NAVBAR ====================
function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { lang, setLang, t } = useLang();
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [dark]);

  const navLinks = [
    { name: t('nav.home'), href: '#home' },
    { name: t('nav.about'), href: '#about' },
    { name: t('nav.services'), href: '#services' },
    { name: t('nav.pricing'), href: '#pricing' },
    { name: t('nav.gallery'), href: '#gallery' },
    { name: t('nav.team'), href: '#team' },
    { name: t('nav.faq'), href: '#faq' },
    { name: t('nav.contact'), href: '#contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 dark:bg-primary-900/95 backdrop-blur-md shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <a href="#home" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-gold rounded-lg flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-white" />
            </div>
            <div className={`font-heading text-base lg:text-lg font-bold ${scrolled ? 'text-primary-700 dark:text-white' : 'text-white'}`}>
              Geez English <span className="text-gold">Digital Bridge</span>
            </div>
          </a>

          {/* Desktop Nav */}
          <div className="hidden xl:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-gold ${
                  scrolled ? 'text-gray-700 dark:text-gray-200' : 'text-white/90'
                }`}
              >
                {link.name}
              </a>
            ))}
            <div className="flex items-center gap-2 ml-2">
              <button
                onClick={() => setLang(lang === 'en' ? 'am' : 'en')}
                className={`px-3 py-1.5 rounded-full text-xs font-bold border transition-all ${
                  scrolled
                    ? 'border-primary-200 text-primary-700 hover:bg-primary-50 dark:border-primary-600 dark:text-primary-300'
                    : 'border-white/30 text-white hover:bg-white/10'
                }`}
              >
                {lang === 'en' ? 'አማ' : 'EN'}
              </button>
              <button
                onClick={() => setDark(!dark)}
                className={`p-2 rounded-full transition-all ${
                  scrolled
                    ? 'text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800'
                    : 'text-white/80 hover:bg-white/10'
                }`}
              >
                {dark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>
              <a
                href="#contact"
                className="bg-gradient-to-r from-primary-500 to-primary-600 text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:shadow-lg hover:shadow-primary-500/30 transition-all"
              >
                {t('nav.enroll')}
              </a>
            </div>
          </div>

          {/* Mobile Toggle */}
          <div className="xl:hidden flex items-center gap-2">
            <button
              onClick={() => setLang(lang === 'en' ? 'am' : 'en')}
              className={`px-2 py-1 rounded text-xs font-bold ${
                scrolled ? 'text-primary-700 dark:text-white' : 'text-white'
              }`}
            >
              {lang === 'en' ? 'አማ' : 'EN'}
            </button>
            <button
              onClick={() => setDark(!dark)}
              className={`p-2 rounded ${scrolled ? 'text-gray-700 dark:text-white' : 'text-white'}`}
            >
              {dark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 rounded-lg ${scrolled ? 'text-gray-700 dark:text-white' : 'text-white'}`}
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="xl:hidden bg-white dark:bg-primary-900 shadow-xl border-t dark:border-gray-700"
          >
            <div className="px-4 py-4 space-y-3 max-h-[70vh] overflow-y-auto">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block text-gray-700 dark:text-gray-200 font-medium py-2 hover:text-primary-500 transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setIsOpen(false)}
                className="block bg-primary-500 text-white text-center px-5 py-3 rounded-full font-semibold mt-4"
              >
                {t('nav.enroll')}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

// ==================== HERO ====================
function Hero() {
  const { t } = useLang();

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=1920&h=1080&fit=crop&q=80"
          alt="Learning environment"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary-900/95 via-primary-800/85 to-primary-900/70"></div>
        <div className="absolute inset-0 pattern-bg opacity-20"></div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-gold/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-primary-400/10 rounded-full blur-3xl"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 lg:py-40">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-6">
              <Sparkles className="w-4 h-4 text-gold" />
              <span className="text-white/90 text-sm font-medium">{t('hero.badge')}</span>
            </div>
            
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              {t('hero.title1')} <span className="text-gold">{t('hero.title2')}</span> {t('hero.title3')}{' '}
              <span className="text-gold">{t('hero.title4')}</span>
            </h1>
            
            <p className="text-lg text-white/80 mb-4 max-w-xl leading-relaxed">
              {t('hero.desc')}
            </p>

            <p className="geez-text text-gold-light mb-8 opacity-90">
              ግዕዝ • English • Digital Skills
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#services"
                className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-gold to-gold-light text-primary-800 px-8 py-4 rounded-full font-bold text-lg hover:shadow-xl hover:shadow-gold/30 transition-all hover:scale-105"
              >
                {t('hero.explore')}
                <ArrowRight className="w-5 h-5" />
              </a>
              <a
                href="#about"
                className="inline-flex items-center justify-center gap-2 border-2 border-white/30 text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white/10 transition-all"
              >
                {t('hero.learn')}
              </a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mt-12 pt-8 border-t border-white/10">
              {[
                { number: '500+', label: t('hero.students') },
                { number: '15+', label: t('hero.courses') },
                { number: '98%', label: t('hero.satisfaction') },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="text-2xl lg:text-3xl font-bold text-gold">{stat.number}</div>
                  <div className="text-white/60 text-sm">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Hero Visual Cards */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="hidden lg:block"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-gold/20 to-primary-400/20 rounded-3xl blur-2xl"></div>
              <div className="relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8">
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { icon: 'ሀ', label: 'Geez Script', color: 'from-amber-500 to-orange-600' },
                    { icon: 'Aa', label: 'English', color: 'from-blue-500 to-indigo-600' },
                    { icon: '💻', label: 'Computers', color: 'from-green-500 to-emerald-600' },
                    { icon: '📚', label: 'Learning', color: 'from-purple-500 to-pink-600' },
                  ].map((item, i) => (
                    <motion.div
                      key={item.label}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 + i * 0.15 }}
                      className="bg-white/10 backdrop-blur-sm border border-white/10 rounded-2xl p-6 text-center float-animation"
                      style={{ animationDelay: `${i * 0.5}s` }}
                    >
                      <div className={`w-14 h-14 mx-auto mb-3 bg-gradient-to-br ${item.color} rounded-xl flex items-center justify-center text-white text-xl font-bold`}>
                        {item.icon}
                      </div>
                      <div className="text-white font-medium text-sm">{item.label}</div>
                    </motion.div>
                  ))}
                </div>
                {/* Small image preview */}
                <div className="mt-4 rounded-2xl overflow-hidden h-32">
                  <img
                    src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&h=200&fit=crop&q=80"
                    alt="Students collaborating"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2"
        >
          <div className="w-1.5 h-3 bg-gold rounded-full"></div>
        </motion.div>
      </div>
    </section>
  );
}

// ==================== ABOUT ====================
function About() {
  const { t } = useLang();

  return (
    <section id="about" className="py-20 lg:py-28 bg-cream dark:bg-primary-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative">
              <div className="rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1577896851231-70ef18881754?w=800&h=600&fit=crop&q=80"
                  alt="Teacher instructing students"
                  className="w-full h-[400px] lg:h-[500px] object-cover"
                />
              </div>
              {/* Floating stat card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="absolute -bottom-6 -right-6 bg-white dark:bg-primary-800 rounded-2xl p-5 shadow-xl border border-gray-100 dark:border-gray-700"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-gold to-gold-light rounded-xl flex items-center justify-center">
                    <Award className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="font-bold text-primary-800 dark:text-white text-lg">10+</div>
                    <div className="text-gray-500 dark:text-gray-400 text-sm">Years Experience</div>
                  </div>
                </div>
              </motion.div>
              {/* Decorative */}
              <div className="absolute -top-4 -left-4 w-24 h-24 bg-gold/20 rounded-full blur-xl"></div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-gold font-semibold text-sm uppercase tracking-wider">{t('about.tag')}</span>
            <h2 className="font-heading text-3xl lg:text-4xl font-bold text-primary-800 dark:text-white mt-3 mb-6">
              {t('about.title1')} <span className="gradient-text">{t('about.title2')}</span>
            </h2>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-6">
              {t('about.desc1')}
            </p>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-8">
              {t('about.desc2')}
            </p>
            <div className="space-y-4">
              {[t('about.f1'), t('about.f2'), t('about.f3'), t('about.f4')].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                  <span className="text-gray-700 dark:text-gray-300">{item}</span>
                </div>
              ))}
            </div>

            {/* Amenities */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8 pt-8 border-t border-gray-200 dark:border-gray-700">
              {[
                { icon: Wifi, label: 'Free Wi-Fi' },
                { icon: Coffee, label: 'Café Area' },
                { icon: Shield, label: 'Safe Space' },
                { icon: Clock, label: '24/7 Access' },
              ].map((item) => (
                <div key={item.label} className="text-center">
                  <item.icon className="w-5 h-5 text-primary-500 mx-auto mb-1" />
                  <span className="text-xs text-gray-500 dark:text-gray-400">{item.label}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ==================== SERVICES ====================
function Services() {
  const { t } = useLang();

  const services = [
    {
      icon: BookOpen,
      title: 'Geez Language',
      subtitle: 'ግዕዝ ቋንቋ',
      description: 'Learn the ancient Geez script and its rich literary tradition. From basic alphabet to reading classical texts.',
      features: ['Geez Alphabet (ፊደል)', 'Reading & Writing', 'Classical Texts', 'Liturgical Studies'],
      color: 'from-amber-500 to-orange-600',
      image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=250&fit=crop&q=80',
    },
    {
      icon: Globe,
      title: 'English Language',
      subtitle: 'English Skills',
      description: 'Develop fluency in English for academic, professional, or personal growth. Beginner to advanced levels.',
      features: ['Grammar & Vocabulary', 'Speaking & Listening', 'Reading & Writing', 'Exam Preparation'],
      color: 'from-blue-500 to-indigo-600',
      image: 'https://images.unsplash.com/photo-1543109740-4bdb38fda756?w=400&h=250&fit=crop&q=80',
    },
    {
      icon: Monitor,
      title: 'Computer Skills',
      subtitle: 'Digital Literacy',
      description: 'Build essential computer skills for the modern workplace. From basic operations to productivity software.',
      features: ['Basic Computer Use', 'Microsoft Office', 'Internet & Email', 'Digital Communication'],
      color: 'from-green-500 to-emerald-600',
      image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=250&fit=crop&q=80',
    },
  ];

  return (
    <section id="services" className="py-20 lg:py-28 bg-white dark:bg-primary-800 ethiopian-pattern">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-gold font-semibold text-sm uppercase tracking-wider">{t('services.tag')}</span>
          <h2 className="font-heading text-3xl lg:text-4xl font-bold text-primary-800 dark:text-white mt-3 mb-4">
            {t('services.title1')} <span className="gradient-text">{t('services.title2')}</span>
          </h2>
          <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            {t('services.desc')}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className="card-hover bg-white dark:bg-primary-700 rounded-3xl overflow-hidden shadow-sm border border-gray-100 dark:border-gray-600"
            >
              <div className="relative h-48 overflow-hidden">
                <img src={service.image} alt={service.title} className="w-full h-full object-cover transition-transform duration-500 hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                <div className={`absolute bottom-4 left-4 w-14 h-14 bg-gradient-to-br ${service.color} rounded-xl flex items-center justify-center`}>
                  <service.icon className="w-7 h-7 text-white" />
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-heading text-xl font-bold text-primary-800 dark:text-white mb-1">{service.title}</h3>
                <p className="text-gold text-sm font-medium mb-3">{service.subtitle}</p>
                <p className="text-gray-600 dark:text-gray-300 mb-5 leading-relaxed text-sm">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
                      <ChevronRight className="w-4 h-4 text-gold flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 mt-5 text-primary-500 dark:text-primary-300 font-semibold text-sm hover:text-primary-700 dark:hover:text-gold transition-colors"
                >
                  {t('services.more')} <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ==================== PRICING ====================
function Pricing() {
  const { t } = useLang();

  const plans = [
    {
      name: 'Basic',
      nameAm: 'መሰረታዊ',
      price: '2,500',
      period: t('pricing.perMonth'),
      description: 'Perfect for beginners starting their journey',
      features: ['1 Course Selection', 'Weekend Classes', 'Basic Materials', 'Group Sessions', 'Email Support'],
      popular: false,
      color: 'border-gray-200 dark:border-gray-600',
    },
    {
      name: 'Professional',
      nameAm: 'ሙያዊ',
      price: '4,500',
      period: t('pricing.perMonth'),
      description: 'Most popular choice for serious learners',
      features: ['2 Course Selection', 'Flexible Schedule', 'Premium Materials', 'Small Group (5-8)', 'Priority Support', 'Certificate Included'],
      popular: true,
      color: 'border-gold',
    },
    {
      name: 'Premium',
      nameAm: 'ፕሪሚየም',
      price: '7,000',
      period: t('pricing.perMonth'),
      description: 'Complete access to all programs',
      features: ['All Courses Access', 'Any Schedule', 'All Materials', '1-on-1 Tutoring', '24/7 Support', 'Certificate + Portfolio', 'Job Placement Help'],
      popular: false,
      color: 'border-gray-200 dark:border-gray-600',
    },
  ];

  return (
    <section id="pricing" className="py-20 lg:py-28 bg-cream dark:bg-primary-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-gold font-semibold text-sm uppercase tracking-wider">{t('pricing.tag')}</span>
          <h2 className="font-heading text-3xl lg:text-4xl font-bold text-primary-800 dark:text-white mt-3 mb-4">
            {t('pricing.title1')} <span className="gradient-text">{t('pricing.title2')}</span>
          </h2>
          <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            {t('pricing.desc')}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 items-stretch">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className={`relative bg-white dark:bg-primary-800 rounded-3xl p-8 border-2 ${plan.color} card-hover ${
                plan.popular ? 'shadow-xl shadow-gold/10 scale-105' : 'shadow-sm'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-gold to-gold-light text-primary-800 px-4 py-1 rounded-full text-xs font-bold">
                  {t('pricing.popular')}
                </div>
              )}
              <div className="text-center mb-6">
                <h3 className="font-heading text-xl font-bold text-primary-800 dark:text-white">{plan.name}</h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">{plan.description}</p>
                <div className="mt-4">
                  <span className="text-sm text-gray-500 dark:text-gray-400">ETB </span>
                  <span className="text-4xl font-bold text-primary-800 dark:text-white">{plan.price}</span>
                  <span className="text-gray-500 dark:text-gray-400 text-sm">{plan.period}</span>
                </div>
              </div>
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
                    <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
              <a
                href="#contact"
                className={`block text-center py-3 rounded-xl font-semibold transition-all ${
                  plan.popular
                    ? 'bg-gradient-to-r from-gold to-gold-light text-primary-800 hover:shadow-lg hover:shadow-gold/30'
                    : 'bg-primary-50 dark:bg-primary-700 text-primary-700 dark:text-white hover:bg-primary-100 dark:hover:bg-primary-600'
                }`}
              >
                {plan.popular ? t('pricing.getStarted') : t('pricing.contactUs')}
              </a>
            </motion.div>
          ))}
        </div>

        {/* Guarantee */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <div className="inline-flex items-center gap-3 bg-white dark:bg-primary-800 rounded-full px-6 py-3 shadow-sm border border-gray-100 dark:border-gray-700">
            <Shield className="w-5 h-5 text-green-500" />
            <span className="text-sm text-gray-600 dark:text-gray-300">7-day money-back guarantee • No hidden fees</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ==================== GALLERY ====================
function Gallery() {
  const { t } = useLang();

  const images = [
    { src: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=600&h=400&fit=crop&q=80', alt: 'Classroom learning', span: 'md:col-span-2 md:row-span-2' },
    { src: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=300&fit=crop&q=80', alt: 'Computer lab', span: '' },
    { src: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=300&fit=crop&q=80', alt: 'Library', span: '' },
    { src: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400&h=300&fit=crop&q=80', alt: 'Group study', span: '' },
    { src: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=400&h=300&fit=crop&q=80', alt: 'Study materials', span: '' },
    { src: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=600&h=300&fit=crop&q=80', alt: 'Student studying', span: 'md:col-span-2' },
  ];

  return (
    <section id="gallery" className="py-20 lg:py-28 bg-white dark:bg-primary-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-gold font-semibold text-sm uppercase tracking-wider">{t('gallery.tag')}</span>
          <h2 className="font-heading text-3xl lg:text-4xl font-bold text-primary-800 dark:text-white mt-3 mb-4">
            {t('gallery.title1')} <span className="gradient-text">{t('gallery.title2')}</span>
          </h2>
          <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            {t('gallery.desc')}
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {images.map((img, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`rounded-2xl overflow-hidden group cursor-pointer ${img.span}`}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover min-h-[200px] transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-primary-900/0 group-hover:bg-primary-900/40 transition-all duration-300 flex items-center justify-center">
                <Play className="w-10 h-10 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ==================== TEAM ====================
function Team() {
  const { t } = useLang();

  const team = [
    {
      name: 'Abebe Kebede',
      role: 'Geez Language Director',
      bio: 'PhD in Ethiopian Studies with 15 years of teaching experience.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&q=80&crop=face',
    },
    {
      name: 'Tigist Haile',
      role: 'English Program Lead',
      bio: 'TESOL certified with expertise in conversational English methods.',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&h=300&fit=crop&q=80&crop=face',
    },
    {
      name: 'Dawit Mekonnen',
      role: 'IT Training Specialist',
      bio: 'Computer Science graduate with 8 years in digital literacy education.',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&q=80&crop=face',
    },
    {
      name: 'Meron Assefa',
      role: 'Student Coordinator',
      bio: 'Dedicated to creating a supportive and engaging learning environment.',
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&h=300&fit=crop&q=80&crop=face',
    },
  ];

  return (
    <section id="team" className="py-20 lg:py-28 bg-cream dark:bg-primary-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-gold font-semibold text-sm uppercase tracking-wider">{t('team.tag')}</span>
          <h2 className="font-heading text-3xl lg:text-4xl font-bold text-primary-800 dark:text-white mt-3 mb-4">
            {t('team.title1')} <span className="gradient-text">{t('team.title2')}</span>
          </h2>
          <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            {t('team.desc')}
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="card-hover bg-white dark:bg-primary-800 rounded-3xl overflow-hidden shadow-sm border border-gray-100 dark:border-gray-700 text-center"
            >
              <div className="relative overflow-hidden">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-64 object-cover transition-transform duration-500 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-900/60 to-transparent opacity-0 hover:opacity-100 transition-opacity"></div>
              </div>
              <div className="p-5">
                <h3 className="font-heading text-lg font-bold text-primary-800 dark:text-white">{member.name}</h3>
                <p className="text-gold text-sm font-medium mt-1">{member.role}</p>
                <p className="text-gray-500 dark:text-gray-400 text-sm mt-2">{member.bio}</p>
                <div className="flex justify-center gap-3 mt-4">
                  {['facebook', 'linkedin', 'twitter'].map((s) => (
                    <a key={s} href="#" className="w-8 h-8 bg-gray-100 dark:bg-primary-700 rounded-full flex items-center justify-center hover:bg-primary-500 hover:text-white transition-colors text-gray-500 dark:text-gray-400">
                      <i className={`fab fa-${s} text-xs`}></i>
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ==================== WHY CHOOSE US ====================
function WhyChooseUs() {
  const reasons = [
    { icon: Award, title: 'Qualified Instructors', description: 'Certified professionals with deep expertise.' },
    { icon: Users, title: 'Small Class Sizes', description: 'Personalized attention for every student.' },
    { icon: Clock, title: 'Flexible Scheduling', description: 'Morning, afternoon, and evening classes.' },
    { icon: GraduationCap, title: 'Certified Programs', description: 'Recognized certificates upon completion.' },
    { icon: Heart, title: 'Cultural Focus', description: 'Preserving heritage while embracing modernity.' },
    { icon: Zap, title: 'Modern Methods', description: 'Innovative techniques for best results.' },
  ];

  return (
    <section className="py-20 lg:py-28 bg-white dark:bg-primary-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-gold font-semibold text-sm uppercase tracking-wider">Why Choose Us</span>
          <h2 className="font-heading text-3xl lg:text-4xl font-bold text-primary-800 dark:text-white mt-3 mb-4">
            The <span className="gradient-text">Difference</span> We Make
          </h2>
          <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            We go beyond just teaching — we build bridges between cultures, generations, and possibilities.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, index) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-center p-8 rounded-2xl bg-cream dark:bg-primary-700 hover:bg-primary-50 dark:hover:bg-primary-600 transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
            >
              <div className="w-14 h-14 mx-auto mb-4 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl flex items-center justify-center shadow-lg shadow-primary-500/20">
                <reason.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="font-heading text-lg font-bold text-primary-800 dark:text-white mb-2">{reason.title}</h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">{reason.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ==================== TESTIMONIALS ====================
function Testimonials() {
  const { t } = useLang();

  const testimonials = [
    {
      name: 'Meron Tesfaye',
      role: 'Geez Student',
      text: 'The Geez course transformed my understanding of our heritage. The instructors are patient and knowledgeable. I can now read classical texts with confidence!',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&q=80&crop=face',
      rating: 5,
    },
    {
      name: 'Daniel Bekele',
      role: 'English Student',
      text: 'My English improved dramatically in just 3 months. The teachers make learning fun and practical. I feel confident speaking in professional settings now.',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&q=80&crop=face',
      rating: 5,
    },
    {
      name: 'Sara Alemu',
      role: 'Computer Skills Student',
      text: 'As someone who had never used a computer before, this course was life-changing. Now I use Word, Excel, and email daily at my new job.',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&q=80&crop=face',
      rating: 5,
    },
  ];

  return (
    <section id="testimonials" className="py-20 lg:py-28 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1920&h=800&fit=crop&q=80"
          alt=""
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary-900/97 to-primary-800/95"></div>
        <div className="absolute inset-0 pattern-bg opacity-10"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-gold font-semibold text-sm uppercase tracking-wider">{t('testimonials.tag')}</span>
          <h2 className="font-heading text-3xl lg:text-4xl font-bold text-white mt-3 mb-4">
            {t('testimonials.title1')} <span className="text-gold">{t('testimonials.title2')}</span>
          </h2>
          <p className="text-white/70 max-w-2xl mx-auto">
            {t('testimonials.desc')}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-all"
            >
              <Quote className="w-8 h-8 text-gold/50 mb-4" />
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-gold fill-gold" />
                ))}
              </div>
              <p className="text-white/90 mb-6 leading-relaxed">"{testimonial.text}"</p>
              <div className="flex items-center gap-3">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-gold/30"
                />
                <div>
                  <div className="text-white font-semibold text-sm">{testimonial.name}</div>
                  <div className="text-white/50 text-xs">{testimonial.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ==================== FAQ ====================
function FAQ() {
  const { t } = useLang();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      q: 'What age groups do you accept?',
      a: 'We welcome students of all ages, from 12 years old and above. We have specialized programs for teenagers, adults, and senior learners.',
    },
    {
      q: 'Do I need prior experience to enroll?',
      a: 'No prior experience is needed! Our courses range from absolute beginner to advanced levels. We\'ll assess your level during enrollment and place you in the right class.',
    },
    {
      q: 'What is the class schedule like?',
      a: 'We offer flexible scheduling with morning (8-12), afternoon (1-5), and evening (6-9) sessions, Monday through Saturday. Weekend-only options are also available.',
    },
    {
      q: 'Are certificates provided upon completion?',
      a: 'Yes! All Professional and Premium plan students receive recognized certificates. Basic plan students can upgrade to receive certification.',
    },
    {
      q: 'Can I switch courses mid-program?',
      a: 'Absolutely. We understand that interests evolve. You can switch courses at the beginning of any new month with no additional fees.',
    },
    {
      q: 'Do you offer online classes?',
      a: 'Yes, we offer both in-person and online learning options. Online classes use Zoom with interactive materials and recorded sessions for review.',
    },
  ];

  return (
    <section id="faq" className="py-20 lg:py-28 bg-white dark:bg-primary-800">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-gold font-semibold text-sm uppercase tracking-wider">{t('faq.tag')}</span>
          <h2 className="font-heading text-3xl lg:text-4xl font-bold text-primary-800 dark:text-white mt-3 mb-4">
            {t('faq.title1')} <span className="gradient-text">{t('faq.title2')}</span>
          </h2>
          <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            {t('faq.desc')}
          </p>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="bg-cream dark:bg-primary-700 rounded-2xl overflow-hidden border border-gray-100 dark:border-gray-600"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-6 text-left hover:bg-primary-50 dark:hover:bg-primary-600 transition-colors"
              >
                <span className="font-semibold text-primary-800 dark:text-white pr-4">{faq.q}</span>
                <ChevronDown className={`w-5 h-5 text-gold flex-shrink-0 transition-transform ${openIndex === index ? 'rotate-180' : ''}`} />
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-6 text-gray-600 dark:text-gray-300 leading-relaxed">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ==================== CONTACT ====================
function Contact() {
  const { t } = useLang();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    course: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setFormData({ name: '', email: '', phone: '', course: '', message: '' });
      setTimeout(() => setSubmitted(false), 4000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-cream dark:bg-primary-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-gold font-semibold text-sm uppercase tracking-wider">{t('contact.tag')}</span>
          <h2 className="font-heading text-3xl lg:text-4xl font-bold text-primary-800 dark:text-white mt-3 mb-4">
            {t('contact.title1')} <span className="gradient-text">{t('contact.title2')}</span>
          </h2>
          <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            {t('contact.desc')}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 space-y-6"
          >
            <div>
              <h3 className="font-heading text-2xl font-bold text-primary-800 dark:text-white mb-6">{t('contact.info')}</h3>
              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary-100 dark:bg-primary-700 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 text-primary-500" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-800 dark:text-white">{t('contact.phone')}</div>
                    <div className="text-gray-600 dark:text-gray-300">+251 912 345 678</div>
                    <div className="text-gray-600 dark:text-gray-300">+251 911 223 344</div>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary-100 dark:bg-primary-700 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 text-primary-500" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-800 dark:text-white">{t('contact.email')}</div>
                    <div className="text-gray-600 dark:text-gray-300">info@geezenglishbridge.com</div>
                    <div className="text-gray-600 dark:text-gray-300">enroll@geezenglishbridge.com</div>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary-100 dark:bg-primary-700 rounded-xl flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-primary-500" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-800 dark:text-white">{t('contact.location')}</div>
                    <div className="text-gray-600 dark:text-gray-300">Bole Road, Addis Ababa, Ethiopia</div>
                    <div className="text-gray-600 dark:text-gray-300">Near Edna Mall, 3rd Floor</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-primary-500 to-primary-700 rounded-2xl p-6 text-white">
              <h4 className="font-heading text-lg font-bold mb-3 flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                {t('contact.hours')}
              </h4>
              <div className="space-y-2 text-sm text-white/80">
                <div className="flex justify-between">
                  <span>Monday - Friday</span>
                  <span>8:00 AM - 8:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Saturday</span>
                  <span>9:00 AM - 5:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Sunday</span>
                  <span>Closed</span>
                </div>
              </div>
            </div>

            {/* Map */}
            <div className="rounded-2xl overflow-hidden h-48 border border-gray-200 dark:border-gray-700">
              <iframe
                src="https://www.openstreetmap.org/export/embed.html?bbox=38.74%2C8.98%2C38.80%2C9.02&layer=mapnik&marker=9.0054%2C38.7636"
                className="w-full h-full border-0"
                title="Location Map"
                loading="lazy"
              ></iframe>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-3"
          >
            <form onSubmit={handleSubmit} className="bg-white dark:bg-primary-800 rounded-2xl p-8 shadow-sm border border-gray-100 dark:border-gray-700">
              <AnimatePresence>
                {submitted && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="mb-6 bg-green-50 dark:bg-green-900/30 border border-green-200 dark:border-green-700 rounded-xl p-4 flex items-center gap-3"
                  >
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <span className="text-green-700 dark:text-green-300 text-sm font-medium">{t('contact.success')}</span>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="grid sm:grid-cols-2 gap-5 mb-5">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">{t('contact.name')}</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-600 bg-white dark:bg-primary-700 text-gray-800 dark:text-white transition-all"
                    placeholder={t('contact.namePh')}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">{t('contact.email')}</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-600 bg-white dark:bg-primary-700 text-gray-800 dark:text-white transition-all"
                    placeholder={t('contact.emailPh')}
                  />
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-5 mb-5">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">{t('contact.phone')}</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-600 bg-white dark:bg-primary-700 text-gray-800 dark:text-white transition-all"
                    placeholder={t('contact.phonePh')}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">{t('contact.course')}</label>
                  <select
                    required
                    value={formData.course}
                    onChange={(e) => setFormData({ ...formData, course: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-600 bg-white dark:bg-primary-700 text-gray-800 dark:text-white transition-all"
                  >
                    <option value="">{t('contact.selectCourse')}</option>
                    <option value="geez">Geez Language</option>
                    <option value="english">English Language</option>
                    <option value="computer">Computer Skills</option>
                    <option value="all">All Courses</option>
                  </select>
                </div>
              </div>
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">{t('contact.message')}</label>
                <textarea
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-600 bg-white dark:bg-primary-700 text-gray-800 dark:text-white transition-all resize-none"
                  placeholder={t('contact.messagePh')}
                ></textarea>
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-primary-500 to-primary-600 text-white py-4 rounded-xl font-semibold text-lg hover:shadow-lg hover:shadow-primary-500/30 transition-all flex items-center justify-center gap-2 disabled:opacity-70"
              >
                {loading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    {t('contact.send')}
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ==================== FOOTER ====================
function Footer() {
  const { t } = useLang();

  return (
    <footer className="bg-primary-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-gold rounded-lg flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-white" />
              </div>
              <span className="font-heading text-lg font-bold">Geez English</span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-4">
              {t('footer.desc')}
            </p>
            <div className="flex gap-3">
              {['facebook', 'twitter', 'instagram', 'youtube'].map((social) => (
                <a
                  key={social}
                  href={`https://${social}.com`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center hover:bg-gold/30 hover:text-gold transition-colors"
                >
                  <i className={`fab fa-${social} text-sm`}></i>
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-bold mb-4">{t('footer.quick')}</h4>
            <ul className="space-y-2">
              {[
                { name: t('nav.home'), href: '#home' },
                { name: t('nav.about'), href: '#about' },
                { name: t('nav.services'), href: '#services' },
                { name: t('nav.pricing'), href: '#pricing' },
                { name: t('nav.contact'), href: '#contact' },
              ].map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-white/60 text-sm hover:text-gold transition-colors">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Courses */}
          <div>
            <h4 className="font-heading font-bold mb-4">{t('footer.courses')}</h4>
            <ul className="space-y-2">
              {['Geez Script', 'Geez Literature', 'English Speaking', 'English Writing', 'Computer Basics', 'Microsoft Office'].map((course) => (
                <li key={course}>
                  <a href="#services" className="text-white/60 text-sm hover:text-gold transition-colors">
                    {course}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-heading font-bold mb-4">{t('footer.stay')}</h4>
            <p className="text-white/60 text-sm mb-4">{t('footer.subscribe')}</p>
            <div className="flex">
              <input
                type="email"
                placeholder={t('footer.emailPh')}
                className="flex-1 px-4 py-2.5 bg-white/10 border border-white/10 rounded-l-lg text-sm text-white placeholder-white/40 outline-none focus:border-gold min-w-0"
              />
              <button className="px-4 py-2.5 bg-gold text-primary-800 font-semibold text-sm rounded-r-lg hover:bg-gold-light transition-colors">
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-white/40 text-sm">
            © 2024 Geez English Digital Bridge. All rights reserved.
          </p>
          <p className="text-white/40 text-sm geez-text opacity-60">
            ትምህርት ለሁሉም • Education for All
          </p>
        </div>
      </div>
    </footer>
  );
}

// ==================== MAIN APP ====================
export default function App() {
  const [lang, setLang] = useState<Language>('en');

  const t = (key: string): string => {
    return translations[key]?.[lang] || key;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      <div className="min-h-screen">
        <Navbar />
        <Hero />
        <About />
        <Services />
        <WhyChooseUs />
        <Pricing />
        <Gallery />
        <Team />
        <Testimonials />
        <FAQ />
        <Contact />
        <Footer />
      </div>
    </LanguageContext.Provider>
  );
}
