import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import Topbar from '../components/Layout/Topbar';
import { DEMO_CASE_ANALYSIS } from '../data/demoData';
import { useTranslation } from '../context/TranslationContext';

export default function Analysis() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const tools = [
    {
      id: 'document-drafting',
      title: t('Document Drafting'),
      desc: t('Generate petitions, notices, agreements and case filings with AI-assisted templates.'),
    },
    {
      id: 'evidence-summary',
      title: t('Evidence Summary'),
      desc: t('Extract key facts, dates, parties and issues from case documents and filings.'),
    },
    {
      id: 'hearing-preparation',
      title: t('Hearing Preparation'),
      desc: t('Build hearing checklists, witness questions and next-step briefs for court sessions.'),
    },
    {
      id: 'settlement-strategy',
      title: t('Settlement Strategy'),
      desc: t('Assess settlement options, risk exposure and negotiation points for each case.'),
    },
  ];

  return (
    <div className="flex-1 flex flex-col h-full bg-offwhite-100 overflow-hidden">
      <Topbar title={t('Case Analysis')} />
      <div className="flex-1 overflow-y-auto px-8 pb-28">
        <div className="mb-8">
          <h2 className="text-2xl font-semibold text-slate-900 mb-2">{t('Case analysis tools')}</h2>
          <p className="text-sm text-slate-500 max-w-2xl">
            {t('Review risk, strength, timeline and document support tools for your active cases with AI-assisted analysis.')}
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-8">
          {tools.map((tool) => (
            <button
              key={tool.id}
              type="button"
              onClick={() => navigate(`/analysis/tools?tool=${tool.id}`)}
              className="rounded-3xl border border-slate-200 bg-white p-5 text-left shadow-sm transition hover:border-slate-300 focus:outline-none focus:ring-2 focus:ring-primary-400"
            >
              <h4 className="text-sm font-semibold text-slate-900 mb-2">{tool.title}</h4>
              <p className="text-sm text-slate-500 leading-relaxed">{tool.desc}</p>
            </button>
          ))}
        </div>

        <div className="grid gap-6">
          {DEMO_CASE_ANALYSIS.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-card p-6 border border-slate-100 shadow-sm"
            >
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-semibold text-slate-900">{item.title}</h3>
                    <p className="text-sm text-slate-500 mt-1">{item.caseTitle}</p>
                  </div>
                  <span className="text-xs uppercase tracking-[0.18em] text-slate-400">{item.analysisType}</span>
                </div>
                <div className="text-slate-600 leading-relaxed">{item.content}</div>
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {item.recommendations.map((recommendation) => (
                    <div key={recommendation} className="rounded-3xl bg-slate-50 p-4 border border-slate-100 text-sm text-slate-600">
                      {recommendation}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
