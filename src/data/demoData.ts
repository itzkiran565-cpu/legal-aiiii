// Demo data for the entire Legal AI Assistant app

export const DEMO_LAWYERS = [
  {
    id: '1',
    name: 'Adv. Priya Sharma',
    avatar: 'PS',
    specialization: ['Family Law', 'Civil Rights', 'Property'],
    location: 'Hyderabad, Telangana',
    rating: 4.9,
    reviewCount: 247,
    experience: 12,
    cases: 580,
    languages: ['English', 'Hindi', 'Telugu'],
    fee: 2500,
    available: true,
    verified: true,
    about: 'Expert in family disputes, property division, and civil rights cases with 12 years of high court experience.',
    education: 'LLB, NALSAR University of Law',
    successRate: 92,
    responseTime: '< 1 hour',
    badge: 'Top Rated',
    badgeColor: 'gold',
  },
  {
    id: '2',
    name: 'Adv. Rajesh Kumar',
    avatar: 'RK',
    specialization: ['Criminal Law', 'Corporate', 'Tax'],
    location: 'Hyderabad, Telangana',
    rating: 4.7,
    reviewCount: 189,
    experience: 8,
    cases: 340,
    languages: ['English', 'Hindi', 'Kannada'],
    fee: 3500,
    available: true,
    verified: true,
    about: 'Specializes in criminal defense and corporate law. Former public prosecutor with extensive court experience.',
    education: 'LLM, National Law School',
    successRate: 88,
    responseTime: '< 2 hours',
    badge: 'Verified',
    badgeColor: 'cyan',
  },
  {
    id: '3',
    name: 'Adv. Sunita Reddy',
    avatar: 'SR',
    specialization: ['Labour Law', 'Employment', 'Consumer'],
    location: 'Hyderabad, Telangana',
    rating: 4.8,
    reviewCount: 312,
    experience: 15,
    cases: 720,
    languages: ['English', 'Tamil', 'Telugu'],
    fee: 2000,
    available: false,
    verified: true,
    about: 'Pioneer in labour rights and consumer protection. Has won landmark cases in the Supreme Court.',
    education: 'LLB, Madras Law College',
    successRate: 94,
    responseTime: '< 3 hours',
    badge: 'Expert',
    badgeColor: 'purple',
  },
  {
    id: '4',
    name: 'Adv. Vikram Mehta',
    avatar: 'VM',
    specialization: ['Real Estate', 'Property', 'Banking'],
    location: 'Hyderabad, Telangana',
    rating: 4.6,
    reviewCount: 145,
    experience: 10,
    cases: 290,
    languages: ['English', 'Hindi', 'Marathi'],
    fee: 4000,
    available: true,
    verified: true,
    about: 'Real estate and banking law specialist with deep expertise in RERA regulations and property disputes.',
    education: 'LLM, Government Law College Mumbai',
    successRate: 86,
    responseTime: '< 4 hours',
    badge: 'New',
    badgeColor: 'success',
  },
  {
    id: '5',
    name: 'Adv. Meera Pillai',
    avatar: 'MP',
    specialization: ['Women Rights', 'Family Law', 'Domestic Violence'],
    location: 'Hyderabad, Telangana',
    rating: 4.95,
    reviewCount: 423,
    experience: 18,
    cases: 960,
    languages: ['English', 'Malayalam', 'Tamil'],
    fee: 1800,
    available: true,
    verified: true,
    about: 'Passionate advocate for women\'s rights with 18 years in family courts and domestic violence cases.',
    education: 'LLB, Kerala Law Academy',
    successRate: 96,
    responseTime: '< 1 hour',
    badge: 'Top Rated',
    badgeColor: 'gold',
  },
  {
    id: '6',
    name: 'Adv. Arjun Singh',
    avatar: 'AS',
    specialization: ['Cyber Law', 'IP Rights', 'IT Disputes'],
    location: 'Hyderabad, Telangana',
    rating: 4.75,
    reviewCount: 98,
    experience: 6,
    cases: 180,
    languages: ['English', 'Hindi', 'Punjabi'],
    fee: 3000,
    available: true,
    verified: false,
    about: 'India\'s emerging cyber law expert. Specializes in digital rights, data privacy, and intellectual property.',
    education: 'LLM Cyber Law, NLSIU',
    successRate: 84,
    responseTime: '< 2 hours',
    badge: 'Rising Star',
    badgeColor: 'cyan',
  },
];

