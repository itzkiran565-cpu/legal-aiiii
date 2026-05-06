import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import {
  Search, Filter, Star, MapPin, Clock, MessageSquare,
  Phone, Briefcase, Award, ChevronRight, X, Mail, FileText
} from 'lucide-react';
import Topbar from '../components/Layout/Topbar';
import { DEMO_LAWYERS, DEMO_CLIENTS, DEMO_CASES, DEMO_LAWYER_STATS, DEMO_RECENT_ACTIVITY } from '../data/demoData';
import { useTranslation } from '../context/TranslationContext';
import { useAppStore } from '../store/useAppStore';

type Lawyer = typeof DEMO_LAWYERS[0];
type Client = typeof DEMO_CLIENTS[0];
type LawyerCase = typeof DEMO_CASES[0];

const SPECIALIZATIONS = ['All', 'Family Law', 'Criminal Law', 'Labour Law', 'Real Estate', 'Cyber Law', 'Women Rights', 'Corporate', 'Consumer'];
const LOCATIONS = ['All Cities', 'Hyderabad', 'Bangalore', 'Chennai', 'Mumbai', 'Delhi', 'Kochi'];

const badgeColors: Record<string, string> = {
  gold: 'bg-yellow-50 text-yellow-700 border-yellow-200',
  cyan: 'bg-sky-50 text-sky-700 border-sky-200',
  purple: 'bg-purple-50 text-purple-700 border-purple-200',
  success: 'bg-emerald-50 text-emerald-700 border-emerald-200',
};

const statusColors: Record<string, string> = {
  Active: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Pending: 'bg-amber-50 text-amber-700 border-amber-200',
  Resolved: 'bg-sky-50 text-sky-700 border-sky-200',
  Closed: 'bg-slate-50 text-slate-600 border-slate-200',
};

const priorityColors: Record<string, string> = {
  high: 'bg-rose-50 text-rose-700 border-rose-200',
  medium: 'bg-amber-50 text-amber-700 border-amber-200',
  low: 'bg-slate-50 text-slate-600 border-slate-200',
};

const LAWYER_TABS = ['Clients', 'Cases', 'Insights'] as const;
type LawyerTab = (typeof LAWYER_TABS)[number];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1,2,3,4,5].map(i => (
        <Star key={i} size={12} fill={i <= Math.round(rating) ? '#f59e0b' : 'transparent'} className={i <= Math.round(rating) ? 'star-fill' : 'text-slate-300'} />
      ))}
      <span className="text-xs text-slate-500 ml-1">{rating}</span>
    </div>
  );
}

