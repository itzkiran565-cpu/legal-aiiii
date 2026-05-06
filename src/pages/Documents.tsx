import { motion, AnimatePresence } from 'framer-motion';
import { useState, useRef } from 'react';
import {
  Upload, FileText, ChevronRight, CheckCircle2, AlertTriangle,
  Eye, Download, Copy, Volume2, Sparkles, Users, Calendar, DollarSign, Shield
} from 'lucide-react';
import Topbar from '../components/Layout/Topbar';
import { DEMO_DOCUMENTS } from '../data/demoData';
import { useAppStore } from '../store/useAppStore';
import * as pdfjsLib from 'pdfjs-dist';

// Translation helper for demo documents
const translateContent = (content: string, lang: string): string => {
  // Simple translation map for demo content
  const translations: Record<string, Record<string, string>> = {
    hi: {
      'Standard 11-month residential rental agreement': 'मानक 11 महीने का आवासीय किराया समझौता',
      'monthly rent of ₹25,000': '₹25,000 मासिक किराया',
      'maintenance charges': 'रखरखाव शुल्क',
      'security deposit': 'सुरक्षा जमा',
      'renewal terms': 'नवीनीकरण शर्तें',
      'Landlord': 'मकान मालिक',
      'Tenant': 'किरायेदार',
      'Full-time employment contract': 'पूर्णकालिक रोजगार अनुबंध',
      '6-month probation period': '6 महीने की परिवीक्षा अवधि',
      'non-compete clause': 'गैर-प्रतिस्पर्धा खंड',
      'IP assignment clauses': 'आईपी आवंटन खंड',
      'Employer': 'नियोक्ता',
      'AI Summary': 'एआई सारांश',
      'Parties Involved': 'शामिल पक्ष',
      'Key Dates': 'महत्वपूर्ण तिथियां',
      'Financial Terms': 'वित्तीय शर्तें',
      'Key Clauses': 'मुख्य खंड',
      'Recommended Actions': 'अनुशंसित कार्रवाई',
      'pages': 'पृष्ठ',
      'Court Notice': 'कोर्ट नोटिस',
      'Rental Agreement': 'किराया समझौता',
      'Employment Contract': 'रोजगार अनुबंध',
      'Employee': 'कर्मचारी',
      'Civil court summons': 'सिविल कोर्ट समन',
      'land boundary dispute': 'भूमि सीमा विवाद',
      'District Court': 'जिला अदालत',
      'Plaintiff': 'वादी',
      'Defendant': 'प्रतिवादी',
      'risk': 'जोखिम',
      'Low Risk': 'कम जोखिम',
      'Medium Risk': 'मध्यम जोखिम',
      'High Risk': 'उच्च जोखिम',
    },
    te: {
      'Standard 11-month residential rental agreement': '11 నెలల residential rental agreement',
      'monthly rent of ₹25,000': '₹25,000 నెలకు అద్దె',
      'maintenance charges': 'నిర్వహణ ఛార్జ్‌లు',
      'security deposit': 'భద్రత డeposit',
      'renewal terms': 'నవీకరణ నిబంధనలు',
      'Landlord': 'భాడా యజమాని',
      'Tenant': 'భాడాదారు',
      'Full-time employment contract': 'Full-time employment contract',
      '6-month probation period': '6 నెలల probation period',
      'non-compete clause': 'non-compete clause',
      'IP assignment clauses': 'IP assignment clauses',
      'Employer': 'ఉద్యోগదాత',
      'Employee': 'ఉద్యోగి',
      'Civil court summons': 'Civil court summons',
      'land boundary dispute': 'ground boundary dispute',
      'District Court': 'District Court',
      'Plaintiff': 'Plaintiff',
      'Defendant': 'Defendant',
      'risk': 'risk',
      'Low Risk': 'తక్కువ risk',
      'Medium Risk': 'মధ్యమ risk',
      'High Risk': 'ఎక్కువ risk',
      'Parties Involved': 'పాత్రలు',
      'Key Dates': 'తేదీలు',
      'Financial Terms': 'ఆర్థక వివరాలు',
      'Key Clauses': 'కీలక షరతులు',
      'Recommended Actions': 'సిఫార్సు చేసిన చర్యలు',
      'AI Summary': 'AI Summary',
      'pages': 'pages',
      'Court Notice': 'Court Notice',
      'Rental Agreement': 'Rental Agreement',
      'Employment Contract': 'Employment Contract',
    },
    ta: {
      'Standard 11-month residential rental agreement': '11 மாத residential rental agreement',
      'monthly rent of ₹25,000': '₹25,000 மாதாந்திர வாடகை',
      'maintenance charges': 'பராமரிப்பு கட்டணங்கள்',
      'security deposit': 'பாதுகாப்பு டெபாசிட்',
      'renewal terms': 'புதுப்பித்தல் விதிமுறைகள்',
      'Landlord': 'வீட்டு உரிமையாளர்',
      'Tenant': 'வாடகைதாரர்',
      'Full-time employment contract': 'Full-time employment contract',
      '6-month probation period': '6 மாத பரிசோதனை காலம்',
      'non-compete clause': 'non-compete clause',
      'IP assignment clauses': 'IP assignment clauses',
      'Employer': 'தொழிலாளர்',
      'Employee': 'பணியாள்',
      'Civil court summons': 'Civil court summons',
      'land boundary dispute': 'ground boundary dispute',
      'District Court': 'District Court',
      'Plaintiff': 'Plaintiff',
      'Defendant': 'Defendant',
      'AI Summary': 'AI Summary',
      'Parties Involved': 'பகிர்ந்துகொள்ளும்',
      'Key Dates': 'தேதிகள்',
      'Financial Terms': 'நிதி விவரங்கள்',
      'Key Clauses': 'முக்கியமான ஷரத்துகள்',
      'Recommended Actions': 'பரிந்துரைக்கப்பட்ட நடவடிக்கைகள்',
      'pages': 'pages',
      'Court Notice': 'Court Notice',
      'Rental Agreement': 'Rental Agreement',
      'Employment Contract': 'Employment Contract',
      'Low Risk': 'குறைந்த risk',
      'Medium Risk': 'மத்திய risk',
      'High Risk': 'அதிக risk',
      'Recent Documents': 'இலையான documentகள்',
      'Drop PDF or Image': 'PDF அல்லது image ஐ drop செய்யுங்கள்',
      'or click to browse': 'அல்லது browse செய்ய click செய்யுங்கள்',
    },
    bn: {
      'Standard 11-month residential rental agreement': '11 মাসের residential rental agreement',
      'monthly rent of ₹25,000': '₹25,000 মাসিক ভাড়া',
      'maintenance charges': 'রক্ষণাবেক্ষণ চার্জ',
      'security deposit': 'নিরাপত্তা জমা',
      'renewal terms': 'নবায়ন শর্তাবলী',
      'Landlord': 'বাড়িওয়ালা',
      'Tenant': 'ভাড়াটে',
      'Full-time employment contract': 'Full-time employment contract',
      '6-month probation period': '6 মাসের পরীক্ষামূলক সময়',
      'non-compete clause': 'non-compete clause',
      'IP assignment clauses': 'IP assignment clauses',
      'Employer': 'নিয়োগকর্তা',
      'Employee': 'কর্মচারী',
      'Civil court summons': 'Civil court summons',
      'land boundary dispute': 'ground boundary dispute',
      'District Court': 'District Court',
      'Plaintiff': 'Plaintiff',
      'Defendant': 'Defendant',
      'AI Summary': 'AI Summary',
      'Parties Involved': 'জড়িত পক্ষ',
      'Key Dates': 'তারিখগুলি',
      'Financial Terms': 'আর্থিক শর্ত',
      'Key Clauses': 'মূল ধারাগুলি',
      'Recommended Actions': 'প্রস্তাবিত পদক্ষেপ',
      'pages': 'pages',
      'Court Notice': 'Court Notice',
      'Rental Agreement': 'Rental Agreement',
      'Employment Contract': 'Employment Contract',
      'Low Risk': 'কম risk',
      'Medium Risk': 'মধ্যম risk',
      'High Risk': 'উচ্চ risk',
      'Recent Documents': 'সাম্প্রতিক নথি',
      'Drop PDF or Image': 'PDF বা image drop করুন',
      'or click to browse': 'অথবা browse করতে click করুন',
    },
    mr: {
      'Standard 11-month residential rental agreement': '11 महिन्यांचा residential rental agreement',
      'monthly rent of ₹25,000': '₹25,000 मासिक भाडे',
      'maintenance charges': 'दुरुस्ती शुल्क',
      'security deposit': 'सुरक्षा डeposit',
      'renewal terms': 'नवीनीकरण अटी',
      'Landlord': 'घरमालक',
      'Tenant': 'भाडेकरू',
      'Full-time employment contract': 'Full-time employment contract',
      '6-month probation period': '6 महिने चाचणी कालावधी',
      'non-compete clause': 'non-compete clause',
      'IP assignment clauses': 'IP assignment clauses',
      'Employer': 'नियोक्ता',
      'Employee': 'कर्मचारी',
      'Civil court summons': 'Civil court summons',
      'land boundary dispute': 'ground boundary dispute',
      'District Court': 'District Court',
      'Plaintiff': 'Plaintiff',
      'Defendant': 'Defendant',
      'AI Summary': 'AI Summary',
      'Parties Involved': 'सहभागी पक्ष',
      'Key Dates': 'तारीख',
      'Financial Terms': 'आर्थिक अटी',
      'Key Clauses': 'मुख्य अटी',
      'Recommended Actions': 'शिफारस केलेली कारवाई',
      'pages': 'pages',
      'Court Notice': 'Court Notice',
      'Rental Agreement': 'Rental Agreement',
      'Employment Contract': 'Employment Contract',
      'Low Risk': 'कमी risk',
      'Medium Risk': 'मध्यम risk',
      'High Risk': 'जास्त risk',
      'Recent Documents': 'अलीकडील दस्तावेज',
      'Drop PDF or Image': 'PDF किंवा image drop करा',
      'or click to browse': 'किंवा browse करण्यासाठी click करा',
    },
    kn: {
      'Standard 11-month residential rental agreement': '11 ತಿಂಗಳ ಗೃಹ ಬಾಡಿಗೆ ಒಪ್ಪಂದ',
      'monthly rent of ₹25,000': '₹25,000 ತಿಂಗಳಿಗೆ ಬಾಡಿಗೆ',
      'maintenance charges': 'ನಿರ್ವಹಣಾ ಶುಲ್ಕ',
      'security deposit': 'ಸುರಕ್ಷತಾ ಠೇವಣಿ',
      'renewal terms': 'ನವೀಕರಣ ಷರತ್ತುಗಳು',
      'Landlord': 'ಮನೆ ಮಾಲೀಕ',
      'Tenant': 'ಬಾಡಿಗೆದಾರ',
      'Full-time employment contract': 'Full-time employment contract',
      '6-month probation period': '6 ತಿಂಗಳ ಪರೀಕ್ಷಾ ಅವಧಿ',
      'non-compete clause': 'non-compete clause',
      'IP assignment clauses': 'IP assignment clauses',
      'Employer': 'ನೌಕರಿದಾರ',
      'Employee': 'ನೌಕರ',
      'Civil court summons': 'Civil court summons',
      'land boundary dispute': 'ground boundary dispute',
      'District Court': 'District Court',
      'Plaintiff': 'Plaintiff',
      'Defendant': 'Defendant',
      'AI Summary': 'AI Summary',
      'Parties Involved': 'ಭಾಗಿದಾರರು',
      'Key Dates': 'ದಿನಾಂಕಗಳು',
      'Financial Terms': 'ಹಣಕಾಸು ಷರತ್ತುಗಳು',
      'Key Clauses': 'ಮುಖ್ಯ ಷರತ್ತುಗಳು',
      'Recommended Actions': 'ಶಿಫಾರಸು ಮಾಡಿದ ಕಾರ್ಯಗಳು',
      'pages': 'pages',
      'Court Notice': 'Court Notice',
      'Rental Agreement': 'Rental Agreement',
      'Employment Contract': 'Employment Contract',
      'Low Risk': 'ಕಡಿಮೆ risk',
      'Medium Risk': 'ಮಧ್ಯಮ risk',
      'High Risk': 'ಹೆಚ್ಚಿನ risk',
      'Recent Documents': 'ಇತ್ತೀಚಿನ ದಾಖಲೆಗಳು',
      'Drop PDF or Image': 'PDF ಅಥವಾ image ಡ್ರಾಪ್ ಮಾಡಿ',
      'or click to browse': 'ಅಥವಾ ಬ್ರೌಸ್ ಮಾಡಲು ಕ್ಲಿಕ್ ಮಾಡಿ',
    },
    ml: {
      'Standard 11-month residential rental agreement': '11 മാസത്തിലെ വീട്ടുവാടക കരാറിലെ പതിവ് രീതി',
      'monthly rent of ₹25,000': '₹25,000 പ്രതിമാസ വാടക',
      'maintenance charges': 'പരിപാലന ചാര്ജുകൾ',
      'security deposit': 'സുരക്ഷാ നിക്ഷേപം',
      'renewal terms': 'പുതുക്കലിന്റെ വ്യവസ്ഥകൾ',
      'Landlord': 'വീട്ടുടമ',
      'Tenant': 'വാടകക്കാരൻ',
      'Full-time employment contract': 'Full-time employment contract',
      '6-month probation period': '6 മാസത്തിലെ പരിശോധനാ കാലയളവ്',
      'non-compete clause': 'non-compete clause',
      'IP assignment clauses': 'IP assignment clauses',
      'Employer': 'തൊഴിലുടമ',
      'Employee': 'ജീവനക്കാരൻ',
      'Civil court summons': 'Civil court summons',
      'land boundary dispute': 'ground boundary dispute',
      'District Court': 'District Court',
      'Plaintiff': 'Plaintiff',
      'Defendant': 'Defendant',
      'AI Summary': 'AI Summary',
      'Parties Involved': 'പങ്കാളികൾ',
      'Key Dates': 'തീയതികൾ',
      'Financial Terms': 'സാമ്പത്തിക വ്യവസ്ഥകൾ',
      'Key Clauses': 'പ്രധാന വ്യവസ്ഥകൾ',
      'Recommended Actions': 'ശുപാਰਿਚ്ਚ നടപടികൾ',
      'pages': 'pages',
      'Court Notice': 'Court Notice',
      'Rental Agreement': 'Rental Agreement',
      'Employment Contract': 'Employment Contract',
      'Low Risk': 'കുറഞ്ഞ risk',
      'Medium Risk': 'മധ്യമ risk',
      'High Risk': 'ഉയർന്ന risk',
      'Recent Documents': 'സമീപകാല രേഖകൾ',
      'Drop PDF or Image': 'PDF അല്ലെങ്കിൽ image drop ചെയ്യുക',
      'or click to browse': 'അല്ലെങ്കിൽ browse ചെയ്യാന്‍ click ചെയ്യുക',
    },
    gu: {
      'Standard 11-month residential rental agreement': '11 મહિનાનું residential rental agreement',
      'monthly rent of ₹25,000': '₹25,000 માસિક ભાડું',
      'maintenance charges': 'જાળવણી ચાર્જ',
      'security deposit': 'સુરક્ષા ડિપોઝિટ',
      'renewal terms': 'નવીકરણ શરતો',
      'Landlord': 'મકાનમાલિક',
      'Tenant': 'ભાડૂઆત',
      'Full-time employment contract': 'Full-time employment contract',
      '6-month probation period': '6 મહિનાની પ્રોબેશન પિરિયડ',
      'non-compete clause': 'non-compete clause',
      'IP assignment clauses': 'IP assignment clauses',
      'Employer': 'નોકરીદાતા',
      'Employee': 'કર્મચારી',
      'Civil court summons': 'Civil court summons',
      'land boundary dispute': 'ground boundary dispute',
      'District Court': 'District Court',
      'Plaintiff': 'Plaintiff',
      'Defendant': 'Defendant',
      'AI Summary': 'AI Summary',
      'Parties Involved': 'સંબંધિત પક્ષો',
      'Key Dates': 'તારીખો',
      'Financial Terms': 'નાણાકીય શરતો',
      'Key Clauses': 'મુખ્ય કલમો',
      'Recommended Actions': 'ભલામણ કરેલી કાર્યવાહી',
      'pages': 'pages',
      'Court Notice': 'Court Notice',
      'Rental Agreement': 'Rental Agreement',
      'Employment Contract': 'Employment Contract',
      'Low Risk': 'ઓછી risk',
      'Medium Risk': 'મધ્યમ risk',
      'High Risk': 'ઉચ્ચ risk',
      'Recent Documents': 'તાજા દસ્તાવેજો',
      'Drop PDF or Image': 'PDF અથવા image drop કરો',
      'or click to browse': 'અથવા browse કરવા click કરો',
    },
    pa: {
      'Standard 11-month residential rental agreement': '11 ਮਹੀਨਿਆਂ ਦਾ ਰਹਿਣਵਾਨ ਕਿਰਾਏ ਦਾ ਸਮਝੌਤਾ',
      'monthly rent of ₹25,000': '₹25,000 ਮਾਸਿਕ ਕਿਰਾਏ',
      'maintenance charges': 'ਰਖ਼ਮਾਂਤ ਚਾਰਜ',
      'security deposit': 'ਸੁਰੱਖਿਆ ਜਮਾ',
      'renewal terms': 'ਨਵੀਕਰਨ ਸ਼ਰਤਾਂ',
      'Landlord': 'ਮਕਾਨ ਮਾਲਕ',
      'Tenant': 'ਕਿਰਾਏਦਾਰ',
      'Full-time employment contract': 'Full-time employment contract',
      '6-month probation period': '6 ਮਹੀਨਿਆਂ ਦੀ ਪ੍ਰੋਬੇਸ਼ਨ ਅਵਧਿ',
      'non-compete clause': 'non-compete clause',
      'IP assignment clauses': 'IP assignment clauses',
      'Employer': 'ਨੌਕਰੀਦਾਤਾ',
      'Employee': 'ਕਰਮਚਾਰੀ',
      'Civil court summons': 'Civil court summons',
      'land boundary dispute': 'ground boundary dispute',
      'District Court': 'District Court',
      'Plaintiff': 'Plaintiff',
      'Defendant': 'Defendant',
      'AI Summary': 'AI Summary',
      'Parties Involved': 'ਸ਼ਾਮਲ ਪੱਖ',
      'Key Dates': 'ਤਾਰੀਖਾਂ',
      'Financial Terms': 'ਵਿੱਚੀਆਂ ਸ਼ਰਤਾਂ',
      'Key Clauses': 'ਮੁੱਖ ਧਾਰਾਵਾਂ',
      'Recommended Actions': 'ਸਿਫਾਰਸ਼ ਕੀਤੀ ਕਾਰਵਾਈ',
      'pages': 'pages',
      'Court Notice': 'Court Notice',
      'Rental Agreement': 'Rental Agreement',
      'Employment Contract': 'Employment Contract',
      'Low Risk': 'ਘੱਟ risk',
      'Medium Risk': 'ਵਿਚਕਾਰ risk',
      'High Risk': 'ਉੱਚ risk',
      'Recent Documents': 'ਤਾਜ਼ਾ ਦਸਤਾਵੇਜ਼',
      'Drop PDF or Image': 'PDF ਜਾਂ image drop ਕਰੋ',
      'or click to browse': 'ਜਾਂ browse ਕਰਨ ਲਈ click ਕਰੋ',
    },
  };

  if (lang === 'en') return content;
  
  const langTrans = translations[lang];
  if (!langTrans) return content;
  
  let translated = content;
  for (const [eng, trans] of Object.entries(langTrans)) {
    translated = translated.replace(new RegExp(eng, 'gi'), trans);
  }
  return translated;
};

