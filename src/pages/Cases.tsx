import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import Topbar from '../components/Layout/Topbar';
import { useAppStore } from '../store/useAppStore';
import { useTranslation } from '../context/TranslationContext';
import { Plus, Trash2, X } from 'lucide-react';
import type { LawyerCase, CaseStatus } from '../data/demoData';

export default function Cases() {
  const { t } = useTranslation();
  const { cases, addCase, updateCase, deleteCase } = useAppStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState<Partial<LawyerCase>>({
    caseNumber: '', title: '', clientName: '', type: '', 
    status: 'Pending', court: '', priority: 'medium', description: ''
  });

  const handleAddCase = (e: React.FormEvent) => {
    e.preventDefault();
    addCase({
      ...formData,
      clientAvatar: formData.clientName?.substring(0, 2).toUpperCase() || 'UN',
      clientPhone: '+91 00000 00000',
      nextHearing: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(),
      lastHearing: new Date().toISOString(),
      judge: 'To Be Assigned',
      documents: 0,
      notes: '',
      filedOn: new Date().toISOString(),
      lastUpdated: new Date().toISOString(),
    } as Omit<LawyerCase, 'id'>);
    setIsModalOpen(false);
    setFormData({ caseNumber: '', title: '', clientName: '', type: '', status: 'Pending', court: '', priority: 'medium', description: '' });
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-offwhite-100 overflow-hidden relative">
      <Topbar title={t('Case Management')} />
      <div className="flex-1 overflow-y-auto px-8 pb-28">
        <div className="mb-8 flex justify-between items-end">
          <div>
            <h2 className="text-2xl font-semibold text-slate-900 mb-2">{t('Case management table')}</h2>
            <p className="text-sm text-slate-500 max-w-2xl">
              {t('Track open cases, review next hearings, and manage document status from one place.')}
            </p>
          </div>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 bg-mint-600 text-white px-4 py-2 rounded-xl text-sm font-medium hover:bg-mint-700 transition-colors shadow-sm"
          >
            <Plus size={16} />
            {t('New Case')}
          </button>
        </div>

        <div className="grid gap-6">
          {cases.map((caseItem) => (
            <motion.div
              key={caseItem.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-card p-6 border border-slate-100 shadow-sm relative group"
            >
              <button 
                onClick={() => deleteCase(caseItem.id)}
                className="absolute top-4 right-4 text-slate-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all p-2 bg-white rounded-lg border border-slate-100 shadow-sm"
                title="Delete Case"
              >
                <Trash2 size={16} />
              </button>

              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 pr-12">
                <div>
                  <div className="text-slate-500 text-xs uppercase tracking-[0.2em] mb-2">{caseItem.caseNumber}</div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-2">{caseItem.title}</h3>
                  <div className="text-sm text-slate-600">{caseItem.description}</div>
                </div>
                <div className="space-y-2 text-sm text-slate-600 text-left md:text-right">
                  <div><span className="font-semibold text-slate-900">{caseItem.clientName}</span></div>
                  <div>{caseItem.court}</div>
                  <div>{caseItem.nextHearing ? new Date(caseItem.nextHearing).toLocaleDateString() : t('TBD')}</div>
                </div>
              </div>
              <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                <div className="rounded-3xl bg-slate-50 p-4 text-sm text-slate-600 border border-slate-100 flex flex-col justify-between">
                  <div className="font-semibold text-slate-900 mb-1">{t('Status')}</div>
                  <select 
                    value={caseItem.status}
                    onChange={(e) => updateCase(caseItem.id, { status: e.target.value as CaseStatus })}
                    className="bg-transparent font-medium text-slate-700 outline-none w-full cursor-pointer hover:text-mint-600 transition-colors"
                  >
                    <option value="Active">Active</option>
                    <option value="Pending">Pending</option>
                    <option value="Resolved">Resolved</option>
                    <option value="Closed">Closed</option>
                  </select>
                </div>
                <div className="rounded-3xl bg-slate-50 p-4 text-sm text-slate-600 border border-slate-100 flex flex-col justify-between">
                  <div className="font-semibold text-slate-900 mb-1">{t('Priority')}</div>
                  <select 
                    value={caseItem.priority}
                    onChange={(e) => updateCase(caseItem.id, { priority: e.target.value as any })}
                    className="bg-transparent font-medium text-slate-700 outline-none w-full cursor-pointer hover:text-mint-600 transition-colors capitalize"
                  >
                    <option value="high">High</option>
                    <option value="medium">Medium</option>
                    <option value="low">Low</option>
                  </select>
                </div>
                <div className="rounded-3xl bg-slate-50 p-4 text-sm text-slate-600 border border-slate-100">
                  <div className="font-semibold text-slate-900 mb-1">{t('Documents')}</div>
                  <div>{caseItem.documents}</div>
                </div>
                <div className="rounded-3xl bg-slate-50 p-4 text-sm text-slate-600 border border-slate-100">
                  <div className="font-semibold text-slate-900 mb-1">{t('Last updated')}</div>
                  <div>{new Date(caseItem.lastUpdated).toLocaleDateString()}</div>
                </div>
              </div>
            </motion.div>
          ))}

          {cases.length === 0 && (
            <div className="text-center py-20 bg-white rounded-3xl border border-slate-100 shadow-sm">
              <p className="text-slate-500 mb-4">No cases found.</p>
              <button 
                onClick={() => setIsModalOpen(true)}
                className="bg-mint-50 text-mint-700 px-4 py-2 rounded-xl text-sm font-medium hover:bg-mint-100 transition-colors border border-mint-200"
              >
                Add Your First Case
              </button>
            </div>
          )}
        </div>
      </div>

      <AnimatePresence>
        {isModalOpen && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-3xl shadow-xl w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh]"
            >
              <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
                <h3 className="font-semibold text-slate-900">Add New Case</h3>
                <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-700 p-1"><X size={20}/></button>
              </div>
              <form onSubmit={handleAddCase} className="p-6 overflow-y-auto flex-1 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">Case Number</label>
                    <input required value={formData.caseNumber} onChange={e => setFormData({...formData, caseNumber: e.target.value})} className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm outline-none focus:border-mint-500 focus:ring-1 focus:ring-mint-500" placeholder="e.g. CS/2026/0123" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">Client Name</label>
                    <input required value={formData.clientName} onChange={e => setFormData({...formData, clientName: e.target.value})} className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm outline-none focus:border-mint-500 focus:ring-1 focus:ring-mint-500" placeholder="e.g. John Doe" />
                  </div>
                </div>
                
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Case Title</label>
                  <input required value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm outline-none focus:border-mint-500 focus:ring-1 focus:ring-mint-500" placeholder="e.g. Property Dispute vs Builder" />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">Case Type</label>
                    <input required value={formData.type} onChange={e => setFormData({...formData, type: e.target.value})} className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm outline-none focus:border-mint-500 focus:ring-1 focus:ring-mint-500" placeholder="e.g. Civil, Criminal, Property" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">Court</label>
                    <input required value={formData.court} onChange={e => setFormData({...formData, court: e.target.value})} className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm outline-none focus:border-mint-500 focus:ring-1 focus:ring-mint-500" placeholder="e.g. District Court, High Court" />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Description</label>
                  <textarea rows={3} required value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm outline-none focus:border-mint-500 focus:ring-1 focus:ring-mint-500 resize-none" placeholder="Brief details about the case..." />
                </div>

                <div className="pt-4 flex justify-end gap-3">
                  <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-100 transition-colors">Cancel</button>
                  <button type="submit" className="px-4 py-2 rounded-xl text-sm font-medium bg-mint-600 text-white hover:bg-mint-700 transition-colors shadow-sm">Save Case</button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
