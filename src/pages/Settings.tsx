import { motion } from 'framer-motion';
import { useState } from 'react';
import {
  Key, Globe, Bell, Shield, Moon, Volume2,
  ChevronRight, Check, Smartphone, Lock, Trash2, HelpCircle
} from 'lucide-react';
import Topbar from '../components/Layout/Topbar';
import { useAppStore } from '../store/useAppStore';
import { LANGUAGES } from '../data/demoData';
import { useTranslation } from '../context/TranslationContext';

const containerVariants = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.07 } } };
const cardVariants = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.4 } } };

function Toggle({ value, onChange }: { value: boolean; onChange: (v: boolean) => void }) {
  return (
    <motion.button
      onClick={() => onChange(!value)}
      className={`relative w-11 h-6 rounded-full transition-colors ${value ? 'bg-mint-500' : 'bg-slate-200'}`}
      whileTap={{ scale: 0.95 }}
    >
      <motion.div
        className="absolute top-1 w-4 h-4 rounded-full bg-white shadow-sm"
        animate={{ left: value ? '1.5rem' : '0.25rem' }}
        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
      />
    </motion.button>
  );
}

function SettingRow({ icon: Icon, label, desc, children, color = 'text-slate-500' }: {
  icon: React.ElementType; label: string; desc?: string; children?: React.ReactNode; color?: string;
}) {
  return (
    <motion.div
      className="flex items-center justify-between gap-4 py-4 border-b border-slate-100 last:border-0"
      whileHover={{ x: 2 }}
    >
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-mint-50 flex items-center justify-center">
          <Icon size={15} className={color} />
        </div>
        <div>
          <div className="text-sm font-medium text-slate-900">{label}</div>
          {desc && <div className="text-xs text-slate-500 mt-0.5">{desc}</div>}
        </div>
      </div>
      <div className="shrink-0">{children}</div>
    </motion.div>
  );
}

