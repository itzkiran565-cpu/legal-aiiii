import { motion, AnimatePresence } from 'framer-motion';
import { useState, useRef, useEffect } from 'react';
import { Send, Trash2, Copy, Volume2, Sparkles, Bot, User, Loader2 } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import Topbar from '../components/Layout/Topbar';
import { useAppStore } from '../store/useAppStore';
import { LANGUAGES } from '../data/demoData';
import { useTranslation } from '../context/TranslationContext';

const SYSTEM_PROMPT = (lang: string) => {
  const langName = LANGUAGES.find(l => l.code === lang)?.name || 'English';
  return `You are LEGAL AI, an expert Indian legal assistant. You ONLY provide guidance based on Indian law (IPC, CPC, Constitution of India, consumer protection laws, tenant laws, labour laws, etc.). 
Always respond in ${langName}. Be clear, helpful, and empathetic. Structure answers with headings and bullet points. 
Always add a disclaimer that this is general legal information and to consult a qualified advocate for specific cases.
Never discuss laws from other countries unless asked comparatively.`;
};

export default function Chat() {
  const { t } = useTranslation();
  const { messages, addMessage, setTyping, isTyping, clearChat, selectedLanguage, apiKey, settings } = useAppStore();
  const [input, setInput] = useState('');
  const bottomRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages, isTyping]);

  const sendMessage = async () => {
    const text = input.trim();
    if (!text) return;
    setInput('');
    addMessage({ role: 'user', content: text });
    setTyping(true);

    if (!apiKey) {
      await new Promise(r => setTimeout(r, 800));
      addMessage({ role: 'assistant', content: `**⚠️ API Key Required**\n\nTo chat with the AI, please add your API key.\n\nClick the **🔑 API Key** button in the top right to set it up.\n\n> You can get a free key at [openrouter.ai](https://openrouter.ai)` });
      setTyping(false);
      return;
    }

    try {
      const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': window.location.origin,
          'X-Title': 'LEGAL AI India',
        },
        body: JSON.stringify({
          model: 'openai/gpt-4o',
          messages: [
            { role: 'system', content: SYSTEM_PROMPT(selectedLanguage) },
            ...messages.slice(-10).map(m => ({ role: m.role, content: m.content })),
            { role: 'user', content: text },
          ],
          max_tokens: 1024,
        }),
      });
      
      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        const errorMsg = errorData?.error?.message || `API Error (${res.status})`;
        addMessage({ role: 'assistant', content: `**⚠️ API Error**\n\n${errorMsg}\n\nPlease check your API key and try again.` });
        setTyping(false);
        return;
      }
      
      const data = await res.json();
      const reply = data.choices?.[0]?.message?.content || 'Sorry, I could not process your request. Please try again.';
      addMessage({ role: 'assistant', content: reply });
      if (settings.voiceOutput) {
        speak(reply);
      }
    } catch (err) {
      addMessage({ role: 'assistant', content: '**Network Error** — Could not reach the AI. Please check your connection and API key.' });
    }
    setTyping(false);
  };

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); }
  };

  const speak = (text: string) => {
    if (!window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const utt = new SpeechSynthesisUtterance(text.replace(/[#*`]/g, ''));
    utt.lang = selectedLanguage === 'hi' ? 'hi-IN' : selectedLanguage === 'te' ? 'te-IN' : 'en-IN';
    window.speechSynthesis.speak(utt);
  };

  const copy = (text: string) => navigator.clipboard.writeText(text);

  const suggested = [
    'What are my rights as a tenant in India?',
    'How to file an FIR online?',
    'Explain Section 498A IPC in simple terms',
    'What is the process to file a consumer complaint?',
  ];

  return (
    <div className="flex flex-col h-full">
      <Topbar
        title={t('AI Legal Chat')}
        subtitle="Powered by GPT-4 · Indian Law Jurisdiction"
      />

      {/* Toolbar */}
      <div className="flex items-center gap-2 px-6 py-2 border-b border-slate-200 bg-white">
          <div className="flex-1" />
        <button onClick={clearChat} className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-red-400 px-3 py-1.5 rounded-lg hover:bg-red-500/5 transition-all">
          <Trash2 size={12} /> Clear Chat
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 md:px-8 py-6 space-y-6">
        {messages.length === 0 && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col items-center justify-center h-full text-center py-20">
            <motion.div animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.05, 1] }} transition={{ duration: 4, repeat: Infinity }} className="w-20 h-20 rounded-2xl bg-mint-100 flex items-center justify-center mb-5 border border-mint-200 shadow-sm">
              <Bot size={36} className="text-mint-700" />
            </motion.div>
            <h2 className="text-2xl font-serif font-bold text-slate-900 mb-2">Ask LEGAL AI Anything</h2>
            <p className="text-slate-500 mb-8 max-w-sm">Get instant legal guidance in your language. From tenant rights to consumer protection — I'm here to help.</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 w-full max-w-lg">
              {suggested.map((s, i) => (
                <motion.button key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
                  onClick={() => { setInput(s); textareaRef.current?.focus(); }}
                  className="bg-white border border-slate-200 p-3 text-left text-sm text-slate-600 hover:text-slate-900 hover:border-mint-300 hover:bg-mint-50 shadow-sm transition-all rounded-xl"
                  whileHover={{ x: 3 }}
                >
                  <Sparkles size={12} className="text-mint-500 mb-1" />
                  {s}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}

        <AnimatePresence initial={false}>
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {msg.role === 'assistant' && (
                <div className="w-8 h-8 rounded-xl bg-mint-100 flex items-center justify-center shrink-0 mt-1 border border-mint-200 shadow-sm">
                  <Bot size={16} className="text-mint-700" />
                </div>
              )}
              <div className={`max-w-[75%] group ${msg.role === 'user' ? 'items-end' : 'items-start'} flex flex-col gap-1`}>
                <div className={msg.role === 'user' ? 'chat-bubble-user' : 'chat-bubble-ai'}>
                  {msg.role === 'assistant' ? (
                    <div className="prose-legal text-sm">
                      <ReactMarkdown remarkPlugins={[remarkGfm]}>{msg.content}</ReactMarkdown>
                    </div>
                  ) : (
                    <p className="text-sm">{msg.content}</p>
                  )}
                </div>
                <div className={`flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                  <button onClick={() => copy(msg.content)} className="w-6 h-6 bg-slate-50 flex items-center justify-center text-slate-500 border border-slate-200 rounded hover:text-slate-900 transition-colors" title="Copy">
                    <Copy size={11} />
                  </button>
                  {msg.role === 'assistant' && (
                    <button onClick={() => speak(msg.content)} className="w-6 h-6 bg-slate-50 flex items-center justify-center text-slate-500 border border-slate-200 rounded hover:text-emerald-500 transition-colors" title="Listen">
                      <Volume2 size={11} />
                    </button>
                  )}
                  <span className="text-xs text-slate-500">{new Date(msg.timestamp).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}</span>
                </div>
              </div>
              {msg.role === 'user' && (
                <div className="w-8 h-8 rounded-xl bg-slate-200 flex items-center justify-center shrink-0 mt-1 shadow-sm">
                  <User size={14} className="text-slate-600" />
                </div>
              )}
            </motion.div>
          ))}
        </AnimatePresence>

        {isTyping && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex gap-3">
            <div className="w-8 h-8 rounded-xl bg-mint-100 flex items-center justify-center shrink-0 border border-mint-200 shadow-sm">
              <Bot size={16} className="text-mint-700" />
            </div>
            <div className="chat-bubble-ai flex items-center gap-2">
              <Loader2 size={14} className="animate-spin text-mint-600" />
              <span className="text-sm text-slate-500">Analyzing your question...</span>
            </div>
          </motion.div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input Area */}
      <div className="px-4 md:px-8 py-4 border-t border-slate-200 bg-slate-50">
        <div className="flex items-end gap-3 bg-white border border-slate-200 p-3 rounded-2xl shadow-sm">
          <textarea
            ref={textareaRef}
            id="chat-input"
            rows={1}
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={handleKey}
            placeholder="Ask any legal question... (Shift+Enter for new line)"
            className="flex-1 bg-transparent text-slate-900 placeholder-slate-400 resize-none text-sm outline-none max-h-32 py-1"
            style={{ height: 'auto' }}
            onInput={e => { const t = e.target as HTMLTextAreaElement; t.style.height = 'auto'; t.style.height = t.scrollHeight + 'px'; }}
          />
          <motion.button
            id="chat-send"
            onClick={sendMessage}
            disabled={!input.trim() || isTyping}
            className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-600 to-primary-500 flex items-center justify-center text-white disabled:opacity-40 disabled:cursor-not-allowed shrink-0"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
          >
            <Send size={16} />
          </motion.button>
        </div>
        <p className="text-center text-xs text-slate-600 mt-2">LEGAL AI provides general information based on Indian law. Always consult a licensed advocate.</p>
      </div>

    </div>
  );
}
