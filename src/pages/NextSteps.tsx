import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import Topbar from '../components/Layout/Topbar';
import { useTranslation } from '../context/TranslationContext';
import { useAppStore } from '../store/useAppStore';

/* ─── Types ─────────────────────────────────────────────────── */
interface Step {
  id: string;
  icon: string;
  badge: string;
  badgeColor: string;
  title: string;
  description: string;
  detail: string;
  cta: string;
  route: string;
  priority: 'high' | 'medium' | 'low';
  estimatedTime: string;
  tags: string[];
}

/* ─── Data ───────────────────────────────────────────────────── */
const ALL_STEPS: Step[] = [
  {
    id: 'upload-doc',
    icon: '📄',
    badge: 'Recommended',
    badgeColor: 'badge-success',
    title: 'Upload Your Legal Document',
    description: 'Get AI-powered analysis of any contract, notice, or agreement within seconds.',
    detail:
      'Our OCR + AI pipeline reads your PDF or image, flags risky clauses, translates legal jargon, and gives you a plain-language summary. Supports Indian contracts, notices, FIRs, rental agreements, and more.',
    cta: 'Upload Now',
    route: '/documents',
    priority: 'high',
    estimatedTime: '2 min',
    tags: ['Documents', 'AI Analysis', 'OCR'],
  },
  {
    id: 'ai-chat',
    icon: '🤖',
    badge: 'Quick Win',
    badgeColor: 'badge-info',
    title: 'Ask the AI Legal Assistant',
    description: 'Describe your situation in plain language and get instant legal guidance.',
    detail:
      'The assistant can explain legal terms, help draft demand letters or complaints, suggest clauses for contracts, and walk you through standard legal procedures—all in your preferred language.',
    cta: 'Start Chat',
    route: '/chat',
    priority: 'high',
    estimatedTime: '1 min',
    tags: ['AI Chat', 'Drafting', 'Guidance'],
  },
  {
    id: 'find-lawyer',
    icon: '⚖️',
    badge: 'Expert Help',
    badgeColor: 'badge-purple',
    title: 'Connect with a Verified Lawyer',
    description: 'Browse lawyers filtered by specialisation, language, and rating.',
    detail:
      'Filter by practice area (Criminal, Civil, Family, Property, Consumer), preferred language, experience level, and proximity. View profiles, read reviews, and send a consultation request directly.',
    cta: 'Find Lawyers',
    route: '/lawyers',
    priority: 'medium',
    estimatedTime: '5 min',
    tags: ['Lawyers', 'Consultation', 'Verified'],
  },
  {
    id: 'document-summary',
    icon: '📋',
    badge: 'Insight',
    badgeColor: 'badge-warning',
    title: 'Review AI Document Summary',
    description: 'Get a structured breakdown of your uploaded documents with risk flags.',
    detail:
      'After uploading, visit the Documents section to see clause-by-clause analysis, highlighted risk areas, important dates & deadlines extracted from your document, and recommended next actions.',
    cta: 'View Documents',
    route: '/documents',
    priority: 'medium',
    estimatedTime: '3 min',
    tags: ['Summary', 'Risk Flags', 'Deadlines'],
  },
  {
    id: 'complete-profile',
    icon: '👤',
    badge: 'Setup',
    badgeColor: 'badge-info',
    title: 'Complete Your Profile',
    description: 'Add your details so lawyers can understand your case context better.',
    detail:
      'A complete profile helps AI tailor its responses to your jurisdiction, preferred language, and case history. Lawyers also rely on this when reviewing consultation requests.',
    cta: 'Edit Profile',
    route: '/profile',
    priority: 'low',
    estimatedTime: '3 min',
    tags: ['Profile', 'Setup', 'Personalisation'],
  },
  {
    id: 'draft-letter',
    icon: '✉️',
    badge: 'Action Item',
    badgeColor: 'badge-warning',
    title: 'Draft a Legal Notice or Letter',
    description: 'Use AI to write a formal legal notice, complaint, or demand letter.',
    detail:
      'Tell the AI chatbot what you need—a rent recovery notice, consumer complaint, or cease-and-desist—and it will generate a formatted, legally sound draft you can download or share with your lawyer.',
    cta: 'Draft with AI',
    route: '/chat',
    priority: 'medium',
    estimatedTime: '5 min',
    tags: ['Drafting', 'Notice', 'Letter'],
  },
  {
    id: 'know-your-rights',
    icon: '🛡️',
    badge: 'Education',
    badgeColor: 'badge-success',
    title: 'Know Your Legal Rights',
    description: 'Learn what rights apply to your situation before taking action.',
    detail:
      'Ask the AI about consumer rights under the Consumer Protection Act 2019, tenant rights, employee rights, or fundamental rights. Get plain-language explanations with relevant sections and case references.',
    cta: 'Ask AI Now',
    route: '/chat',
    priority: 'low',
    estimatedTime: '2 min',
    tags: ['Rights', 'Education', 'Laws'],
  },
  {
    id: 'set-api-key',
    icon: '🔑',
    badge: 'Setup',
    badgeColor: 'badge-info',
    title: 'Configure Your AI API Key',
    description: 'Add your OpenRouter API key to unlock full AI chat capabilities.',
    detail:
      'Without an API key, the AI chat uses limited demo responses. Adding a free OpenRouter key unlocks full AI-powered conversations, document Q&A, and smart drafting features.',
    cta: 'Go to Settings',
    route: '/settings',
    priority: 'low',
    estimatedTime: '2 min',
    tags: ['Settings', 'API', 'Configuration'],
  },
];