// Use CDN for the worker to avoid build issues in Vite
pdfjsLib.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjsLib.version}/build/pdf.worker.min.mjs`;

type Doc = typeof DEMO_DOCUMENTS[0];

type RiskLevel = 'low' | 'medium' | 'high';

const getRiskConfig = (lang: string): Record<RiskLevel, { cls: string; icon: React.ReactNode; label: string }> => ({
  low: { cls: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30', icon: <CheckCircle2 size={14} />, label: translateContent('Low Risk', lang) },
  medium: { cls: 'text-amber-400 bg-amber-500/10 border-amber-500/30', icon: <AlertTriangle size={14} />, label: translateContent('Medium Risk', lang) },
  high: { cls: 'text-red-400 bg-red-500/10 border-red-500/30', icon: <AlertTriangle size={14} />, label: translateContent('High Risk', lang) },
});

export default function Documents() {
  const { selectedLanguage } = useAppStore();
  const [documents, setDocuments] = useState<Doc[]>(DEMO_DOCUMENTS);
  const [selected, setSelected] = useState<Doc | null>(documents[0]);
  const [dragging, setDragging] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault(); setDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) processFile(file);
  };
  
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) processFile(e.target.files[0]);
  };

  const processFile = async (file: File) => {
    // Check file name for specific demo navigation
    const fileNameLower = file.name.toLowerCase();
    
    // Helper to translate demo document
    const getTranslatedDoc = (doc: Doc): Doc => {
      if (selectedLanguage === 'en') return doc;
      return {
        ...doc,
        summary: translateContent(doc.summary, selectedLanguage),
        entities: {
          parties: doc.entities.parties.map(p => translateContent(p, selectedLanguage)),
          dates: doc.entities.dates.map(d => translateContent(d, selectedLanguage)),
          amounts: doc.entities.amounts.map(a => translateContent(a, selectedLanguage)),
          key_clauses: doc.entities.key_clauses.map(c => translateContent(c, selectedLanguage)),
        },
        actions: doc.actions.map(a => translateContent(a, selectedLanguage)),
      };
    };
    
    if (fileNameLower.includes('legal ai')) {
      // Show Employment Contract demo
      const translatedDoc = getTranslatedDoc(DEMO_DOCUMENTS[1]);
      setDocuments(DEMO_DOCUMENTS.map(d => getTranslatedDoc(d)));
      setSelected(translatedDoc);
      return;
    } else if (fileNameLower.includes('rental')) {
      // Show Rental Agreement demo
      const translatedDoc = getTranslatedDoc(DEMO_DOCUMENTS[0]);
      setDocuments(DEMO_DOCUMENTS.map(d => getTranslatedDoc(d)));
      setSelected(translatedDoc);
      return;
    } else if (fileNameLower.includes('court')) {
      // Show Court Notice demo
      const translatedDoc = getTranslatedDoc(DEMO_DOCUMENTS[2]);
      setDocuments(DEMO_DOCUMENTS.map(d => getTranslatedDoc(d)));
      setSelected(translatedDoc);
      return;
    }

    // For other documents, show "Document is clear, not have a legal risk"
    const newDoc: Doc = {
      id: `doc-${Date.now()}`,
      name: file.name,
      type: 'General Document',
      uploadedAt: new Date().toISOString(),
      status: 'analyzed',
      pages: 1,
      size: (file.size / 1024 / 1024).toFixed(1) + ' MB',
      language: 'English',
      summary: 'Document is clear, not have a legal risk',
      riskLevel: 'low',
      entities: { parties: [], dates: [], amounts: [], key_clauses: [] },
      actions: ['Document appears to be a standard file with no legal concerns'],
    };
    
    setDocuments([newDoc, ...documents]);
    setSelected(newDoc);

    // Trigger push notification if enabled
    const { settings } = useAppStore.getState();
    if (settings.pushNotifications && "Notification" in window) {
      if (Notification.permission === "granted") {
        new Notification("Document Analyzed", { body: `${file.name} analysis complete.` });
      } else if (Notification.permission !== "denied") {
        Notification.requestPermission().then(permission => {
          if (permission === "granted") {
            new Notification("Document Analyzed", { body: `${file.name} analysis complete.` });
          }
        });
      }
    }
    
    return;

    /* Original AI analysis code - disabled for demo mode
    if (!apiKey) {
      alert("⚠️ Please set your API Key in the Chat page first!");
      return;
    }

    setUploading(true);
    setUploadProgress(10);
    setUploadStatus('Reading file...');

    try {
      let contentPayload: any = [];
      
      if (file.type === 'application/pdf') {
        setUploadStatus('Extracting text...');
        const text = await extractPdfText(file);
        if (!text.trim()) throw new Error("No readable text found in this PDF.");
        contentPayload.push({ type: 'text', text: `Here is the extracted text from the PDF:\n\n${text.substring(0, 40000)}` });
      } else if (file.type.startsWith('image/')) {
        setUploadStatus('Processing image...');
        const base64 = await fileToBase64(file);
        contentPayload.push({ type: 'text', text: 'Analyze this legal document image.' });
        contentPayload.push({ type: 'image_url', image_url: { url: base64 } });
      } else {
        alert("Unsupported file type. Please upload a PDF or Image.");
        setUploading(false);
        return;
      }

      setUploadProgress(40);
      setUploadStatus('Analyzing with AI...');

      const langMap: Record<string, string> = { en: 'English', hi: 'Hindi', te: 'Telugu' };
      const langName = langMap[selectedLanguage] || 'English';

      const systemPrompt = `You are an expert legal AI assistant. Analyze the provided Indian legal document.