export default function Settings() {
  const { t } = useTranslation();
  const { selectedLanguage, setLanguage, apiKey, setApiKey, darkMode, setDarkMode, settings, updateSettings, clearChat } = useAppStore();
  
  const handleLanguageChange = (code: string) => {
    setLanguage(code);
  };

  const [apiKeyInput, setApiKeyInput] = useState(apiKey);
  const [saved, setSaved] = useState(false);

  const toggle = (key: keyof typeof settings) => updateSettings({ [key]: !settings[key] });

  const saveApiKey = () => {
    setApiKey(apiKeyInput);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="flex flex-col h-full">
      <Topbar title={t('Settings')} subtitle={t('Customize your LEGAL AI experience')} />
      <div className="flex-1 overflow-y-auto p-6">
        <motion.div variants={containerVariants} initial="hidden" animate="show" className="max-w-2xl mx-auto space-y-6">

          {/* AI Configuration */}
          <motion.div variants={cardVariants}>
            <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3 flex items-center gap-2">
              <Key size={12} /> {t('AI Configuration')}
            </h3>
            <div className="glass-card p-5">
              <div className="mb-4">
                <label className="text-sm font-medium text-slate-900 mb-1.5 block">{t('API Key')}</label>
                <p className="text-xs text-slate-600 mb-3">{t('Required for AI chat. Get your free key at')} <a href="https://openrouter.ai" target="_blank" className="text-mint-600 hover:underline">openrouter.ai</a></p>
                <div className="flex gap-3">
                  <input
                    id="settings-api-key"
                    type="password"
                    className="input-field text-sm"
                    placeholder="sk-or-v1-..."
                    value={apiKeyInput}
                    onChange={e => setApiKeyInput(e.target.value)}
                  />
                  <motion.button
                    onClick={saveApiKey}
                    className="btn-primary whitespace-nowrap text-sm px-4 flex items-center gap-2"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {saved ? <><Check size={14} /> {t('Saved!')}</> : t('Save Key')}
                  </motion.button>
                </div>
                {apiKey && (
                  <div className="mt-2 flex items-center gap-1.5 text-xs text-emerald-400">
                    <Check size={11} /> {t('API key is configured')}
                  </div>
                )}
              </div>

              <div>
                <label className="text-sm font-medium text-slate-900 mb-1.5 block">{t('AI Model')}</label>
                <select className="input-field text-sm" defaultValue="gpt-4o">
                  <option value="gpt-4o">{t('GPT-4o (Recommended)')}</option>
                  <option value="gpt-4-turbo">{t('GPT-4 Turbo')}</option>
                  <option value="claude-3-5-sonnet">{t('Claude 3.5 Sonnet')}</option>
                  <option value="gemini-pro">{t('Gemini Pro')}</option>
                </select>
              </div>
            </div>
          </motion.div>



          {/* Language & Region */}
          <motion.div variants={cardVariants}>
            <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3 flex items-center gap-2">
              <Globe size={12} /> {t('Language & Region')}
            </h3>
            <div className="glass-card p-5">
              <label className="text-sm font-medium text-slate-900 mb-3 block">{t('Preferred Language')}</label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                {LANGUAGES.map(lang => (
                  <motion.button
                    key={lang.code}
                    id={`lang-${lang.code}`}
                    onClick={() => handleLanguageChange(lang.code)}
                    className={`flex items-center gap-2 p-3 rounded-xl border text-sm transition-all ${
                      selectedLanguage === lang.code
                        ? 'border-mint-400 bg-mint-50 text-mint-800'
                        : 'border-slate-200 text-slate-600 hover:border-mint-200 hover:text-slate-900'
                    }`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                  >
                    <span className="text-base">{lang.flag}</span>
                    <div className="text-left">
                      <div className="text-xs font-medium">{lang.name}</div>
                      <div className="text-xs opacity-60 text-slate-600">{lang.nativeName}</div>
                    </div>
                    {selectedLanguage === lang.code && <Check size={12} className="ml-auto text-mint-600" />}
                  </motion.button>
                ))}
              </div>

              <div className="mt-5 pt-5 border-t border-slate-100">
                <div className="text-sm font-medium text-slate-900 mb-3">{t('Translate the interface with Google Translate')}</div>
                <p className="text-xs text-slate-500 mb-3">
                  {t('Selected language options now use Google Translate to seamlessly translate the entire website interface.')}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Notifications */}
          <motion.div variants={cardVariants}>
            <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3 flex items-center gap-2">
              <Bell size={12} /> {t('Notifications')}
            </h3>
            <div className="glass-card p-5">
              <SettingRow icon={Bell} label={t('Push Notifications')} desc={t('Get notified about document analysis results')} color="text-mint-600">
                <Toggle value={settings.pushNotifications} onChange={() => toggle('pushNotifications')} />
              </SettingRow>
              <SettingRow icon={Smartphone} label={t('Email Alerts')} desc={t('Weekly summary of your legal activity')} color="text-emerald-500">
                <Toggle value={settings.emailAlerts} onChange={() => toggle('emailAlerts')} />
              </SettingRow>
              <SettingRow icon={Volume2} label={t('Voice Output')} desc={t('Read AI responses aloud using text-to-speech')} color="text-gold-400">
                <Toggle value={settings.voiceOutput} onChange={() => toggle('voiceOutput')} />
              </SettingRow>
            </div>
          </motion.div>

          {/* Privacy & Security */}
          <motion.div variants={cardVariants}>
            <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3 flex items-center gap-2">
              <Shield size={12} /> {t('Privacy & Security')}
            </h3>
            <div className="glass-card p-5">
              <SettingRow icon={Moon} label={t('Dark Mode')} desc={t('Toggle dark theme across the app')} color="text-slate-400">
                <Toggle value={darkMode} onChange={() => setDarkMode(!darkMode)} />
              </SettingRow>
              <SettingRow icon={Lock} label={t('Two-Factor Authentication')} desc={t('Add an extra layer of security to your account')} color="text-emerald-400">
                <Toggle value={settings.twoFactor} onChange={() => toggle('twoFactor')} />
              </SettingRow>
              <SettingRow icon={Shield} label={t('Share Analytics')} desc={t('Help improve LEGAL AI by sharing anonymous usage data')} color="text-cyan-400">
                <Toggle value={settings.analyticsShare} onChange={() => toggle('analyticsShare')} />
              </SettingRow>
              <SettingRow icon={Trash2} label={t('Delete Chat History')} desc={t('Permanently remove all conversation history')} color="text-red-400">
                <motion.button 
                  onClick={() => {
                    if (window.confirm(t('Are you sure you want to delete all chat history?'))) {
                      clearChat();
                    }
                  }}
                  className="text-xs text-red-400 hover:text-red-300 border border-red-500/30 px-3 py-1.5 rounded-lg hover:bg-red-500/5 transition-all" whileHover={{ scale: 1.02 }}
                >
                  {t('Delete All')}
                </motion.button>
              </SettingRow>
            </div>
          </motion.div>

          {/* Help */}
          <motion.div variants={cardVariants}>
            <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3 flex items-center gap-2">
              <HelpCircle size={12} /> {t('Help & Support')}
            </h3>
            <div className="glass-card">
              {[
                { label: t('Documentation'), desc: t('Learn how to use LEGAL AI') },
                { label: t('Contact Support'), desc: t('Get help from our team') },
                { label: t('Report a Bug'), desc: t('Help us improve') },
                { label: t('Privacy Policy'), desc: t('How we handle your data') },
              ].map((item, i) => (
                <motion.button
                  key={i}
                  className="w-full flex items-center justify-between px-5 py-3.5 hover:bg-slate-50 transition-colors border-b border-slate-100 last:border-0"
                  whileHover={{ x: 2 }}
                >
                  <div className="text-left">
                    <div className="text-sm text-slate-900">{item.label}</div>
                    <div className="text-xs text-slate-500">{item.desc}</div>
                  </div>
                  <ChevronRight size={14} className="text-slate-400" />
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* Version */}
          <motion.div variants={cardVariants} className="text-center text-xs text-slate-600 pb-4">
            {t('LEGAL AI v1.0.0 · Built for India · All legal guidance is for educational purposes only')}
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