const PRIORITY_ORDER: Record<string, number> = { high: 0, medium: 1, low: 2 };

const FILTERS = ['All', 'High Priority', 'Documents', 'AI Chat', 'Lawyers', 'Setup'] as const;
type Filter = typeof FILTERS[number];

/* ─── Framer variants ────────────────────────────────────────── */
const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.07 } },
};
const item: any = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.38, ease: 'easeOut' } },
};

/* ─── Step Card ──────────────────────────────────────────────── */
function StepCard({ step, index }: { step: Step; index: number }) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [expanded, setExpanded] = useState(false);

  const priorityRing =
    step.priority === 'high'
      ? 'ring-1 ring-emerald-200'
      : step.priority === 'medium'
      ? 'ring-1 ring-amber-200'
      : 'ring-1 ring-slate-200';

  return (
    <motion.div
      variants={item}
      className={`glass-card p-0 overflow-hidden cursor-pointer group ${priorityRing} hover:shadow-md hover:-translate-y-0.5 transition-all duration-300`}
      onClick={() => setExpanded((v) => !v)}
      layout
    >
      {/* Top accent bar for high priority */}
      {step.priority === 'high' && (
        <div className="h-1 w-full bg-gradient-to-r from-emerald-400 to-mint-500" />
      )}
      {step.priority === 'medium' && (
        <div className="h-1 w-full bg-gradient-to-r from-amber-300 to-orange-400" />
      )}

      <div className="p-6">
        {/* Header row */}
        <div className="flex items-start gap-4">
          {/* Step number + icon */}
          <div className="shrink-0 flex flex-col items-center gap-1">
            <div className="w-12 h-12 rounded-2xl bg-offwhite-100 border border-slate-100 flex items-center justify-center text-2xl shadow-sm group-hover:scale-105 transition-transform duration-200">
              {step.icon}
            </div>
            <span className="text-[10px] font-bold text-slate-400">#{index + 1}</span>
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-1.5">
              <span className={`${step.badgeColor} font-semibold text-[10px] uppercase tracking-widest`}>
                {t(step.badge)}
              </span>
              <span className="text-[10px] text-slate-400 border border-slate-100 rounded-full px-2 py-0.5">
                ⏱ {step.estimatedTime}
              </span>
            </div>
            <h3 className="text-base font-bold text-slate-900 leading-snug mb-1">
              {t(step.title)}
            </h3>
            <p className="text-sm text-slate-500 leading-relaxed">{t(step.description)}</p>
          </div>

          {/* Expand chevron */}
          <div
            className={`shrink-0 w-7 h-7 rounded-full border border-slate-100 bg-offwhite-100 flex items-center justify-center transition-transform duration-300 text-slate-400 text-xs ${
              expanded ? 'rotate-180' : ''
            }`}
          >
            ▾
          </div>
        </div>

        {/* Tags */}
        <div className="mt-3 flex flex-wrap gap-1.5 pl-16">
          {step.tags.map((tag) => (
            <span
              key={tag}
              className="text-[10px] font-medium text-slate-500 bg-slate-50 border border-slate-100 rounded-full px-2.5 py-0.5"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Expanded detail */}
        <AnimatePresence>
          {expanded && (
            <motion.div
              key="detail"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.28 }}
              className="overflow-hidden"
            >
              <div className="mt-4 pl-16 border-t border-slate-100 pt-4">
                <p className="text-sm text-slate-600 leading-relaxed mb-4">{t(step.detail)}</p>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate(step.route);
                  }}
                  className="btn-primary text-sm px-5 py-2.5 inline-flex items-center gap-2"
                >
                  {t(step.cta)}
                  <span className="text-xs opacity-80">→</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

/* ─── Progress Bar ───────────────────────────────────────────── */
function ProgressSection() {
  const { t } = useTranslation();
  const highCount = ALL_STEPS.filter((s) => s.priority === 'high').length;

  return (
    <div className="glass-card p-6 mb-8">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900">{t('Your Legal Journey')}</h2>
          <p className="text-sm text-slate-500 mt-0.5">{t('Complete high-priority steps to protect your rights')}</p>
        </div>
        <div className="text-right">
          <div className="text-3xl font-bold text-slate-900">0/{highCount}</div>
          <div className="text-xs text-slate-400">{t('Steps done')}</div>
        </div>
      </div>
      {/* Journey track */}
      <div className="flex items-center gap-1 mt-2">
        {ALL_STEPS.sort((a, b) => PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority]).map(
          (step, _) => (
            <div
              key={step.id}
              className={`flex-1 h-2 rounded-full ${
                step.priority === 'high'
                  ? 'bg-slate-200'
                  : step.priority === 'medium'
                  ? 'bg-slate-100'
                  : 'bg-slate-50'
              }`}
              title={step.title}
            />
          )
        )}
      </div>
      <div className="flex items-center gap-4 mt-3 text-xs text-slate-400">
        <span className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block" />
          {t('High Priority')}
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-amber-400 inline-block" />
          {t('Medium Priority')}
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-slate-300 inline-block" />
          {t('Low Priority')}
        </span>
      </div>
    </div>
  );
}

