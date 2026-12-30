import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  BookOpen,
  Globe,
  Monitor,
  Users,
  Award,
  Clock,
  ChevronRight,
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
} from 'lucide-react';

// Navigation Component
function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Why Us', href: '#why-us' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <a href="#home" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-gold rounded-lg flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-white" />
            </div>
            <div className={`font-heading text-lg font-bold ${scrolled ? 'text-primary-700' : 'text-white'}`}>
              Geez English <span className="text-gold">Digital Bridge</span>
            </div>
          </a>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-gold ${
                  scrolled ? 'text-gray-700' : 'text-white/90'
                }`}
              >
                {link.name}
              </a>
            ))}
            <a
              href="#contact"
              className="bg-gradient-to-r from-primary-500 to-primary-600 text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:shadow-lg hover:shadow-primary-500/30 transition-all"
            >
              Enroll Now
            </a>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`lg:hidden p-2 rounded-lg ${scrolled ? 'text-gray-700' : 'text-white'}`}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:hidden bg-white shadow-xl border-t"
        >
          <div className="px-4 py-4 space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block text-gray-700 font-medium py-2 hover:text-primary-500 transition-colors"
              >
                {link.name}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setIsOpen(false)}
              className="block bg-primary-500 text-white text-center px-5 py-3 rounded-full font-semibold mt-4"
            >
              Enroll Now
            </a>
          </div>
        </motion.div>
      )}
    </nav>
  );
}

// Hero Section
function Hero() {
  return (
    <section id="home" className="hero-gradient relative min-h-screen flex items-center overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 pattern-bg opacity-30"></div>
      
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
              <span className="text-white/90 text-sm font-medium">Empowering Through Education</span>
            </div>
            
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              Bridging <span className="text-gold">Languages</span> &{' '}
              <span className="text-gold">Technology</span>
            </h1>
            
            <p className="text-lg text-white/80 mb-4 max-w-xl leading-relaxed">
              Master the ancient Geez script, excel in English, and build essential computer skills — all in one place.
            </p>

            <p className="geez-text text-gold-light mb-8 opacity-90">
              ጌዝ • English • Digital Skills
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#services"
                className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-gold to-gold-light text-primary-800 px-8 py-4 rounded-full font-bold text-lg hover:shadow-xl hover:shadow-gold/30 transition-all"
              >
                Explore Courses
                <ArrowRight className="w-5 h-5" />
              </a>
              <a
                href="#about"
                className="inline-flex items-center justify-center gap-2 border-2 border-white/30 text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white/10 transition-all"
              >
                Learn More
              </a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mt-12 pt-8 border-t border-white/10">
              {[
                { number: '500+', label: 'Students' },
                { number: '15+', label: 'Courses' },
                { number: '98%', label: 'Satisfaction' },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="text-2xl lg:text-3xl font-bold text-gold">{stat.number}</div>
                  <div className="text-white/60 text-sm">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Hero Visual */}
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

// About Section
function About() {
  return (
    <section id="about" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative">
              <div className="bg-gradient-to-br from-primary-50 to-primary-100 rounded-3xl p-8 lg:p-12">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white rounded-2xl p-6 shadow-lg">
                    <BookOpen className="w-8 h-8 text-primary-500 mb-3" />
                    <div className="font-heading text-2xl font-bold text-primary-700">ጌዝ</div>
                    <div className="text-gray-500 text-sm mt-1">Ancient Script</div>
                  </div>
                  <div className="bg-white rounded-2xl p-6 shadow-lg mt-8">
                    <Globe className="w-8 h-8 text-gold mb-3" />
                    <div className="font-heading text-2xl font-bold text-primary-700">English</div>
                    <div className="text-gray-500 text-sm mt-1">Global Language</div>
                  </div>
                  <div className="bg-white rounded-2xl p-6 shadow-lg">
                    <Monitor className="w-8 h-8 text-green-500 mb-3" />
                    <div className="font-heading text-2xl font-bold text-primary-700">Digital</div>
                    <div className="text-gray-500 text-sm mt-1">Tech Skills</div>
                  </div>
                  <div className="bg-white rounded-2xl p-6 shadow-lg mt-8">
                    <Heart className="w-8 h-8 text-red-400 mb-3" />
                    <div className="font-heading text-2xl font-bold text-primary-700">Passion</div>
                    <div className="text-gray-500 text-sm mt-1">For Teaching</div>
                  </div>
                </div>
              </div>
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-gold/20 rounded-full blur-xl"></div>
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-primary-200/50 rounded-full blur-xl"></div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-gold font-semibold text-sm uppercase tracking-wider">About Us</span>
            <h2 className="font-heading text-3xl lg:text-4xl font-bold text-primary-800 mt-3 mb-6">
              Empowering Communities Through <span className="gradient-text">Education</span>
            </h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              Geez English Digital Bridge is dedicated to preserving cultural heritage while preparing students for the modern world. We believe that mastering both ancient wisdom and contemporary skills creates well-rounded individuals ready to excel.
            </p>
            <p className="text-gray-600 leading-relaxed mb-8">
              Our expert instructors combine traditional teaching methods with modern technology to deliver an engaging, effective learning experience for students of all ages and backgrounds.
            </p>
            <div className="space-y-4">
              {[
                'Expert instructors with years of experience',
                'Flexible schedules for working professionals',
                'Small class sizes for personalized attention',
                'Modern facilities with up-to-date equipment',
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                  <span className="text-gray-700">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// Services Section
function Services() {
  const services = [
    {
      icon: BookOpen,
      title: 'Geez Language',
      subtitle: 'ጌዝ ቋንቋ',
      description:
        'Learn the ancient Geez script and its rich literary tradition. From basic alphabet to reading classical texts, our courses cover all levels.',
      features: ['Geez Alphabet (ፊደል)', 'Reading & Writing', 'Classical Texts', 'Liturgical Studies'],
      color: 'from-amber-500 to-orange-600',
      bgColor: 'bg-amber-50',
    },
    {
      icon: Globe,
      title: 'English Language',
      subtitle: 'English Skills',
      description:
        'Develop fluency in English for academic, professional, or personal growth. Our courses range from beginner to advanced levels.',
      features: ['Grammar & Vocabulary', 'Speaking & Listening', 'Reading & Writing', 'Exam Preparation'],
      color: 'from-blue-500 to-indigo-600',
      bgColor: 'bg-blue-50',
    },
    {
      icon: Monitor,
      title: 'Computer Skills',
      subtitle: 'Digital Literacy',
      description:
        'Build essential computer skills for the modern workplace. From basic operations to productivity software, we cover it all.',
      features: ['Basic Computer Use', 'Microsoft Office', 'Internet & Email', 'Digital Communication'],
      color: 'from-green-500 to-emerald-600',
      bgColor: 'bg-green-50',
    },
  ];

  return (
    <section id="services" className="py-20 lg:py-28 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-gold font-semibold text-sm uppercase tracking-wider">Our Services</span>
          <h2 className="font-heading text-3xl lg:text-4xl font-bold text-primary-800 mt-3 mb-4">
            What We <span className="gradient-text">Offer</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Comprehensive training programs designed to bridge the gap between traditional knowledge and modern skills.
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
              className="card-hover bg-white rounded-3xl p-8 shadow-sm border border-gray-100"
            >
              <div className={`w-16 h-16 bg-gradient-to-br ${service.color} rounded-2xl flex items-center justify-center mb-6`}>
                <service.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-heading text-xl font-bold text-primary-800 mb-1">{service.title}</h3>
              <p className="text-gold text-sm font-medium mb-4">{service.subtitle}</p>
              <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>
              <ul className="space-y-3">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-sm text-gray-700">
                    <ChevronRight className="w-4 h-4 text-gold flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 mt-6 text-primary-500 font-semibold text-sm hover:text-primary-700 transition-colors"
              >
                Learn More <ArrowRight className="w-4 h-4" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Why Choose Us Section
function WhyChooseUs() {
  const reasons = [
    {
      icon: Award,
      title: 'Qualified Instructors',
      description: 'Our teachers are certified professionals with deep expertise in their fields.',
    },
    {
      icon: Users,
      title: 'Small Class Sizes',
      description: 'Personalized attention ensures every student gets the support they need to succeed.',
    },
    {
      icon: Clock,
      title: 'Flexible Scheduling',
      description: 'Morning, afternoon, and evening classes to fit your busy lifestyle.',
    },
    {
      icon: GraduationCap,
      title: 'Certified Programs',
      description: 'Receive recognized certificates upon completion of each course level.',
    },
    {
      icon: Heart,
      title: 'Cultural Focus',
      description: 'We celebrate and preserve Ethiopian heritage while embracing modern education.',
    },
    {
      icon: Sparkles,
      title: 'Modern Methods',
      description: 'Combining traditional wisdom with innovative teaching techniques for best results.',
    },
  ];

  return (
    <section id="why-us" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-gold font-semibold text-sm uppercase tracking-wider">Why Choose Us</span>
          <h2 className="font-heading text-3xl lg:text-4xl font-bold text-primary-800 mt-3 mb-4">
            The <span className="gradient-text">Difference</span> We Make
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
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
              className="text-center p-6 rounded-2xl hover:bg-primary-50 transition-colors"
            >
              <div className="w-14 h-14 mx-auto mb-4 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl flex items-center justify-center">
                <reason.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="font-heading text-lg font-bold text-primary-800 mb-2">{reason.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{reason.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Testimonials Section
function Testimonials() {
  const testimonials = [
    {
      name: 'Meron Tesfaye',
      role: 'Geez Student',
      text: 'The Geez course transformed my understanding of our heritage. The instructors are patient and knowledgeable. I can now read classical texts with confidence!',
      rating: 5,
    },
    {
      name: 'Daniel Bekele',
      role: 'English Student',
      text: 'My English improved dramatically in just 3 months. The teachers make learning fun and practical. I feel confident speaking in professional settings now.',
      rating: 5,
    },
    {
      name: 'Sara Alemu',
      role: 'Computer Skills Student',
      text: 'As someone who had never used a computer before, this course was life-changing. Now I use Word, Excel, and email daily at my new job.',
      rating: 5,
    },
  ];

  return (
    <section id="testimonials" className="py-20 lg:py-28 bg-gradient-to-b from-primary-800 to-primary-900 relative overflow-hidden">
      <div className="absolute inset-0 pattern-bg opacity-10"></div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-gold font-semibold text-sm uppercase tracking-wider">Testimonials</span>
          <h2 className="font-heading text-3xl lg:text-4xl font-bold text-white mt-3 mb-4">
            What Our <span className="text-gold">Students</span> Say
          </h2>
          <p className="text-white/70 max-w-2xl mx-auto">
            Real stories from real students who transformed their lives through our programs.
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
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8"
            >
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-gold fill-gold" />
                ))}
              </div>
              <p className="text-white/90 mb-6 leading-relaxed italic">"{testimonial.text}"</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-gold to-gold-light rounded-full flex items-center justify-center text-primary-800 font-bold text-sm">
                  {testimonial.name.charAt(0)}
                </div>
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

// Contact Section
function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    course: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for your interest! We will contact you soon.');
    setFormData({ name: '', email: '', phone: '', course: '', message: '' });
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-gold font-semibold text-sm uppercase tracking-wider">Get In Touch</span>
          <h2 className="font-heading text-3xl lg:text-4xl font-bold text-primary-800 mt-3 mb-4">
            Start Your <span className="gradient-text">Journey</span> Today
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Ready to learn? Contact us to enroll or ask any questions. We're here to help you succeed.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 space-y-8"
          >
            <div>
              <h3 className="font-heading text-2xl font-bold text-primary-800 mb-6">Contact Information</h3>
              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 text-primary-500" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-800">Phone</div>
                    <div className="text-gray-600">+251 912 345 678</div>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 text-primary-500" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-800">Email</div>
                    <div className="text-gray-600">info@geezenglishbridge.com</div>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-primary-500" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-800">Location</div>
                    <div className="text-gray-600">Addis Ababa, Ethiopia</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-primary-500 to-primary-700 rounded-2xl p-6 text-white">
              <h4 className="font-heading text-lg font-bold mb-2">Office Hours</h4>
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
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-3"
          >
            <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
              <div className="grid sm:grid-cols-2 gap-5 mb-5">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none transition-all"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none transition-all"
                    placeholder="your@email.com"
                  />
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-5 mb-5">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none transition-all"
                    placeholder="+251 ..."
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Course Interest</label>
                  <select
                    value={formData.course}
                    onChange={(e) => setFormData({ ...formData, course: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none transition-all"
                  >
                    <option value="">Select a course</option>
                    <option value="geez">Geez Language</option>
                    <option value="english">English Language</option>
                    <option value="computer">Computer Skills</option>
                    <option value="all">All Courses</option>
                  </select>
                </div>
              </div>
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                <textarea
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none transition-all resize-none"
                  placeholder="Tell us about your learning goals..."
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-primary-500 to-primary-600 text-white py-4 rounded-xl font-semibold text-lg hover:shadow-lg hover:shadow-primary-500/30 transition-all"
              >
                Send Message
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// Footer
function Footer() {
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
              Bridging languages and technology to empower communities through quality education.
            </p>
            <div className="flex gap-3">
              {['facebook', 'twitter', 'instagram', 'youtube'].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center hover:bg-gold/30 transition-colors"
                >
                  <i className={`fab fa-${social} text-sm`}></i>
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {['Home', 'About', 'Services', 'Testimonials', 'Contact'].map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase()}`} className="text-white/60 text-sm hover:text-gold transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Courses */}
          <div>
            <h4 className="font-heading font-bold mb-4">Courses</h4>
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
            <h4 className="font-heading font-bold mb-4">Stay Updated</h4>
            <p className="text-white/60 text-sm mb-4">Subscribe for course updates and learning tips.</p>
            <div className="flex">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-4 py-2.5 bg-white/10 border border-white/10 rounded-l-lg text-sm text-white placeholder-white/40 outline-none focus:border-gold"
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
            ትምህርት ለሁሉም
          </p>
        </div>
      </div>
    </footer>
  );
}

// Main App
export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <WhyChooseUs />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  );
}
