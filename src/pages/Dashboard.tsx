import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import Topbar from '../components/Layout/Topbar';
import { useAppStore } from '../store/useAppStore';
import { useTranslation } from '../context/TranslationContext';
import { DEMO_DOCUMENTS } from '../data/demoData';

const containerVariants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const cardVariants: any = {
  hidden: { opacity: 0, y: 15 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
};

export default function Dashboard() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const user = useAppStore(s => s.user);
  // User type should only be 'lawyer' or 'citizen' - anything else defaults to citizen
  const isLawyer = user?.type === 'lawyer' || user?.type === 'advocate';

  const documentCards = isLawyer ? [
    {
      title: 'Court Filing Bundle',
      subtitle: 'Draft pleadings, affidavit & evidence',
      description: 'Prepare case documents and client notes for an upcoming hearing.',
      route: '/documents',
    },
    {
      title: 'Client Intake File',
      subtitle: 'Case summary and evidence review',
      description: 'Review new client files with document checklist and risk flags.',
      route: '/clients',
    },
    {
      title: 'Legal Notice Draft',
      subtitle: 'Send demand notice with strong clause support',
      description: 'Use smart templates to draft notices for recovery and dispute resolution.',
      route: '/chat',
    },
  ] : DEMO_DOCUMENTS.slice(0, 3).map((doc) => ({
    title: doc.name,
    subtitle: doc.type,
    description: doc.summary,
    route: '/documents',
  }));

  return (
    <div className="flex-1 flex flex-col h-full bg-offwhite-100 overflow-hidden">
      <Topbar title={t('Dashboard')} />

      <div className="flex-1 overflow-y-auto px-8 pb-32">
        {/* Top Toggle Bar */}
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-2 mb-10"
        >
          <div className="flex bg-white rounded-full p-1 border border-slate-100 shadow-sm">
            <button className="px-6 py-2.5 rounded-full bg-mint-100 text-slate-800 font-medium text-sm transition-colors">
              {t('Dashboard')}
            </button>
            <button
              onClick={() => navigate('/documents')}
              className="px-6 py-2.5 rounded-full bg-transparent text-slate-500 hover:text-slate-800 hover:bg-slate-50 font-medium text-sm transition-colors"
            >
              {t('Documents')}
            </button>
            <button
              onClick={() => navigate('/chat')}
              className="px-6 py-2.5 rounded-full bg-transparent text-slate-500 hover:text-slate-800 hover:bg-slate-50 font-medium text-sm transition-colors"
            >
              {t('Help')}
            </button>
          </div>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="space-y-6 max-w-6xl"
        >
          {/* Stats Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <motion.div variants={cardVariants} className="glass-card p-8">
              <h3 className="text-slate-500 font-medium mb-4">{t('Documents')}</h3>
              <div className="text-5xl font-bold text-slate-900 mb-4 tracking-tight">12</div>
              <p className="text-sm text-slate-600 leading-relaxed max-w-[200px]">
                {t('Everything you need to understand a legal document and act fast.')}
              </p>
            </motion.div>

            <motion.div variants={cardVariants} className="glass-card p-8">
              <h3 className="text-slate-500 font-medium mb-4">{t('AI Flags')}</h3>
              <div className="text-5xl font-bold text-slate-900 mb-4 tracking-tight">3</div>
              <p className="text-sm text-slate-600 leading-relaxed max-w-[200px]">
                {t('Risky clauses detected in current case')}
              </p>
            </motion.div>

            <motion.div variants={cardVariants} className="glass-card p-8">
              <h3 className="text-slate-500 font-medium mb-4">{t('Advocates')}</h3>
              <div className="text-5xl font-bold text-slate-900 mb-4 tracking-tight">23</div>
              <p className="text-sm text-slate-600 leading-relaxed max-w-[200px]">
                {t('Matched by expertise and language')}
              </p>
            </motion.div>
          </div>

          {/* Feature Cards Row */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {(isLawyer ? [
              { title: 'Case Management', description: 'Manage active files, hearings, and documents', route: '/cases' },
              { title: 'Client Queries', description: 'Review client messages and intake questions', route: '/clients' },
              { title: 'Case Analysis Tools', description: 'Use insights and risk reports for each case', route: '/analysis' },
              { title: 'Communication Interface', description: 'Track messages, notices, and call logs', route: '/communication' },
              { title: 'Analytics / Reports', description: 'Monitor performance, earnings and case trends', route: '/analytics' },
              { title: 'AI Chat', description: 'Ask the assistant for drafting support and case help', route: '/chat' },
              { title: 'Settings', description: 'Manage account and profile settings', route: '/settings' },
            ] : [
              { title: 'Upload Document', description: 'Review contracts, notices and agreements in seconds', route: '/documents' },
              { title: 'AI Chat', description: 'Ask legal questions or get drafting help', route: '/chat' },
              { title: 'Find a Lawyer', description: 'Search verified lawyers and book consultations', route: '/lawyers' },
              { title: 'Next Step Suggestions', description: 'Get a personalised legal roadmap with actionable steps', route: '/next-steps' },
              { title: 'Settings', description: 'Set your API key for AI chat', route: '/settings' },
            ]).map((card) => (
              <motion.div
                key={card.title}
                variants={cardVariants}
                className="glass-card p-8 flex flex-col justify-between group cursor-pointer hover:border-mint-200"
                onClick={() => navigate(card.route)}
              >
                <div>
                  <h3 className="text-lg font-bold text-slate-900 mb-3">{t(card.title)}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed">{t(card.description)}</p>
                </div>
                <div className="mt-6 text-xs font-semibold uppercase tracking-[0.22em] text-mint-600">{t('View')}</div>
              </motion.div>
            ))}
          </div>

          {/* Next Step Suggestions Banner — citizen only */}
          {!isLawyer && (
            <motion.div
              variants={cardVariants}
              className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-mint-600 to-emerald-700 p-7 flex flex-col md:flex-row items-start md:items-center justify-between gap-5 cursor-pointer shadow-md group"
              onClick={() => navigate('/next-steps')}
            >
              <div className="relative z-10">
                <div className="text-xs font-bold uppercase tracking-widest text-mint-200 mb-1">💡 {t('Personalised Roadmap')}</div>
                <h3 className="text-xl font-bold text-white mb-1">{t('Next Step Suggestions')}</h3>
                <p className="text-mint-100 text-sm leading-relaxed max-w-lg">
                  {t("Not sure what to do next? Get a step-by-step legal roadmap tailored to your situation—from uploading documents to finding the right lawyer.")}
                </p>
              </div>
              <div className="relative z-10 shrink-0">
                <div className="px-6 py-3 bg-white text-mint-700 font-semibold rounded-full text-sm shadow-sm group-hover:shadow-md transition-shadow">
                  {t('View Suggestions')} →
                </div>
              </div>
              <div className="absolute -right-6 -top-6 w-36 h-36 rounded-full bg-white/5 pointer-events-none" />
              <div className="absolute right-16 -bottom-8 w-24 h-24 rounded-full bg-white/5 pointer-events-none" />
            </motion.div>
          )}

          {/* Demo Documents Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {documentCards.map((doc) => (
              <motion.div
                key={doc.title}
                variants={cardVariants}
                className="glass-card p-6 group cursor-pointer hover:border-mint-200"
                onClick={() => navigate(doc.route)}
              >
                <div className="text-sm text-slate-500 uppercase tracking-[0.24em] mb-2">{t('Demo Document')}</div>
                <h3 className="text-xl font-semibold text-slate-900 mb-3">{t(doc.title)}</h3>
                <p className="text-sm text-slate-500 mb-4">{t(doc.subtitle)}</p>
                <p className="text-sm text-slate-600 leading-relaxed">{t(doc.description)}</p>
              </motion.div>
            ))}
          </div>

          {/* Action Cards Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <motion.div variants={cardVariants} className="glass-card p-8 flex flex-row items-center justify-between group cursor-pointer hover:border-mint-200" onClick={() => navigate('/documents')}>
              <div className="flex-1 mr-4">
                <h3 className="text-lg font-bold text-slate-900 mb-2">{t('Upload Document')}</h3>
                <p className="text-sm text-slate-500 leading-relaxed max-w-[180px]">
                  {t('Drop a PDF, image, or notice to begin OCR review.')}
                </p>
              </div>
              <div className="w-24 h-24 rounded-full bg-mint-600 text-white flex flex-col items-center justify-center font-medium shadow-sm transition-transform group-hover:scale-105 shrink-0 text-sm leading-tight text-center">
                <span>{t('Upload')}</span>
                <span>{t('Document')}</span>
              </div>
            </motion.div>

            <motion.div variants={cardVariants} className="glass-card p-8 flex flex-row items-center justify-between group cursor-pointer hover:border-mint-200" onClick={() => navigate('/chat')}>
              <div className="flex-1 mr-4">
                <h3 className="text-lg font-bold text-slate-900 mb-2">{t('Chat with AI')}</h3>
                <p className="text-sm text-slate-500 leading-relaxed max-w-[180px]">
                  {t('Open the legal chatbot for explanation, drafting, or document Q&A.')}
                </p>
              </div>
              <div className="w-20 h-20 rounded-full bg-mint-600 text-white flex flex-col items-center justify-center font-medium shadow-sm transition-transform group-hover:scale-105 shrink-0 text-sm leading-tight text-center">
                <span>{t('Chat')}</span>
                <span>{t('AI')}</span>
              </div>
            </motion.div>

            <motion.div variants={cardVariants} className="glass-card p-8 flex flex-row items-center justify-between group cursor-pointer hover:border-mint-200" onClick={() => navigate(isLawyer ? '/clients' : '/lawyers')}>
              <div className="flex-1 mr-4">
                <h3 className="text-lg font-bold text-slate-900 mb-2">{isLawyer ? t('My Clients') : t('Find a Lawyer')}</h3>
                <p className="text-sm text-slate-500 leading-relaxed max-w-[180px]">
                  {isLawyer ? t('View and manage your client list.') : t('Browse verified lawyers and connect for legal support.')}
                </p>
              </div>
              <div className="w-20 h-20 rounded-full bg-mint-600 text-white flex flex-col items-center justify-center font-medium shadow-sm transition-transform group-hover:scale-105 shrink-0 text-sm leading-tight text-center">
                <span>{isLawyer ? t('My') : t('Find')}</span>
                <span>{isLawyer ? t('Clients') : t('Lawyer')}</span>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

    </div>
  );
}