export const DEMO_DOCUMENTS = [
  {
    id: 'd1',
    name: 'Rental Agreement - Flat 4B.pdf',
    type: 'Rental Agreement',
    uploadedAt: '2026-04-10T14:23:00Z',
    status: 'analyzed',
    pages: 8,
    size: '1.2 MB',
    language: 'English',
    summary: 'Standard 11-month residential rental agreement with monthly rent of ₹25,000. Includes maintenance charges, security deposit clauses, and renewal terms.',
    riskLevel: 'low',
    entities: {
      parties: ['Ramesh Gupta (Landlord)', 'Sita Devi (Tenant)'],
      dates: ['01 May 2026 (Start)', '31 March 2027 (End)'],
      amounts: ['₹25,000/month rent', '₹75,000 security deposit', '₹2,000 maintenance'],
      key_clauses: ['30-day notice period', 'No pets allowed', 'No subletting'],
    },
    actions: ['Verify landlord ownership documents', 'Register agreement at sub-registrar', 'Confirm deposit receipt'],
  },
  {
    id: 'd2',
    name: 'Employment Contract - TechCorp.pdf',
    type: 'Employment Contract',
    uploadedAt: '2026-04-08T09:00:00Z',
    status: 'analyzed',
    pages: 12,
    size: '2.1 MB',
    language: 'English',
    summary: 'Full-time employment contract with 6-month probation period. Contains non-compete clause valid for 2 years post-employment and IP assignment clauses.',
    riskLevel: 'medium',
    entities: {
      parties: ['TechCorp Solutions Pvt Ltd (Employer)', 'Rahul Verma (Employee)'],
      dates: ['15 April 2026 (Joining)', '14 October 2026 (Probation End)'],
      amounts: ['₹12,00,000 CTC', '₹50,000 joining bonus', '15% variable pay'],
      key_clauses: ['2-year non-compete', 'IP rights to employer', '3-month notice period'],
    },
    actions: ['Review non-compete scope carefully', 'Consult lawyer on IP clauses', 'Negotiate notice period'],
  },
  {
    id: 'd3',
    name: 'Court Notice - Civil Suit 2024.pdf',
    type: 'Court Notice',
    uploadedAt: '2026-04-05T16:45:00Z',
    status: 'analyzed',
    pages: 4,
    size: '0.8 MB',
    language: 'English',
    summary: 'Civil court summons for land boundary dispute. Defendant must appear before District Court on 25 April 2026 with supporting documents.',
    riskLevel: 'high',
    entities: {
      parties: ['State of Telangana (Plaintiff)', 'Mohan Rao (Defendant)'],
      dates: ['25 April 2026 (Hearing)', '20 April 2026 (Response Deadline)'],
      amounts: ['₹5,00,000 claimed damages'],
      key_clauses: ['Must appear in person', 'Bring land documents', 'Risk of ex-parte order'],
    },
    actions: ['Hire lawyer IMMEDIATELY', 'File response by April 20', 'Gather land ownership proof'],
  },
];

