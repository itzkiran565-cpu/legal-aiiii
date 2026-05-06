import { motion, useScroll, useTransform } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useRef, useState } from 'react';
import {
  Shield, Zap, Globe, Scale, FileText, MessageSquare,
  Star, ArrowRight, ChevronDown, Users, CheckCircle, Sparkles
} from 'lucide-react';
import { useTranslation } from '../context/TranslationContext';

const features = [
  { icon: FileText, title: 'Smart Document Analysis', desc: 'Upload any legal document — PDF or image. Our AI extracts, simplifies, and explains every clause in plain language.', color: 'from-mint-500 to-mint-700' },
  { icon: MessageSquare, title: 'AI Legal Chat', desc: 'Ask any legal question in English, Hindi, or Telugu. Get accurate, jurisdiction-aware answers powered by GPT-4.', color: 'from-emerald-500 to-emerald-700' },
  { icon: Globe, title: '10+ Regional Languages', desc: 'Access legal help in your native language — Hindi, Telugu, Tamil, Bengali, Kannada and more.', color: 'from-teal-500 to-teal-700' },
  { icon: Scale, title: 'Verified Lawyer Network', desc: 'Connect with 500+ verified lawyers by specialization, location, and rating. Book consultations instantly.', color: 'from-green-500 to-green-700' },
  { icon: Zap, title: 'Instant AI Explanations', desc: 'Zero legal jargon. Get risk assessments, key clause highlights, and actionable next steps in seconds.', color: 'from-cyan-500 to-cyan-700' },
  { icon: Shield, title: 'Completely Secure', desc: 'End-to-end encrypted document processing. Your legal documents never leave our secure servers.', color: 'from-blue-500 to-blue-700' },
];

const stats = [
  { value: '50K+', label: 'Documents Analyzed' },
  { value: '500+', label: 'Verified Lawyers' },
  { value: '10+', label: 'Languages Supported' },
  { value: '4.9★', label: 'User Rating' },
];

const testimonials = [
  { name: 'Ravi Shankar', role: 'Small Business Owner', text: 'LEGAL AI helped me understand my vendor contract in Telugu. Saved me from a hidden penalty clause!', avatar: 'RS', stars: 5 },
  { name: 'Priya Nair', role: 'Homeowner, Kochi', text: 'The document analysis caught a problem in my property deed that my agent missed. Absolutely invaluable!', avatar: 'PN', stars: 5 },
  { name: 'Mohammed Irfan', role: 'Freelancer, Hyderabad', text: 'Got instant guidance on my employment dispute in Hindi. Felt like having a lawyer in my pocket.', avatar: 'MI', stars: 5 },
];

const FloatingBlob = ({ className }: { className: string }) => (
  <motion.div
    className={`absolute rounded-full blur-3xl opacity-30 ${className}`}
    animate={{ scale: [1, 1.2, 1], x: [0, 30, 0], y: [0, -20, 0] }}
    transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
  />
);

