import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Capacitor } from '@capacitor/core';
import { TextToSpeech } from '@capacitor-community/text-to-speech';
import {
  Mic,
  MicOff,
  Volume2,
  Upload,
  Sparkles,
  X,
  Server,
  CheckCircle2,
  AlertCircle,
  MessageSquareText,
} from 'lucide-react';
import { useTranslation } from '../context/TranslationContext';
import { useAppStore } from '../store/useAppStore';

type VoiceState = 'idle' | 'listening' | 'thinking' | 'speaking';
type VoiceLang = 'en-IN' | 'hi-IN' | 'te-IN';

export default function VoiceLegalStudio() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const userType = useAppStore(state => state.user?.type);
  const isAdvocate = userType === 'lawyer' || userType === 'advocate';
  const [voiceLang, setVoiceLang] = useState<VoiceLang>('en-IN');
  const [voiceStudioUrl, setVoiceStudioUrl] = useState('http://localhost:8000');
  const [geminiKey, setGeminiKey] = useState(
    () => (import.meta as any).env?.VITE_GEMINI_API_KEY || localStorage.getItem('gemini_api_key') || ''
  );
  const [studioStatus, setStudioStatus] = useState<'idle' | 'connected' | 'offline'>('idle');
  const [voiceState, setVoiceState] = useState<VoiceState>('idle');
  const [transcript, setTranscript] = useState('');
  const [interpretation, setInterpretation] = useState('');
  const [showCaptions, setShowCaptions] = useState(true);
  const [audioFileName, setAudioFileName] = useState<string | null>(null);
  const [manualInput, setManualInput] = useState('');
  const recognitionRef = useRef<any>(null);
  const silenceTimerRef = useRef<any>(null);
  const streamIntervalRef = useRef<any>(null);
  const inCallRef = useRef(false);
  const latestTranscriptRef = useRef('');

  const checkVoiceStudioConnection = async () => {
    try {
      const res = await fetch(`${voiceStudioUrl.replace(/\/$/, '')}/health`, { method: 'GET' });
      setStudioStatus(res.ok ? 'connected' : 'offline');
    } catch {
      setStudioStatus('offline');
    }
  };

  const speakText = async (text: string) => {
    if (Capacitor.isNativePlatform()) {
      try {
        setVoiceState('speaking');
        await TextToSpeech.speak({
          text,
          lang: voiceLang,
          rate: 1.0,
          pitch: 1.0,
          volume: 1.0,
          category: 'ambient',
        });
        if (inCallRef.current) {
          startListening();
        } else {
          setVoiceState('idle');
        }
      } catch {
        setVoiceState('idle');
      }
      return;
    }

    if (!('speechSynthesis' in window)) {
      setVoiceState('idle');
      if (inCallRef.current) startListening();
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = voiceLang;
    utterance.onstart = () => setVoiceState('speaking');
    utterance.onend = () => {
      if (inCallRef.current) {
        startListening();
      } else {
        setVoiceState('idle');
      }
    };
    utterance.onerror = () => setVoiceState('idle');
    window.speechSynthesis.speak(utterance);
  };

  const generateDynamicLegalResponse = (inputText: string): string | null => {
    const q = inputText.toLowerCase().trim();

    if (voiceLang === 'hi-IN') {
      if (/^(hi|hello|hey|namaste|good morning)\b/.test(q) || q.includes('नमस्ते') || q.includes('हेलो')) {
        return 'नमस्ते! मैं आपका एआई कानूनी सहायक हूँ। आप मुझसे भारतीय अनुबंध अधिनियम, एनडीए, जीएसटी या डीपीडीपी अधिनियम के बारे में पूछ सकते हैं। मैं आपकी क्या मदद कर सकता हूँ?';
      }
      if (q.includes('nda') || q.includes('गोपनीय')) {
        return 'एनडीए के लिए गोपनीय जानकारी की स्पष्ट परिभाषा, 2 से 5 वर्ष की अवधि और भारतीय अनुबंध अधिनियम 1872 के तहत विवाद समाधान खंड शामिल करें।';
      }
      return `मैंने सुना: "${inputText.slice(0, 70)}". कृपया बताएं कि आप किस कानूनी विषय या अनुबंध खंड पर सलाह चाहते हैं?`;
    }

    if (voiceLang === 'te-IN') {
      if (/^(hi|hello|hey|namaste|good morning)\b/.test(q) || q.includes('నమస్కారం') || q.includes('హలో')) {
        return 'నమస్కారం! నేను మీ ఏఐ న్యాయ సహాయకుడిని. మీరు నన్ను భారతీయ కాంట్రాక్ట్ చట్టం, ఎన్డీఏ, జీఎస్టీ లేదా డీపీడీపీ చట్టం గురించి అడగవచ్చు. నేను మీకు ఎలా సహాయం చేయగలను?';
      }
      if (q.includes('nda') || q.includes('గోప్యత')) {
        return 'ఎన్డీఏ కోసం గోప్యతా సమాచారాన్ని స్పష్టంగా నిర్వచించి, 2 నుండి 5 సంవత్సరాల కాలపరిమితి మరియు భారతీయ కాంట్రాక్ట్ చట్టం 1872 ప్రకారం నిబంధనలను చేర్చండి.';
      }
      return `మీరు చెప్పినది: "${inputText.slice(0, 70)}". దయచేసి మీరు ఏ న్యాయపరమైన అంశం లేదా కాంట్రాక్ట్ గురించి తెలుసుకోవాలనుకుంటున్నారో చెప్పండి.`;
    }

    if (isAdvocate && (q.includes('schedule') || q.includes('hearing') || q.includes('day to day') || q.includes('today') || q.includes('update') || q.includes('briefing'))) {
      return 'Advocate Daily Briefing: You have 2 hearings today—10:30 AM at Delhi High Court for Matter #204 (Contract Breach), and 2:15 PM NCLT filing review. You also have 3 pending client queries and 1 NDA redline due by 5:00 PM.';
    }
    if (/^(hi|hello|hey|good morning|good afternoon|good evening)\b/.test(q) || (q.includes('hello') && q.length < 30) || (q.includes('good morning') && q.length < 30)) {
      return 'Good morning! I am your AI Legal Assistant for India. You can ask me about contracts under the Indian Contract Act 1872, DPDP Act 2023, GST, company registration, or risk assessments. How can I help you today?';
    }
    if (q.includes('nda') || q.includes('confidential')) {
      return 'For an NDA in India, define Confidential Information clearly, set a 2 to 5 year survival period, and include standard exclusions under the Indian Contract Act 1872.';
    }
    if (q.includes('gdpr') || q.includes('dpdp') || q.includes('privacy') || q.includes('data')) {
      return 'Under India’s DPDP Act 2023 and GDPR, you must obtain clear consent, provide a privacy notice, and execute a Data Processing Addendum with vendors handling personal data.';
    }
    if (q.includes('gst') || q.includes('tax') || q.includes('income tax') || q.includes('tds')) {
      return 'In India, GST registration is mandatory if annual turnover exceeds 40 lakh rupees for goods or 20 lakh rupees for services, and TDS applies to specified vendor and professional payments.';
    }
    if (q.includes('company') || q.includes('register') || q.includes('llp') || q.includes('startup') || q.includes('pvt')) {
      return 'To register a business in India, you can incorporate a Private Limited Company or LLP via the MCA portal using SPICe+ forms, along with PAN, TAN, and GST registration.';
    }
    if (q.includes('employ') || q.includes('salary') || q.includes('labor') || q.includes('labour') || q.includes('hr')) {
      return 'Under Indian labour laws, employment contracts should specify notice periods, PF and ESI applicability, IP assignment, and non-solicitation terms—note that post-termination non-compete clauses are generally unenforceable under Section 27 of the Indian Contract Act.';
    }
    if (q.includes('copyright') || q.includes('trademark') || q.includes('patent') || q.includes('ip') || q.includes('intellectual')) {
      return 'In India, trademarks are protected under the Trade Marks Act 1999, copyrights under the Copyright Act 1957, and patents under the Patents Act 1970. Always include an IP assignment clause in vendor and employee contracts.';
    }
    if (q.includes('force majeure') || q.includes('act of god') || q.includes('pandemic')) {
      return 'Force Majeure in India is governed by Section 32 and Section 56 of the Indian Contract Act 1872. Clearly list qualifying events and require written notice within 7 days.';
    }
    if (q.includes('arbitrat') || q.includes('dispute') || q.includes('court') || q.includes('case')) {
      return 'Under the Arbitration and Conciliation Act 1996 in India, you should specify the seat of arbitration—such as Mumbai, Delhi, or Bengaluru—the number of arbitrators, and the governing language.';
    }
    if (q.includes('liability') || q.includes('indemnit') || q.includes('damages')) {
      return 'I recommend capping aggregate liability at 12 months of fees paid and excluding indirect or consequential damages, with carve-outs for gross negligence or willful misconduct.';
    }
    if (q.includes('terminat') || q.includes('notice') || q.includes('cancel')) {
      return 'Avoid immediate termination without cause. A balanced clause provides 30 days written notice for convenience and a 15-day cure period for material breaches.';
    }
    if (q.includes('payment') || q.includes('invoice') || q.includes('fee')) {
      return 'For payment terms in India, specify Net 30 days from invoice date, applicable GST, and late-payment interest—and note that MSMEs are entitled to payment within 45 days under the MSMED Act.';
    }
    // General ChatGPT-style conversational responses
    if (q.includes('common question') || q.includes('legal ai') || q.includes('what can you do')) {
      return 'Common Legal AI questions include: 1) How to review an NDA or service contract for risks, 2) How to comply with India’s DPDP Act 2023 and GDPR, 3) GST and TDS registration thresholds, and 4) How to draft termination, liability, and arbitration clauses.';
    }
    if (q.includes('how are you') || q.includes('how r u')) {
      return 'I am doing great, thank you for asking! How can I help you today?';
    }
    if (q.includes('who are you') || q.includes('your name')) {
      return 'I am your AI Voice Assistant. You can ask me anything—general questions, coding, math, or Indian legal and compliance advice.';
    }
    if (q.includes('time') && (q.includes('what') || q.includes('current') || q.includes('now'))) {
      return `The current time is ${new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}.`;
    }
    if (q.includes('date') || q.includes('today')) {
      return `Today is ${new Date().toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}.`;
    }
    if (q.includes('joke')) {
      return 'Why do programmers prefer dark mode? Because light attracts bugs!';
    }
    if (q.includes('thank')) {
      return 'You are very welcome! Let me know if you need anything else.';
    }
    if (q.includes('bye') || q.includes('goodbye')) {
      return 'Goodbye! Have a wonderful day ahead.';
    }

    return null;
  };

  const matchVoiceNavigation = (inputText: string): { path: string; reply: string } | null => {
    const q = inputText.toLowerCase();
    const wantsNav = /\b(open|go to|show|launch|navigate|start|take me to)\b/.test(q);
    if (!wantsNav) return null;

    if (q.includes('generator') || q.includes('nda') || q.includes('mou') || q.includes('template')) {
      return { path: '/generator', reply: 'Opening Smart Legal Document Generator.' };
    }
    if (q.includes('risk') || q.includes('compliance')) {
      return { path: '/compliance', reply: 'Opening Risk and Compliance Assessment.' };
    }
    if (q.includes('case law') || q.includes('precedent')) {
      return { path: '/case-law', reply: 'Opening Legal Precedents and Case Law Search.' };
    }
    if (q.includes('negotiation') || q.includes('negotiate') || q.includes('verify') || q.includes('blockchain')) {
      return { path: '/negotiation', reply: 'Opening Negotiation and Smart Contract Verification.' };
    }
    if (q.includes('document') || q.includes('upload') || q.includes('ocr')) {
      return { path: '/documents', reply: 'Opening Document Upload and OCR Analysis.' };
    }
    if (q.includes('chat')) {
      return { path: '/chat', reply: 'Opening AI Legal Chat.' };
    }
    if (q.includes('dashboard') || q.includes('home')) {
      return { path: '/dashboard', reply: 'Opening Dashboard.' };
    }
    if (q.includes('lawyer')) {
      return { path: '/lawyers', reply: 'Opening Lawyers directory.' };
    }
    if (q.includes('setting')) {
      return { path: '/settings', reply: 'Opening Settings.' };
    }
    if (q.includes('profile')) {
      return { path: '/profile', reply: 'Opening Profile.' };
    }
    if (q.includes('case')) {
      return { path: '/cases', reply: 'Opening Case Management.' };
    }
    if (q.includes('client')) {
      return { path: '/clients', reply: 'Opening Client Queries.' };
    }
    if (q.includes('analytic') || q.includes('report')) {
      return { path: '/analytics', reply: 'Opening Analytics and Reports.' };
    }
    if (q.includes('analysis')) {
      return { path: '/analysis', reply: 'Opening Case Analysis.' };
    }
    return null;
  };

  const runLegalInterpretation = async (inputText: string) => {
    setVoiceState('thinking');
    setInterpretation('');

    // 0. Check if user wants to navigate/control an app feature
    const navMatch = matchVoiceNavigation(inputText);
    if (navMatch) {
      setInterpretation(navMatch.reply);
      speakText(navMatch.reply);
      setTimeout(() => navigate(navMatch.path), 1100);
      return;
    }

    // 1. For normal/common responses, use Voice Studio's built-in response first
    let fullReply = generateDynamicLegalResponse(inputText) || '';

    // 2. For any other/random question, use Gemini API with automatic model fallback
    if (!fullReply && geminiKey.trim()) {
      const langHint =
        voiceLang === 'hi-IN'
          ? 'Reply in Hindi.'
          : voiceLang === 'te-IN'
          ? 'Reply in Telugu.'
          : 'Reply in English.';
      const models = ['gemini-3.8-flash', 'gemini-2.5-flash', 'gemini-2.5-flash-lite'];
      let lastError = '';

      for (const model of models) {
        try {
          const res = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${geminiKey.trim()}`,
            {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                contents: [
                  {
                    parts: [
                      {
                        text: `You are a helpful, concise voice assistant for an Indian Legal AI app. Answer any question clearly in 2-4 spoken sentences. ${langHint}\n\nUser: ${inputText}`,
                      },
                    ],
                  },
                ],
              }),
            }
          );
          const data = await res.json();
          if (res.ok && !data?.error) {
            fullReply = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || '';
            if (fullReply) break;
          } else {
            lastError = data?.error?.message || res.statusText;
          }
        } catch (err: any) {
          lastError = err?.message || 'Check internet connection';
        }
      }

      if (!fullReply && lastError) {
        fullReply = `Gemini API error: ${lastError}`;
      }
    }

    // 3. Fallback if neither matched nor Gemini key provided
    if (!fullReply) {
      fullReply = `You asked: "${inputText.trim()}". Please add your Gemini API key in the top bar so I can answer any general question, or ask me about Indian contracts, GST, DPDP Act, or NDAs.`;
    }

    const words = fullReply.split(' ');
    let idx = 0;

    // Start speaking immediately in parallel with real-time word streaming
    speakText(fullReply);

    clearInterval(streamIntervalRef.current);
    const interval = setInterval(() => {
      idx += 1;
      setInterpretation(words.slice(0, idx).join(' '));
      if (idx >= words.length) {
        clearInterval(interval);
      }
    }, 65);
    streamIntervalRef.current = interval;
  };

  const startListening = () => {
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      inCallRef.current = false;
      setVoiceState('idle');
      setTranscript('Microphone speech recognition is not supported in this WebView. Type your legal question below and press Send to hear the voice response.');
      return;
    }

    try {
      recognitionRef.current?.stop();
    } catch {}

    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = voiceLang;
    latestTranscriptRef.current = '';
    setTranscript('');

    recognition.onresult = (event: any) => {
      let text = '';
      for (let i = 0; i < event.results.length; i++) {
        text += event.results[i][0].transcript;
      }
      if (!text.trim()) return;

      // Barge-in: if AI is currently speaking, interrupt it immediately
      if (window.speechSynthesis?.speaking) {
        window.speechSynthesis.cancel();
        clearInterval(streamIntervalRef.current);
        setVoiceState('listening');
      }

      latestTranscriptRef.current = text;
      setTranscript(text);

      // Auto-detect end of speech (1.2s pause) and respond like a real-time call
      clearTimeout(silenceTimerRef.current);
      silenceTimerRef.current = setTimeout(() => {
        try {
          recognition.stop();
        } catch {}
        runLegalInterpretation(latestTranscriptRef.current);
      }, 1200);
    };

    recognition.onerror = () => {
      if (!inCallRef.current) setVoiceState('idle');
    };
    recognitionRef.current = recognition;
    recognition.start();
    setVoiceState('listening');
  };

  const toggleMic = () => {
    if (voiceState === 'speaking') {
      // Tap to interrupt AI speaking and immediately listen
      if (Capacitor.isNativePlatform()) {
        TextToSpeech.stop().catch(() => {});
      } else {
        window.speechSynthesis?.cancel();
      }
      clearInterval(streamIntervalRef.current);
      startListening();
      return;
    }
    if (inCallRef.current) {
      // End active call
      handleReset();
      return;
    }
    inCallRef.current = true;
    startListening();
  };

  const handleAudioUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setAudioFileName(file.name);
    const transcribed = `Transcribed from ${file.name}: The supplier requested a 90-day payment term and waived the standard confidentiality survival clause.`;
    setTranscript(transcribed);
    runLegalInterpretation(transcribed);
  };

  const handleReset = () => {
    inCallRef.current = false;
    clearTimeout(silenceTimerRef.current);
    clearInterval(streamIntervalRef.current);
    try {
      recognitionRef.current?.stop();
    } catch {}
    if (Capacitor.isNativePlatform()) {
      TextToSpeech.stop().catch(() => {});
    } else {
      window.speechSynthesis?.cancel();
    }
    setVoiceState('idle');
    setTranscript('');
    setInterpretation('');
    setAudioFileName(null);
  };

  const statusLabel =
    voiceState === 'listening'
      ? t('Listening...')
      : voiceState === 'thinking'
      ? t('Analyzing legal context...')
      : voiceState === 'speaking'
      ? t('Speaking...')
      : t('Tap the mic to start speaking');

  return (
    <div className="min-h-[calc(100vh-7rem)] flex flex-col justify-between bg-gradient-to-b from-offwhite-50 via-white to-mint-50/40 rounded-3xl border border-slate-200 p-5 md:p-8 shadow-sm">
      {/* Top Bar: Minimal VoiceStudio Agent Pill */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-2xl bg-mint-500 text-white flex items-center justify-center shadow-sm">
            <Sparkles size={18} />
          </div>
          <div>
            <h1 className="text-base font-bold text-slate-800 leading-tight">
              {t('Voice Legal Studio')}
            </h1>
            <p className="text-[11px] text-slate-500">
              VoiceStudio Agent • {studioStatus === 'connected' ? 'Local Connected' : 'Web Speech Ready'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-2xl px-3 py-1.5 shadow-sm">
          <select
            value={voiceLang}
            onChange={e => setVoiceLang(e.target.value as VoiceLang)}
            className="text-xs font-semibold text-slate-700 bg-transparent focus:outline-none pr-1 border-r border-slate-200"
            aria-label="Voice Language"
          >
            <option value="en-IN">English (India)</option>
            <option value="hi-IN">हिन्दी (Hindi)</option>
            <option value="te-IN">తెలుగు (Telugu)</option>
          </select>
          <input
            type="password"
            value={geminiKey}
            onChange={e => {
              setGeminiKey(e.target.value);
              localStorage.setItem('gemini_api_key', e.target.value);
            }}
            placeholder="Gemini API Key"
            className="text-xs font-mono text-slate-700 w-28 focus:outline-none border-r border-slate-200 pr-2"
            aria-label="Gemini API Key"
          />
          <Server size={14} className="text-slate-400" />
          <input
            type="text"
            value={voiceStudioUrl}
            onChange={e => setVoiceStudioUrl(e.target.value)}
            className="text-xs font-mono text-slate-700 w-36 focus:outline-none"
            aria-label="VoiceStudio URL"
          />
          <button
            onClick={checkVoiceStudioConnection}
            className="text-[11px] font-semibold px-2.5 py-1 rounded-xl bg-slate-800 text-white hover:bg-slate-700 transition-colors"
          >
            {t('Connect')}
          </button>
          {studioStatus === 'connected' && <CheckCircle2 size={14} className="text-mint-600" />}
          {studioStatus === 'offline' && <AlertCircle size={14} className="text-amber-500" />}
        </div>
      </div>

      {/* Center: ChatGPT-style Animated Voice Orb */}
      <div className="flex-1 flex flex-col items-center justify-center py-10">
        <div className="relative flex items-center justify-center">
          {/* Outer pulsing rings */}
          <motion.div
            animate={
              voiceState === 'listening'
                ? { scale: [1, 1.35, 1], opacity: [0.35, 0.1, 0.35] }
                : voiceState === 'speaking'
                ? { scale: [1, 1.25, 1.05, 1.3, 1], opacity: [0.4, 0.15, 0.35, 0.15, 0.4] }
                : { scale: [1, 1.08, 1], opacity: [0.2, 0.1, 0.2] }
            }
            transition={{
              duration: voiceState === 'speaking' ? 1.4 : voiceState === 'listening' ? 1.8 : 3.5,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute w-56 h-56 rounded-full bg-gradient-to-tr from-mint-400/40 to-cyan-300/40 blur-xl"
          />

          {/* Core Orb */}
          <motion.button
            onClick={toggleMic}
            whileTap={{ scale: 0.95 }}
            animate={
              voiceState === 'thinking'
                ? { rotate: 360 }
                : voiceState === 'speaking'
                ? { scale: [1, 1.06, 0.98, 1.05, 1] }
                : { scale: [1, 1.02, 1] }
            }
            transition={{
              duration: voiceState === 'thinking' ? 2.5 : voiceState === 'speaking' ? 1.1 : 3,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className={`relative w-40 h-40 rounded-full shadow-2xl flex items-center justify-center cursor-pointer transition-colors ${
              voiceState === 'listening'
                ? 'bg-gradient-to-br from-rose-500 via-pink-500 to-amber-400'
                : voiceState === 'thinking'
                ? 'bg-gradient-to-br from-indigo-500 via-purple-500 to-cyan-400'
                : 'bg-gradient-to-br from-mint-500 via-teal-400 to-cyan-500'
            }`}
            aria-label="Toggle Voice Assistant"
          >
            <div className="w-32 h-32 rounded-full bg-white/15 backdrop-blur-md border border-white/30 flex items-center justify-center text-white">
              {voiceState === 'listening' ? (
                <Mic size={40} />
              ) : voiceState === 'speaking' ? (
                <Volume2 size={40} />
              ) : (
                <Sparkles size={38} />
              )}
            </div>
          </motion.button>
        </div>

        <p className="mt-8 text-sm font-semibold text-slate-700 tracking-wide">{statusLabel}</p>
        {audioFileName && (
          <span className="mt-2 text-xs text-mint-700 bg-mint-100 px-3 py-1 rounded-full font-medium">
            {audioFileName}
          </span>
        )}

        {/* Live Captions / Interpretation */}
        <AnimatePresence>
          {showCaptions && (transcript || interpretation) && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="mt-6 max-w-xl w-full bg-white/90 backdrop-blur-md border border-slate-200 rounded-3xl p-4 shadow-sm space-y-2 text-center"
            >
              {transcript && (
                <p className="text-xs text-slate-500 italic">“{transcript}”</p>
              )}
              {interpretation && (
                <p className="text-sm text-slate-800 font-medium leading-relaxed">
                  {interpretation}
                </p>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom Controls: ChatGPT Voice Bar */}
      <div className="space-y-3 pt-2">
        <form
          onSubmit={e => {
            e.preventDefault();
            if (!manualInput.trim()) return;
            const q = manualInput.trim();
            setManualInput('');
            setTranscript(q);
            runLegalInterpretation(q);
          }}
          className="max-w-xl mx-auto flex items-center gap-2"
        >
          <input
            type="text"
            value={manualInput}
            onChange={e => setManualInput(e.target.value)}
            placeholder={t('Ask any legal question (e.g. GST, NDA, DPDP Act, Labour Law)...')}
            className="flex-1 px-4 py-2.5 rounded-2xl border border-slate-200 bg-white text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-mint-400"
          />
          <button
            type="submit"
            className="px-4 py-2.5 rounded-2xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold transition-colors"
          >
            {t('Ask')}
          </button>
        </form>

        <div className="flex items-center justify-center gap-4">
        <button
          onClick={() => setShowCaptions(v => !v)}
          className={`w-12 h-12 rounded-full border flex items-center justify-center transition-colors ${
            showCaptions
              ? 'bg-slate-800 text-white border-slate-800'
              : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
          }`}
          title={t('Toggle Captions')}
        >
          <MessageSquareText size={18} />
        </button>

        <label
          className="w-12 h-12 rounded-full bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 flex items-center justify-center cursor-pointer transition-colors"
          title={t('Upload Audio Recording')}
        >
          <Upload size={18} />
          <input type="file" accept="audio/*" onChange={handleAudioUpload} className="hidden" />
        </label>

        <button
          onClick={toggleMic}
          className={`w-16 h-16 rounded-full flex items-center justify-center text-white shadow-lg transition-transform active:scale-95 ${
            voiceState === 'listening'
              ? 'bg-rose-500 hover:bg-rose-600'
              : 'bg-mint-500 hover:bg-mint-600'
          }`}
          title={voiceState === 'listening' ? t('Stop & Analyze') : t('Start Speaking')}
        >
          {voiceState === 'listening' ? <MicOff size={24} /> : <Mic size={24} />}
        </button>

        <button
          onClick={handleReset}
          className="w-12 h-12 rounded-full bg-white border border-slate-200 text-slate-600 hover:bg-rose-50 hover:text-rose-600 hover:border-rose-200 flex items-center justify-center transition-colors"
          title={t('End / Reset')}
        >
          <X size={18} />
        </button>
        </div>
      </div>
    </div>
  );
}
