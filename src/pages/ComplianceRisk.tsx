import { useState } from 'react';
import { ShieldAlert, CheckCircle2, AlertTriangle, Sparkles, Scale, ClipboardCheck } from 'lucide-react';
import { useTranslation } from '../context/TranslationContext';

interface RiskFinding {
  id: string;
  clause: string;
  severity: 'High' | 'Medium' | 'Low';
  issue: string;
  recommendation: string;
}

const SAMPLE_CONTRACT = `This Master Services Agreement ("Agreement") is entered into between Vendor and Client.
1. Liability: Vendor's total liability shall be unlimited for all direct and indirect damages.
2. Termination: Client may terminate immediately without cause or notice.
3. Data Processing: Personal data may be transferred globally without encryption or DPA.
4. Governing Law: Undefined.`;

export default function ComplianceRisk() {
  const { t } = useTranslation();
  const [contractText, setContractText] = useState(SAMPLE_CONTRACT);
  const [framework, setFramework] = useState('Indian Contract Act & DPDP Act 2023');
  const [analyzed, setAnalyzed] = useState(true);

  const findings: RiskFinding[] = [
    {
      id: '1',
      clause: 'Section 1 — Liability',
      severity: 'High',
      issue: 'Uncapped / unlimited liability exposes the party to disproportionate financial risk.',
      recommendation: 'Cap aggregate liability to 12 months of fees paid and exclude consequential damages.',
    },
    {
      id: '2',
      clause: 'Section 3 — Data Processing',
      severity: 'High',
      issue: 'Cross-border data transfer without a Data Processing Addendum (DPA) or Standard Contractual Clauses violates GDPR Art. 44-46.',
      recommendation: 'Attach a GDPR-compliant DPA and mandate AES-256 encryption in transit and at rest.',
    },
    {
      id: '3',
      clause: 'Section 2 — Termination',
      severity: 'Medium',
      issue: 'Immediate termination without notice or cure period creates operational instability.',
      recommendation: 'Add a 30-day written notice requirement and a 15-day cure period for material breaches.',
    },
    {
      id: '4',
      clause: 'Missing Clause — Force Majeure & IP Indemnification',
      severity: 'Low',
      issue: 'No Force Majeure or Intellectual Property indemnification clause detected.',
      recommendation: 'Insert standard Force Majeure and mutual IP indemnification clauses.',
    },
  ];

  const riskScore = 74; // 0-100 (higher = riskier)

  const handleRunAssessment = () => {
    setAnalyzed(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">{t('Risk & Compliance Assessment')}</h1>
          <p className="text-sm text-slate-500 mt-1">
            {t('Evaluate contract terms for liabilities, missing clauses, and regulatory compliance.')}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <select
            value={framework}
            onChange={e => setFramework(e.target.value)}
            className="px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-700"
          >
            <option>Indian Contract Act & DPDP Act 2023</option>
            <option>GDPR & EU Data Act</option>
            <option>UAE Corporate Tax & Federal Law</option>
            <option>HIPAA Healthcare Privacy</option>
            <option>Labor & Employment Compliance</option>
            <option>Intellectual Property (WIPO)</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Input */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-3xl p-5 shadow-sm flex flex-col space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-slate-700 uppercase tracking-wider">{t('Contract / Policy Text')}</h2>
            <span className="text-xs text-slate-400">{contractText.length} chars</span>
          </div>
          <textarea
            rows={12}
            value={contractText}
            onChange={e => setContractText(e.target.value)}
            placeholder={t('Paste contract clauses or policy text here...')}
            className="w-full flex-1 p-3.5 rounded-2xl border border-slate-200 text-xs font-mono text-slate-700 focus:outline-none focus:ring-2 focus:ring-mint-400"
          />
          <button
            onClick={handleRunAssessment}
            className="w-full py-3 rounded-2xl bg-mint-500 hover:bg-mint-600 text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-sm transition-colors"
          >
            <Sparkles size={16} />
            {t('Run Risk & Compliance Scan')}
          </button>
        </div>

        {/* Results */}
        <div className="lg:col-span-7 space-y-5">
          {analyzed && (
            <>
              {/* Score Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-white border border-slate-200 rounded-3xl p-4 shadow-sm">
                  <div className="text-xs font-semibold text-slate-400 uppercase">{t('Overall Risk Score')}</div>
                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="text-3xl font-extrabold text-amber-600">{riskScore}/100</span>
                    <span className="text-xs font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full">{t('Elevated')}</span>
                  </div>
                </div>
                <div className="bg-white border border-slate-200 rounded-3xl p-4 shadow-sm">
                  <div className="text-xs font-semibold text-slate-400 uppercase">{t('Compliance Framework')}</div>
                  <div className="mt-2 flex items-center gap-2 text-sm font-bold text-slate-800">
                    <Scale size={16} className="text-mint-600 shrink-0" />
                    <span className="truncate">{framework}</span>
                  </div>
                </div>
                <div className="bg-white border border-slate-200 rounded-3xl p-4 shadow-sm">
                  <div className="text-xs font-semibold text-slate-400 uppercase">{t('Missing Clauses')}</div>
                  <div className="mt-2 flex items-center gap-2 text-sm font-bold text-slate-800">
                    <ClipboardCheck size={16} className="text-rose-500 shrink-0" />
                    <span>2 {t('Detected')}</span>
                  </div>
                </div>
              </div>

              {/* Findings List */}
              <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-sm space-y-3">
                <h3 className="text-sm font-bold text-slate-800">{t('Detailed Risk & Compliance Findings')}</h3>
                <div className="space-y-3">
                  {findings.map(item => (
                    <div key={item.id} className="p-4 rounded-2xl border border-slate-100 bg-slate-50/70 space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold text-sm text-slate-800 flex items-center gap-2">
                          {item.severity === 'High' ? (
                            <ShieldAlert size={16} className="text-rose-500" />
                          ) : item.severity === 'Medium' ? (
                            <AlertTriangle size={16} className="text-amber-500" />
                          ) : (
                            <CheckCircle2 size={16} className="text-mint-600" />
                          )}
                          {item.clause}
                        </span>
                        <span
                          className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                            item.severity === 'High'
                              ? 'bg-rose-100 text-rose-700'
                              : item.severity === 'Medium'
                              ? 'bg-amber-100 text-amber-700'
                              : 'bg-mint-100 text-mint-700'
                          }`}
                        >
                          {item.severity} Risk
                        </span>
                      </div>
                      <p className="text-xs text-slate-600">{item.issue}</p>
                      <div className="text-xs bg-white border border-slate-200 rounded-xl p-2.5 text-slate-700">
                        <strong className="text-mint-700">{t('Recommendation:')} </strong>
                        {item.recommendation}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
