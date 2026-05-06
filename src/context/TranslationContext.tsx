import { createContext, useContext, useEffect, type ReactNode } from 'react';
import { useAppStore } from '../store/useAppStore';

interface TranslationContextType {
  t: (key: string) => string;
  selectedLanguage: string;
  setLanguage: (code: string) => void;
}

const TranslationContext = createContext<TranslationContextType | null>(null);

// All translation strings for the entire app
const allTranslations: Record<string, Record<string, string>> = {
  en: {
    'Translate the interface with LibreTranslate': 'Translate the interface with LibreTranslate',
    'Selected language options now use LibreTranslate to translate the website interface.': 'Selected language options now use LibreTranslate to translate the website interface.',
  },
  hi: {
    // Navigation
    'Back': 'वापस',
    'Profile': 'प्रोफ़ाइल',
    'Translate': 'अनुवाद करें',
    'Settings': 'सेटिंग्स',
    'Logout': 'लॉग आउट',
    'Email': 'ईमेल',
    'Sign In': 'साइन इन करें',
    'Document Analysis': 'दस्तावेज़ विश्लेषण',
    'Find a Lawyer': 'वकील खोजें',
    'About': 'के बारे में',
    
    // Landing Page
    'Legal AI Assistant': 'Legal AI सहायक',
    'Your trusted AI-powered legal companion for Indian law': 'भारतीय कानून के लिए आपका विश्वसनीय AI-संचालित कानूनी साथी',
    'Get Started': 'शुरू करें',
    'Already have an account': 'पहले से एक खाता है',
    'AI-Powered Legal Assistance': 'AI-संचालित कानूनी सहायता',
    'Instant Legal Guidance': 'त्वरित कानूनी मार्गदर्शन',
    'My Clients': 'मेरे मुवक्किल',
    'Free for all users': 'सभी उपयोगकर्ताओं के लिए निःशुल्क',
    'Available in 12 Indian languages': '12 भारतीय भाषाओं में उपलब्ध',
    'Secure & Confidential': 'सुरक्षित और गोपनीय',
    'Your data is protected': 'आपका डेटा सुरक्षित है',
    'Start for Free Today': 'आज मुफ्त में शुरू करें',
    'No credit card. No lawyer needed. Just upload your document and get answers in seconds.': 'कोई क्रेडिट कार्ड नहीं। कोई वकील आवश्यक नहीं। बस अपना दस्तावेज़ अपलोड करें और सेकंड में उत्तर प्राप्त करें।',
    'Get Free Access Now': 'अभी मुफ्त एक्सेस प्राप्त करें',
    
    // Auth Page
    'Welcome Back': 'वापसी पर स्वागत है',
    'Password': 'पासवर्ड',
    'Don\'t have an account': 'खाता नहीं है',
    'Sign Up': 'साइन अप करें',
    'Continue as Guest': 'अतिथि के रूप में जारी रखें',
    
    // Dashboard
    'Dashboard': 'डैशबोर्ड',
    'Welcome back': 'वापस स्वागत है',
    'Quick Actions': 'त्वरित कार्रवाई',
    'Chat with AI': 'AI से चैट करें',
    'Upload Document': 'दस्तावेज़ अपलोड करें',
    'Recent Activity': 'हाल की गतिविधि',
    'Total Chats': 'कुल चैट',
    'Documents Analyzed': 'विश्लेषित दस्तावेज़',
    'Lawyers Contacted': 'संपर्क किए गए वकील',
    'Legal Tips': 'कानूनी सुझाव',
    
    // Chat Page
    'AI Legal Chat': 'AI कानूनी चैट',
    'Powered by GPT-4': 'GPT-4 द्वारा संचालित',
    'Indian Law Jurisdiction': 'भारतीय कानून क्षेत्र',
    'Type your message...': 'अपना संदेश लिखें...',
    'Send': 'भेजें',
    'Clear Chat': 'चैट साफ़ करें',
    'Suggested Questions': 'सुझाए गए प्रश्न',
    'What are my rights as a tenant in India': 'भारत में मेरे किरायेदार के रूप में क्या अधिकार हैं',
    'How to file an FIR online': 'ऑनलाइन एफआईआर कैसे दर्ज करें',
    'Explain Section 498A IPC in simple terms': 'धारा 498A IPC को सरल शब्दों में समझाएं',
    'What is the process to file a consumer complaint': 'उपभोक्ता शिकायत दर्ज करने की प्रक्रिया क्या है',
    'API Key Required': 'API कुंजी आवश्यक',
    'To chat with the AI, please add your API key': 'AI से चैट करने के लिए, कृपया अपनी API कुंजी जोड़ें',
    'Get a free key at': 'मुफ्त कुंजी प्राप्त करें',
    'Network Error': 'नेटवर्क त्रुटि',
    'Could not reach the AI': 'AI तक पहुंच नहीं सका',
    
    // Documents Page
    'Upload legal documents for AI-powered insights': 'AI-संचालित अंतर्दृष्टि के लिए कानूनी दस्तावेज़ अपलोड करें',
    'Drop PDF or Image': 'PDF या छवि ड्रॉप करें',
    'or click to browse': 'या ब्राउज़ करने के लिए क्लिक करें',
    'Recent Documents': 'हाल के दस्तावेज़',
    'AI Summary': 'AI सारांश',
    'Parties Involved': 'शामिल पक्ष',
    'Key Dates': 'महत्वपूर्ण तिथियां',
    'Financial Terms': 'वित्तीय शर्तें',
    'Key Clauses': 'मुख्य खंड',
    'Recommended Actions': 'अनुशंसित कार्रवाई',
    'pages': 'पृष्ठ',
    'Low Risk': 'कम जोखिम',
    'Medium Risk': 'मध्यम जोखिम',
    'High Risk': 'उच्च जोखिम',
    'Copy summary': 'सारांश कॉपी करें',
    'Listen': 'सुनें',
    'Download': 'डाउनलोड',
    
    // Lawyers Page
    'Connect with verified legal experts': 'सत्यापित कानूनी विशेषज्ञों से जुड़ें',
    'Search by name or specialization': 'नाम या विशेषज्ञता से खोजें',
    'All': 'सभी',
    'Family Law': 'पारिवारिक कानून',
    'Criminal Law': 'आपराधिक कानून',
    'Property Law': 'संपत्ति कानून',
    'Consumer Protection': 'उपभोक्ता संरक्षण',
    'Labour Law': 'श्रम कानून',
    'Rating': 'रेटिंग',
    'reviews': 'समीक्षाएं',
    'Experience': 'अनुभव',
    'years': 'वर्ष',
    'cases': 'मामले',
    'Fee': 'शुल्क',
    'per consultation': 'प्रति परामर्श',
    'Available': 'उपलब्ध',
    'Contact': 'संपर्क करें',
    'View Profile': 'प्रोफ़ाइल देखें',
    'Top Rated': 'शीर्ष रेटेड',
    'Verified': 'सत्यापित',
    'Expert': 'विशेषज्ञ',
    'Languages': 'भाषाएं',
    'Success Rate': 'सफलता दर',
    'Response Time': 'प्रतिक्रिया समय',
    'Education': 'शिक्षा',
    
    // Profile Page
    'My Profile': 'मेरी प्रोफ़ाइल',
    'Personal Information': 'व्यक्तिगत जानकारी',
    'Name': 'नाम',
    'Account Type': 'खाता प्रकार',
    'Lawyer': 'वकील',
    'Client': 'ग्राहक',
    'Bar Membership': 'बार सदस्यता',
    'Save Changes': 'परिवर्तन सहेजें',
    'Saved successfully': 'सफलतापूर्वक सहेजा गया',
    
    // Settings Page
    'API Configuration': 'API कॉन्फ़िगरेशन',
    'API Key': 'API कुंजी',
    'Enter your API key': 'अपनी API कुंजी दर्ज करें',
    'Save': 'सहेजें',
    'Language & Region': 'भाषा और क्षेत्र',
    'Preferred Language': 'पसंदीदा भाषा',
    'Version': 'संस्करण',
    'Leg AI India': 'LegalAI भारत',
    'All rights reserved': 'सर्वाधिकार सुरक्षित',
    'Active Language': 'सक्रिय भाषा',
    'Language changes now apply across the whole prototype.': 'भाषा परिवर्तन अब पूरे प्रोटोटाइप में लागू होते हैं।',
    'Legal Help in Your Language at Your Fingertips': 'आपकी भाषा में कानूनी मदद, आपकी उँगलियों पर',
    'No credit card': 'कोई क्रेडिट कार्ड नहीं',
    '100% Secure': '100% सुरक्षित',
    'Indian jurisdiction': 'भारतीय क्षेत्राधिकार',
    '© 2026 LEGAL AI India — Legal help for every Indian': '© 2026 LEGAL AI इंडिया — हर भारतीय के लिए कानूनी सहायता',
    'User Dashboard': 'उपयोगकर्ता डैशबोर्ड',
    'Document Summary': 'दस्तावेज़ सारांश',
    'AI Chat': 'AI चैट',
    'Next Step Suggestions': 'अगले कदम के सुझाव',
    'Users List': 'उपयोगकर्ताओं की सूची',
    'Profile / Settings': 'प्रोफ़ाइल / सेटिंग्स',
    'Your AI Legal Companion': 'आपका AI कानूनी साथी',
    'Join 50,000+ Indians who trust LEGAL AI to understand their legal rights, analyze documents, and connect with verified lawyers.': '50,000+ भारतीय जो अपनी कानूनी अधिकारों को समझने, दस्तावेज़ों का विश्लेषण करने और सत्यापित वकीलों से जुड़ने के लिए LEGAL AI पर भरोसा करते हैं।',
    'Create Account': 'खाता बनाएं',
    'Join LEGAL AI': 'LEGAL AI में शामिल हों',
    'Sign in to your account to continue': 'जारी रखने के लिए अपने खाते में साइन इन करें',
    'Create your free account today': 'आज अपना मुफ्त खाता बनाएं',
    'Forgot password?': 'पासवर्ड भूल गए?',

    'Instant AI analysis of contracts, agreements & court notices': 'अनुबंधों, समझौतों और अदालत नोटिसों का त्वरित AI विश्लेषण',
    'Legal Chat': 'कानूनी चैट',
    'Ask anything in Hindi, Telugu, Tamil & 7 more languages': 'हिंदी, तेलुगु, तमिल और 7 अन्य भाषाओं में कुछ भी पूछें',
    'Verified Lawyers': 'सत्यापित वकील',
    'Connect with 500+ bar council verified advocates': '500+ बार काउंसिल सत्यापित अधिवक्ताओं से जुड़ें',
    'Sign up free': 'मुफ़्त में साइन अप करें',

    'Sign in': 'साइन इन',

    'Features': 'विशेषताएं',
    'Everything You Need for Legal Help': 'वह सब कुछ जो आपको कानूनी मदद के लिए चाहिए',
    'Legal assistance that was once only for the privileged, now accessible to every Indian citizen.': 'जो कानूनी मदद पहले केवल विशेषाधिकार प्राप्त लोगों के लिए थी, अब हर भारतीय के लिए उपलब्ध है।',
    'Testimonials': 'प्रशंसापत्र',
    'Trusted by Indians Across the Country': 'देशभर के भारतीयों द्वारा भरोसेमंद',
    'AI Configuration': 'AI कॉन्फ़िगरेशन',
    'Required for AI chat. Get your free key at': 'AI चैट के लिए आवश्यक। अपनी मुफ्त कुंजी यहां प्राप्त करें',
    'Saved!': 'सहेजा गया!',
    'Save Key': 'कुंजी सहेजें',
    'API key is configured': 'API कुंजी कॉन्फ़िगर की गई है',
    'AI Model': 'AI मॉडल',
    'GPT-4o (Recommended)': 'GPT-4o (अनुशंसित)',
    'GPT-4 Turbo': 'GPT-4 टर्बो',
    'Claude 3.5 Sonnet': 'Claude 3.5 सोननेट',
    'Gemini Pro': 'Gemini प्रो',
    'Notifications': 'सूचनाएं',
    'Push Notifications': 'पुश सूचनाएं',
    'Get notified about document analysis results': 'दस्तावेज़ विश्लेषण परिणामों के बारे में सूचित रहें',
    'Email Alerts': 'ईमेल अलर्ट',
    'Weekly summary of your legal activity': 'आपकी कानूनी गतिविधि का साप्ताहिक सारांश',
    'Voice Output': 'वॉइस आउटपुट',
    'Read AI responses aloud using text-to-speech': 'टेक्स्ट-टू-स्पीच का उपयोग करके AI प्रतिक्रियाओं को जोर से पढ़ें',
    'Privacy & Security': 'गोपनीयता और सुरक्षा',
    'Dark Mode': 'डार्क मोड',
    'Use dark theme (coming back soon)': 'डार्क थीम का उपयोग करें (जल्द आ रहा है)',
    'Two-Factor Authentication': 'दो-कारक प्रमाणीकरण',
    'Add an extra layer of security to your account': 'अपने खाते की सुरक्षा के लिए एक अतिरिक्त परत जोड़ें',
    'Share Analytics': 'एनालिटिक्स साझा करें',
    'Help improve LEGAL AI by sharing anonymous usage data': 'गुमनाम उपयोग डेटा साझा करके LEGAL AI को बेहतर बनाने में मदद करें',
    'Delete Chat History': 'चैट इतिहास हटाएं',
    'Permanently remove all conversation history': 'संपूर्ण वार्तालाप इतिहास स्थायी रूप से हटाएं',
    'Delete All': 'सभी हटाएँ',
    'Help & Support': 'सहायता और समर्थन',
    'Documentation': 'दस्तावेज़ीकरण',
    'Learn how to use LEGAL AI': 'सीखें कि LEGAL AI का उपयोग कैसे करें',
    'Contact Support': 'सपोर्ट से संपर्क करें',
    'Get help from our team': 'हमारी टीम से मदद प्राप्त करें',
    'Report a Bug': 'बग रिपोर्ट करें',
    'Help us improve': 'हमें बेहतर बनाने में मदद करें',
    'Privacy Policy': 'गोपनीयता नीति',
    'How we handle your data': 'हम आपके डेटा को कैसे संभालते हैं',
    'LEGAL AI v1.0.0 · Built for India · All legal guidance is for educational purposes only': 'LEGAL AI v1.0.0 · भारत के लिए बनाया गया · सभी कानूनी मार्गदर्शन केवल शैक्षिक उद्देश्यों के लिए है',
  },
  te: {
    // Navigation
    'Back': ' వెనుకకు',
    'Profile': 'ప్రొఫైల్',
    'Translate': 'Translate',
    'Settings': 'Settings',
    'Logout': 'Logout',
    'Email': 'Email',
    'Sign In': 'Sign In',
    'Document Analysis': 'Document Analysis',
    'Find a Lawyer': 'Find a Lawyer',
    'About': 'About',
    
    // Landing Page
    'Legal AI Assistant': 'Legal AI Assistant',
    'Your trusted AI-powered legal companion for Indian law': 'Indian law ku trustable AI-powered legal companion',
    'Get Started': 'Get Started',
    'Already have an account': 'Already have account',
    'AI-Powered Legal Assistance': 'AI-Powered Legal Assistance',
    'Instant Legal Guidance': 'Instant Legal Guidance',
    'My Clients': 'My Clients',
    'Free for all users': 'Free for all users',
    'Available in 12 Indian languages': '12 Indian languages lo available',
    'Secure & Confidential': 'Secure & Confidential',
    'Your data is protected': 'Your data is protected',
    'Active Language': 'Active Language',
    'Language changes now apply across the whole prototype.': 'Language changes now apply across the whole prototype.',
    'Legal Help in Your Language at Your Fingertips': 'Legal Help in Your Language at Your Fingertips',
    'No credit card': 'No credit card',
    '100% Secure': '100% Secure',
    'Indian jurisdiction': 'Indian jurisdiction',
    'Features': 'Features',
    'Everything You Need for Legal Help': 'Everything You Need for Legal Help',
    'Legal assistance that was once only for the privileged, now accessible to every Indian citizen.': 'Legal assistance that was once only for the privileged, now accessible to every Indian citizen.',
    'Testimonials': 'Testimonials',
    'Trusted by Indians Across the Country': 'Trusted by Indians Across the Country',
    'AI Configuration': 'AI Configuration',
    'API Key': 'API Key',
    'Required for AI chat. Get your free key at': 'Required for AI chat. Get your free key at',
    'Saved!': 'Saved!',
    'Save Key': 'Save Key',
    'API key is configured': 'API key is configured',
    'AI Model': 'AI Model',
    'GPT-4o (Recommended)': 'GPT-4o (Recommended)',
    'GPT-4 Turbo': 'GPT-4 Turbo',
    'Claude 3.5 Sonnet': 'Claude 3.5 Sonnet',
    'Gemini Pro': 'Gemini Pro',
    'Notifications': 'Notifications',
    'Push Notifications': 'Push Notifications',
    'Get notified about document analysis results': 'Get notified about document analysis results',
    'Email Alerts': 'Email Alerts',
    'Weekly summary of your legal activity': 'Weekly summary of your legal activity',
    'Voice Output': 'Voice Output',
    'Read AI responses aloud using text-to-speech': 'Read AI responses aloud using text-to-speech',
    'Privacy & Security': 'Privacy & Security',
    'Dark Mode': 'Dark Mode',
    'Use dark theme (coming back soon)': 'Use dark theme (coming back soon)',
    'Two-Factor Authentication': 'Two-Factor Authentication',
    'Add an extra layer of security to your account': 'Add an extra layer of security to your account',
    'Share Analytics': 'Share Analytics',
    'Help improve LEGAL AI by sharing anonymous usage data': 'Help improve LEGAL AI by sharing anonymous usage data',
    'Delete Chat History': 'Delete Chat History',
    'Permanently remove all conversation history': 'Permanently remove all conversation history',
    'Delete All': 'Delete All',
    'Help & Support': 'Help & Support',
    'Documentation': 'Documentation',
    'Learn how to use LEGAL AI': 'Learn how to use LEGAL AI',
    'Contact Support': 'Contact Support',
    'Get help from our team': 'Get help from our team',
    'Report a Bug': 'Report a Bug',
    'Help us improve': 'Help us improve',
    'Privacy Policy': 'Privacy Policy',
    'How we handle your data': 'How we handle your data',
    'LEGAL AI v1.0.0 · Built for India · All legal guidance is for educational purposes only': 'LEGAL AI v1.0.0 · Built for India · All legal guidance is for educational purposes only',
    
    // Auth Page
    'Welcome Back': 'Welcome Back',

    'Password': 'Password',
    'Don\'t have an account': 'Don\'t have account',
    'Sign Up': 'Sign Up',
    'Continue as Guest': 'Continue as Guest',
    
    // Dashboard
    'Dashboard': 'Dashboard',
    'Welcome back': 'Welcome back',
    'Quick Actions': 'Quick Actions',
    'Chat with AI': 'Chat with AI',
    'Upload Document': 'Upload Document',
    'Recent Activity': 'Recent Activity',
    'Total Chats': 'Total Chats',
    'Documents Analyzed': 'Documents Analyzed',
    'Lawyers Contacted': 'Lawyers Contacted',
    'Legal Tips': 'Legal Tips',
    
    // Chat Page
    'AI Legal Chat': 'AI Legal Chat',
    'Powered by GPT-4': 'Powered by GPT-4',
    'Indian Law Jurisdiction': 'Indian Law Jurisdiction',
    'Type your message...': 'Type your message...',
    'Send': 'Send',
    'Clear Chat': 'Clear Chat',
    'Suggested Questions': 'Suggested Questions',
    'What are my rights as a tenant in India': 'India lo tenant rights emi',
    'How to file an FIR online': 'Online lo FIR file cheyara',
    'Explain Section 498A IPC in simple terms': 'Section 498A IPC simple ga explain cheyara',
    'What is the process to file a consumer complaint': 'Consumer complaint file cheyara process',
    'API Key Required': 'API Key Required',
    'To chat with the AI, please add your API key': 'AI tho chat cheyadaniki API key add cheyandi',
    'Get a free key at': 'Free key get cheyandi',
    'Network Error': 'Network Error',
    'Could not reach the AI': 'AI reach avvadu',
    
    // Documents Page
    'Upload legal documents for AI-powered insights': 'AI-powered insights ki legal documents upload cheyandi',
    'Drop PDF or Image': 'PDF or Image drop cheyandi',
    'or click to browse': 'or browse cheyadaniki click cheyandi',
    'Recent Documents': 'Recent Documents',
    'AI Summary': 'AI Summary',
    'Parties Involved': 'Parties Involved',
    'Key Dates': 'Key Dates',
    'Financial Terms': 'Financial Terms',
    'Key Clauses': 'Key Clauses',
    'Recommended Actions': 'Recommended Actions',
    'pages': 'pages',
    'Low Risk': 'Low Risk',
    'Medium Risk': 'Medium Risk',
    'High Risk': 'High Risk',
    'Copy summary': 'Copy summary',
    'Listen': 'Listen',
    'Download': 'Download',
    
    // Lawyers Page
    'Connect with verified legal experts': 'Verified legal experts tho connect cheyandi',
    'Search by name or specialization': 'Name or specialization tho search cheyandi',
    'All': 'All',
    'Family Law': 'Family Law',
    'Criminal Law': 'Criminal Law',
    'Property Law': 'Property Law',
    'Consumer Protection': 'Consumer Protection',
    'Labour Law': 'Labour Law',
    'Rating': 'Rating',
    'reviews': 'reviews',
    'Experience': 'Experience',
    'years': 'years',
    'cases': 'cases',
    'Fee': 'Fee',
    'per consultation': 'per consultation',
    'Available': 'Available',
    'Contact': 'Contact',
    'View Profile': 'View Profile',
    'Top Rated': 'Top Rated',
    'Verified': 'Verified',
    'Expert': 'Expert',
    'Languages': 'Languages',
    'Success Rate': 'Success Rate',
    'Response Time': 'Response Time',
    'Education': 'Education',
    
    // Profile Page
    'My Profile': 'My Profile',
    'Personal Information': 'Personal Information',
    'Name': 'Name',
    'Account Type': 'Account Type',
    'Lawyer': 'Lawyer',
    'Client': 'Client',
    'Bar Membership': 'Bar Membership',
    'Save Changes': 'Save Changes',
    'Saved successfully': 'Saved successfully',
    
    // Settings Page
    'API Configuration': 'API Configuration',
    'Enter your API key': 'Enter your API key',
    'Save': 'Save',
    'Language & Region': 'Language & Region',
    'Preferred Language': 'Preferred Language',
    'Version': 'Version',
    'Leg AI India': 'LegalAI India',
    'All rights reserved': 'All rights reserved',
  },
  ta: {
    'Back': 'பின்',
    'Profile': 'சுயவிவரம்',
    'Settings': 'அமைப்புகள்',
    'Logout': 'வெளியேறு',
    'Email': 'இமெயில்',
    'Sign In': 'உள் நுழை',
    'Document Analysis': 'ஆவண பகுப்பாய்வு',
    'Find a Lawyer': 'வழக்கறிஞரை கண்டுபிடி',
    'About': 'பற்றி',
    'Dashboard': 'டாஷ்போர்டு',
    'Welcome back': 'மீண்டும் வரவேற்கிறோம்',
    'Chat with AI': 'AI உடன் அரட்டை',
    'Upload Document': 'ஆவணத்தை பதிவேற்று',
    'AI Legal Chat': 'AI சட்ட அரட்டை',
    'My Profile': 'என் சுயவிவரம்',
  },
  bn: {
    'Back': 'ফিরে',
    'Profile': 'প্রোফাইল',
    'Settings': 'সেটিংস',
    'Logout': 'লগআউট',
    'Email': 'ইমেইল',
    'Sign In': 'সাইন ইন',
    'Document Analysis': 'ডকুমেন্ট বিশ্লেষণ',
    'Find a Lawyer': 'আইনজীবী খুঁজুন',
    'About': 'সম্পর্কে',
    'Dashboard': 'ড্যাশবোর্ড',
    'Welcome back': 'আবার স্বাগতম',
    'Chat with AI': 'AI এর সাথে চ্যাট',
    'Upload Document': 'ডকুমেন্ট আপলোড',
    'AI Legal Chat': 'AI লিগাল চ্যাট',
    'My Profile': 'আমার প্রোফাইল',
  },
  mr: {
    'Back': 'मागे',
    'Profile': 'प्रोफाइल',
    'Settings': 'सेटिंग्स',
    'Logout': 'लॉग आउट',
    'Email': 'ईमेल',
    'Sign In': 'साइन इन',
    'Document Analysis': 'डॉक्युमेंट विश्लेषण',
    'Find a Lawyer': 'वकील शोधा',
    'About': 'बद्दल',
    'Dashboard': 'डैशबोर्ड',
    'Welcome back': 'पुन्हा स्वागत आहे',
    'Chat with AI': 'AI शी चॅट',
    'Upload Document': 'डॉक्युमेंट अपलोड',
    'AI Legal Chat': 'AI कायदा चॅट',
    'My Profile': 'माझे प्रोफाइल',
  },
  kn: {
    'Back': 'ಹಿಂದೆ',
    'Profile': 'ಪ್ರೊಫೈಲ್',
    'Settings': 'ಸೆಟ್ಟಿಂಗ್‌ಗಳು',
    'Logout': 'ಲಾಗ್‌ಔಟ್',
    'Email': 'ಇಮೇಲ್',
    'Sign In': 'ಸೈನ್ ಇನ್',
    'Document Analysis': 'ದಾಖಲೆ ವಿಶ್ಲೇಷಣೆ',
    'Find a Lawyer': 'ವಕೀಲರನ್ನು ಹುಡುಕಿ',
    'About': 'ಬಗ್ಗೆ',
    'Dashboard': 'ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
    'Welcome back': 'ಮರಳಿ ಸ್ವಾಗತ',
    'Chat with AI': 'AI ಜೊತೆ ಚಾಟ್',
    'Upload Document': 'ದಾಖಲೆ ಅಪ್‌ಲೋಡ್',
    'AI Legal Chat': 'AI ಕಾನೂನು ಚಾಟ್',
    'My Profile': 'ನನ್ನ ಪ್ರೊಫೈಲ್',
  },
  ml: {
    'Back': 'തിരികെ',
    'Profile': 'പ്രൊഫൈൽ',
    'Settings': 'സെറ്റിംഗ്സ്',
    'Logout': 'ലോഗൗട്ട്',
    'Email': 'ഇമെയിൽ',
    'Sign In': 'സൈൻ ഇൻ',
    'Document Analysis': 'ഡോക്യുമെന്റ് അനാലിസിസ്',
    'Find a Lawyer': 'അഭിഭാഷനെ കണ്ടെത്തുക',
    'About': 'വിശദാംശങ്ങൾ',
    'Dashboard': 'ഡാഷ്‌ബോഡ്',
    'Welcome back': 'തിരികെ സ്വാഗതം',
    'Chat with AI': 'AI യുമായി ചാറ്റ്',
    'Upload Document': 'ഡോക്യുമെന്റ് അപ്‌ലോഡ്',
    'AI Legal Chat': 'AI നിയമ ചാറ്റ്',
    'My Profile': 'എന്റെ പ്രൊഫൈൽ',
  },
  gu: {
    'Back': 'પાછું',
    'Profile': 'પ્રોફાઈલ',
    'Settings': 'સેટિંગ્સ',
    'Logout': 'લોગઆઉટ',
    'Email': 'ઈમેઈલ',
    'Sign In': 'સાઇન ઈન',
    'Document Analysis': 'ડોક્યુમેન્ટ વિશ્લેષણ',
    'Find a Lawyer': 'વકીલ શોધો',
    'About': 'વિશે',
    'Dashboard': 'ડૅશબોર્ડ',
    'Welcome back': 'પાછું સ્વાગત છે',
    'Chat with AI': 'AI સાથે ચૅટ',
    'Upload Document': 'ડોક્યુમેન્ટ અપલોડ',
    'AI Legal Chat': 'AI કાયદો ચૅટ',
    'My Profile': 'મારી પ્રોફાઈલ',
  },
  pa: {
    'Back': 'ਵਾਪਸ',
    'Profile': 'ਪ੍ਰੋਫਾਈਲ',
    'Settings': 'ਸੈਟਿੰਗਾਂ',
    'Logout': 'ਲੌਗਆਊਟ',
    'Email': 'ਈਮੇਲ',
    'Sign In': 'ਸਾਈਨ ਇਨ',
    'Document Analysis': 'ਡੌਕੂਮੈਂਟ ਵਿਸ਼ਲੇਸ਼ਣ',
    'Find a Lawyer': 'ਵਕੀਲ ਲੱਭੋ',
    'About': 'ਬਾਰੇ',
    'Dashboard': 'ਡੈਸ਼ਬੋਰਡ',
    'Welcome back': 'ਵਾਪਸ ਸਵਾਗਤ',
    'Chat with AI': 'AI ਨਾਲ ਚੈਟ',
    'Upload Document': 'ਡੌਕੂਮੈਂਟ ਅੱਪਲੋਡ',
    'AI Legal Chat': 'AI ਕਾਨੂਨੀ ਚੈਟ',
    'My Profile': 'ਮੇਰੀ ਪ੍ਰੋਫਾਈਲ',
  },
};

