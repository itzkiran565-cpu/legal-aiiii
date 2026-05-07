import { motion, AnimatePresence } from 'framer-motion';
import { useState, type FormEvent, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Shield, Mail, Lock, User, ArrowRight, Eye, EyeOff,
  Sparkles, Scale, Hash, AlertCircle, X, Phone, Key
} from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { useTranslation } from '../context/TranslationContext';
import { signUpWithEmail, signInWithEmail, signInWithGoogle, setupRecaptcha, sendOTP, verifyOTP, handleGoogleRedirectResult } from '../firebase/authHelpers';
import { Capacitor } from '@capacitor/core';

type Mode = 'login' | 'register';
type UserType = 'citizen' | 'lawyer';
type AuthStep = 'auth' | 'mobile' | 'otp';

interface PendingUser {
  name: string;
  email: string;
  type: UserType;
  barMembership?: string;
}

function getFirebaseErrorMessage(code: string): string {
  switch (code) {
    case 'auth/email-already-in-use':      return 'This email is already registered. Please sign in.';
    case 'auth/invalid-email':             return 'Please enter a valid email address.';
    case 'auth/weak-password':             return 'Password must be at least 6 characters.';
    case 'auth/user-not-found':            return 'No account found with this email.';
    case 'auth/wrong-password':            return 'Incorrect password. Please try again.';
    case 'auth/invalid-credential':        return 'Invalid email or password.';
    case 'auth/too-many-requests':         return 'Too many attempts. Please try again later.';
    case 'auth/network-request-failed':    return 'Network error. Check your connection.';
    default:                               return 'Something went wrong. Please try again.';
  }
}

