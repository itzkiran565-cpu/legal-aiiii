import { useMemo, useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import Topbar from '../components/Layout/Topbar';
import { useTranslation } from '../context/TranslationContext';
import { useAppStore } from '../store/useAppStore';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Sparkles, Loader2, Copy, AlertCircle, FileText, CheckCircle2, ChevronRight, KeyRound } from 'lucide-react';
import { motion } from 'framer-motion';

const toolDefinitions = [
  {
    id: 'document-drafting',
    title: 'Document Drafting',
    description: 'Generate petitions, notices, agreements and case filings with AI-assisted templates.',
    details: 'This tool uses AI to create customized legal drafts adapted to your specific case facts. Use it to produce professional notices, complaints, affidavits, and settlement documents rapidly.',
    actions: [
      'Draft a settlement agreement for a property dispute',
      'Create a legal notice for non-payment of dues',
      'Generate a petition for interim relief under CPC',
    ],
    placeholder: 'Provide the case background, parties, and desired document type. For example: "Draft a legal notice on behalf of my client Ravi against Shyam for a bounced cheque of Rs 50,000 under Section 138 NI Act."',
    icon: FileText,
    color: 'from-blue-500 to-indigo-600',
    bg: 'bg-blue-50',
    text: 'text-blue-700',
    systemPrompt: 'Act as an expert Indian legal draftsman. Create a professional, correctly formatted draft based on the user\'s input applying relevant Indian laws. Use proper markdown formatting with clear headings, placeholders like [Date] or [Name] for missing information, and standard legal boilerplate where necessary. Do not provide conversational filler; output only the drafted document.',
  },
  {
    id: 'evidence-summary',
    title: 'Evidence Summary',
    description: 'Extract key facts, dates, parties and issues from case documents and filings.',
    details: 'The evidence summary tool helps you review vast amounts of text quickly by highlighting the most important facts, witnesses, deadlines, and core legal elements.',
    actions: [
      'Summarize witness statements from the latest filings',
      'Extract key dates from the case record',
      'Identify critical contract clauses for review',
    ],
    placeholder: 'Paste case materials, filings, or witness notes here. The AI will extract parties, dates, issues, and recommended next steps.',
    icon: Sparkles,
    color: 'from-emerald-500 to-teal-600',
    bg: 'bg-emerald-50',
    text: 'text-emerald-700',
    systemPrompt: 'Act as an expert Indian legal analyst. Analyze the provided facts or text and produce a highly structured Evidence Summary. Use markdown lists. Always include these specific headings: **Parties Involved**, **Key Facts & Timeline**, **Important Dates**, **Core Legal Issues**, and **Recommended Next Steps**.',
  },
  {
    id: 'hearing-preparation',
    title: 'Hearing Preparation',
    description: 'Build hearing checklists, witness questions and next-step briefs for court sessions.',
    details: 'Use this tool to define your hearing agenda, formulate precise cross-examination questions, and gather a checklist of documents needed for your next court appearance.',
    actions: [
      'Prepare a court checklist for an injunction hearing',
      'Draft cross-examination questions for a hostile witness',
      'Plan the argument flow for final arguments',
    ],
    placeholder: 'Enter the hearing date, case type, court name, and key issues. The AI will create a comprehensive checklist, witness questions, and a brief argument summary.',
    icon: CheckCircle2,
    color: 'from-amber-500 to-orange-600',
    bg: 'bg-amber-50',
    text: 'text-amber-700',
    systemPrompt: 'Act as an expert Indian litigation lawyer. Based on the user\'s input about an upcoming case hearing in an Indian court, create a comprehensive hearing preparation brief. Use markdown. Include headings for: **Hearing Checklist**, **Key Legal Arguments**, **Potential Questions for Witness/Opposing Counsel**, and **Necessary Documents & Citations**.',
  },
  {
    id: 'settlement-strategy',
    title: 'Settlement Strategy',
    description: 'Assess settlement options, risk exposure and negotiation points for each case.',
    details: 'Evaluate the pros and cons of settlement, compare litigation risks, and receive actionable negotiation tactics tailored to your dispute.',
    actions: [
      'Evaluate settlement risks for a client proposal',
      'List negotiation points for an upcoming mediation',
      'Compare financial outcomes for settlement vs litigation',
    ],
    placeholder: 'Describe the dispute, client goals, financial stakes, and any prior offers. The AI will generate settlement recommendations, risk factors, and negotiation priorities.',
    icon: ChevronRight,
    color: 'from-purple-500 to-pink-600',
    bg: 'bg-purple-50',
    text: 'text-purple-700',
    systemPrompt: 'Act as an expert Indian legal strategist and mediator. Analyze the dispute and provide a robust settlement strategy. Use markdown. Include headings for: **Settlement Objectives**, **Risk Exposure (Litigation vs Settlement)**, **Key Negotiation Points & Leverage**, and **Draft Settlement Terms/Offers**.',
  },
];