export const DEMO_CHAT_HISTORY = [
  {
    id: 'c1',
    role: 'user' as const,
    content: 'What are my rights as a tenant if my landlord refuses to return my security deposit?',
    timestamp: new Date(Date.now() - 3600000).toISOString(),
  },
  {
    id: 'c2',
    role: 'assistant' as const,
    content: `Under **Indian Tenancy Law**, you have strong rights regarding your security deposit:

**Your Legal Rights:**
- The landlord **must return** your security deposit within **30 days** of vacating the property
- Any deductions must be **itemized and justified** in writing
- Deductions are only valid for actual damages (not normal wear and tear)

**Key Laws Protecting You:**
1. **Transfer of Property Act, 1882** — governs tenant-landlord agreements
2. **State Rent Control Acts** — provide additional protections in most states
3. **Consumer Protection Act, 2019** — you can file a consumer complaint

**Steps to Take:**
1. Send a **legal notice** via registered post demanding refund
2. File a complaint in **Consumer Forum** (free for claims under ₹50 lakhs)
3. File a civil suit in **Small Causes Court**

**Typical Timeline:** Most cases resolve within 3-6 months.

> ⚖️ *Based on Indian law. Consult a lawyer for your specific situation.*`,
    timestamp: new Date(Date.now() - 3540000).toISOString(),
  },
  {
    id: 'c3',
    role: 'user' as const,
    content: 'Can I take him to consumer court directly?',
    timestamp: new Date(Date.now() - 3480000).toISOString(),
  },
  {
    id: 'c4',
    role: 'assistant' as const,
    content: `**Yes, you can file a Consumer Complaint!** Here's how:

**Eligibility:**
- Your rental agreement must be for residential/commercial use (not purely residential in some states)
- Landlord's refusal = "deficiency in service"

**Forum to Approach (based on claim amount):**
| Amount | Forum |
|--------|-------|
| Up to ₹50 Lakhs | District Consumer Commission |
| ₹50L - ₹2Cr | State Consumer Commission |
| Above ₹2Cr | National Consumer Commission |

**How to File:**
1. Visit **consumerhelpline.gov.in** or go to District Forum
2. Fill **Form 1** with your complaint details
3. Attach: Rental agreement, deposit receipt, communication proof, and legal notice copy
4. Pay nominal fee (₹100-₹500 based on claim)

**Time Limit:** Must file within **2 years** of the cause of action.

> 💡 *Filing fee is very low and no lawyer is required, though having one helps.*`,
    timestamp: new Date(Date.now() - 3420000).toISOString(),
  },
];

export const DEMO_STATS = {
  totalDocuments: 23,
  documentsThisMonth: 8,
  activeChats: 3,
  lawyerConsultations: 5,
  savedCases: 12,
  languagesUsed: ['English', 'Hindi', 'Telugu'],
  joinedDate: '2026-01-15',
};

