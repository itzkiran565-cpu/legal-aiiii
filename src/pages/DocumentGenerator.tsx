import { useState } from 'react';
import { FileText, Sparkles, Download, Copy, Check, Globe, ShieldCheck, Building2 } from 'lucide-react';
import { useTranslation } from '../context/TranslationContext';

type TemplateType = 'nda' | 'mou' | 'partnership' | 'employment' | 'privacy';

interface TemplateConfig {
  id: TemplateType;
  name: string;
  description: string;
  badge: string;
}

const TEMPLATES: TemplateConfig[] = [
  { id: 'nda', name: 'Non-Disclosure Agreement (NDA)', description: 'Mutual or one-way confidentiality agreement protecting trade secrets and IP.', badge: 'Popular' },
  { id: 'mou', name: 'Memorandum of Understanding (MOU)', description: 'Non-binding framework outlining collaboration terms between organizations.', badge: 'Business' },
  { id: 'partnership', name: 'Partnership Agreement', description: 'Defines equity split, profit sharing, governance, and dispute resolution.', badge: 'Corporate' },
  { id: 'employment', name: 'Employment Contract', description: 'Standardized offer with compensation, IP assignment, and termination clauses.', badge: 'Labor Law' },
  { id: 'privacy', name: 'GDPR & Data Privacy Policy', description: 'Compliant privacy notice covering data processing, retention, and user rights.', badge: 'GDPR' },
];

const JURISDICTIONS = [
  { id: 'uae', label: 'UAE (DIFC / Federal Law)' },
  { id: 'eu', label: 'European Union (GDPR)' },
  { id: 'us', label: 'United States (Delaware)' },
  { id: 'uk', label: 'United Kingdom (England & Wales)' },
  { id: 'in', label: 'India (Contract Act 1872)' },
];