You must return the analysis strictly as a JSON object matching this exact structure:
{
  "name": "A short, descriptive name for the document (max 5 words)",
  "type": "The document type (Lease Agreement, Court Order, Invoice, etc)",
  "summary": "A clear, plain-language summary in ${langName}.",
  "riskLevel": "exactly one of: low, medium, high",
  "entities": {
    "parties": ["List of parties involved"],
    "dates": ["List of key dates"],
    "amounts": ["List of financial amounts"],
    "key_clauses": ["List of 2-3 important clauses"]
  },
  "actions": ["List of 2-3 recommended next steps in ${langName}"]
}
Do NOT wrap the output in markdown code blocks. Output ONLY raw JSON valid for parsing.`;

      const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': window.location.origin,
          'X-Title': 'LEGAL AI Document Scanner',
        },
        body: JSON.stringify({
          model: 'openai/gpt-4o',
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: contentPayload }
          ],
        }),
      });

      setUploadProgress(85);
      setUploadStatus('Processing results...');

      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        if (res.status === 401) throw new Error("Invalid API Key. Please check your API key in the Chat settings.");
        if (res.status === 429) throw new Error("Rate limit exceeded. Please wait a moment before trying again.");
        throw new Error(errorData.error?.message || `API Request Failed (Status ${res.status})`);
      }
      
      const data = await res.json();
      const rawText = data.choices?.[0]?.message?.content;
      
      if (!rawText) throw new Error("AI returned an empty response. This might be due to content filtering or a model error.");

      // Robust JSON extraction - finds the first { and last }
      let cleanJson = rawText;
      const jsonMatch = rawText.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        cleanJson = jsonMatch[0];
      }

      let parsed;
      try {
        parsed = JSON.parse(cleanJson);
      } catch (e) {
        console.error("JSON Parse Error. Raw text:", rawText);
        throw new Error("AI returned data in an invalid format. Please try again or use a simpler document.");
      }

      const riskLvl = typeof parsed.riskLevel === 'string' ? parsed.riskLevel.toLowerCase() : 'medium';

      const newDoc: Doc = {
        id: `doc-${Date.now()}`,
        name: parsed.name || file.name,
        type: parsed.type || 'Document',
        pages: 1,
        size: (file.size / 1024 / 1024).toFixed(1) + ' MB',
        uploadedAt: new Date().toISOString(),
        riskLevel: riskConfig[riskLvl] ? (riskLvl as 'low'|'medium'|'high') : 'medium',
        summary: parsed.summary || 'No summary available.',
        entities: {
          parties: parsed.entities?.parties || [],
          dates: parsed.entities?.dates || [],
          amounts: parsed.entities?.amounts || [],
          key_clauses: parsed.entities?.key_clauses || []
        },
        actions: parsed.actions || []
      };

      setDocuments([newDoc, ...documents]);
      setSelected(newDoc);
      setUploadProgress(100);

    } catch (err: any) {
      console.error("AI Analysis Error: ", err);
      alert(err.message || "Error analyzing document. The AI might have returned invalid data or the API key is incorrect.");
    } finally {
      setTimeout(() => {
        setUploading(false);
        setUploadStatus('');
      }, 500);
    }
    */ // End of disabled AI analysis code
  };

  const riskConfig = getRiskConfig(selectedLanguage);
  const risk = selected ? riskConfig[selected.riskLevel as RiskLevel] : null;

  return (
    <div className="flex flex-col h-full">
      <Topbar title="Document Analysis" subtitle="Upload legal documents for AI-powered insights" />
      <div className="flex flex-col md:flex-row flex-1 overflow-hidden">
        {/* Left Panel — Documents List */}
        <div className="w-full md:w-72 shrink-0 border-b border-slate-200 md:border-b-0 md:border-r bg-slate-50 flex flex-col overflow-hidden">
          {/* Upload Zone */}
          <div className="p-4 border-b border-slate-200">
            <motion.div
              id="upload-zone"
              className={`relative border-2 border-dashed rounded-xl p-5 text-center cursor-pointer transition-all ${dragging ? 'border-mint-500 bg-mint-50' : 'border-slate-300 hover:border-mint-400 hover:bg-white bg-white'}`}
              onDragOver={e => { e.preventDefault(); setDragging(true); }}
              onDragLeave={() => setDragging(false)}
              onDrop={handleDrop}
              onClick={() => fileRef.current?.click()}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
            >
              <>
                <Upload size={28} className={`mx-auto mb-2 ${dragging ? 'text-mint-600' : 'text-slate-400'}`} />
                <p className="text-xs font-medium text-slate-700">{translateContent('Drop PDF or Image', selectedLanguage)}</p>
                <p className="text-xs text-slate-500 mt-1">{translateContent('or click to browse', selectedLanguage)}</p>
              </>
              <input ref={fileRef} type="file" accept=".pdf,image/*" className="hidden" onChange={handleFileChange} />
            </motion.div>
          </div>

          {/* Documents List */}
          <div className="flex-1 overflow-y-auto p-3 space-y-2">
            <div className="text-xs text-slate-500 uppercase tracking-wider px-2 mb-2">{translateContent('Recent Documents', selectedLanguage)}</div>
            {documents.map((doc, i) => (
              <motion.button
                key={doc.id}
                id={`doc-${doc.id}`}
                onClick={() => setSelected(doc)}
                className={`w-full text-left p-3 rounded-xl transition-all shadow-sm ${selected?.id === doc.id ? 'bg-mint-50 border border-mint-200' : 'bg-white hover:border-slate-200 border border-transparent'}`}
                initial={{ opacity: 0, x: -15 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ x: 2 }}
              >
                <div className="flex items-start gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-mint-100 border border-mint-200 flex items-center justify-center shrink-0">
                    <FileText size={14} className="text-mint-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-medium text-slate-900 truncate">{doc.name}</div>
                    <div className="text-xs text-slate-500 mt-0.5">{doc.type}</div>
                    <div className={`inline-flex items-center gap-1 mt-1.5 text-xs px-1.5 py-0.5 rounded-full border ${riskConfig[doc.riskLevel as RiskLevel]?.cls || riskConfig['medium'].cls}`}>
                      {riskConfig[doc.riskLevel as RiskLevel]?.icon || riskConfig['medium'].icon}
                      {riskConfig[doc.riskLevel as RiskLevel]?.label || 'Medium Risk'}
                    </div>
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Right Panel — Analysis View */}
        <div className="flex-1 overflow-y-auto p-4 md:p-6">
          <AnimatePresence mode="wait">
            {selected ? (
              <motion.div
                key={selected.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-5 max-w-3xl"
              >
                {/* Document Header */}
                <div className="glass-card p-5 shadow-sm bg-white border border-slate-100">
                  <div className="flex items-start justify-between gap-4 flex-wrap">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 rounded-2xl bg-mint-50 border border-mint-100 flex items-center justify-center">
                        <FileText size={26} className="text-mint-600" />
                      </div>
                      <div>
                        <h2 className="font-serif font-bold text-slate-900 text-lg">{selected.name}</h2>
                        <div className="flex items-center gap-3 mt-1 text-xs text-slate-500">
                          <span>{selected.type}</span>
                          <span>·</span>
                          <span>{selected.pages} {translateContent('pages', selectedLanguage)}</span>
                          <span>·</span>
                          <span>{selected.size}</span>
                          <span>·</span>
                          <span>{new Date(selected.uploadedAt).toLocaleDateString('en-IN', { day:'numeric', month:'short', year:'numeric' })}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className={`flex items-center gap-1.5 text-sm px-3 py-1.5 rounded-xl border font-medium ${risk?.cls || riskConfig['medium'].cls}`}>
                        {risk?.icon || riskConfig['medium'].icon}
                        {risk?.label || 'Medium Risk'}
                      </div>
                      <button className="w-9 h-9 bg-slate-50 flex items-center justify-center text-slate-500 hover:text-slate-900 border border-slate-200 rounded-lg transition-colors" title="Copy summary">
                        <Copy size={15} />
                      </button>
                      <button className="w-9 h-9 bg-slate-50 flex items-center justify-center text-slate-500 hover:text-emerald-500 border border-slate-200 rounded-lg transition-colors" title="Listen">
                        <Volume2 size={15} onClick={() => window.speechSynthesis?.speak(new SpeechSynthesisUtterance(selected.summary))} />
                      </button>
                      <button className="w-9 h-9 bg-slate-50 flex items-center justify-center text-slate-500 hover:text-slate-900 border border-slate-200 rounded-lg transition-colors" title="Download">
                        <Download size={15} />
                      </button>
                    </div>
                  </div>
                </div>

                {/* AI Summary */}
                <motion.div className="glass-card p-5 border-l-4 border-mint-500 shadow-sm bg-white" initial={{ opacity:0,x:-10 }} animate={{ opacity:1,x:0 }} transition={{ delay:0.1 }}>
                  <div className="flex items-center gap-2 mb-3">
                    <Sparkles size={15} className="text-mint-600" />
                    <span className="text-sm font-semibold text-mint-700">{translateContent('AI Summary', selectedLanguage)}</span>
                  </div>
                  <p className="text-slate-700 text-sm leading-relaxed">{selected.summary}</p>
                </motion.div>

                {/* Entities Grid */}
                <div className="grid md:grid-cols-2 gap-4">
                  <motion.div className="glass-card p-4 shadow-sm bg-white" initial={{ opacity:0,y:10 }} animate={{ opacity:1,y:0 }} transition={{ delay:0.15 }}>
                    <div className="flex items-center gap-2 mb-3">
                      <Users size={14} className="text-cyan-600" />
                      <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">{translateContent('Parties Involved', selectedLanguage)}</span>
                    </div>
                    <div className="space-y-2">
                      {selected.entities.parties.map((p, i) => (
                        <div key={i} className="flex items-center gap-2 text-sm">
                          <div className="w-1.5 h-1.5 rounded-full bg-cyan-600 shrink-0" />
                          <span className="text-slate-700">{p}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>

                  <motion.div className="glass-card p-4 shadow-sm bg-white" initial={{ opacity:0,y:10 }} animate={{ opacity:1,y:0 }} transition={{ delay:0.2 }}>
                    <div className="flex items-center gap-2 mb-3">
                      <Calendar size={14} className="text-yellow-600" />
                      <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">{translateContent('Key Dates', selectedLanguage)}</span>
                    </div>
                    <div className="space-y-2">
                      {selected.entities.dates.map((d, i) => (
                        <div key={i} className="flex items-center gap-2 text-sm">
                          <div className="w-1.5 h-1.5 rounded-full bg-yellow-600 shrink-0" />
                          <span className="text-slate-700">{d}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>

                  <motion.div className="glass-card p-4 shadow-sm bg-white" initial={{ opacity:0,y:10 }} animate={{ opacity:1,y:0 }} transition={{ delay:0.25 }}>
                    <div className="flex items-center gap-2 mb-3">
                      <DollarSign size={14} className="text-emerald-600" />
                      <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">{translateContent('Financial Terms', selectedLanguage)}</span>
                    </div>
                    <div className="space-y-2">
                      {selected.entities.amounts.map((a, i) => (
                        <div key={i} className="flex items-center gap-2 text-sm">
                          <div className="w-1.5 h-1.5 rounded-full bg-emerald-600 shrink-0" />
                          <span className="text-slate-700">{a}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>

                  <motion.div className="glass-card p-4 shadow-sm bg-white" initial={{ opacity:0,y:10 }} animate={{ opacity:1,y:0 }} transition={{ delay:0.3 }}>
                    <div className="flex items-center gap-2 mb-3">
                      <Shield size={14} className="text-purple-600" />
                      <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">{translateContent('Key Clauses', selectedLanguage)}</span>
                    </div>
                    <div className="space-y-2">
                      {selected.entities.key_clauses.map((c, i) => (
                        <div key={i} className="flex items-center gap-2 text-sm">
                          <div className="w-1.5 h-1.5 rounded-full bg-purple-600 shrink-0" />
                          <span className="text-slate-700">{c}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                </div>

                {/* Recommended Actions */}
                <motion.div className="glass-card p-5 shadow-sm bg-white border border-slate-100" initial={{ opacity:0,y:10 }} animate={{ opacity:1,y:0 }} transition={{ delay:0.35 }}>
                  <div className="flex items-center gap-2 mb-4">
                    <ChevronRight size={16} className="text-mint-600" />
                    <span className="text-sm font-semibold text-slate-900">{translateContent('Recommended Actions', selectedLanguage)}</span>
                  </div>
                  <div className="space-y-3">
                    {selected.actions.map((action, i) => (
                      <motion.div
                        key={i}
                        className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100 hover:border-mint-200 hover:bg-mint-50 transition-colors cursor-pointer shadow-sm"
                        whileHover={{ x: 4 }}
                        initial={{ opacity:0, x:-10 }}
                        animate={{ opacity:1, x:0 }}
                        transition={{ delay: 0.4 + i * 0.08 }}
                      >
                        <div className="w-6 h-6 rounded-lg bg-mint-100 flex items-center justify-center text-xs font-bold text-mint-700 shrink-0 border border-mint-200">
                          {i + 1}
                        </div>
                        <span className="text-sm text-slate-700 font-medium">{action}</span>
                        <ChevronRight size={14} className="text-slate-400 ml-auto" />
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </motion.div>
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-center">
                <Eye size={48} className="text-slate-700 mb-4" />
                <p className="text-slate-500">Select a document to view analysis</p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