// Demo clients for lawyer view
export const DEMO_CLIENTS = [
  {
    id: 'c1',
    name: 'Ravi Kumar',
    avatar: 'RK',
    email: 'ravi.kumar@email.com',
    phone: '+91 98765 43210',
    location: 'LB Nagar,Hyderabad',
    caseType: 'Property Dispute',
    caseStatus: 'Active',
    lastContact: '2026-04-20T10:30:00Z',
    documents: 3,
    nextHearing: '2026-05-15T10:00:00Z',
    notes: 'Ongoing property boundary dispute case. Next hearing scheduled for May 15.',
  },
  {
    id: 'c2',
    name: 'Priya Sharma',
    avatar: 'PS',
    email: 'priya.sharma@email.com',
    phone: '+91 87654 32109',
    location: 'Uppal, Hyderabad',
    caseType: 'Family Law',
    caseStatus: 'Pending',
    lastContact: '2026-04-18T14:00:00Z',
    documents: 5,
    nextHearing: '2026-05-22T11:30:00Z',
    notes: 'Divorce proceedings. Awaiting court date confirmation.',
  },
  {
    id: 'c3',
    name: 'Mohammed Irfan',
    avatar: 'MI',
    email: 'm.irfan@email.com',
    phone: '+91 76543 21098',
    location: 'Nagole, Hyderabad',
    caseType: 'Employment Dispute',
    caseStatus: 'Active',
    lastContact: '2026-04-15T09:00:00Z',
    documents: 2,
    notes: 'Wrongful termination case. Evidence collection in progress.',
  },
  {
    id: 'c4',
    name: 'Anita Desai',
    avatar: 'AD',
    email: 'anita.d@email.com',
    phone: '+91 65432 10987',
    location: 'Bandlaguda, Hyderabad',
    caseType: 'Consumer Complaint',
    caseStatus: 'Resolved',
    lastContact: '2026-04-10T16:45:00Z',
    documents: 4,
    notes: 'Case resolved in favor of client. Compensation received.',
  },
  {
    id: 'c5',
    name: 'Vikram Singh',
    avatar: 'VS',
    email: 'vikram.s@email.com',
    phone: '+91 54321 09876',
    location: 'Hitec City, Hyderabad',
    caseType: 'Criminal Defense',
    caseStatus: 'Active',
    lastContact: '2026-04-22T11:00:00Z',
    documents: 6,
    notes: 'Bail application filed. Next court appearance on April 28.',
  },
  {
    id: 'c6',
    name: 'Sunita Reddy',
    avatar: 'SR',
    email: 'sunita.r@email.com',
    phone: '+91 92210 98765',
    location: 'Hyderabad, Telangana',
    caseType: 'Land Dispute',
    caseStatus: 'Pending',
    lastContact: '2026-04-19T13:30:00Z',
    documents: 8,
    notes: 'Surveyor report pending. Documentation being compiled.',
  },
];

export type LawyerClient = typeof DEMO_CLIENTS[number];

export const DEMO_RECENT_ACTIVITY = [
  { id: 1, type: 'document', icon: '📄', title: 'Analyzed: Rental Agreement', time: '2 hours ago', status: 'success' },
  { id: 2, type: 'chat', icon: '💬', title: 'Chat: Tenant Rights Query', time: '5 hours ago', status: 'info' },
  { id: 3, type: 'lawyer', icon: '⚖️', title: 'Connected with Adv. Priya Sharma', time: '1 day ago', status: 'success' },
  { id: 4, type: 'document', icon: '📄', title: 'Analyzed: Employment Contract', time: '2 days ago', status: 'warning' },
  { id: 5, type: 'chat', icon: '💬', title: 'Chat: Property Dispute Guidance', time: '3 days ago', status: 'info' },
  { id: 6, type: 'lawyer', icon: '⚖️', title: 'Consultation with Adv. Rajesh Kumar', time: '4 days ago', status: 'success' },
];

export const LANGUAGES = [
  { code: 'en', name: 'English', flag: '🇬🇧', nativeName: 'English' },
  { code: 'hi', name: 'Hindi', flag: '🇮🇳', nativeName: 'हिंदी' },
  { code: 'te', name: 'Telugu', flag: '🇮🇳', nativeName: 'తెలుగు' },
  { code: 'ta', name: 'Tamil', flag: '🇮🇳', nativeName: 'தமிழ்' },
  { code: 'bn', name: 'Bengali', flag: '🇮🇳', nativeName: 'বাংলা' },
  { code: 'mr', name: 'Marathi', flag: '🇮🇳', nativeName: 'मराठी' },
  { code: 'kn', name: 'Kannada', flag: '🇮🇳', nativeName: 'ಕನ್ನಡ' },
  { code: 'ml', name: 'Malayalam', flag: '🇮🇳', nativeName: 'മലയാളം' },
  { code: 'gu', name: 'Gujarati', flag: '🇮🇳', nativeName: 'ગુજરાતી' },
  { code: 'pa', name: 'Punjabi', flag: '🇮🇳', nativeName: 'ਪੰਜਾਬੀ' },
];