function LawyerCard({ lawyer, onClick, onBook, selected }: { lawyer: Lawyer; onClick: () => void; onBook: () => void; selected: boolean }) {
  return (
    <motion.div
      id={`lawyer-${lawyer.id}`}
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className={`glass-card p-5 cursor-pointer transition-all ${selected ? 'border-mint-400 bg-mint-50 shadow-sm' : 'hover:border-mint-200 bg-white shadow-sm'}`}
      onClick={onClick}
      whileHover={{ y: -3 }}
    >
      <div className="flex items-start gap-4">
        <div className="relative">
          <div className="w-14 h-14 rounded-2xl bg-mint-100 border border-mint-200 flex items-center justify-center text-xl font-bold text-mint-700 shrink-0">
            {lawyer.avatar}
          </div>
          {lawyer.available && (
            <span className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 rounded-full border-2 border-white" />
          )}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 flex-wrap">
            <div>
              <h3 className="font-semibold text-slate-900 text-sm">{lawyer.name}</h3>
              <div className="flex items-center gap-1 mt-0.5">
                <MapPin size={11} className="text-slate-500" />
                <span className="text-xs text-slate-500">{lawyer.location}</span>
              </div>
            </div>
            <div className={`text-xs px-2 py-0.5 rounded-full border ${badgeColors[lawyer.badgeColor]}`}>
              {lawyer.badge}
            </div>
          </div>
          <StarRating rating={lawyer.rating} />
          <div className="text-xs text-slate-500 mt-1">{lawyer.reviewCount} reviews · {lawyer.experience} yrs exp</div>
          <div className="flex flex-wrap gap-1 mt-2">
            {lawyer.specialization.slice(0, 2).map(s => (
              <span key={s} className="text-xs px-2 py-0.5 bg-slate-50 border border-slate-200 rounded-full text-slate-600">{s}</span>
            ))}
          </div>
        </div>
      </div>
      <div className="flex items-center justify-between mt-4 pt-3 border-t border-slate-100">
        <div>
          <span className="text-base font-bold text-slate-900">₹{lawyer.fee.toLocaleString()}</span>
          <span className="text-xs text-slate-500"> / consultation</span>
        </div>
        <div className="flex items-center gap-2">
          <motion.button className="btn-ghost text-xs flex items-center gap-1 py-1.5 px-3" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={e => { e.stopPropagation(); onClick(); }}>
            <MessageSquare size={12} /> Chat
          </motion.button>
          <motion.button className="btn-primary text-xs py-1.5 px-3" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={e => { e.stopPropagation(); onBook(); }}>
            Book
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}

function ClientCard({ client, onClick, selected }: { client: Client; onClick: () => void; selected: boolean }) {
  return (
    <motion.div
      id={`client-${client.id}`}
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className={`glass-card p-5 cursor-pointer transition-all ${selected ? 'border-mint-400 bg-mint-50 shadow-sm' : 'hover:border-mint-200 bg-white shadow-sm'}`}
      onClick={onClick}
      whileHover={{ y: -3 }}
    >
      <div className="flex items-start gap-4">
        <div className="relative">
          <div className="w-14 h-14 rounded-2xl bg-indigo-100 border border-indigo-200 flex items-center justify-center text-xl font-bold text-indigo-700 shrink-0">
            {client.avatar}
          </div>
          <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white ${client.caseStatus === 'Active' ? 'bg-emerald-500' : client.caseStatus === 'Pending' ? 'bg-amber-500' : 'bg-sky-500'}`} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="font-bold text-slate-900 text-base truncate">{client.name}</h3>
              <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5"><MapPin size={11} />{client.location}</p>
            </div>
            <span className={`text-xs px-2 py-1 rounded-lg border shrink-0 ${statusColors[client.caseStatus] || 'bg-slate-50 text-slate-600 border-slate-200'}`}>
              {client.caseStatus}
            </span>
          </div>
          <div className="mt-3 flex items-center gap-3 text-xs text-slate-500">
            <span className="flex items-center gap-1"><Briefcase size={11} />{client.caseType}</span>
            <span className="flex items-center gap-1"><FileText size={11} />{client.documents} docs</span>
          </div>
          <p className="text-xs text-slate-500 mt-2 line-clamp-2">{client.notes}</p>
        </div>
      </div>
      <div className="flex items-center justify-between mt-4 pt-3 border-t border-slate-100">
        <div className="flex items-center gap-1 text-xs text-slate-500">
          <Mail size={12} />{client.email}
        </div>
        <div className="flex items-center gap-2">
          <motion.button className="btn-ghost text-xs flex items-center gap-1 py-1.5 px-3" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={e => { e.stopPropagation(); onClick(); }}>
            <MessageSquare size={12} /> Chat
          </motion.button>
          <motion.button className="btn-primary text-xs py-1.5 px-3" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            View
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}

function CaseCard({ caseItem, onClick, selected }: { caseItem: LawyerCase; onClick: () => void; selected: boolean }) {
  return (
    <motion.div
      id={`case-${caseItem.id}`}
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className={`glass-card p-5 cursor-pointer transition-all ${selected ? 'border-mint-400 bg-mint-50 shadow-sm' : 'hover:border-mint-200 bg-white shadow-sm'}`}
      onClick={onClick}
      whileHover={{ y: -3 }}
    >
      <div className="flex items-start gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 flex-wrap">
            <div>
              <h3 className="font-semibold text-slate-900 text-sm line-clamp-2">{caseItem.title}</h3>
              <p className="text-xs text-slate-500 mt-1">{caseItem.caseNumber} · {caseItem.type}</p>
            </div>
            <span className={`text-xs px-2 py-1 rounded-full border ${statusColors[caseItem.status] || 'bg-slate-50 text-slate-600 border-slate-200'}`}>
              {caseItem.status}
            </span>
          </div>
          <div className="mt-3 space-y-2 text-xs text-slate-500">
            <p><span className="font-medium text-slate-700">Client:</span> {caseItem.clientName}</p>
            <p><span className="font-medium text-slate-700">Court:</span> {caseItem.court}</p>
            <p><span className="font-medium text-slate-700">Next hearing:</span> {caseItem.nextHearing ? new Date(caseItem.nextHearing).toLocaleDateString() : 'TBD'}</p>
          </div>
        </div>
      </div>
      <div className="flex items-center justify-between mt-4 pt-3 border-t border-slate-100 text-xs text-slate-500">
        <span>{caseItem.documents} docs</span>
        <span className={`px-2 py-1 rounded-full border ${priorityColors[caseItem.priority]}`}>{caseItem.priority}</span>
      </div>
    </motion.div>
  );
}

export default function Lawyers() {
  const { t } = useTranslation();
  const userType = useAppStore(state => state.user?.type);
  const isLawyer = userType === 'lawyer' || userType === 'advocate';
  const [search, setSearch] = useState('');
  const [selectedSpec, setSelectedSpec] = useState('All');
  const [selectedCity, setSelectedCity] = useState('All Cities');
  const [selectedLawyer, setSelectedLawyer] = useState<Lawyer | null>(null);
  const [bookingLawyer, setBookingLawyer] = useState<Lawyer | null>(null);
  const [bookingDate, setBookingDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [bookingTime, setBookingTime] = useState('10:00');
  const [bookingEmail, setBookingEmail] = useState('');
  const [bookingSent, setBookingSent] = useState(false);
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);
  const [selectedCase, setSelectedCase] = useState<LawyerCase | null>(null);
  const [activeTab, setActiveTab] = useState<LawyerTab>('Clients');
  const [showFilters, setShowFilters] = useState(false);

  const filteredLawyers = DEMO_LAWYERS.filter(l => {
    const matchSearch = !search || l.name.toLowerCase().includes(search.toLowerCase()) || l.specialization.some(s => s.toLowerCase().includes(search.toLowerCase()));
    const matchSpec = selectedSpec === 'All' || l.specialization.includes(selectedSpec);
    const matchCity = selectedCity === 'All Cities' || l.location.includes(selectedCity);
    return matchSearch && matchSpec && matchCity;
  });

  const filteredClients = DEMO_CLIENTS.filter(c => {
    const matchSearch = !search || c.name.toLowerCase().includes(search.toLowerCase()) || c.caseType.toLowerCase().includes(search.toLowerCase()) || c.location.toLowerCase().includes(search.toLowerCase());
    return matchSearch;
  });

  const filteredCases = DEMO_CASES.filter(c => {
    const matchSearch = !search || c.title.toLowerCase().includes(search.toLowerCase()) || c.clientName.toLowerCase().includes(search.toLowerCase()) || c.type.toLowerCase().includes(search.toLowerCase()) || c.court.toLowerCase().includes(search.toLowerCase());
    const matchSpec = selectedSpec === 'All' || c.type === selectedSpec || c.type.includes(selectedSpec);
    const matchCity = selectedCity === 'All Cities' || c.court.toLowerCase().includes(selectedCity.toLowerCase());
    return matchSearch && matchSpec && matchCity;
  });

  const pageTitle = isLawyer ? activeTab : t('Find a Lawyer');
  const pageSubtitle = isLawyer
    ? activeTab === 'Clients'
      ? `${filteredClients.length} active clients`
      : activeTab === 'Cases'
        ? `${filteredCases.length} active cases`
        : `${DEMO_LAWYER_STATS.winRate}% win rate · ${DEMO_LAWYER_STATS.upcomingHearings} upcoming hearings`
    : `${filteredLawyers.length} verified advocates available`;

  const openBookingModal = (lawyer: Lawyer) => {
    setBookingLawyer(lawyer);
    setBookingSent(false);
    setBookingEmail('');
    setBookingDate(new Date().toISOString().slice(0, 10));
    setBookingTime('10:00');
  };

  const submitBooking = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!bookingEmail) return;
    setBookingSent(true);
  };

  return (
    <div className="flex flex-col h-full">
      <Topbar title={pageTitle} subtitle={pageSubtitle} />

          {/* Search & Filters Bar */}
          <div className="px-6 py-3 border-b border-slate-200 bg-white space-y-3">
        <div className="flex items-center gap-3">
          <div className="relative flex-1">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
            <input
              id="lawyer-search"
              className="input-field pl-10 py-2 text-sm"
              placeholder={isLawyer ? activeTab === 'Cases' ? "Search cases by client, type or court..." : activeTab === 'Insights' ? "Search practice insights..." : "Search by name or case type..." : "Search by name or specialization..."}
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
          <motion.button
            onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl border text-sm transition-all shadow-sm ${showFilters ? 'border-mint-400 bg-mint-50 text-mint-800' : 'bg-white border-slate-200 text-slate-600 hover:border-mint-200'}`}
            whileHover={{ scale: 1.02 }}
          >
            <Filter size={14} /> Filters
          </motion.button>
        </div>

        <AnimatePresence>
          {showFilters && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
              <div className="space-y-3 pb-1">
                <div className="flex flex-wrap gap-2">
                  <span className="text-xs text-slate-500 self-center">Specialization:</span>
                  {SPECIALIZATIONS.map(s => (
                    <button key={s} onClick={() => setSelectedSpec(s)}
                      className={`text-xs px-3 py-1 rounded-lg border transition-all ${selectedSpec === s ? 'border-mint-400 bg-mint-50 text-mint-800' : 'border-slate-200 bg-white text-slate-600 hover:border-mint-200'}`}>
                      {s}
                    </button>
                  ))}
                </div>
                <div className="flex flex-wrap gap-2">
                  <span className="text-xs text-slate-500 self-center">City:</span>
                  {LOCATIONS.map(c => (
                    <button key={c} onClick={() => setSelectedCity(c)}
                      className={`text-xs px-3 py-1 rounded-lg border transition-all ${selectedCity === c ? 'border-mint-400 bg-mint-50 text-mint-800' : 'border-slate-200 bg-white text-slate-600 hover:border-mint-200'}`}>
                      {c}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Spec pills */}
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
          {SPECIALIZATIONS.slice(0, 6).map(s => (
            <button key={s} onClick={() => setSelectedSpec(s === selectedSpec ? 'All' : s)}
              className={`text-xs px-3 py-1 rounded-full border whitespace-nowrap shrink-0 transition-all ${selectedSpec === s ? 'border-mint-400 bg-mint-50 text-mint-800' : 'border-slate-200 bg-white text-slate-600 hover:border-mint-200 max-h-7 flex items-center shadow-sm'}`}>
              {s}
            </button>
          ))}
        </div>

        {isLawyer && (
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-3">
            <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
              {LAWYER_TABS.map(tab => (
                <button
                  key={tab}
                  onClick={() => {
                    setActiveTab(tab);
                    setSelectedCase(null);
                    setSelectedClient(null);
                  }}
                  className={`text-xs px-3 py-1 rounded-full border whitespace-nowrap shrink-0 transition-all ${activeTab === tab ? 'border-mint-400 bg-mint-50 text-mint-800' : 'border-slate-200 bg-white text-slate-600 hover:border-mint-200'}`}>
                  {tab}
                </button>
              ))}
            </div>
            <p className="text-xs text-slate-500 hidden sm:block">
              {activeTab === 'Clients' ? 'Track your clients, conversations, and case status.' : activeTab === 'Cases' ? 'Review case timelines, hearings, and task details.' : 'Monitor practice metrics, earnings, and recent activity.'}
            </p>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-col md:flex-row flex-1 overflow-hidden">
        {isLawyer && activeTab === 'Insights' ? (
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            <div className="grid gap-4 lg:grid-cols-3">
              {[
                { label: 'Total Cases', value: DEMO_LAWYER_STATS.totalCases },
                { label: 'Win Rate', value: `${DEMO_LAWYER_STATS.winRate}%` },
                { label: 'Response Time', value: DEMO_LAWYER_STATS.responseTime },
              ].map((stat, idx) => (
                <div key={idx} className="glass-card p-6 border border-slate-200 bg-white shadow-sm">
                  <div className="text-slate-500 text-xs uppercase tracking-[0.18em] mb-3">{stat.label}</div>
                  <div className="text-3xl font-bold text-slate-900">{stat.value}</div>
                </div>
              ))}
            </div>

            <div className="grid gap-4 xl:grid-cols-3">
              <div className="glass-card p-6 border border-slate-200 bg-white shadow-sm xl:col-span-2">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-semibold text-slate-900">Practice areas</h3>
                  <span className="text-xs text-slate-500">Based on recent cases</span>
                </div>
                <div className="space-y-3">
                  {DEMO_LAWYER_STATS.topPracticeAreas.map(area => (
                    <div key={area.area} className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 p-3">
                      <div>
                        <div className="text-sm font-semibold text-slate-900">{area.area}</div>
                        <p className="text-xs text-slate-500">{area.count} cases</p>
                      </div>
                      <span className="text-xs text-slate-500">{area.percentage}%</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="glass-card p-6 border border-slate-200 bg-white shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-semibold text-slate-900">Recent activity</h3>
                  <span className="text-xs text-slate-500">Live feed</span>
                </div>
                <div className="space-y-3">
                  {DEMO_RECENT_ACTIVITY.map(item => (
                    <div key={item.id} className="rounded-2xl border border-slate-200 bg-slate-50 p-3">
                      <div className="flex items-center gap-3 text-sm font-medium text-slate-900">
                        <span>{item.icon}</span>
                        <span>{item.title}</span>
                      </div>
                      <p className="text-xs text-slate-500 mt-1">{item.time}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <motion.div layout className="flex-1 overflow-y-auto p-5 grid md:grid-cols-2 xl:grid-cols-3 gap-4 content-start">
            <AnimatePresence>
              {isLawyer && activeTab === 'Cases' ? (
                filteredCases.map(c => (
                  <CaseCard key={c.id} caseItem={c} selected={selectedCase?.id === c.id} onClick={() => setSelectedCase(selectedCase?.id === c.id ? null : c)} />
                ))
              ) : isLawyer && activeTab === 'Clients' ? (
                filteredClients.map(c => (
                  <ClientCard key={c.id} client={c} selected={selectedClient?.id === c.id} onClick={() => setSelectedClient(selectedClient?.id === c.id ? null : c)} />
                ))
              ) : (
                filteredLawyers.map(l => (
                  <LawyerCard
                    key={l.id}
                    lawyer={l}
                    selected={selectedLawyer?.id === l.id}
                    onClick={() => setSelectedLawyer(selectedLawyer?.id === l.id ? null : l)}
                    onBook={() => openBookingModal(l)}
                  />
                ))
              )}
            </AnimatePresence>
            {((isLawyer && activeTab === 'Cases' && filteredCases.length === 0) || (isLawyer && activeTab === 'Clients' && filteredClients.length === 0) || (!isLawyer && filteredLawyers.length === 0)) && (
              <div className="col-span-3 text-center py-20 text-slate-500">
                <Search size={40} className="mx-auto mb-3 text-slate-300" />
                <p>{isLawyer ? activeTab === 'Cases' ? 'No cases found matching your filters' : 'No clients found matching your filters' : 'No lawyers found matching your filters'}</p>
                <button onClick={() => { setSearch(''); setSelectedSpec('All'); setSelectedCity('All Cities'); }} className="mt-3 text-mint-600 text-sm hover:underline">Clear filters</button>
              </div>
            )}
          </motion.div>
        )}

        {/* Detail Panel */}
        <AnimatePresence>
          {selectedLawyer && (
            <motion.div
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 340, opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="border-l border-slate-200 bg-white overflow-y-auto overflow-x-hidden shrink-0 shadow-sm"
            >
              <div className="p-5 w-[340px]">
                <div className="flex items-center justify-between mb-5">
                  <span className="text-sm font-semibold text-slate-900">Lawyer Profile</span>
                  <button onClick={() => setSelectedLawyer(null)} className="w-7 h-7 bg-slate-50 flex items-center justify-center text-slate-500 rounded hover:text-slate-900 border border-slate-200 hover:bg-slate-100"><X size={14} /></button>
                </div>

                {/* Avatar + Info */}
                <div className="text-center mb-5">
                  <div className="w-20 h-20 rounded-2xl bg-mint-100 flex items-center justify-center text-2xl font-bold text-mint-700 mx-auto mb-3 border border-mint-200 shadow-sm">
                    {selectedLawyer.avatar}
                  </div>
                  <h2 className="font-serif font-bold text-lg text-slate-900">{selectedLawyer.name}</h2>
                  <p className="text-sm text-slate-500 flex items-center justify-center gap-1 mt-1"><MapPin size={12} />{selectedLawyer.location}</p>
                  <div className="flex justify-center mt-2"><StarRating rating={selectedLawyer.rating} /></div>
                  <p className="text-xs text-slate-500 mt-1">{selectedLawyer.reviewCount} reviews</p>
                </div>

                {/* Stats row */}
                <div className="grid grid-cols-3 gap-2 mb-5">
                  {[
                    { label: 'Experience', value: `${selectedLawyer.experience}y` },
                    { label: 'Cases', value: selectedLawyer.cases },
                    { label: 'Success', value: `${selectedLawyer.successRate}%` },
                  ].map((s, i) => (
                    <div key={i} className="glass-card p-3 text-center bg-white shadow-sm border-slate-100">
                      <div className="font-bold text-slate-900 text-lg">{s.value}</div>
                      <div className="text-xs text-slate-500">{s.label}</div>
                    </div>
                  ))}
                </div>

                <div className="space-y-4 text-sm">
                  <div>
                    <div className="text-xs text-slate-500 uppercase tracking-wider mb-2">About</div>
                    <p className="text-slate-600 text-xs leading-relaxed">{selectedLawyer.about}</p>
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 uppercase tracking-wider mb-2">Education</div>
                    <div className="flex items-center gap-2 text-xs"><Award size={12} className="text-mint-500" /><span className="text-slate-700">{selectedLawyer.education}</span></div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 uppercase tracking-wider mb-2">Specializations</div>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedLawyer.specialization.map(s => (
                        <span key={s} className="text-xs px-2 py-1 bg-mint-50 border border-mint-100 rounded-lg text-mint-700">{s}</span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 uppercase tracking-wider mb-2">Languages</div>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedLawyer.languages.map(l => (
                        <span key={l} className="text-xs px-2 py-1 bg-slate-50 border border-slate-200 rounded-lg text-slate-700">{l}</span>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center justify-between py-3 border-t border-slate-100">
                    <div>
                      <span className="text-lg font-bold text-slate-900">₹{selectedLawyer.fee.toLocaleString()}</span>
                      <span className="text-xs text-slate-500"> / session</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs">
                      <Clock size={11} className="text-emerald-500" />
                      <span className="text-emerald-500">{selectedLawyer.responseTime}</span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <motion.button className="btn-secondary flex-1 flex items-center justify-center gap-2 py-2.5 text-xs" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                      <Phone size={13} /> Call
                    </motion.button>
                  </div>
                  <motion.button className="btn-primary w-full flex items-center justify-center gap-2 text-sm" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={() => openBookingModal(selectedLawyer)}>
                    <Briefcase size={14} /> Book Consultation
                    <ChevronRight size={14} />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          )}

          {/* Booking Modal */}
          <AnimatePresence>
            {bookingLawyer && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4"
              >
                <motion.div
                  initial={{ opacity: 0, y: 20, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 20, scale: 0.98 }}
                  transition={{ duration: 0.2 }}
                  className="w-full max-w-xl rounded-3xl bg-white shadow-2xl ring-1 ring-slate-200 overflow-hidden"
                >
                  <div className="flex items-start justify-between gap-4 p-5 border-b border-slate-200">
                    <div>
                      <p className="text-xs uppercase tracking-[0.26em] text-slate-500">Booking receipt</p>
                      <h2 className="mt-2 text-xl font-semibold text-slate-900">Confirm consultation</h2>
                      <p className="text-sm text-slate-500 mt-1">{bookingLawyer.name} · {bookingLawyer.location}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setBookingLawyer(null)}
                      className="w-9 h-9 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center hover:bg-slate-200"
                    >
                      <X size={16} />
                    </button>
                  </div>

                  <div className="p-5 space-y-5">
                    <div className="grid grid-cols-3 gap-3 text-sm text-slate-600">
                      <div className="rounded-3xl bg-slate-50 p-4 border border-slate-200">
                        <p className="text-[.65rem] uppercase tracking-[0.26em] text-slate-500">Date</p>
                        <p className="mt-3 text-sm font-semibold text-slate-900">{bookingDate}</p>
                      </div>
                      <div className="rounded-3xl bg-slate-50 p-4 border border-slate-200">
                        <p className="text-[.65rem] uppercase tracking-[0.26em] text-slate-500">Time</p>
                        <p className="mt-3 text-sm font-semibold text-slate-900">{bookingTime}</p>
                      </div>
                      <div className="rounded-3xl bg-slate-50 p-4 border border-slate-200">
                        <p className="text-[.65rem] uppercase tracking-[0.26em] text-slate-500">Email</p>
                        <p className="mt-3 text-sm font-semibold text-slate-900">{bookingEmail || 'Not set'}</p>
                      </div>
                    </div>

                    <form onSubmit={submitBooking} className="space-y-4">
                      <div className="grid gap-4 sm:grid-cols-2">
                        <label className="block text-sm text-slate-700">
                          Date
                          <input
                            type="date"
                            value={bookingDate}
                            onChange={e => setBookingDate(e.target.value)}
                            className="input-field mt-2"
                          />
                        </label>
                        <label className="block text-sm text-slate-700">
                          Time
                          <input
                            type="time"
                            value={bookingTime}
                            onChange={e => setBookingTime(e.target.value)}
                            className="input-field mt-2"
                          />
                        </label>
                      </div>
                      <label className="block text-sm text-slate-700">
                        Email address
                        <input
                          type="email"
                          placeholder="you@example.com"
                          value={bookingEmail}
                          onChange={e => setBookingEmail(e.target.value)}
                          className="input-field mt-2"
                          required
                        />
                      </label>
                      <button
                        type="submit"
                        className="btn-primary w-full py-3 text-sm"
                        disabled={!bookingEmail}
                      >
                        Send booking email
                      </button>
                    </form>

                    {bookingSent && (
                      <div className="rounded-3xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="inline-flex h-8 w-8 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">✓</span>
                          <span className="font-semibold">Email sent</span>
                        </div>
                        <p className="text-slate-700">A confirmation email has been sent to <span className="font-medium">{bookingEmail}</span>. Your lawyer will receive the booking request for {bookingDate} at {bookingTime}.</p>
                      </div>
                    )}
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          {selectedCase && activeTab === 'Cases' && (
            <motion.div
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 380, opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="border-l border-slate-200 bg-white overflow-y-auto overflow-x-hidden shrink-0 w-full md:w-[380px] shadow-sm"
            >
              <div className="p-5 w-full md:w-[380px]">
                <div className="flex items-center justify-between mb-5">
                  <span className="text-sm font-semibold text-slate-900">Case Details</span>
                  <button onClick={() => setSelectedCase(null)} className="w-7 h-7 bg-slate-50 flex items-center justify-center text-slate-500 rounded hover:text-slate-900 border border-slate-200 hover:bg-slate-100"><X size={14} /></button>
                </div>
                <div className="space-y-5 text-sm">
                  <div>
                    <h2 className="font-serif font-bold text-lg text-slate-900">{selectedCase.title}</h2>
                    <p className="text-xs text-slate-500 mt-1">{selectedCase.caseNumber} · {selectedCase.type}</p>
                  </div>
                  <div className="grid grid-cols-2 gap-3 text-xs text-slate-600">
                    <div className="rounded-3xl bg-slate-50 p-4 border border-slate-200">
                      <div className="font-semibold text-slate-900">Client</div>
                      <div className="mt-1">{selectedCase.clientName}</div>
                    </div>
                    <div className="rounded-3xl bg-slate-50 p-4 border border-slate-200">
                      <div className="font-semibold text-slate-900">Priority</div>
                      <div className="mt-1 capitalize">{selectedCase.priority}</div>
                    </div>
                    <div className="rounded-3xl bg-slate-50 p-4 border border-slate-200">
                      <div className="font-semibold text-slate-900">Court</div>
                      <div className="mt-1">{selectedCase.court}</div>
                    </div>
                    <div className="rounded-3xl bg-slate-50 p-4 border border-slate-200">
                      <div className="font-semibold text-slate-900">Status</div>
                      <div className="mt-1">{selectedCase.status}</div>
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 uppercase tracking-wider mb-2">Next hearing</div>
                    <p className="text-slate-700">{selectedCase.nextHearing ? new Date(selectedCase.nextHearing).toLocaleDateString() : 'Not scheduled'}</p>
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 uppercase tracking-wider mb-2">Last hearing</div>
                    <p className="text-slate-700">{selectedCase.lastHearing ? new Date(selectedCase.lastHearing).toLocaleDateString() : 'N/A'}</p>
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 uppercase tracking-wider mb-2">Judge</div>
                    <p className="text-slate-700">{selectedCase.judge}</p>
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 uppercase tracking-wider mb-2">Description</div>
                    <p className="text-slate-600 text-xs leading-relaxed">{selectedCase.description}</p>
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 uppercase tracking-wider mb-2">Notes</div>
                    <p className="text-slate-600 text-xs leading-relaxed bg-slate-50 p-3 rounded-lg border border-slate-100">{selectedCase.notes}</p>
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t border-slate-100 text-xs text-slate-500">
                    <span>{selectedCase.documents} documents</span>
                    <span>Filed {new Date(selectedCase.filedOn).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Client Detail Panel */}
          {selectedClient && (
            <motion.div
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 340, opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="border-l border-slate-200 bg-white overflow-y-auto overflow-x-hidden shrink-0 w-full md:w-[340px] shadow-sm"
            >
              <div className="p-5 w-full md:w-[340px]">
                <div className="flex items-center justify-between mb-5">
                  <span className="text-sm font-semibold text-slate-900">Client Details</span>
                  <button onClick={() => setSelectedClient(null)} className="w-7 h-7 bg-slate-50 flex items-center justify-center text-slate-500 rounded hover:text-slate-900 border border-slate-200 hover:bg-slate-100"><X size={14} /></button>
                </div>

                {/* Avatar + Info */}
                <div className="text-center mb-5">
                  <div className="w-20 h-20 rounded-2xl bg-indigo-100 flex items-center justify-center text-2xl font-bold text-indigo-700 mx-auto mb-3 border border-indigo-200 shadow-sm">
                    {selectedClient.avatar}
                  </div>
                  <h2 className="font-serif font-bold text-lg text-slate-900">{selectedClient.name}</h2>
                  <p className="text-sm text-slate-500 flex items-center justify-center gap-1 mt-1"><MapPin size={12} />{selectedClient.location}</p>
                  <span className={`inline-block text-xs px-3 py-1 rounded-full border mt-2 ${statusColors[selectedClient.caseStatus] || 'bg-slate-50 text-slate-600 border-slate-200'}`}>
                    {selectedClient.caseStatus}
                  </span>
                </div>

                {/* Contact Info */}
                <div className="space-y-3 mb-5">
                  <div className="flex items-center gap-3 text-sm text-slate-600">
                    <Mail size={14} className="text-slate-400" />
                    <span className="truncate">{selectedClient.email}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-slate-600">
                    <Phone size={14} className="text-slate-400" />
                    <span>{selectedClient.phone}</span>
                  </div>
                </div>

                <div className="space-y-4 text-sm">
                  <div>
                    <div className="text-xs text-slate-500 uppercase tracking-wider mb-2">Case Type</div>
                    <div className="flex items-center gap-2 text-slate-700"><Briefcase size={14} className="text-indigo-500" /><span className="font-medium">{selectedClient.caseType}</span></div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 uppercase tracking-wider mb-2">Documents</div>
                    <div className="flex items-center gap-2 text-slate-700"><FileText size={14} className="text-indigo-500" /><span>{selectedClient.documents} documents uploaded</span></div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 uppercase tracking-wider mb-2">Notes</div>
                    <p className="text-slate-600 text-xs leading-relaxed bg-slate-50 p-3 rounded-lg border border-slate-100">{selectedClient.notes}</p>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <Clock size={12} />
                    <span>Last contact: {new Date(selectedClient.lastContact).toLocaleDateString()}</span>
                  </div>
                  <div className="flex gap-2 pt-2">
                    <motion.button className="btn-secondary flex-1 flex items-center justify-center gap-2 py-2.5 text-xs" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                      <Phone size={13} /> Call
                    </motion.button>
                    <motion.button className="btn-secondary flex-1 flex items-center justify-center gap-2 py-2.5 text-xs" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                      <MessageSquare size={13} /> Message
                    </motion.button>
                  </div>
                  <motion.button className="btn-primary w-full flex items-center justify-center gap-2 text-sm" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                    <FileText size={14} /> View Case Files
                    <ChevronRight size={14} />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