export default function Auth() {
  const navigate = useNavigate();
  const login = useAppStore(s => s.login);
  const setAuthLoading = useAppStore(s => s.setAuthLoading);
  const { t } = useTranslation();
  const [mode, setMode] = useState<Mode>('login');
  const [userType, setUserType] = useState<UserType>('citizen');
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '', barMembership: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // OTP flow states
  const [authStep, setAuthStep] = useState<AuthStep>('auth');
  const [pendingUser, setPendingUser] = useState<PendingUser | null>(null);
  const [mobileNumber, setMobileNumber] = useState('');
  const [otp, setOtp] = useState('');
  const [confirmationResult, setConfirmationResult] = useState<any>(null);

  const [redirectLoading, setRedirectLoading] = useState(false);

  const isLawyer = userType === 'lawyer';

  // Handle Google OAuth redirect on component mount
  useEffect(() => {
    const handleRedirectResult = async () => {
      if (Capacitor.isNativePlatform()) {
        setRedirectLoading(true);
        try {
          const profile = await handleGoogleRedirectResult();
          // Store user data and move to mobile verification
          setPendingUser({
            name: profile.name,
            email: profile.email,
            type: profile.type,
            barMembership: profile.barMembership,
          });
          setAuthStep('mobile');
        } catch (error: any) {
          console.error('Redirect result error:', error);
          // Only show error if it's not a "no redirect result" error
          if (!error.message?.includes('No redirect result')) {
            setError('Google sign-in failed. Please try again.');
          }
        } finally {
          setRedirectLoading(false);
        }
      }
    };

    handleRedirectResult();
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (isLawyer && mode === 'register' && !form.barMembership.trim()) {
      setError('Bar Council Membership Number is required for advocates.');
      return;
    }

    setLoading(true);
    try {
      let profile;
      if (mode === 'register') {
        profile = await signUpWithEmail(
          form.email,
          form.password,
          form.name,
          userType,
          isLawyer ? form.barMembership : undefined
        );
      } else {
        profile = await signInWithEmail(form.email, form.password);
      }

      // Store user data and move to mobile verification
      // For login, use the selected userType; for register, use what was stored
      setPendingUser({
        name: profile.name,
        email: profile.email,
        type: mode === 'login' ? userType : profile.type,
        barMembership: profile.barMembership,
      });
      setAuthStep('mobile');
    } catch (err: any) {
      console.error("Firebase Error:", err);
      const code = err?.code ?? '';
      const rawMsg = err?.message ? ` (${err.message})` : '';
      setError(getFirebaseErrorMessage(code) + rawMsg);
    } finally {
      setLoading(false);
    }
  };

  const handleMobileSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!mobileNumber.trim()) {
      setError('Please enter your mobile number.');
      return;
    }

    if (mobileNumber.length !== 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }

    setLoading(true);
    try {
      console.log('=== Starting OTP Flow ===');
      console.log('1. Setting up reCAPTCHA...');
      
      // Setup reCAPTCHA and send real OTP
      await setupRecaptcha('recaptcha-container');
      
      console.log('2. Calling sendOTP()...');
      const result = await sendOTP(mobileNumber);
      
      console.log('3. OTP sent successfully, storing confirmation result');
      setConfirmationResult(result);
      setOtp('');
      setError(null);
      
      console.log('4. Moving to OTP verification page');
      setAuthStep('otp');
      
      console.log('=== OTP Flow Complete ===');
    } catch (err: any) {
      console.error('Error in OTP flow:', err);
      setError(err?.message || 'Failed to send OTP. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleOTPSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!otp.trim() || otp.length !== 6) {
      setError('Please enter a valid 6-digit OTP.');
      return;
    }

    if (!confirmationResult) {
      setError('Session expired. Please try again.');
      return;
    }

    setLoading(true);
    try {
      // Verify real OTP
      await verifyOTP(confirmationResult, otp);
      login(
        pendingUser!.name,
        pendingUser!.email,
        pendingUser!.type,
        pendingUser!.barMembership
      );
      setAuthLoading(false);
      navigate('/dashboard');
    } catch (err: any) {
      console.error('Error verifying OTP:', err);
      setError(err?.message || 'Invalid OTP. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleBackToAuth = () => {
    setAuthStep('auth');
    setPendingUser(null);
    setMobileNumber('');
    setOtp('');
    setConfirmationResult(null);
    setError(null);
  };

  return (
    <>
      <div className="min-h-screen bg-offwhite-100 flex overflow-hidden">
      {/* Loading overlay for redirect */}
      {redirectLoading && (
        <div className="fixed inset-0 bg-white/90 backdrop-blur-sm z-50 flex items-center justify-center">
          <div className="text-center">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
              className="w-8 h-8 border-2 border-mint-600/30 border-t-mint-600 rounded-full mx-auto mb-4"
            />
            <p className="text-slate-600 font-medium">Completing Google sign-in...</p>
          </div>
        </div>
      )}

      {/* Left Panel */}
      <motion.div
        initial={{ x: -60, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.7 }}
        className="hidden lg:flex flex-col justify-between w-1/2 bg-gradient-to-br from-mint-50 via-white to-mint-50 p-12 border-r border-slate-200 relative overflow-hidden"
      >
        {/* Decorative blobs */}
        <div className="absolute top-[-100px] left-[-100px] w-[400px] h-[400px] bg-mint-200/50 rounded-full blur-3xl" />
        <div className="absolute bottom-[-100px] right-[-100px] w-[300px] h-[300px] bg-emerald-200/50 rounded-full blur-3xl" />

        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-16">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-mint-600 to-emerald-500 flex items-center justify-center">
              <Shield size={20} className="text-white" />
            </div>
            <span className="font-serif font-bold text-3xl text-slate-900">LEGAL AI</span>
          </div>

          <h2 className="text-4xl font-serif font-black text-slate-900 leading-tight mb-4">
            {t('Your AI Legal Companion')}
          </h2>
          <p className="text-slate-600 leading-relaxed mb-10">
            {t('Join 50,000+ Indians who trust LEGAL AI to understand their legal rights, analyze documents, and connect with verified lawyers.')}
          </p>

          {[
            { icon: '📄', title: t('Document Analysis'), desc: t('Instant AI analysis of contracts, agreements & court notices') },
            { icon: '💬', title: t('Legal Chat'), desc: t('Ask anything in Hindi, Telugu, Tamil & 7 more languages') },
            { icon: '⚖️', title: t('Verified Lawyers'), desc: t('Connect with 500+ bar council verified advocates') },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + i * 0.15 }}
              className="flex items-start gap-4 mb-6"
            >
              <div className="w-10 h-10 glass-card flex items-center justify-center text-xl shrink-0">{item.icon}</div>
              <div>
                <div className="font-semibold text-slate-900 text-sm">{item.title}</div>
                <div className="text-slate-600 text-xs">{item.desc}</div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="relative z-10 text-sm text-slate-600">
          {t('© 2026 LEGAL AI India — Legal help for every Indian')}
        </div>
      </motion.div>

      {/* Right Panel - Form */}
      <motion.div
        initial={{ x: 60, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.7 }}
        className="flex-1 flex items-center justify-center p-8 overflow-y-auto"
      >
        <div className="w-full max-w-md">
          {/* Mode Toggle */}
          <div className="flex gap-1 p-1 bg-white shadow-sm border border-slate-100 rounded-xl mb-8">
            {(['login', 'register'] as Mode[]).map(m => (
              <button
                key={m}
                onClick={() => { setMode(m); setError(null); }}
                className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-all capitalize ${
                  mode === m ? 'bg-mint-600 text-white shadow-md' : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50'
                }`}
              >
                {m === 'login' ? t('Sign In') : t('Create Account')}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={authStep}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
            >
              {authStep === 'auth' && (
                <>
                  <h2 className="text-2xl font-serif font-bold text-slate-900 mb-1">
                    {mode === 'login' ? t('Welcome back') : t('Join LEGAL AI')}
                  </h2>
                  <p className="text-slate-500 text-sm mb-8">
                    {mode === 'login' ? t('Sign in to your account to continue') : t('Create your free account today')}
                  </p>

              {/* Error Banner */}
              <AnimatePresence>
                {error && (
                  <motion.div
                    initial={{ opacity: 0, y: -8, height: 0 }}
                    animate={{ opacity: 1, y: 0, height: 'auto' }}
                    exit={{ opacity: 0, y: -8, height: 0 }}
                    className="mb-5 p-3.5 bg-red-500/10 border border-red-500/30 rounded-xl flex items-start gap-3"
                  >
                    <AlertCircle size={16} className="text-red-400 shrink-0 mt-0.5" />
                    <span className="text-sm text-red-300 flex-1">{error}</span>
                    <button onClick={() => setError(null)} className="text-red-500 hover:text-red-300 transition-colors">
                      <X size={14} />
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* User Type Selector */}
              <div className="mb-6">
                <label className="text-xs text-slate-500 uppercase tracking-wider mb-3 block">{t('I am a')}</label>
                <div className="grid grid-cols-2 gap-3">
                  {([
                    { type: 'citizen' as UserType, icon: User, label: 'Citizen', desc: 'Seeking legal help' },
                    { type: 'lawyer' as UserType, icon: Scale, label: 'Advocate', desc: 'Providing legal services' },
                  ]).map(({ type, icon: Icon, label, desc }) => (
                    <motion.button
                      key={type}
                      onClick={() => { setUserType(type); setError(null); }}
                      className={`flex flex-col items-center gap-2 p-4 rounded-xl border transition-all ${
                        userType === type
                          ? 'border-mint-400 bg-mint-50 text-mint-800'
                          : 'border-slate-200 bg-white text-slate-600 hover:border-mint-200 hover:shadow-sm'
                      }`}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Icon size={20} />
                      <div>
                        <div className="font-medium text-sm">{t(label)}</div>
                        <div className="text-xs opacity-60">{t(desc)}</div>
                      </div>
                    </motion.button>
                  ))}
                </div>
              </div>

                      <form onSubmit={handleSubmit} className="space-y-4">
                {mode === 'login' && !isLawyer && (
                  <button
                    type="button"
                    onClick={async () => {
                      setLoading(true);
                      setError(null);
                      try {
                        const profile = await signInWithGoogle();
                        // Store user data and move to mobile verification
                        setPendingUser({
                          name: profile.name,
                          email: profile.email,
                          type: profile.type,
                          barMembership: profile.barMembership,
                        });
                        setAuthStep('mobile');
                      } catch (err: any) {
                        console.error('Google sign-in error:', err);
                        // Don't show error for redirect initiated (expected behavior on mobile)
                        if (err.message !== 'REDIRECT_INITIATED') {
                          setError(err?.message || 'Google sign-in failed. Please try again.');
                        }
                      } finally {
                        setLoading(false);
                      }
                    }}
                    className="w-full inline-flex items-center justify-center gap-3 py-3.5 rounded-2xl border border-slate-200 bg-white text-slate-700 font-medium hover:bg-slate-50 transition-colors"
                  >
                      <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-slate-100 text-xs font-semibold text-slate-600">G</span>
                    {t('Continue with Google')}
                  </button>
                )}
                {/* Full Name — Register only */}
                {mode === 'register' && (
                  <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}>
                    <label className="text-xs text-slate-500 uppercase tracking-wider mb-1.5 block">{t('Full Name')}</label>
                    <div className="relative">
                      <User size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
                      <input
                        id="auth-name"
                        required
                        className="input-field pl-10"
                        placeholder="Rahul Verma"
                        value={form.name}
                        onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                      />
                    </div>
                  </motion.div>
                )}

                <div>
                  <label className="text-xs text-slate-500 uppercase tracking-wider mb-1.5 block">{t('Email Address')}</label>
                  <div className="relative">
                    <Mail size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
                    <input
                      id="auth-email"
                      type="email"
                      required
                      className="input-field pl-10"
                      placeholder="rahul@example.com"
                      value={form.email}
                      onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs text-slate-500 uppercase tracking-wider mb-1.5 block">{t('Password')}</label>
                  <div className="relative">
                    <Lock size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
                    <input
                      id="auth-password"
                      type={showPassword ? 'text' : 'password'}
                      required
                      className="input-field pl-10 pr-10"
                      placeholder="••••••••"
                      value={form.password}
                      onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
                    />
                    <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-800 transition-colors">
                      {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                    </button>
                  </div>
                </div>

                {mode === 'login' && (
                  <div className="text-right">
                    <button type="button" className="text-xs text-mint-600 hover:text-mint-700 transition-colors">{t('Forgot password?')}</button>
                  </div>
                )}

                {/* Bar Membership — Lawyers only */}
                <AnimatePresence>
                  {isLawyer && (
                    <motion.div
                      key="bar-membership"
                      initial={{ opacity: 0, height: 0, marginTop: 0 }}
                      animate={{ opacity: 1, height: 'auto', marginTop: 16 }}
                      exit={{ opacity: 0, height: 0, marginTop: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <label className="text-xs text-slate-500 uppercase tracking-wider mb-1.5 block">
                        {t('Bar Council Membership No.')}{mode === 'register' && <span className="text-red-500 ml-1">*</span>}
                      </label>
                      <div className="relative">
                        <Hash size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
                        <input
                          id="auth-bar-membership"
                          className="input-field pl-10"
                          placeholder="e.g. AP/1234/2018"
                          value={form.barMembership}
                          onChange={e => setForm(f => ({ ...f, barMembership: e.target.value }))}
                        />
                      </div>
                      <p className="text-xs text-slate-600 mt-1.5 flex items-center gap-1">
                        <Shield size={11} className="text-mint-600" />
                        {t('Your membership will be verified against Bar Council records')}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>

                <motion.button
                  id="auth-submit"
                  type="submit"
                  disabled={loading}
                  className="btn-primary w-full flex items-center justify-center gap-2 py-3.5 text-base mt-2"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {loading ? (
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                      className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                    />
                  ) : (
                    <>
                      <Sparkles size={16} />
                      {mode === 'login' ? t('Sign In') : t('Create Account')}
                      <ArrowRight size={16} />
                    </>
                  )}
                </motion.button>
              </form>

              <p className="text-center text-slate-500 text-sm mt-6">
                {mode === 'login' ? t("Don't have an account? ") : t('Already have an account? ')}
                <button onClick={() => { setMode(mode === 'login' ? 'register' : 'login'); setError(null); }} className="text-mint-600 hover:text-mint-700 font-medium transition-colors">
                  {mode === 'login' ? t('Sign up free') : t('Sign in')}
                </button>
              </p>

              {/* Demo Login Section */}
              <div className="mt-8 pt-6 border-t border-slate-200">
                <p className="text-center text-slate-400 text-xs mb-4">{t('Quick Demo Access')}</p>
                <div className="grid grid-cols-2 gap-3">
                  <motion.button
                    type="button"
                    onClick={() => {
                      login('Demo Citizen', 'citizen@demo.com', 'citizen');
                      setAuthLoading(false);
                      navigate('/dashboard');
                    }}
                    className="py-2.5 px-4 rounded-lg border border-slate-200 bg-white text-slate-600 text-sm font-medium hover:border-mint-300 hover:bg-mint-50 transition-colors"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {t('Demo Citizen')}
                  </motion.button>
                  <motion.button
                    type="button"
                    onClick={() => {
                      login('Adv. Raj Kumar', 'lawyer@demo.com', 'lawyer', 'DL/5678/2024');
                      setAuthLoading(false);
                      navigate('/dashboard');
                    }}
                    className="py-2.5 px-4 rounded-lg border border-slate-200 bg-white text-slate-600 text-sm font-medium hover:border-mint-300 hover:bg-mint-50 transition-colors"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {t('Demo Advocate')}
                  </motion.button>
                </div>
              </div>
                </>
              )}

              {authStep === 'mobile' && pendingUser && (
                <>
                  <div className="text-center mb-8">
                    <h2 className="text-2xl font-serif font-bold text-slate-900 mb-1">
                      {t('Verify Your Mobile')}
                    </h2>
                    <p className="text-slate-500 text-sm">
                      {t('Enter your mobile number to receive a verification code')}
                    </p>
                    <div className="mt-4 p-3 bg-mint-50 border border-mint-200 rounded-xl">
                      <p className="text-sm text-mint-800">
                        <strong>{t('Welcome')}, {pendingUser.name}!</strong>
                      </p>
                      <p className="text-xs text-mint-600 mt-1">
                        {t('Email')}: {pendingUser.email}
                      </p>
                    </div>
                  </div>

                  <form onSubmit={handleMobileSubmit} className="space-y-4">
                    <div>
                      <label className="text-xs text-slate-500 uppercase tracking-wider mb-1.5 block">
                        {t('Mobile Number')}
                      </label>
                      <div className="relative">
                        <Phone size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
                        <input
                          type="tel"
                          required
                          className="input-field pl-10"
                          placeholder="9876543210"
                          value={mobileNumber}
                          onChange={e => setMobileNumber(e.target.value.replace(/\D/g, '').slice(0, 10))}
                          maxLength={10}
                        />
                      </div>
                      <p className="text-xs text-slate-600 mt-1.5 flex items-center gap-1">
                        <Shield size={11} className="text-mint-600" />
                        {t('Enter 10-digit mobile number without country code')}
                      </p>
                      <p className="text-xs text-amber-600 mt-1 flex items-center gap-1">
                        <AlertCircle size={11} />
                        {t('Note: Phone authentication must be enabled in Firebase Console')}
                      </p>
                    </div>

                    <motion.button
                      type="submit"
                      disabled={loading || mobileNumber.length !== 10}
                      className="btn-primary w-full flex items-center justify-center gap-2 py-3.5 text-base mt-2"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      {loading ? (
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                          className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                        />
                      ) : (
                        <>
                          <Sparkles size={16} />
                          {t('Send OTP')}
                          <ArrowRight size={16} />
                        </>
                      )}
                    </motion.button>
                    
                    {/* reCAPTCHA container - placed here so user can see and interact with it */}
                    <div id="recaptcha-container" className="flex justify-center mt-3"></div>
                  </form>

                  <button
                    onClick={handleBackToAuth}
                    className="w-full mt-4 py-2.5 px-4 rounded-lg border border-slate-200 bg-white text-slate-600 text-sm font-medium hover:border-slate-300 hover:bg-slate-50 transition-colors"
                  >
                    {t('Back to Sign In')}
                  </button>
                </>
              )}

              {authStep === 'otp' && pendingUser && (
                <>
                  <div className="text-center mb-8">
                    <h2 className="text-2xl font-serif font-bold text-slate-900 mb-1">
                      {t('Enter Verification Code')}
                    </h2>
                    <p className="text-slate-500 text-sm">
                      {t('We sent a 6-digit code to')} +91 {mobileNumber}
                    </p>
                    <div className="mt-4 p-3 bg-mint-50 border border-mint-200 rounded-xl">
                      <p className="text-sm text-mint-800">
                        <strong>{t('Welcome')}, {pendingUser.name}!</strong>
                      </p>
                    </div>
                  </div>

                  <form onSubmit={handleOTPSubmit} className="space-y-4">
                    <div>
                      <label className="text-xs text-slate-500 uppercase tracking-wider mb-1.5 block">
                        {t('Verification Code')}
                      </label>
                      <div className="relative">
                        <Key size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
                        <input
                          type="text"
                          required
                          className="input-field pl-10 text-center text-2xl font-mono tracking-widest"
                          placeholder="000000"
                          value={otp}
                          onChange={e => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                          maxLength={6}
                        />
                      </div>
                      <p className="text-xs text-slate-600 mt-1.5 text-center">
                        {t('Enter the 6-digit code sent to your mobile')}
                      </p>
                    </div>

                    <motion.button
                      type="submit"
                      disabled={loading || otp.length !== 6}
                      className="btn-primary w-full flex items-center justify-center gap-2 py-3.5 text-base mt-2"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      {loading ? (
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                          className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                        />
                      ) : (
                        <>
                          <Sparkles size={16} />
                          {t('Verify & Continue')}
                          <ArrowRight size={16} />
                        </>
                      )}
                    </motion.button>
                  </form>

                  <div className="mt-6 space-y-3">
                    <button
                      onClick={handleMobileSubmit}
                      disabled={loading}
                      className="w-full py-2.5 px-4 rounded-lg border border-slate-200 bg-white text-slate-600 text-sm font-medium hover:border-slate-300 hover:bg-slate-50 transition-colors disabled:opacity-50"
                    >
                      {t('Resend OTP')}
                    </button>
                    <button
                      onClick={handleBackToAuth}
                      className="w-full py-2.5 px-4 rounded-lg border border-slate-200 bg-white text-slate-600 text-sm font-medium hover:border-slate-300 hover:bg-slate-50 transition-colors"
                    >
                      {t('Back to Mobile')}
                    </button>
                  </div>
                </>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
    </>
  );
}
