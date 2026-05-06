import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import Topbar from '../components/Layout/Topbar';
import { useAppStore } from '../store/useAppStore';
import { useTranslation } from '../context/TranslationContext';
import { Plus, X, Check, Mail } from 'lucide-react';
import type { Communication as CommType } from '../data/demoData';

export default function Communication() {
  const { t } = useTranslation();
  const { communications, addCommunication, markAsRead, clients } = useAppStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState<Partial<CommType>>({
    clientId: '', type: 'email', subject: '', preview: '', priority: 'normal'
  });

  const handleCompose = (e: React.FormEvent) => {
    e.preventDefault();
    const selectedClient = clients.find(c => c.id === formData.clientId);
    addCommunication({
      ...formData,
      clientName: selectedClient?.name || 'Unknown Client',
      clientAvatar: selectedClient?.avatar || 'UN',
    } as Omit<CommType, 'id' | 'timestamp' | 'read'>);
    setIsModalOpen(false);
    setFormData({ clientId: '', type: 'email', subject: '', preview: '', priority: 'normal' });
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-offwhite-100 overflow-hidden relative">
      <Topbar title={t('Communication')} />
      <div className="flex-1 overflow-y-auto px-8 pb-28">
        <div className="mb-8 flex justify-between items-end">
          <div>
            <h2 className="text-2xl font-semibold text-slate-900 mb-2">{t('Communication interface')}</h2>
            <p className="text-sm text-slate-500 max-w-2xl">
              {t('Manage messages, court notices, email updates, and client calls in one unified inbox.')}
            </p>
          </div>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 bg-mint-600 text-white px-4 py-2 rounded-xl text-sm font-medium hover:bg-mint-700 transition-colors shadow-sm"
          >
            <Plus size={16} />
            {t('Compose')}
          </button>
        </div>

        <div className="grid gap-4">
          {communications.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`glass-card p-5 border shadow-sm transition-colors ${!item.read ? 'border-mint-200 bg-mint-50/30' : 'border-slate-100'}`}
            >
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                <div className="flex items-start gap-4 flex-1">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-lg font-bold shrink-0 ${!item.read ? 'bg-mint-200 text-mint-800' : 'bg-slate-100 text-slate-600'}`}>
                    {item.clientAvatar}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <div className="font-semibold text-slate-900 truncate">{item.clientName}</div>
                      {!item.read && <div className="w-2 h-2 rounded-full bg-mint-500 shrink-0" />}
                      <div className="text-xs uppercase tracking-[0.1em] text-slate-400 ml-2 border border-slate-200 rounded px-1.5 py-0.5">{item.type}</div>
                    </div>
                    <h3 className={`text-base truncate ${!item.read ? 'font-semibold text-slate-900' : 'font-medium text-slate-700'}`}>{item.subject}</h3>
                    <p className="text-sm text-slate-600 mt-1 line-clamp-2">{item.preview}</p>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-3 shrink-0">
                  <div className="text-xs text-slate-500 whitespace-nowrap">
                    {new Date(item.timestamp).toLocaleString([], { dateStyle: 'short', timeStyle: 'short' })}
                  </div>
                  {!item.read && (
                    <button 
                      onClick={() => markAsRead(item.id)}
                      className="flex items-center gap-1 text-xs text-mint-600 hover:text-mint-800 font-medium bg-white border border-mint-200 rounded-lg px-2 py-1 shadow-sm transition-colors"
                    >
                      <Check size={14} /> Mark Read
                    </button>
                  )}
                  {item.read && (
                    <div className="flex items-center gap-1 text-xs text-slate-400 font-medium px-2 py-1">
                      <Check size={14} /> Read
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ))}

          {communications.length === 0 && (
            <div className="text-center py-20 bg-white rounded-3xl border border-slate-100 shadow-sm flex flex-col items-center">
              <Mail size={48} className="text-slate-300 mb-4" />
              <p className="text-slate-500 mb-4">Your inbox is empty.</p>
              <button 
                onClick={() => setIsModalOpen(true)}
                className="bg-mint-50 text-mint-700 px-4 py-2 rounded-xl text-sm font-medium hover:bg-mint-100 transition-colors border border-mint-200"
              >
                Send a Message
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
                <h3 className="font-semibold text-slate-900">Compose Message</h3>
                <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-700 p-1"><X size={20}/></button>
              </div>
              <form onSubmit={handleCompose} className="p-6 overflow-y-auto flex-1 space-y-4">
                
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">To (Client)</label>
                  <select 
                    required 
                    value={formData.clientId} 
                    onChange={e => setFormData({...formData, clientId: e.target.value})} 
                    className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm outline-none focus:border-mint-500 focus:ring-1 focus:ring-mint-500 bg-white"
                  >
                    <option value="" disabled>Select a client...</option>
                    {clients.map(c => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">Type</label>
                    <select 
                      required 
                      value={formData.type} 
                      onChange={e => setFormData({...formData, type: e.target.value as any})} 
                      className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm outline-none focus:border-mint-500 focus:ring-1 focus:ring-mint-500 bg-white"
                    >
                      <option value="email">Email</option>
                      <option value="message">Message</option>
                      <option value="notice">Notice</option>
                      <option value="call">Call Log</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">Priority</label>
                    <select 
                      required 
                      value={formData.priority} 
                      onChange={e => setFormData({...formData, priority: e.target.value as any})} 
                      className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm outline-none focus:border-mint-500 focus:ring-1 focus:ring-mint-500 bg-white capitalize"
                    >
                      <option value="urgent">Urgent</option>
                      <option value="normal">Normal</option>
                      <option value="low">Low</option>
                    </select>
                  </div>
                </div>
                
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Subject</label>
                  <input required value={formData.subject} onChange={e => setFormData({...formData, subject: e.target.value})} className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm outline-none focus:border-mint-500 focus:ring-1 focus:ring-mint-500" placeholder="Message subject..." />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Message Preview / Notes</label>
                  <textarea rows={4} required value={formData.preview} onChange={e => setFormData({...formData, preview: e.target.value})} className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm outline-none focus:border-mint-500 focus:ring-1 focus:ring-mint-500 resize-none" placeholder="Type your message here..." />
                </div>

                <div className="pt-4 flex justify-end gap-3">
                  <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-100 transition-colors">Cancel</button>
                  <button type="submit" disabled={!formData.clientId} className="px-4 py-2 rounded-xl text-sm font-medium bg-mint-600 text-white hover:bg-mint-700 disabled:opacity-50 transition-colors shadow-sm">Send Message</button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
