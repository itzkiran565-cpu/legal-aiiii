import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { User, Mail, Phone, MapPin, Calendar, FileText, MessageSquare, Scale, Edit3, Camera, Award, Shield, Hash } from 'lucide-react';
import Topbar from '../components/Layout/Topbar';
import { useAppStore } from '../store/useAppStore';
import { DEMO_STATS, DEMO_DOCUMENTS, LANGUAGES } from '../data/demoData';
import { useTranslation } from '../context/TranslationContext';

const containerVariants = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.08 } } };
const cardVariants = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.5 } } };

export default function Profile() {
  const { t } = useTranslation();
  const { user, selectedLanguage, updateUser } = useAppStore();
  const lang = LANGUAGES.find(l => l.code === selectedLanguage);

  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(user?.name ?? '');
  const [editEmail, setEditEmail] = useState(user?.email ?? '');

  useEffect(() => {
    setEditName(user?.name ?? '');
    setEditEmail(user?.email ?? '');
  }, [user]);

  const saveProfile = () => {
    updateUser({ name: editName, email: editEmail });
    setIsEditing(false);
  };

  const timeline = [
    { date: 'Apr 10, 2026', event: 'Analyzed Rental Agreement', type: 'document', icon: '📄' },
    { date: 'Apr 8, 2026', event: 'Chat: Employment contract advice', type: 'chat', icon: '💬' },
    { date: 'Apr 5, 2026', event: 'Connected with Adv. Priya Sharma', type: 'lawyer', icon: '⚖️' },
    { date: 'Apr 2, 2026', event: 'Analyzed Court Notice', type: 'document', icon: '📄' },
    { date: 'Mar 28, 2026', event: 'Chat: Property rights in India', type: 'chat', icon: '💬' },
  ];

  return (
    <div className="flex flex-col h-full">
      <Topbar title={t('My Profile')} subtitle="Manage your account and legal history" />
      <div className="flex-1 overflow-y-auto p-6">
        <motion.div variants={containerVariants} initial="hidden" animate="show" className="max-w-4xl mx-auto space-y-6">

          {/* Profile Card */}
          <motion.div variants={cardVariants} className="glass-card p-6">
            <div className="flex items-start gap-6 flex-wrap">
              {/* Avatar */}
              <div className="relative">
                <motion.div
                  className="w-24 h-24 rounded-2xl bg-mint-500 flex items-center justify-center text-3xl font-bold text-white shadow-sm"
                  whileHover={{ scale: 1.05 }}
                >
                  {user?.avatar}
                </motion.div>
                <motion.button
                  className="absolute -bottom-2 -right-2 w-8 h-8 bg-white shadow-sm flex items-center justify-center text-slate-500 hover:text-slate-800 transition-colors border border-slate-200 rounded-full"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Camera size={14} />
                </motion.button>
              </div>

              {/* Info */}
              <div className="flex-1">
                <div className="flex items-start justify-between gap-3 flex-wrap">
                  <div>
                    <h2 className="text-2xl font-serif font-bold text-slate-900 mb-1">{user?.name}</h2>
                    <div className="flex items-center gap-2">
                      <span className="badge-info capitalize">{user?.type}</span>
                      <span className="badge-success flex items-center gap-1"><Shield size={10} /> Verified</span>
                    </div>
                  </div>
                  {isEditing ? (
                    <div className="flex flex-wrap gap-2">
                      <motion.button
                        onClick={saveProfile}
                        className="btn-primary text-sm flex items-center gap-2"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        Save
                      </motion.button>
                      <motion.button
                        onClick={() => {
                          setIsEditing(false);
                          setEditName(user?.name ?? '');
                          setEditEmail(user?.email ?? '');
                        }}
                        className="btn-secondary text-sm flex items-center gap-2"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        Cancel
                      </motion.button>
                    </div>
                  ) : (
                    <motion.button
                      onClick={() => setIsEditing(true)}
                      className="btn-secondary text-sm flex items-center gap-2"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Edit3 size={14} /> Edit Profile
                    </motion.button>
                  )}
                </div>
                <div className="mt-4">
                  {isEditing ? (
                    <div className="grid gap-4">
                      <div>
                        <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide">{t('Name')}</label>
                        <input
                          value={editName}
                          onChange={(e) => setEditName(e.target.value)}
                          className="input-field mt-2"
                          placeholder={t('Your name')}
                        />
                      </div>
                      <div>
                        <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide">{t('Email')}</label>
                        <input
                          value={editEmail}
                          onChange={(e) => setEditEmail(e.target.value)}
                          className="input-field mt-2"
                          placeholder={t('Your email')}
                        />
                      </div>
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                      {[
                        { icon: Mail, text: user?.email || 'rahul@example.com' },
                        { icon: Phone, text: '+91 98765 43210' },
                        { icon: MapPin, text: 'Hyderabad, Telangana' },
                        { icon: Calendar, text: `Joined ${new Date(DEMO_STATS.joinedDate).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}` },
                        { icon: User, text: lang ? `${lang.flag} ${lang.name}` : 'English' },
                        { icon: Award, text: 'Premium Member' },
                        ...(user?.type === 'lawyer' || user?.type === 'advocate') && user?.barMembership
                          ? [{ icon: Hash, text: `Bar: ${user.barMembership}` }]
                          : [],
                      ].map((item, i) => {
                        const Icon = item.icon;
                        return (
                          <div key={i} className="flex items-center gap-2 text-sm text-slate-600">
                            <Icon size={13} className="text-slate-400 shrink-0" />
                            <span className="truncate">{item.text}</span>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div variants={cardVariants}>
            <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-3">Your Activity</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: 'Documents', value: DEMO_STATS.totalDocuments, icon: FileText, color: 'text-mint-600', bg: 'bg-mint-50' },
                { label: 'AI Chats', value: 47, icon: MessageSquare, color: 'text-mint-600', bg: 'bg-mint-50' },
                { label: 'Consultations', value: DEMO_STATS.lawyerConsultations, icon: Scale, color: 'text-mint-600', bg: 'bg-mint-50' },
                { label: 'Saved Cases', value: DEMO_STATS.savedCases, icon: Award, color: 'text-mint-600', bg: 'bg-mint-50' },
              ].map((s, i) => {
                const Icon = s.icon;
                return (
                  <motion.div key={i} className="glass-card p-4 text-center" whileHover={{ y: -3 }}>
                    <div className={`w-10 h-10 ${s.bg} rounded-xl flex items-center justify-center mx-auto mb-3`}>
                      <Icon size={18} className={s.color} />
                    </div>
                    <div className="text-2xl font-serif font-bold text-slate-900">{s.value}</div>
                    <div className="text-xs text-slate-500 mt-1">{s.label}</div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Recent Documents */}
          <motion.div variants={cardVariants}>
            <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-3">Recent Documents</h3>
            <div className="space-y-3">
              {DEMO_DOCUMENTS.map((doc, i) => (
                <motion.div key={doc.id} className="glass-card p-4 flex items-center gap-4 hover:border-mint-200 transition-all cursor-pointer"
                  whileHover={{ x: 3 }}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08 + 0.3 }}
                >
                  <div className="w-10 h-10 rounded-xl bg-mint-50 border border-mint-100 flex items-center justify-center shrink-0">
                    <FileText size={16} className="text-mint-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-slate-900 truncate">{doc.name}</div>
                    <div className="text-xs text-slate-500 mt-0.5">{doc.type} · {doc.pages} pages</div>
                  </div>
                  <div className="text-xs text-slate-500">{new Date(doc.uploadedAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Activity Timeline */}
          <motion.div variants={cardVariants}>
            <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-3">Activity Timeline</h3>
            <div className="glass-card p-5">
              <div className="relative">
                <div className="absolute left-5 top-0 bottom-0 w-px bg-slate-200" />
                <div className="space-y-5">
                  {timeline.map((item, i) => (
                    <motion.div
                      key={i}
                      className="flex items-start gap-4 pl-2"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.08 + 0.4 }}
                    >
                      <div className="w-8 h-8 glass-card flex items-center justify-center text-base shrink-0 relative z-10">
                        {item.icon}
                      </div>
                      <div className="flex-1 pt-1">
                        <div className="text-sm text-slate-900">{item.event}</div>
                        <div className="text-xs text-slate-500 mt-0.5">{item.date}</div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

        </motion.div>
      </div>
    </div>
  );
}
