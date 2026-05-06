import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import Topbar from '../components/Layout/Topbar';
import { useAppStore } from '../store/useAppStore';
import { useTranslation } from '../context/TranslationContext';
import { Plus, Trash2, X } from 'lucide-react';
import type { LawyerClient } from '../data/demoData';

export default function Clients() {
  const { t } = useTranslation();
  const { clients, addClient, updateClient, deleteClient } = useAppStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState<Partial<LawyerClient>>({
    name: '', email: '', phone: '', location: '', caseType: '', notes: ''
  });

  const handleAddClient = (e: React.FormEvent) => {
    e.preventDefault();
    addClient({
      ...formData,
      avatar: formData.name?.substring(0, 2).toUpperCase() || 'UN',
      caseStatus: 'Active',
      lastContact: new Date().toISOString(),
      documents: 0,
      nextHearing: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    } as Omit<LawyerClient, 'id'>);
    setIsModalOpen(false);
    setFormData({ name: '', email: '', phone: '', location: '', caseType: '', notes: '' });
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-offwhite-100 overflow-hidden relative">
      <Topbar title={t('Client Queries')} />
      <div className="flex-1 overflow-y-auto px-8 pb-28">
        <div className="mb-8 flex justify-between items-end">
          <div>
            <h2 className="text-2xl font-semibold text-slate-900 mb-2">{t('Client query inbox')}</h2>
            <p className="text-sm text-slate-500 max-w-2xl">
              {t('See recent client questions, review active cases, and respond quickly from one inbox.')}
            </p>
          </div>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 bg-mint-600 text-white px-4 py-2 rounded-xl text-sm font-medium hover:bg-mint-700 transition-colors shadow-sm"
          >
            <Plus size={16} />
            {t('New Client')}
          </button>
        </div>

        <div className="grid gap-6">
          {clients.map((client) => (
            <motion.div
              key={client.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-card p-6 border border-slate-100 shadow-sm relative group"
            >
              <button 
                onClick={() => deleteClient(client.id)}
                className="absolute top-4 right-4 text-slate-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all p-2 bg-white rounded-lg border border-slate-100 shadow-sm"
                title="Delete Client"
              >
                <Trash2 size={16} />
              </button>

              <div className="flex items-start gap-4 pr-12">
                <div className="w-16 h-16 rounded-3xl bg-indigo-100 text-indigo-700 flex items-center justify-center text-xl font-bold shrink-0">
                  {client.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="min-w-0">
                      <h3 className="text-lg font-semibold text-slate-900 truncate">{client.name}</h3>
                      <p className="text-xs text-slate-500 mt-1 truncate">{client.caseType} · {client.location}</p>
                    </div>
                    <select
                      value={client.caseStatus}
                      onChange={(e) => updateClient(client.id, { caseStatus: e.target.value })}
                      className="text-xs px-2 py-1 rounded-full border bg-slate-50 text-slate-600 border-slate-200 outline-none cursor-pointer hover:border-mint-300 transition-colors"
                    >
                      <option value="Active">Active</option>
                      <option value="Pending">Pending</option>
                      <option value="Resolved">Resolved</option>
                      <option value="Closed">Closed</option>
                    </select>
                  </div>
                  <textarea 
                    value={client.notes}
                    onChange={(e) => updateClient(client.id, { notes: e.target.value })}
                    className="text-sm text-slate-600 mt-3 w-full bg-transparent border border-transparent hover:border-slate-200 focus:border-mint-300 rounded-lg p-2 outline-none resize-none transition-colors"
                    rows={2}
                    placeholder="Add notes here..."
                  />
                </div>
              </div>
              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                <div className="rounded-3xl bg-slate-50 p-4 border border-slate-100 text-sm text-slate-600">
                  <div className="font-semibold text-slate-900 mb-1">{t('Documents')}</div>
                  <div>{client.documents}</div>
                </div>
                <div className="rounded-3xl bg-slate-50 p-4 border border-slate-100 text-sm text-slate-600">
                  <div className="font-semibold text-slate-900 mb-1">{t('Next hearing')}</div>
                  <div>{client.nextHearing ? new Date(client.nextHearing).toLocaleDateString() : t('TBD')}</div>
                </div>
                <div className="rounded-3xl bg-slate-50 p-4 border border-slate-100 text-sm text-slate-600 overflow-hidden">
                  <div className="font-semibold text-slate-900 mb-1">{t('Email')}</div>
                  <div className="truncate" title={client.email}>{client.email}</div>
                </div>
              </div>
            </motion.div>
          ))}
          
          {clients.length === 0 && (
            <div className="text-center py-20 bg-white rounded-3xl border border-slate-100 shadow-sm">
              <p className="text-slate-500 mb-4">No clients found.</p>
              <button 
                onClick={() => setIsModalOpen(true)}
                className="bg-mint-50 text-mint-700 px-4 py-2 rounded-xl text-sm font-medium hover:bg-mint-100 transition-colors border border-mint-200"
              >
                Add Your First Client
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
                <h3 className="font-semibold text-slate-900">Add New Client</h3>
                <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-700 p-1"><X size={20}/></button>
              </div>
              <form onSubmit={handleAddClient} className="p-6 overflow-y-auto flex-1 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">Full Name</label>
                    <input required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm outline-none focus:border-mint-500 focus:ring-1 focus:ring-mint-500" placeholder="e.g. Ramesh Kumar" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">Case Type</label>
                    <input required value={formData.caseType} onChange={e => setFormData({...formData, caseType: e.target.value})} className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm outline-none focus:border-mint-500 focus:ring-1 focus:ring-mint-500" placeholder="e.g. Civil Dispute" />
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">Email</label>
                    <input type="email" required value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm outline-none focus:border-mint-500 focus:ring-1 focus:ring-mint-500" placeholder="e.g. name@example.com" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">Phone</label>
                    <input required value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm outline-none focus:border-mint-500 focus:ring-1 focus:ring-mint-500" placeholder="e.g. +91 9876543210" />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Location</label>
                  <input required value={formData.location} onChange={e => setFormData({...formData, location: e.target.value})} className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm outline-none focus:border-mint-500 focus:ring-1 focus:ring-mint-500" placeholder="e.g. Hyderabad, TS" />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Notes</label>
                  <textarea rows={3} required value={formData.notes} onChange={e => setFormData({...formData, notes: e.target.value})} className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm outline-none focus:border-mint-500 focus:ring-1 focus:ring-mint-500 resize-none" placeholder="Brief details about the client's queries..." />
                </div>

                <div className="pt-4 flex justify-end gap-3">
                  <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-100 transition-colors">Cancel</button>
                  <button type="submit" className="px-4 py-2 rounded-xl text-sm font-medium bg-mint-600 text-white hover:bg-mint-700 transition-colors shadow-sm">Save Client</button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