export const LEGAL_TIPS = [
  { icon: '📝', tip: 'Always register your rental agreement to make it legally binding.' },
  { icon: '⚠️', tip: 'Court notices have strict deadlines — consult a lawyer immediately.' },
  { icon: '🔒', tip: 'Keep original copies of all signed contracts safely stored.' },
  { icon: '💡', tip: 'Consumer courts offer free/low-cost redressal for common disputes.' },
  { icon: '📱', tip: '\'Right to Information\' (RTI) lets you seek info from govt offices free.' },
  { icon: '⚖️', tip: 'Legal Aid is free for BPL card holders under the Legal Services Act.' },
];

export const DOCUMENT_TYPES = [
  'Rental Agreement', 'Employment Contract', 'Court Notice', 'Property Deed',
  'Sale Deed', 'Loan Agreement', 'Partnership Deed', 'Power of Attorney',
  'Will & Testament', 'Divorce Petition', 'FIR Copy', 'Consumer Complaint',
];

// Lawyer Case Management Data
export type CaseStatus = 'Active' | 'Pending' | 'Resolved' | 'Closed';

export interface LawyerCase {
  id: string;
  caseNumber: string;
  title: string;
  clientName: string;
  clientAvatar: string;
  clientPhone: string;
  type: string;
  status: CaseStatus;
  court: string;
  nextHearing: string;
  lastHearing: string;
  judge: string;
  priority: 'high' | 'medium' | 'low';
  description: string;
  documents: number;
  notes: string;
  filedOn: string;
  lastUpdated: string;
}