export default function DocumentGenerator() {
  const { t } = useTranslation();
  const [selectedTemplate, setSelectedTemplate] = useState<TemplateType>('nda');
  const [jurisdiction, setJurisdiction] = useState('in');
  const [partyA, setPartyA] = useState('Acme Technologies LLC');
  const [partyB, setPartyB] = useState('Global Ventures Partners');
  const [effectiveDate, setEffectiveDate] = useState('2026-05-01');
  const [termMonths, setTermMonths] = useState('24');
  const [customClause, setCustomClause] = useState('All disputes shall be resolved via binding arbitration.');
  const [generatedDoc, setGeneratedDoc] = useState<string>('');
  const [copied, setCopied] = useState(false);

  const generateDocument = () => {
    const jurLabel = JURISDICTIONS.find(j => j.id === jurisdiction)?.label || jurisdiction;
    const header = `====================================================================\n`;

    let body = '';
    if (selectedTemplate === 'nda') {
      body = `${header}MUTUAL NON-DISCLOSURE AGREEMENT (NDA)\n${header}
Effective Date: ${effectiveDate}
Governing Jurisdiction: ${jurLabel}

BETWEEN:
1. ${partyA} ("Disclosing Party")
2. ${partyB} ("Receiving Party")

1. PURPOSE
The Parties wish to explore a potential business relationship and in connection therewith may disclose certain confidential and proprietary technical, financial, and business information ("Confidential Information").

2. OBLIGATIONS OF CONFIDENTIALITY
The Receiving Party shall hold all Confidential Information in strict confidence for a period of ${termMonths} months from the Effective Date and shall not disclose such information to any third party without prior written consent.

3. EXCLUSIONS
Confidential Information does not include information that: (a) is or becomes publicly available without breach; (b) was known prior to disclosure; or (c) is independently developed.

4. GOVERNING LAW & DISPUTE RESOLUTION
This Agreement shall be governed by and construed in accordance with the laws of ${jurLabel}.
${customClause ? `\n5. ADDITIONAL PROVISIONS\n${customClause}\n` : ''}
IN WITNESS WHEREOF, the Parties have executed this Agreement as of ${effectiveDate}.

___________________________          ___________________________
${partyA}                            ${partyB}`;
    } else if (selectedTemplate === 'mou') {
      body = `${header}MEMORANDUM OF UNDERSTANDING (MOU)\n${header}
Effective Date: ${effectiveDate}
Governing Jurisdiction: ${jurLabel}

PARTIES:
- ${partyA}
- ${partyB}

1. OBJECTIVE
This Memorandum of Understanding sets forth the mutual intentions of the Parties to collaborate on strategic initiatives for an initial term of ${termMonths} months.

2. ROLES & RESPONSIBILITIES
Each Party shall contribute expertise, resources, and good-faith efforts toward the shared objectives defined in mutually agreed project schedules.

3. NON-BINDING NATURE
Except for confidentiality and governing law provisions, this MOU is a statement of intent and does not create legally binding financial obligations.

4. GOVERNING LAW
Governed by the laws of ${jurLabel}. ${customClause}`;
    } else if (selectedTemplate === 'partnership') {
      body = `${header}GENERAL PARTNERSHIP AGREEMENT\n${header}
Effective Date: ${effectiveDate}
Governing Jurisdiction: ${jurLabel}

PARTNERS: ${partyA} and ${partyB}

1. FORMATION & TERM
The Partners hereby form a partnership for a minimum duration of ${termMonths} months under the laws of ${jurLabel}.

2. CAPITAL CONTRIBUTIONS & PROFIT SHARING
Profits, losses, and distributions shall be allocated pro-rata according to each Partner's recorded capital contribution.

3. MANAGEMENT & VOTING
Major business decisions require unanimous written consent of both Partners.

4. DISPUTE RESOLUTION
${customClause}`;
    } else if (selectedTemplate === 'employment') {
      body = `${header}EXECUTIVE EMPLOYMENT AGREEMENT\n${header}
Effective Date: ${effectiveDate}
Governing Jurisdiction: ${jurLabel}

EMPLOYER: ${partyA}
EMPLOYEE: ${partyB}

1. POSITION & DUTIES
Employer engages Employee on a full-time basis for an initial term of ${termMonths} months, subject to applicable labor regulations in ${jurLabel}.

2. INTELLECTUAL PROPERTY ASSIGNMENT
All inventions, software, and work product created during employment shall be the sole property of ${partyA}.

3. TERMINATION & NOTICE
Either party may terminate this agreement with 30 days' prior written notice.

4. ADDITIONAL TERMS
${customClause}`;
    } else {
      body = `${header}DATA PRIVACY & GDPR COMPLIANCE POLICY\n${header}
Last Updated: ${effectiveDate}
Regulatory Framework: ${jurLabel}

DATA CONTROLLER: ${partyA}
DATA PROTECTION CONTACT: ${partyB}

1. LAWFUL BASIS FOR PROCESSING
We process personal data only with explicit consent, contractual necessity, or legitimate legal interest.

2. DATA RETENTION
Personal data is retained for no longer than ${termMonths} months unless required by statutory law.

3. DATA SUBJECT RIGHTS
Users have the right to access, rectify, erase, restrict processing, and request data portability.

4. SECURITY & BREACH NOTIFICATION
${customClause}`;
    }

    setGeneratedDoc(body);
  };

  const handleCopy = () => {
    if (!generatedDoc) return;
    navigator.clipboard.writeText(generatedDoc);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    if (!generatedDoc) return;
    const blob = new Blob([generatedDoc], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${selectedTemplate}_${jurisdiction}_${effectiveDate}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">{t('Smart Legal Document Generator')}</h1>
          <p className="text-sm text-slate-500 mt-1">
            {t('Generate jurisdiction-aware contracts, NDAs, MOUs, and compliance policies.')}
          </p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-mint-100 text-mint-700 text-xs font-semibold">
          <ShieldCheck size={15} />
          <span>{t('Pre-trained Legal Templates')}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Template & Inputs */}
        <div className="lg:col-span-5 space-y-5">
          <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-sm space-y-3">
            <h2 className="text-sm font-bold text-slate-700 uppercase tracking-wider">{t('1. Select Template')}</h2>
            <div className="space-y-2">
              {TEMPLATES.map(tpl => (
                <button
                  key={tpl.id}
                  onClick={() => setSelectedTemplate(tpl.id)}
                  className={`w-full text-left p-3.5 rounded-2xl border transition-all ${
                    selectedTemplate === tpl.id
                      ? 'bg-mint-50 border-mint-400 shadow-sm'
                      : 'bg-slate-50/60 border-slate-100 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-sm text-slate-800">{tpl.name}</span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white border border-slate-200 text-slate-600">
                      {tpl.badge}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">{tpl.description}</p>
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-sm space-y-4">
            <h2 className="text-sm font-bold text-slate-700 uppercase tracking-wider">{t('2. Customize Parameters')}</h2>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1 flex items-center gap-1.5">
                <Globe size={13} /> {t('Jurisdiction')}
              </label>
              <select
                value={jurisdiction}
                onChange={e => setJurisdiction(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-mint-400"
              >
                {JURISDICTIONS.map(j => (
                  <option key={j.id} value={j.id}>{j.label}</option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1 flex items-center gap-1">
                  <Building2 size={13} /> {t('Party A (First Party)')}
                </label>
                <input
                  type="text"
                  value={partyA}
                  onChange={e => setPartyA(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-mint-400"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">{t('Party B (Second Party)')}</label>
                <input
                  type="text"
                  value={partyB}
                  onChange={e => setPartyB(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-mint-400"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">{t('Effective Date')}</label>
                <input
                  type="date"
                  value={effectiveDate}
                  onChange={e => setEffectiveDate(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-mint-400"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">{t('Term (Months)')}</label>
                <input
                  type="number"
                  value={termMonths}
                  onChange={e => setTermMonths(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-mint-400"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">{t('Custom Clause / Special Terms')}</label>
              <textarea
                rows={2}
                value={customClause}
                onChange={e => setCustomClause(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-mint-400"
              />
            </div>

            <button
              onClick={generateDocument}
              className="w-full py-3 rounded-2xl bg-mint-500 hover:bg-mint-600 text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-sm transition-colors"
            >
              <Sparkles size={16} />
              {t('Generate Legal Document')}
            </button>
          </div>
        </div>

        {/* Right: Live Preview */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-3xl p-6 shadow-sm flex flex-col min-h-[540px]">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <FileText size={18} className="text-mint-600" />
              <h2 className="font-bold text-slate-800 text-sm">{t('Generated Document Preview')}</h2>
            </div>
            {generatedDoc && (
              <div className="flex items-center gap-2">
                <button
                  onClick={handleCopy}
                  className="px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-medium text-slate-700 hover:bg-slate-50 flex items-center gap-1.5"
                >
                  {copied ? <Check size={14} className="text-mint-600" /> : <Copy size={14} />}
                  {copied ? t('Copied') : t('Copy')}
                </button>
                <button
                  onClick={handleDownload}
                  className="px-3 py-1.5 rounded-xl bg-slate-800 text-white text-xs font-medium hover:bg-slate-700 flex items-center gap-1.5"
                >
                  <Download size={14} />
                  {t('Export .TXT')}
                </button>
              </div>
            )}
          </div>

          {generatedDoc ? (
            <pre className="flex-1 mt-4 p-4 rounded-2xl bg-slate-50 border border-slate-100 text-xs font-mono text-slate-700 whitespace-pre-wrap overflow-y-auto leading-relaxed">
              {generatedDoc}
            </pre>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-center p-8 text-slate-400">
              <FileText size={40} className="mb-3 opacity-40" />
              <p className="text-sm font-medium text-slate-500">{t('Select a template and click "Generate Legal Document"')}</p>
              <p className="text-xs mt-1">{t('Your customized, jurisdiction-ready contract will appear here.')}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
