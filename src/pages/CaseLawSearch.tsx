import { useState } from 'react';
import { Search, BookOpen, Sparkles, Scale, Gavel, ArrowRight } from 'lucide-react';
import { useTranslation } from '../context/TranslationContext';

interface CasePrecedent {
  id: string;
  title: string;
  citation: string;
  jurisdiction: string;
  domain: string;
  year: number;
  summary: string;
  keyHolding: string;
  argumentSuggestion: string;
}

const PRECEDENTS: CasePrecedent[] = [
  {
    id: '1',
    title: 'Schrems II — Data Protection Commissioner v Facebook Ireland',
    citation: 'Case C-311/18 (CJEU)',
    jurisdiction: 'European Union (GDPR)',
    domain: 'GDPR & Data Privacy',
    year: 2020,
    summary: 'Invalidated the EU-US Privacy Shield and established strict requirements for Standard Contractual Clauses (SCCs) in cross-border data transfers.',
    keyHolding: 'Data exporters must verify that third-country surveillance laws do not undermine essentially equivalent EU data protection.',
    argumentSuggestion: 'Argue that any cross-border transfer without supplementary technical measures (e.g. end-to-end encryption) violates GDPR Art. 44.',
  },
  {
    id: '2',
    title: 'DIFC Court — Al Khorafi v Bank Sarasin-Alpen',
    citation: 'CA 003/2015 (DIFC)',
    jurisdiction: 'UAE (DIFC)',
    domain: 'Corporate & Financial Law',
    year: 2015,
    summary: 'Landmark DIFC appellate ruling on regulatory mis-selling, fiduciary duty, and statutory compensation under DIFC Regulatory Law.',
    keyHolding: 'Financial institutions owe strict suitability and disclosure duties when onboarding non-professional clients.',
    argumentSuggestion: 'Cite failure to conduct proper suitability assessments as a breach of statutory regulatory duty entitling the claimant to rescission.',
  },
  {
    id: '3',
    title: 'Hadley v Baxendale',
    citation: '[1854] EWHC J70',
    jurisdiction: 'United Kingdom / Common Law',
    domain: 'Contract Disputes',
    year: 1854,
    summary: 'Foundational precedent defining the remoteness of consequential damages in breach of contract claims.',
    keyHolding: 'Damages are recoverable only if they arise naturally from the breach or were reasonably in the contemplation of both parties at contract formation.',
    argumentSuggestion: 'Limit counterparty consequential damage claims by demonstrating that special losses were never communicated at the time of signing.',
  },
  {
    id: '4',
    title: 'Oracle America, Inc. v. Google LLC',
    citation: '593 U.S. 1 (2021)',
    jurisdiction: 'United States (Supreme Court)',
    domain: 'Intellectual Property',
    year: 2021,
    summary: 'Addressed copyrightability and fair use of software APIs in commercial software development.',
    keyHolding: 'Reimplementing declaring code of an API to allow developers to use existing skills constituted transformative fair use.',
    argumentSuggestion: 'Assert fair use when reimplementing functional interface specifications for interoperability rather than copying expressive implementation.',
  },
];

export default function CaseLawSearch() {
  const { t } = useTranslation();
  const [query, setQuery] = useState('');
  const [domainFilter, setDomainFilter] = useState('All');
  const [selectedCase, setSelectedCase] = useState<CasePrecedent>(PRECEDENTS[0]);

  const domains = ['All', 'GDPR & Data Privacy', 'Corporate & Financial Law', 'Contract Disputes', 'Intellectual Property'];

  const filtered = PRECEDENTS.filter(c => {
    const matchesDomain = domainFilter === 'All' || c.domain === domainFilter;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      c.title.toLowerCase().includes(q) ||
      c.summary.toLowerCase().includes(q) ||
      c.keyHolding.toLowerCase().includes(q) ||
      c.jurisdiction.toLowerCase().includes(q);
    return matchesDomain && matchesQuery;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">{t('Legal Precedents & Case Law Search')}</h1>
        <p className="text-sm text-slate-500 mt-1">
          {t('NLP-powered search across landmark judgments with AI summarization and dispute argument suggestions.')}
        </p>
      </div>

      {/* Search & Filter Bar */}
      <div className="bg-white border border-slate-200 rounded-3xl p-4 shadow-sm flex flex-col md:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder={t('Search by legal issue, keyword, jurisdiction, or citation (e.g., GDPR, consequential damages, DIFC)...')}
            className="w-full pl-10 pr-4 py-2.5 rounded-2xl border border-slate-200 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-mint-400"
          />
        </div>
        <select
          value={domainFilter}
          onChange={e => setDomainFilter(e.target.value)}
          className="px-4 py-2.5 rounded-2xl border border-slate-200 text-sm font-medium text-slate-700 bg-white"
        >
          {domains.map(d => (
            <option key={d} value={d}>{d}</option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Results List */}
        <div className="lg:col-span-5 space-y-3">
          {filtered.map(c => (
            <button
              key={c.id}
              onClick={() => setSelectedCase(c)}
              className={`w-full text-left p-4 rounded-3xl border transition-all ${
                selectedCase.id === c.id
                  ? 'bg-mint-50 border-mint-400 shadow-sm'
                  : 'bg-white border-slate-200 hover:border-slate-300'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600">
                  {c.domain}
                </span>
                <span className="text-xs text-slate-400">{c.year}</span>
              </div>
              <h3 className="font-bold text-sm text-slate-800 mt-2">{c.title}</h3>
              <p className="text-xs text-slate-500 mt-1">{c.citation} • {c.jurisdiction}</p>
            </button>
          ))}
          {filtered.length === 0 && (
            <div className="bg-white border border-slate-200 rounded-3xl p-8 text-center text-slate-400 text-sm">
              {t('No matching precedents found. Try another keyword.')}
            </div>
          )}
        </div>

        {/* Case Detail & AI Argument */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-5">
          <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-100">
            <div>
              <span className="text-xs font-bold text-mint-700 bg-mint-100 px-3 py-1 rounded-full">
                {selectedCase.jurisdiction}
              </span>
              <h2 className="text-xl font-bold text-slate-800 mt-3">{selectedCase.title}</h2>
              <p className="text-xs text-slate-500 mt-1 flex items-center gap-1.5">
                <Gavel size={13} /> {selectedCase.citation}
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                <BookOpen size={14} className="text-mint-600" />
                {t('AI Judgment Summary')}
              </div>
              <p className="text-sm text-slate-700 leading-relaxed">{selectedCase.summary}</p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                <Scale size={14} className="text-mint-600" />
                {t('Key Legal Holding')}
              </div>
              <p className="text-sm text-slate-700 leading-relaxed">{selectedCase.keyHolding}</p>
            </div>

            <div className="p-4 rounded-2xl bg-mint-50 border border-mint-200">
              <div className="flex items-center gap-2 text-xs font-bold text-mint-800 uppercase tracking-wider mb-1.5">
                <Sparkles size={14} />
                {t('AI Dispute Resolution Argument Suggestion')}
              </div>
              <p className="text-sm text-slate-800 leading-relaxed">{selectedCase.argumentSuggestion}</p>
              <div className="mt-3 flex items-center gap-1 text-xs font-semibold text-mint-700">
                <span>{t('Ready to cite in negotiation or legal brief')}</span>
                <ArrowRight size={13} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