export const DEMO_CASES: LawyerCase[] = [
  {
    id: 'case1',
    caseNumber: 'CS/2026/0142',
    title: 'Property Boundary Dispute - RK vs State',
    clientName: 'Ravi Kumar',
    clientAvatar: 'RK',
    clientPhone: '+91 98765 43210',
    type: 'Property Dispute',
    status: 'Active',
    court: 'District Court, Hyderabad',
    nextHearing: '2026-05-15T10:00:00Z',
    lastHearing: '2026-04-20T10:00:00Z',
    judge: 'Hon. Justice Sharma',
    priority: 'high',
    description: 'Boundary dispute regarding Plot No. 42 in LB Nagar. Surveyor report pending.',
    documents: 8,
    notes: 'Surveyor appointed. Report expected by May 1st.',
    filedOn: '2026-01-15T00:00:00Z',
    lastUpdated: '2026-04-22T14:30:00Z',
  },
  {
    id: 'case2',
    caseNumber: 'CS/2026/0098',
    title: 'Divorce & Maintenance - S vs S',
    clientName: 'Priya Sharma',
    clientAvatar: 'PS',
    clientPhone: '+91 87654 32109',
    type: 'Family Law',
    status: 'Pending',
    court: 'Family Court, Hyderabad',
    nextHearing: '2026-05-08T14:00:00Z',
    lastHearing: '2026-04-18T14:00:00Z',
    judge: 'Hon. Justice Rao',
    priority: 'medium',
    description: 'Divorce petition under Section 13B. Mutual consent divorce. Maintenance hearing pending.',
    documents: 12,
    notes: 'Awaiting court date for final hearing. Mediation scheduled.',
    filedOn: '2025-11-20T00:00:00Z',
    lastUpdated: '2026-04-19T09:00:00Z',
  },
  {
    id: 'case3',
    caseNumber: 'CS/2026/0201',
    title: 'Wrongful Termination - TechCorp Case',
    clientName: 'Mohammed Irfan',
    clientAvatar: 'MI',
    clientPhone: '+91 76543 21098',
    type: 'Employment Dispute',
    status: 'Active',
    court: 'Labour Court, Hyderabad',
    nextHearing: '2026-05-22T11:00:00Z',
    lastHearing: '2026-04-15T11:00:00Z',
    judge: 'Hon. Justice Kumar',
    priority: 'high',
    description: 'Wrongful termination without notice. Claim for 3 months salary + reinstatement.',
    documents: 6,
    notes: 'Evidence collection in progress. HR documents subpoenaed.',
    filedOn: '2026-02-10T00:00:00Z',
    lastUpdated: '2026-04-21T16:00:00Z',
  },
  {
    id: 'case4',
    caseNumber: 'CS/2025/0456',
    title: 'Consumer Complaint - Flats Purchase',
    clientName: 'Anita Desai',
    clientAvatar: 'AD',
    clientPhone: '+91 65432 10987',
    type: 'Consumer Complaint',
    status: 'Resolved',
    court: 'District Consumer Forum',
    nextHearing: '',
    lastHearing: '2026-04-10T10:00:00Z',
    judge: 'Hon. Member Sharma',
    priority: 'low',
    description: 'Delayed possession + refund claim for flat purchase. Compensated.',
    documents: 15,
    notes: 'Case resolved in favor of client. Compensation of ₹2.5L received.',
    filedOn: '2025-06-15T00:00:00Z',
    lastUpdated: '2026-04-10T16:45:00Z',
  },
  {
    id: 'case5',
    caseNumber: 'CS/2026/0167',
    title: 'Criminal Bail - IPC 302',
    clientName: 'Vikram Singh',
    clientAvatar: 'VS',
    clientPhone: '+91 54321 09876',
    type: 'Criminal Defense',
    status: 'Active',
    court: 'Sessions Court, Hyderabad',
    nextHearing: '2026-04-28T09:00:00Z',
    lastHearing: '2026-04-22T09:00:00Z',
    judge: 'Hon. Justice Patel',
    priority: 'high',
    description: 'Bail application for accused in accidental death case. IPC 302.',
    documents: 4,
    notes: 'Bail application filed. Public prosecutor response expected.',
    filedOn: '2026-04-01T00:00:00Z',
    lastUpdated: '2026-04-22T11:00:00Z',
  },
  {
    id: 'case6',
    caseNumber: 'CS/2026/0189',
    title: 'Land Acquisition Dispute',
    clientName: 'Sunita Reddy',
    clientAvatar: 'SR',
    clientPhone: '+91 92210 98765',
    type: 'Land Dispute',
    status: 'Pending',
    court: 'High Court of Telangana',
    nextHearing: '2026-06-05T10:00:00Z',
    lastHearing: '2026-04-19T10:00:00Z',
    judge: 'Hon. Chief Justice',
    priority: 'medium',
    description: 'Land acquisition compensation dispute. Government acquisition.',
    documents: 22,
    notes: 'Surveyor report pending. Documentation being compiled.',
    filedOn: '2025-09-10T00:00:00Z',
    lastUpdated: '2026-04-19T13:30:00Z',
  },
  {
    id: 'case7',
    caseNumber: 'CS/2025/0512',
    title: 'Medical Negligence Case',
    clientName: 'Gopal Das',
    clientAvatar: 'GD',
    clientPhone: '+91 81111 22222',
    type: 'Medical Negligence',
    status: 'Resolved',
    court: 'Consumer Forum',
    nextHearing: '',
    lastHearing: '2026-03-28T10:00:00Z',
    judge: 'Hon. Member',
    priority: 'medium',
    description: 'Medical negligence in surgery. Settlement reached.',
    documents: 18,
    notes: 'Settlement of ₹5L accepted by client.',
    filedOn: '2025-04-20T00:00:00Z',
    lastUpdated: '2026-03-28T14:00:00Z',
  },
  {
    id: 'case8',
    caseNumber: 'CS/2026/0223',
    title: 'Cyber Fraud Recovery',
    clientName: 'Lakshmi Devi',
    clientAvatar: 'LD',
    clientPhone: '+91 73333 44444',
    type: 'Cyber Crime',
    status: 'Active',
    court: 'Cyber Crime Court',
    nextHearing: '2026-05-12T15:00:00Z',
    lastHearing: '2026-04-12T15:00:00Z',
    judge: 'Special Judge',
    priority: 'high',
    description: 'Online fraud ₹8.5L. Bank account tracing in progress.',
    documents: 5,
    notes: 'Police cooperation requested for account freeze.',
    filedOn: '2026-03-01T00:00:00Z',
    lastUpdated: '2026-04-12T15:30:00Z',
  },
];

