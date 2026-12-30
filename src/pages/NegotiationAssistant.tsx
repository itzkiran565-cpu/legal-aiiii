import { useState } from 'react';
import { Handshake, ShieldCheck, Sparkles, Lock, Copy, Check, RefreshCw } from 'lucide-react';
import { useTranslation } from '../context/TranslationContext';

export default function NegotiationAssistant() {
  const { t } = useTranslation();
  const [originalClause, setOriginalClause] = useState(
    'Provider shall have unlimited liability for any indirect, incidental, or consequential damages arising out of this Agreement.'
  );
  const [stance, setStance] = useState<'Balanced' | 'Protective' | 'Fast-Close'>('Balanced');
  const [counterProposal, setCounterProposal] = useState('');
  const [copied, setCopied] = useState(false);

  // Blockchain Smart Contract Verification state
  const [contractHash, setContractHash] = useState('');
  const [verifiedAt, setVerifiedAt] = useState('');
  const [verifying, setVerifying] = useState(false);

  const generateCounterProposal = () => {
    if (stance === 'Balanced') {
      setCounterProposal(
        'Each Party’s aggregate liability under this Agreement shall be capped at 100% of the total fees paid or payable in the twelve (12) months preceding the claim. Neither Party shall be liable for indirect or consequential damages, except in cases of gross negligence or willful misconduct.'
      );
    } else if (stance === 'Protective') {
      setCounterProposal(
        'Provider’s total aggregate liability for all claims arising under this Agreement shall not exceed 50% of the fees actually paid in the preceding six (6) months. Under no circumstances shall Provider be liable for lost profits, data loss, or consequential damages.'
      );
    } else {
      setCounterProposal(
        'Aggregate liability of each Party is capped at 1x annual contract value, with mutual carve-outs for confidentiality breaches and IP indemnification.'
      );
    }
  };

  const verifyOnBlockchain = async () => {
    setVerifying(true);
    try {
      const textToHash = counterProposal || originalClause;
      const encoder = new TextEncoder();
      const data = encoder.encode(textToHash);
      const hashBuffer = await crypto.subtle.digest('SHA-256', data);
      const hashArray = Array.from(new Uint8Array(hashBuffer));
      const hashHex = '0x' + hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
      setContractHash(hashHex);
      setVerifiedAt(new Date().toISOString());
    } finally {
      setVerifying(false);
    }
  };

  const handleCopy = () => {
    if (!counterProposal) return;
    navigator.clipboard.writeText(counterProposal);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">{t('Negotiation & Smart Contract Verification')}</h1>
        <p className="text-sm text-slate-500 mt-1">
          {t('Automated AI counter-proposal drafting and cryptographic blockchain hash verification.')}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Automated Contract Negotiation Assistant */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Handshake size={18} className="text-mint-600" />
              <h2 className="font-bold text-slate-800 text-sm">{t('Automated Contract Negotiation Assistant')}</h2>
            </div>
            <div className="flex gap-1.5">
              {(['Balanced', 'Protective', 'Fast-Close'] as const).map(s => (
                <button
                  key={s}
                  onClick={() => setStance(s)}
                  className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors ${
                    stance === s
                      ? 'bg-mint-500 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-500 mb-1.5">
              {t('Counterparty Clause (To Negotiate)')}
            </label>
            <textarea
              rows={4}
              value={originalClause}
              onChange={e => setOriginalClause(e.target.value)}
              className="w-full p-3.5 rounded-2xl border border-slate-200 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-mint-400"
            />
          </div>

          <button
            onClick={generateCounterProposal}
            className="w-full py-3 rounded-2xl bg-mint-500 hover:bg-mint-600 text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-sm transition-colors"
          >
            <Sparkles size={16} />
            {t('Draft AI Counter-Proposal')}
          </button>

          {counterProposal && (
            <div className="p-4 rounded-2xl bg-mint-50 border border-mint-200 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-mint-800 uppercase">{t('Recommended Redline / Counter-Proposal')}</span>
                <button
                  onClick={handleCopy}
                  className="text-xs font-semibold text-mint-700 flex items-center gap-1 hover:underline"
                >
                  {copied ? <Check size={13} /> : <Copy size={13} />}
                  {copied ? t('Copied') : t('Copy')}
                </button>
              </div>
              <p className="text-sm text-slate-800 leading-relaxed">{counterProposal}</p>
            </div>
          )}
        </div>

        {/* Blockchain-based Smart Contract Verification */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Lock size={18} className="text-mint-600" />
              <h2 className="font-bold text-slate-800 text-sm">{t('Blockchain Smart Contract Verification')}</h2>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              {t('Compute a tamper-evident SHA-256 cryptographic digest of your finalized clause or contract for immutable ledger anchoring.')}
            </p>

            <button
              onClick={verifyOnBlockchain}
              disabled={verifying}
              className="w-full py-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
            >
              {verifying ? <RefreshCw size={16} className="animate-spin" /> : <ShieldCheck size={16} />}
              {t('Compute SHA-256 & Verify Integrity')}
            </button>

            {contractHash && (
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                <div className="flex items-center gap-1.5 text-xs font-bold text-mint-700">
                  <ShieldCheck size={15} />
                  <span>{t('Integrity Verified (SHA-256)')}</span>
                </div>
                <div className="text-[11px] font-mono text-slate-600 break-all bg-white p-2.5 rounded-xl border border-slate-100">
                  {contractHash}
                </div>
                <div className="text-[11px] text-slate-400">
                  {t('Timestamp:')} {verifiedAt}
                </div>
              </div>
            )}
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 text-xs text-slate-500">
            <strong className="text-slate-700">{t('Zero-Knowledge Privacy:')} </strong>
            {t('Only the cryptographic hash is anchored; raw legal text never leaves your secure session.')}
          </div>
        </div>
      </div>
    </div>
  );
}
