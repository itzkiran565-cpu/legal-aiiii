import { motion } from 'framer-motion';
import Topbar from '../components/Layout/Topbar';
import { DEMO_LAWYER_STATS } from '../data/demoData';
import { useTranslation } from '../context/TranslationContext';
import { useAppStore } from '../store/useAppStore';

export default function Analytics() {
  const { t } = useTranslation();
  const { cases, communications } = useAppStore();
  
  // Calculate dynamic stats from store
  const activeCases = cases.filter(c => c.status === 'Active').length;
  const pendingCases = cases.filter(c => c.status === 'Pending').length;
  const resolvedCases = cases.filter(c => c.status === 'Resolved').length;
  const closedCases = cases.filter(c => c.status === 'Closed').length;

  const winRate = resolvedCases + closedCases > 0 
    ? Math.round((resolvedCases / (resolvedCases + closedCases)) * 100) 
    : 0;

  // Calculate top practice areas dynamically
  const typeCounts = cases.reduce((acc, c) => {
    acc[c.type] = (acc[c.type] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const totalCasesCount = cases.length;
  const topPracticeAreas = Object.entries(typeCounts)
    .map(([area, count]) => ({
      area,
      count,
      percentage: totalCasesCount > 0 ? Math.round((count / totalCasesCount) * 100) : 0
    }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 5); // top 5

  // Generate recent activity from cases and communications
  const recentCaseActivity = cases
    .slice(0, 3)
    .map(c => ({
      id: `case_${c.id}`,
      type: 'case',
      icon: '📁',
      title: `Case Updated: ${c.title}`,
      time: new Date(c.lastUpdated).toLocaleDateString()
    }));

  const recentCommActivity = communications
    .slice(0, 3)
    .map(c => ({
      id: `comm_${c.id}`,
      type: 'communication',
      icon: '💬',
      title: `Message: ${c.subject}`,
      time: new Date(c.timestamp).toLocaleDateString()
    }));

  const recentActivity = [...recentCaseActivity, ...recentCommActivity]
    .sort((a, b) => new Date(b.time).getTime() - new Date(a.time).getTime())
    .slice(0, 6);

  // Static fallback values for things we don't have real data for
  const stats = DEMO_LAWYER_STATS;

  return (
    <div className="flex-1 flex flex-col h-full bg-offwhite-100 overflow-hidden">
      <Topbar title={t('Analytics / Reports')} />
      <div className="flex-1 overflow-y-auto px-8 pb-28">
        <div className="mb-8">
          <h2 className="text-2xl font-semibold text-slate-900 mb-2">{t('Analytics / reports')}</h2>
          <p className="text-sm text-slate-500 max-w-2xl">
            {t('Review performance metrics, case outcomes, and client satisfaction at a glance.')}
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-6 border border-slate-100 shadow-sm">
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                { label: t('Active cases'), value: activeCases },
                { label: t('Pending cases'), value: pendingCases },
                { label: t('Resolved cases'), value: resolvedCases },
                { label: t('Win rate'), value: `${winRate || stats.winRate}%` },
              ].map((metric) => (
                <div key={metric.label} className="rounded-3xl bg-slate-50 p-4 border border-slate-100">
                  <div className="text-sm text-slate-500">{metric.label}</div>
                  <div className="text-2xl font-semibold text-slate-900 mt-2">{metric.value}</div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-6 border border-slate-100 shadow-sm">
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                { label: t('Total earnings'), value: `₹${stats.totalEarnings.toLocaleString()}` },
                { label: t('This month'), value: `₹${stats.thisMonthEarnings.toLocaleString()}` },
                { label: t('Client satisfaction'), value: stats.clientSatisfaction.toFixed(1) },
                { label: t('Response time'), value: stats.responseTime },
              ].map((metric) => (
                <div key={metric.label} className="rounded-3xl bg-slate-50 p-4 border border-slate-100">
                  <div className="text-sm text-slate-500">{metric.label}</div>
                  <div className="text-2xl font-semibold text-slate-900 mt-2">{metric.value}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-6 border border-slate-100 shadow-sm">
            <h3 className="text-lg font-semibold text-slate-900 mb-4">{t('Top practice areas')}</h3>
            <div className="space-y-3">
              {topPracticeAreas.length > 0 ? topPracticeAreas.map((area) => (
                <div key={area.area} className="rounded-3xl bg-slate-50 p-4 border border-slate-100">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <div className="text-sm text-slate-500">{area.area}</div>
                      <div className="font-semibold text-slate-900">{area.count} {t('cases')}</div>
                    </div>
                    <div className="text-xs uppercase tracking-[0.2em] text-slate-400">{area.percentage}%</div>
                  </div>
                </div>
              )) : (
                <div className="text-sm text-slate-500 py-4 text-center">No cases available to determine practice areas.</div>
              )}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-6 border border-slate-100 shadow-sm">
            <h3 className="text-lg font-semibold text-slate-900 mb-4">{t('Recent activity')}</h3>
            <div className="space-y-3">
              {recentActivity.length > 0 ? recentActivity.map((event) => (
                <div key={event.id} className="rounded-3xl bg-slate-50 p-4 border border-slate-100 flex items-center gap-3">
                  <div className="text-xl">{event.icon}</div>
                  <div>
                    <div className="font-semibold text-slate-900">{event.title}</div>
                    <div className="text-xs text-slate-500">{event.time}</div>
                  </div>
                </div>
              )) : (
                <div className="text-sm text-slate-500 py-4 text-center">No recent activity.</div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