// Lawyer Communication Data
export interface Communication {
  id: string;
  clientId: string;
  clientName: string;
  clientAvatar: string;
  type: 'message' | 'call' | 'email' | 'notice';
  subject: string;
  preview: string;
  timestamp: string;
  read: boolean;
  priority: 'urgent' | 'normal' | 'low';
}

export const DEMO_COMMUNICATIONS: Communication[] = [
  {
    id: 'com1',
    clientId: 'c1',
    clientName: 'Ravi Kumar',
    clientAvatar: 'RK',
    type: 'message',
    subject: 'Surveyor Report Update',
    preview: 'Sir, the surveyor has confirmed the boundary lines. Report will be ready by May 1st.',
    timestamp: '2026-04-22T14:30:00Z',
    read: false,
    priority: 'normal',
  },
  {
    id: 'com2',
    clientId: 'c2',
    clientName: 'Priya Sharma',
    clientAvatar: 'PS',
    type: 'notice',
    subject: 'Court Date Received',
    preview: 'Family Court has scheduled our hearing for May 8th at 2:00 PM.',
    timestamp: '2026-04-22T10:00:00Z',
    read: false,
    priority: 'urgent',
  },
  {
    id: 'com3',
    clientId: 'c3',
    clientName: 'Mohammed Irfan',
    clientAvatar: 'MI',
    type: 'message',
    subject: 'Document Request',
    preview: 'I have uploaded my appointment letter and salary slips to the case portal.',
    timestamp: '2026-04-21T16:45:00Z',
    read: true,
    priority: 'normal',
  },
  {
    id: 'com4',
    clientId: 'c5',
    clientName: 'Vikram Singh',
    clientAvatar: 'VS',
    type: 'call',
    subject: 'Urgent - Bail Update',
    preview: 'Call from Vikram. Public prosecutor requested additional documents.',
    timestamp: '2026-04-22T11:00:00Z',
    read: false,
    priority: 'urgent',
  },
  {
    id: 'com5',
    clientId: 'c4',
    clientName: 'Anita Desai',
    clientAvatar: 'AD',
    type: 'email',
    subject: 'Thank You Message',
    preview: 'Thank you so much for your help! I received the compensation yesterday.',
    timestamp: '2026-04-21T09:00:00Z',
    read: true,
    priority: 'low',
  },
  {
    id: 'com6',
    clientId: 'c6',
    clientName: 'Sunita Reddy',
    clientAvatar: 'SR',
    type: 'message',
    subject: 'Land Documents',
    preview: 'I found the old land records from 1985. Should I scan and upload them?',
    timestamp: '2026-04-20T14:00:00Z',
    read: true,
    priority: 'normal',
  },
];

// Lawyer Analytics Data
export const DEMO_LAWYER_STATS = {
  totalCases: 47,
  activeCases: 23,
  pendingCases: 12,
  resolvedCases: 12,
  winRate: 87,
  totalEarnings: 2450000,
  thisMonthEarnings: 185000,
  clientSatisfaction: 4.8,
  upcomingHearings: 8,
  documentsAnalyzed: 156,
  responseTime: '< 2 hours',
  topPracticeAreas: [
    { area: 'Family Law', count: 15, percentage: 32 },
    { area: 'Property Disputes', count: 12, percentage: 26 },
    { area: 'Criminal Defense', count: 8, percentage: 17 },
    { area: 'Consumer Rights', count: 7, percentage: 15 },
    { area: 'Cyber Law', count: 5, percentage: 10 },
  ],
  monthlyStats: [
    { month: 'Jan', cases: 8, earnings: 180000 },
    { month: 'Feb', cases: 6, earnings: 150000 },
    { month: 'Mar', cases: 10, earnings: 220000 },
    { month: 'Apr', cases: 9, earnings: 195000 },
  ],
  recentActivity: [
    { id: 1, type: 'case', icon: '📁', title: 'Case Updated: Property Dispute', time: '2 hours ago' },
    { id: 2, type: 'hearing', icon: '⚖️', title: 'Hearing Scheduled: May 15', time: '4 hours ago' },
    { id: 3, type: 'document', icon: '📄', title: 'Document Uploaded: Survey Report', time: '1 day ago' },
    { id: 4, type: 'client', icon: '👤', title: 'New Client: Lakshmi Devi', time: '2 days ago' },
    { id: 5, type: 'payment', icon: '💰', title: 'Payment Received: ₹45,000', time: '3 days ago' },
    { id: 6, type: 'case', icon: '📁', title: 'Case Resolved: Medical Negligence', time: '1 week ago' },
  ],
};