export default function AnalysisTools() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { apiKey, selectedLanguage } = useAppStore();
  
  const [prompt, setPrompt] = useState('');
  const [output, setOutput] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const selectedToolId = searchParams.get('tool');
  const selectedTool = useMemo(
    () => toolDefinitions.find((tool) => tool.id === selectedToolId) ?? toolDefinitions[0],
    [selectedToolId]
  );

  useEffect(() => {
    setPrompt(selectedTool.placeholder);
    setOutput('');
    setError(null);
    setIsGenerating(false);
  }, [selectedTool.id]);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    
    if (!apiKey) {
      setError('API Key is required to use AI tools. Please configure it in your Settings.');
      return;
    }

    setIsGenerating(true);
    setError(null);
    setOutput('');

    try {
      const languageInstruction = `Please provide your response in the following language code: ${selectedLanguage}. If 'en', use English.`;
      const fullSystemPrompt = `${selectedTool.systemPrompt}\n\n${languageInstruction}`;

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
            { role: 'system', content: fullSystemPrompt },
            { role: 'user', content: prompt.trim() },
          ],
          temperature: 0.7,
          max_tokens: 2000,
        }),
      });

      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData?.error?.message || `API Error (${res.status})`);
      }

      const data = await res.json();
      const reply = data.choices?.[0]?.message?.content;
      
      if (!reply) throw new Error('Received empty response from AI.');
      
      setOutput(reply);
    } catch (err: any) {
      console.error('Generation error:', err);
      setError(err.message || 'An unexpected error occurred while generating the result.');
    } finally {
      setIsGenerating(false);
    }
  };

  const copyToClipboard = () => {
    if (output) {
      navigator.clipboard.writeText(output);
      // Optional: Add a brief toast or checkmark animation here
    }
  };

  return (
    <div className="flex-1 flex flex-col bg-offwhite-100">
      <Topbar title={t('Case Analysis Tools')} />
      
      <div className="px-4 md:px-8 pb-28">
        <div className="mb-8 max-w-5xl mx-auto">
          <h2 className="text-2xl font-semibold text-slate-900 mb-2">{t('AI-Powered Analysis')}</h2>
          <p className="text-sm text-slate-500 max-w-2xl">
            {t('Leverage advanced AI models to automatically draft documents, summarize vast amounts of evidence, prepare for hearings, and strategize settlements.')}
          </p>
        </div>

        <div className="flex flex-col gap-6 lg:flex-row max-w-6xl mx-auto">
          {/* Sidebar Tools Menu */}
          <div className="w-full lg:w-1/3 space-y-4">
            {toolDefinitions.map((tool) => {
              const ToolIcon = tool.icon;
              const isSelected = tool.id === selectedTool.id;
              
              return (
                <button
                  key={tool.id}
                  type="button"
                  onClick={() => navigate(`/analysis/tools?tool=${tool.id}`)}
                  className={`w-full text-left rounded-3xl border p-5 transition-all duration-300 relative overflow-hidden group ${
                    isSelected
                      ? 'border-mint-200 bg-white shadow-md shadow-mint-500/5 translate-x-1 lg:translate-x-2'
                      : 'border-slate-200 bg-slate-50 hover:bg-white hover:shadow-sm hover:border-slate-300'
                  }`}
                >
                  {isSelected && (
                    <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-b from-mint-400 to-mint-600 rounded-l-3xl" />
                  )}
                  <div className="flex gap-4 items-start">
                    <div className={`mt-1 p-2 rounded-xl shrink-0 ${isSelected ? tool.bg : 'bg-slate-100'} transition-colors`}>
                      <ToolIcon size={20} className={isSelected ? tool.text : 'text-slate-500'} />
                    </div>
                    <div>
                      <div className={`font-semibold text-base mb-1 ${isSelected ? 'text-slate-900' : 'text-slate-700'}`}>
                        {t(tool.title)}
                      </div>
                      <div className="text-xs leading-relaxed text-slate-500 line-clamp-2">
                        {t(tool.description)}
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Main Tool Workspace */}
          <div className="w-full lg:w-2/3 flex flex-col gap-6">
            
            {/* Tool Header */}
            <div className="glass-card p-6 md:p-8 relative overflow-hidden">
              <div className={`absolute top-0 right-0 w-64 h-64 bg-gradient-to-br ${selectedTool.color} opacity-5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2`} />
              
              <div className="flex items-start justify-between gap-4 mb-4 relative z-10">
                <div className="flex items-center gap-3">
                  <div className={`p-3 rounded-2xl ${selectedTool.bg}`}>
                    <selectedTool.icon size={24} className={selectedTool.text} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-serif font-bold text-slate-900">{t(selectedTool.title)}</h3>
                  </div>
                </div>
              </div>
              <p className="text-slate-600 leading-relaxed text-sm relative z-10">{t(selectedTool.details)}</p>
            </div>

            {/* Missing API Key Alert */}
            {!apiKey && (
              <div className="rounded-2xl border border-rose-200 bg-rose-50 p-4 flex gap-3 items-start shadow-sm">
                <KeyRound size={20} className="text-rose-500 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-medium text-rose-800 mb-1">{t('API Key Required')}</h4>
                  <p className="text-sm text-rose-600 mb-3">{t('You need an API key to use the AI analysis tools.')}</p>
                  <button 
                    onClick={() => navigate('/settings')}
                    className="text-xs font-medium px-4 py-2 bg-rose-600 text-white rounded-lg hover:bg-rose-700 transition-colors shadow-sm"
                  >
                    Configure in Settings
                  </button>
                </div>
              </div>
            )}

            {/* Input Section */}
            <div className="glass-card p-6 md:p-8 space-y-6">
              
              {/* Quick Actions */}
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-3">{t('Try an example')}</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedTool.actions.map((action) => (
                    <button
                      key={action}
                      type="button"
                      onClick={() => {
                        setPrompt(action);
                        setOutput('');
                        setError(null);
                      }}
                      className="px-4 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs text-slate-600 hover:bg-mint-50 hover:text-mint-700 hover:border-mint-200 transition-all text-left"
                    >
                      {t(action)}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex justify-between items-end mb-2">
                  <label htmlFor="tool-input" className="block text-sm font-semibold text-slate-800">
                    {t('Case Details & Context')}
                  </label>
                  <span className="text-xs text-slate-400">{prompt.length} chars</span>
                </div>
                <textarea
                  id="tool-input"
                  rows={6}
                  value={prompt}
                  onChange={(event) => setPrompt(event.target.value)}
                  className="w-full rounded-2xl border border-slate-200 bg-white px-5 py-4 text-sm text-slate-800 shadow-inner focus:border-mint-500 focus:ring-2 focus:ring-mint-100 transition-all resize-y outline-none"
                  placeholder={t(selectedTool.placeholder)}
                />
              </div>

              {error && (
                <div className="p-4 rounded-xl bg-rose-50 border border-rose-100 flex items-start gap-3">
                  <AlertCircle size={18} className="text-rose-600 shrink-0 mt-0.5" />
                  <p className="text-sm text-rose-700">{error}</p>
                </div>
              )}

              <button
                type="button"
                onClick={handleGenerate}
                disabled={isGenerating || prompt.trim().length === 0 || !apiKey}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-slate-900 px-8 py-3.5 text-sm font-medium text-white transition-all hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed shadow-sm hover:shadow-md"
              >
                {isGenerating ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    {t('Analyzing & Generating...')}
                  </>
                ) : (
                  <>
                    <Sparkles size={18} />
                    {t('Generate Result')}
                  </>
                )}
              </button>
            </div>

            {/* Output Section */}
            {(output || isGenerating) && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-card p-6 md:p-8"
              >
                <div className="flex items-center justify-between gap-3 mb-6 pb-4 border-b border-slate-100">
                  <h4 className="text-base font-semibold text-slate-900 flex items-center gap-2">
                    <selectedTool.icon size={18} className={selectedTool.text} />
                    {t('Generated Result')}
                  </h4>
                  {output && !isGenerating && (
                    <button
                      type="button"
                      onClick={copyToClipboard}
                      className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors shadow-sm"
                    >
                      <Copy size={14} />
                      {t('Copy Output')}
                    </button>
                  )}
                </div>
                
                {isGenerating ? (
                  <div className="space-y-4 py-4 animate-pulse">
                    <div className="h-4 bg-slate-100 rounded-full w-3/4"></div>
                    <div className="h-4 bg-slate-100 rounded-full w-full"></div>
                    <div className="h-4 bg-slate-100 rounded-full w-5/6"></div>
                    <div className="h-4 bg-slate-100 rounded-full w-full"></div>
                    <div className="h-4 bg-slate-100 rounded-full w-2/3"></div>
                  </div>
                ) : (
                  <div className="prose-legal max-w-none">
                    <ReactMarkdown remarkPlugins={[remarkGfm]}>{output}</ReactMarkdown>
                  </div>
                )}
              </motion.div>
            )}
            
          </div>
        </div>
      </div>
    </div>
  );
}