export function TranslationProvider({ children }: { children: ReactNode }) {
  const { selectedLanguage, setLanguage } = useAppStore();

  const t = (key: string): string => {
    // We keep the static translations for specific UI components if needed,
    // but the global DOM translation is handled by Google Translate.
    if (selectedLanguage === 'en') return key;
    const langTranslations = allTranslations[selectedLanguage];
    return langTranslations?.[key] ?? key;
  };

  // Sync selected language with Google Translate widget
  useEffect(() => {
    const triggerTranslation = () => {
      if (selectedLanguage === 'en') {
        // Clear Google Translate cookies to revert to English
        document.cookie = 'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
        document.cookie = 'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=' + location.hostname + ';';
        
        // Try to find the restore button in the iframe
        try {
          const iframe = document.querySelector('iframe.goog-te-banner-frame') as HTMLIFrameElement;
          if (iframe && iframe.contentWindow) {
            const innerDoc = iframe.contentWindow.document;
            const restoreBtn = Array.from(innerDoc.querySelectorAll('button')).find(b => b.id.includes('restore'));
            if (restoreBtn) {
              restoreBtn.click();
              return;
            }
          }
        } catch (e) {
          // Ignore cross-origin errors if any
        }
        
        // If the document is currently translated (has the translated-ltr class) and we couldn't restore it via button
        if (document.documentElement.classList.contains('translated-ltr') || document.documentElement.classList.contains('translated-rtl')) {
          window.location.reload();
        }
      } else {
        const select = document.querySelector('.goog-te-combo') as HTMLSelectElement;
        if (select) {
          select.value = selectedLanguage;
          select.dispatchEvent(new Event('change', { bubbles: true, cancelable: true }));
        }
      }
    };

    // Give the widget a moment to initialize if it hasn't already
    // Mobile browsers might be slower, so we try multiple times
    setTimeout(triggerTranslation, 500);
    setTimeout(triggerTranslation, 1500);
    setTimeout(triggerTranslation, 3000);
    setTimeout(triggerTranslation, 5000); // extra wait for slower mobile network
  }, [selectedLanguage]);

  return (
    <TranslationContext.Provider value={{ t, selectedLanguage, setLanguage }}>
      {children}
    </TranslationContext.Provider>
  );
}

export function useTranslation() {
  const context = useContext(TranslationContext);
  if (!context) {
    throw new Error('useTranslation must be used within TranslationProvider');
  }
  return context;
}