// Case Analysis Data
export interface CaseAnalysis {
  id: string;
  caseId: string;
  caseTitle: string;
  analysisType: 'risk' | 'strength' | 'timeline' | 'documents';
  title: string;
  content: string;
  recommendations: string[];
  createdAt: string;
}

export const DEMO_CASE_ANALYSIS: CaseAnalysis[] = [
  {
    id: 'an1',
    caseId: 'case1',
    caseTitle: 'Property Boundary Dispute - RK vs State',
    analysisType: 'risk',
    title: 'Risk Assessment',
    content: 'Case strength is moderately strong. Surveyor report will be critical evidence. Main risk is prolonged litigation (6-12 months).',
    recommendations: [
      'Push for early settlement during next hearing',
      'Prepare alternative dispute resolution options',
      'Ensure surveyor report is comprehensive',
    ],
    createdAt: '2026-04-21T10:00:00Z',
  },
  {
    id: 'an2',
    caseId: 'case1',
    caseTitle: 'Property Boundary Dispute - RK vs State',
    analysisType: 'timeline',
    title: 'Case Timeline Projection',
    content: 'Based on similar cases in the district, expected timeline: 8-12 months to final judgment. Mediation could reduce to 4-6 months.',
    recommendations: [
      'Suggest mediation to client',
      'Prepare for possible appeals',
      'Schedule evidence examination early',
    ],
    createdAt: '2026-04-20T14:00:00Z',
  },
  {
    id: 'an3',
    caseId: 'case3',
    caseTitle: 'Wrongful Termination - TechCorp Case',
    analysisType: 'strength',
    title: 'Case Strength Analysis',
    content: 'Strong case based on written appointment letter and termination email. Evidence chain is complete. Win probability: 75-80%.',
    recommendations: [
      'Prepare for settlement negotiations',
      'Document all communication with HR',
      'Calculate full compensation claim accurately',
    ],
    createdAt: '2026-04-19T11:00:00Z',
  },
  {
    id: 'an4',
    caseId: 'case5',
    caseTitle: 'Criminal Bail - IPC 302',
    analysisType: 'risk',
    title: 'Bail Probability Assessment',
    content: 'Bail chances: 60-70%. Strong points: First offense, accident not intentional, good character witnesses. Risk: Case nature is serious (IPC 302).',
    recommendations: [
      'Prepare strong bail petition',
      'Gather character witnesses quickly',
      'Emphasize accidental nature in arguments',
    ],
    createdAt: '2026-04-21T09:00:00Z',
  },
  {
    id: 'an5',
    caseId: 'case2',
    caseTitle: 'Employment Dispute - MNC vs Employee',
    analysisType: 'documents',
    title: 'Document Drafting Support',
    content: 'AI-assisted document tools help prepare termination letters, legal notices, affidavits, and settlement agreements based on case facts.',
    recommendations: [
      'Use standard templates for notices and petitions',
      'Generate witness statements from interview summaries',
      'Review draft agreements for compliance before filing',
    ],
    createdAt: '2026-04-22T08:30:00Z',
  },
];