/* ─── Quick Action Chips ─────────────────────────────────────── */
function QuickActions() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const quick = [
    { label: 'Chat with AI', icon: '🤖', route: '/chat' },
    { label: 'Upload Doc', icon: '📄', route: '/documents' },
    { label: 'Find Lawyer', icon: '⚖️', route: '/lawyers' },
    { label: 'My Profile', icon: '👤', route: '/profile' },
    { label: 'Settings', icon: '⚙️', route: '/settings' },
  ];

  return (
    <div className="glass-card p-5 mb-8">
      <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-3">{t('Quick Actions')}</p>
      <div className="flex flex-wrap gap-2">
        {quick.map((q) => (
          <button
            key={q.label}
            onClick={() => navigate(q.route)}
            className="btn-secondary text-sm px-4 py-2 inline-flex items-center gap-1.5 rounded-full"
          >
            <span>{q.icon}</span>
            {t(q.label)}
          </button>
        ))}
      </div>
    </div>
  );
}

/* ─── Main Page ──────────────────────────────────────────────── */
export default function NextSteps() {
  const { t } = useTranslation();
  const user = useAppStore((s) => s.user);
  const [activeFilter, setActiveFilter] = useState<Filter>('All');

  const filtered = ALL_STEPS.filter((step) => {
    if (activeFilter === 'All') return true;
    if (activeFilter === 'High Priority') return step.priority === 'high';
    return step.tags.some((tag) =>
      tag.toLowerCase().includes(activeFilter.toLowerCase()) ||
      activeFilter.toLowerCase().includes(tag.toLowerCase())
    );
  }).sort((a, b) => PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority]);

  return (
    <div className="flex-1 flex flex-col h-full bg-offwhite-100 overflow-hidden">
      <Topbar title={t('Next Step Suggestions')} />

      <div className="flex-1 overflow-y-auto px-6 md:px-8 pb-32 pt-2">
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto"
        >
          {/* Hero Banner */}
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-mint-600 to-emerald-700 p-8 mb-8 shadow-lg">
            <div className="relative z-10">
              <div className="text-xs font-bold uppercase tracking-widest text-mint-200 mb-2">
                {t('Personalised for You')}
              </div>
              <h1 className="text-2xl md:text-3xl font-bold text-white mb-2 leading-snug">
                {t('Hello')}, {user?.name?.split(' ')[0] ?? t('there')} 👋
              </h1>
              <p className="text-mint-100 text-sm md:text-base leading-relaxed max-w-xl">
                {t(
                  "Here's your personalised roadmap to resolving your legal matter. Follow the steps below in order for the best outcome."
                )}
              </p>
            </div>
            {/* Decorative blobs */}
            <div className="absolute -right-8 -top-8 w-40 h-40 rounded-full bg-white/5 pointer-events-none" />
            <div className="absolute right-12 -bottom-10 w-28 h-28 rounded-full bg-white/5 pointer-events-none" />
            <div className="absolute -right-4 top-1/2 w-20 h-20 rounded-full bg-white/5 pointer-events-none" />
          </div>

          {/* Progress */}
          <ProgressSection />

          {/* Quick Actions */}
          <QuickActions />

          {/* Filter Chips */}
          <div className="flex flex-wrap gap-2 mb-6">
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 border ${
                  activeFilter === f
                    ? 'bg-mint-600 text-white border-mint-600 shadow-sm'
                    : 'bg-white text-slate-500 border-slate-200 hover:border-slate-300 hover:text-slate-700'
                }`}
              >
                {t(f)}
              </button>
            ))}
          </div>

          {/* Steps count */}
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm font-semibold text-slate-700">
              {filtered.length} {t('step(s) found')}
            </p>
            <p className="text-xs text-slate-400">{t('Click any card to expand details')}</p>
          </div>

          {/* Step Cards */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeFilter}
              variants={container}
              initial="hidden"
              animate="show"
              className="space-y-4"
            >
              {filtered.length > 0 ? (
                filtered.map((step, i) => (
                  <StepCard key={step.id} step={step} index={i} />
                ))
              ) : (
                <motion.div variants={item} className="glass-card p-12 text-center">
                  <div className="text-4xl mb-3">🔍</div>
                  <h3 className="text-slate-700 font-semibold mb-1">{t('No steps found')}</h3>
                  <p className="text-sm text-slate-400">{t('Try selecting a different filter')}</p>
                </motion.div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Bottom info card */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-8 glass-card p-6 border-l-4 border-mint-500"
          >
            <div className="flex items-start gap-3">
              <span className="text-2xl">💡</span>
              <div>
                <h4 className="font-semibold text-slate-800 mb-1">{t('Pro Tip')}</h4>
                <p className="text-sm text-slate-500 leading-relaxed">
                  {t(
                    'Start by uploading your legal document and chatting with the AI assistant. These two steps together give you the clearest picture of your situation and the best foundation for any further action—including finding the right lawyer.'
                  )}
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