const containerVariants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1 } },
};
const itemVariants: any = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function Landing() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef });
  const y = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const [hoveredFeature, setHoveredFeature] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-offwhite-100 overflow-x-hidden">
      {/* Background blobs */}
      <FloatingBlob className="w-[600px] h-[600px] bg-mint-200 top-[-200px] left-[-200px]" />
      <FloatingBlob className="w-[400px] h-[400px] bg-emerald-200 top-[200px] right-[-100px]" />
      <FloatingBlob className="w-[300px] h-[300px] bg-sky-200 bottom-[100px] left-[30%]" />

      {/* Navbar */}
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="sticky top-0 z-50 flex items-center justify-between px-6 md:px-12 py-4 bg-offwhite-100/90 backdrop-blur-xl border-b border-slate-200"
      >
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-mint-600 to-emerald-500 flex items-center justify-center">
            <Shield size={18} className="text-white" />
          </div>
          <span className="font-serif font-bold text-xl text-slate-900">LEGAL AI</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm text-slate-600">
          <a href="#features" className="hover:text-slate-900 transition-colors">{t('Features')}</a>
          <a href="#testimonials" className="hover:text-slate-900 transition-colors">{t('Testimonials')}</a>
          <a href="#stats" className="hover:text-slate-900 transition-colors">{t('Stats')}</a>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={() => navigate('/auth')} className="btn-ghost text-sm text-slate-600">{t('Sign In')}</button>
          <motion.button
            onClick={() => navigate('/auth')}
            className="btn-primary text-sm py-2 px-4 shadow-sm"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            {t('Get Started')}
          </motion.button>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section ref={heroRef} className="relative min-h-screen flex flex-col items-center justify-center px-6 text-center overflow-hidden">
        <motion.div style={{ y, opacity }} className="relative z-10 max-w-5xl mx-auto">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-mint-200 bg-mint-50 text-mint-700 text-sm font-medium mb-8"
          >
            <Sparkles size={14} />
            <span>{t('AI-Powered Legal Assistance')}</span>
            <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-5xl md:text-7xl font-serif text-slate-900 leading-tight mb-6"
          >
            {t('Legal Help in Your Language at Your Fingertips')}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-xl text-slate-600 max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            {t('Your trusted AI-powered legal companion for Indian law')}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <motion.button
              id="hero-cta-start"
              onClick={() => navigate('/dashboard')}
              className="btn-primary flex items-center gap-2 text-base px-8 py-4 shadow-sm shadow-mint-500/20"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              {t('Get Started')}
              <ArrowRight size={18} />
            </motion.button>
            <motion.button
              onClick={() => navigate('/auth')}
              className="btn-secondary text-base px-8 py-4"
              whileHover={{ scale: 1.03 }}
            >
              {t('Sign In')}
            </motion.button>
          </motion.div>

          {/* Trust indicators */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
            className="flex items-center justify-center gap-6 mt-10 text-sm text-slate-500"
          >
            <span className="flex items-center gap-1.5"><CheckCircle size={14} className="text-emerald-500" /> {t('No credit card')}</span>
            <span className="flex items-center gap-1.5"><CheckCircle size={14} className="text-emerald-500" /> {t('100% Secure')}</span>
            <span className="flex items-center gap-1.5"><CheckCircle size={14} className="text-emerald-500" /> {t('Indian jurisdiction')}</span>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-slate-400"
        >
          <ChevronDown size={24} />
        </motion.div>

        {/* Hero visual */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-4xl px-6 pointer-events-none"
        >
          <div className="h-32 bg-gradient-to-t from-offwhite-100 to-transparent" />
        </motion.div>
      </section>

      {/* Stats Section */}
      <section id="stats" className="py-20 px-6">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              className="glass-card p-6 text-center shadow-sm"
              whileHover={{ y: -4 }}
            >
              <div className="text-4xl font-serif font-black text-slate-900 mb-1">{stat.value}</div>
              <div className="text-slate-500 text-sm">{t(stat.label)}</div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="text-mint-600 text-sm font-semibold uppercase tracking-widest mb-3">{t('Features')}</div>
            <h2 className="section-heading mb-4">{t('Everything You Need for Legal Help')}</h2>
            <p className="text-slate-600 max-w-xl mx-auto">{t('Legal assistance that was once only for the privileged, now accessible to every Indian citizen.')}</p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {features.map((f, i) => {
              const Icon = f.icon;
              return (
                <motion.div
                  key={i}
                  variants={itemVariants}
                  className="glass-card p-6 cursor-pointer group shadow-sm bg-white"
                  onHoverStart={() => setHoveredFeature(i)}
                  onHoverEnd={() => setHoveredFeature(null)}
                  whileHover={{ y: -6 }}
                >
                  <motion.div
                    className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${f.color} flex items-center justify-center mb-4 shadow-sm`}
                    animate={{ rotate: hoveredFeature === i ? [0, -10, 10, 0] : 0 }}
                    transition={{ duration: 0.4 }}
                  >
                    <Icon size={22} className="text-white" />
                  </motion.div>
                  <h3 className="font-serif font-semibold text-lg text-slate-900 mb-2">{t(f.title)}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{t(f.desc)}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="text-emerald-500 text-sm font-semibold uppercase tracking-widest mb-3">{t('Testimonials')}</div>
            <h2 className="section-heading text-slate-900 mb-4">{t('Trusted by Indians Across the Country')}</h2>
          </motion.div>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-6"
          >
            {testimonials.map((testimonial, i) => (
              <motion.div
                key={i}
                variants={itemVariants}
                className="glass-card p-6 shadow-sm"
                whileHover={{ y: -4 }}
              >
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonial.stars }).map((_, j) => (
                    <Star key={j} size={14} fill="#f59e0b" className="star-fill" />
                  ))}
                </div>
                <p className="text-slate-700 text-sm leading-relaxed mb-4">"{t(testimonial.text)}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-mint-100 flex items-center justify-center text-xs font-bold text-mint-700">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-slate-900">{t(testimonial.name)}</div>
                    <div className="text-xs text-slate-500">{t(testimonial.role)}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20 px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto"
        >
          <div className="bg-mint-50 border border-mint-100 rounded-3xl p-12 text-center shadow-sm">
            <h2 className="text-4xl font-serif font-black text-slate-900 mb-4">{t('Start for Free Today')}</h2>
            <p className="text-slate-600 mb-8 max-w-lg mx-auto">{t('No credit card. No lawyer needed. Just upload your document and get answers in seconds.')}</p>
            <motion.button
              onClick={() => navigate('/dashboard')}
              className="btn-primary inline-flex items-center gap-2 text-base px-10 py-4 shadow-sm"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              <Users size={18} />
              {t('Get Free Access Now')}
              <ArrowRight size={18} />
            </motion.button>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 px-6 py-8 text-center text-slate-500 text-sm">
        <div className="flex items-center justify-center gap-2 mb-2">
          <Shield size={14} className="text-mint-600" />
          <span className="font-serif font-semibold text-slate-400">LEGAL AI</span>
        </div>
        <p>{t('© 2026 LEGAL AI India. Legal information provided for educational purposes. Always consult a qualified advocate.')}</p>
      </footer>
    </div>
  );
}
