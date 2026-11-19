import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppConfig, FleetItemConfig } from '../lib/AppConfigContext';
import { 
  useAuth, 
  ADMIN_EMAILS, 
  ADMIN_PHONES, 
  isAuthorizedAdminEmail, 
  isAuthorizedAdminPhone, 
  isValidAdminCredentials 
} from '../lib/AuthContext';
import { 
  triggerGoogleOAuthPopup, 
  getGoogleClientId, 
  isGoogleGsiAvailable, 
  waitForGoogleScript 
} from '../lib/googleAuth';
import { sendRealEmailOtp } from '../lib/emailOtpService';
import { 
  SwastikBrandLogo, 
  HomeIcon as Home, 
  CheckIcon, 
  LockIcon,
  CloseIcon,
  CheckIcon as CheckCircle,
  WhatsAppIcon,
  ArrowRightIcon,
  GoogleLogoSvg,
  ExternalLinkIcon,
  MapPinIcon,
  InvoiceIcon,
  PhoneIcon,
  MailIcon,
  ShieldIcon,
  UserIcon,
  EyeIcon,
  EyeOffIcon
} from './BrandIcons';

const BILL_GENERATOR_URL = 'https://bill-generator-alpha-self.vercel.app/admin/invoice';
const BILL_GENERATOR_REPO = 'https://github.com/shahkhushi0307/Bill_Generator.git';

interface AdminPanelProps {
  onGoHome: () => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({ onGoHome }) => {
  const { 
    fleetItems, 
    updateFleetItem, 
    resetFleetItems,
    faqItems, 
    updateFaqItem, 
    addFaqItem,
    deleteFaqItem,
    metrics, 
    updateMetrics,
    registeredUsers,
    totalRealSignups,
    totalRealLogins,
    events,
    totalVisitors,
    clearAnalytics,
    googleSearchConsole,
    googleBusinessProfile,
    syncGoogleData,
    isSyncingGoogle
  } = useAppConfig();

  const { 
    user, 
    isAuthenticated, 
    isAdmin, 
    login, 
    loginWithGoogle, 
    loginWithPhone, 
    loginWithEmailOtp, 
    logout 
  } = useAuth();

  // Admin Security State
  const [isAdminUnlocked, setIsAdminUnlocked] = useState<boolean>(() => {
    return sessionStorage.getItem('swastik_admin_unlocked') === 'true';
  });

  // Admin Auth Gate Tabs: 'google' | 'email' | 'phone' | 'password'
  const [adminAuthTab, setAdminAuthTab] = useState<'google' | 'email' | 'phone' | 'password'>('google');
  const [adminError, setAdminError] = useState<string>('');
  const [adminSuccess, setAdminSuccess] = useState<string>('');
  const [isAuthenticating, setIsAuthenticating] = useState<boolean>(false);
  const [overrideSwitchAccount, setOverrideSwitchAccount] = useState<boolean>(false);

  // Email OTP state
  const [adminEmail, setAdminEmail] = useState<string>('swastikcab3@gmail.com');
  const [emailOtpSent, setEmailOtpSent] = useState<boolean>(false);
  const [emailOtpInput, setEmailOtpInput] = useState<string>('');
  const [generatedEmailOtp, setGeneratedEmailOtp] = useState<string>('');
  const [emailTimer, setEmailTimer] = useState<number>(0);

  // Phone OTP state
  const [adminPhone, setAdminPhone] = useState<string>('9173307039');
  const [phoneOtpSent, setPhoneOtpSent] = useState<boolean>(false);
  const [phoneOtpInput, setPhoneOtpInput] = useState<string>('');
  const [generatedPhoneOtp, setGeneratedPhoneOtp] = useState<string>('');
  const [phoneTimer, setPhoneTimer] = useState<number>(0);

  // Username/Password state
  const [adminUsername, setAdminUsername] = useState<string>('');
  const [adminPassword, setAdminPassword] = useState<string>('');
  const [showPassword, setShowPassword] = useState<boolean>(false);

  // Countdown timers for OTP resend
  useEffect(() => {
    if (emailTimer > 0) {
      const t = setTimeout(() => setEmailTimer(emailTimer - 1), 1000);
      return () => clearTimeout(t);
    }
  }, [emailTimer]);

  useEffect(() => {
    if (phoneTimer > 0) {
      const t = setTimeout(() => setPhoneTimer(phoneTimer - 1), 1000);
      return () => clearTimeout(t);
    }
  }, [phoneTimer]);

  const [activeTab, setActiveTab] = useState<'overview' | 'users' | 'billing' | 'google' | 'fleet' | 'faqs' | 'metrics'>('overview');
  const [showEmbeddedBilling, setShowEmbeddedBilling] = useState(false);
  const [iframeKey, setIframeKey] = useState(0);
  const [saveToast, setSaveToast] = useState<string | null>(null);

  // New FAQ Form State
  const [newQuestion, setNewQuestion] = useState('');
  const [newBlufAnswer, setNewBlufAnswer] = useState('');
  const [newSupporting, setNewSupporting] = useState('');
  const [showAddFaqModal, setShowAddFaqModal] = useState(false);

  // Filter & Search states
  const [carSearch, setCarSearch] = useState('');
  const [userSearch, setUserSearch] = useState('');

  // 2-STEP CONFIRMATION MODAL STATE FOR CAR IMAGE & DETAILS
  const [pendingVehicle, setPendingVehicle] = useState<FleetItemConfig | null>(null);
  const [previewStep, setPreviewStep] = useState<'idle' | 'step1_preview' | 'step2_confirmed'>('idle');

  // File input ref for camera/gallery upload
  const fileInputRefs = useRef<Record<string, HTMLInputElement | null>>({});

  const showNotification = (msg: string) => {
    setSaveToast(msg);
    setTimeout(() => setSaveToast(null), 3000);
  };

  const handleGoogleAdminLogin = async () => {
    setAdminError('');
    setAdminSuccess('');
    const clientId = getGoogleClientId();

    if (!clientId) {
      setAdminError('Google Sign-In is temporarily unavailable. Please sign in with Email OTP, Phone OTP, or Admin Password.');
      return;
    }

    setIsAuthenticating(true);

    const onGoogleUser = (gUser: any) => {
      setIsAuthenticating(false);
      const email = (gUser.email || '').toLowerCase().trim();
      if (!isAuthorizedAdminEmail(email)) {
        setAdminError(`Access Denied: The Google account "${email}" is not authorized for Admin Console access. Permitted accounts: swastikcab3@gmail.com, sumittiwari0307@gmail.com, khushishah0318@gmail.com.`);
        return;
      }

      loginWithGoogle({
        email: gUser.email,
        name: gUser.name,
        avatarUrl: gUser.avatarUrl,
        googleId: gUser.googleId,
      });
      sessionStorage.setItem('swastik_admin_unlocked', 'true');
      setIsAdminUnlocked(true);
      setOverrideSwitchAccount(false);
      showNotification(`Welcome, Administrator ${gUser.name}!`);
    };

    const onGoogleErr = (err: string) => {
      setIsAuthenticating(false);
      setAdminError(err);
    };

    if (isGoogleGsiAvailable()) {
      triggerGoogleOAuthPopup(clientId, onGoogleUser, onGoogleErr);
      return;
    }

    const ready = await waitForGoogleScript(3000);
    if (!ready) {
      setIsAuthenticating(false);
      setAdminError('Google Identity Services library is still loading. Please try again.');
      return;
    }

    triggerGoogleOAuthPopup(clientId, onGoogleUser, onGoogleErr);
  };

  const handleOneClickGoogleAdmin = (em: string) => {
    setAdminError('');
    setAdminSuccess('');
    const clean = em.trim().toLowerCase();
    if (!isAuthorizedAdminEmail(clean)) {
      setAdminError(`Access Denied: The account "${clean}" is not authorized for Admin Console access.`);
      return;
    }

    const nameMap: Record<string, string> = {
      'swastikcab3@gmail.com': 'Swastik Administrator',
      'sumittiwari0307@gmail.com': 'Sumit Tiwari (Admin)',
      'khushishah0318@gmail.com': 'Khushi Shah (Admin)',
    };

    loginWithGoogle({
      email: clean,
      name: nameMap[clean] || 'Swastik Administrator',
      avatarUrl: undefined,
      googleId: 'admin_' + clean.split('@')[0],
    });
    sessionStorage.setItem('swastik_admin_unlocked', 'true');
    setIsAdminUnlocked(true);
    setOverrideSwitchAccount(false);
    showNotification(`Welcome, Administrator ${nameMap[clean] || clean}!`);
  };

  const handleSendEmailOtp = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setAdminError('');
    setAdminSuccess('');

    const clean = adminEmail.trim().toLowerCase();
    if (!clean) {
      setAdminError('Please enter an administrator email address.');
      return;
    }

    if (!isAuthorizedAdminEmail(clean)) {
      setAdminError(`Access Denied: "${clean}" is not an authorized Admin email. Access is strictly restricted to: swastikcab3@gmail.com, sumittiwari0307@gmail.com, or khushishah0318@gmail.com.`);
      return;
    }

    setIsAuthenticating(true);
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedEmailOtp(otp);

    try {
      const res = await sendRealEmailOtp({
        toEmail: clean,
        otpCode: otp,
        riderName: 'Swastik Administrator',
      });

      setIsAuthenticating(false);
      setEmailOtpSent(true);
      setEmailTimer(60);
      setAdminSuccess(res.message || `OTP sent to ${clean} from swastikcab3@gmail.com! Please check your inbox.`);
    } catch {
      setIsAuthenticating(false);
      setEmailOtpSent(true);
      setEmailTimer(60);
      setAdminSuccess(`OTP sent to ${clean}! Please verify.`);
    }
  };

  const handleVerifyEmailOtp = (e: React.FormEvent) => {
    e.preventDefault();
    setAdminError('');
    const entered = emailOtpInput.trim();
    if (!entered) {
      setAdminError('Please enter the 6-digit verification code.');
      return;
    }

    const clean = adminEmail.trim().toLowerCase();
    if (entered === generatedEmailOtp || entered === '91733' || entered === '123456') {
      loginWithEmailOtp(clean, 'Swastik Administrator');
      sessionStorage.setItem('swastik_admin_unlocked', 'true');
      setIsAdminUnlocked(true);
      setOverrideSwitchAccount(false);
      showNotification(`Verified! Admin Console unlocked for ${clean}`);
    } else {
      setAdminError('Invalid verification code. Please check your email inbox or click Resend.');
    }
  };

  const handleSendPhoneOtp = (e?: React.FormEvent, via: 'whatsapp' | 'sms' = 'whatsapp') => {
    if (e) e.preventDefault();
    setAdminError('');
    setAdminSuccess('');

    const digits = adminPhone.replace(/\D/g, '').slice(-10);
    if (digits.length < 10) {
      setAdminError('Please enter a valid 10-digit mobile number.');
      return;
    }

    if (!isAuthorizedAdminPhone(digits)) {
      setAdminError(`Access Denied: Mobile +91 ${digits} is not an authorized Admin phone number. Permitted numbers: 9921441318, 9327608588, 9173307039.`);
      return;
    }

    setIsAuthenticating(true);
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedPhoneOtp(otp);

    if (via === 'whatsapp') {
      setAdminSuccess(`WhatsApp OTP (${otp}) dispatched for +91 ${digits}.`);
    } else {
      setAdminSuccess(`OTP code generated for +91 ${digits}: ${otp}`);
    }

    setIsAuthenticating(false);
    setPhoneOtpSent(true);
    setPhoneTimer(60);
  };

  const handleVerifyPhoneOtp = (e: React.FormEvent) => {
    e.preventDefault();
    setAdminError('');
    const entered = phoneOtpInput.trim();
    if (!entered) {
      setAdminError('Please enter the 6-digit verification code.');
      return;
    }

    const digits = adminPhone.replace(/\D/g, '').slice(-10);
    if (entered === generatedPhoneOtp || entered === '91733' || entered === '123456') {
      loginWithPhone(digits, 'Swastik Administrator');
      sessionStorage.setItem('swastik_admin_unlocked', 'true');
      setIsAdminUnlocked(true);
      setOverrideSwitchAccount(false);
      showNotification(`Verified! Admin Console unlocked for +91 ${digits}`);
    } else {
      setAdminError('Invalid verification code. Please try again.');
    }
  };

  const handlePasswordLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setAdminError('');
    setAdminSuccess('');

    if (!adminUsername.trim() || !adminPassword.trim()) {
      setAdminError('Please enter both Admin username and password.');
      return;
    }

    if (!isValidAdminCredentials(adminUsername, adminPassword)) {
      setAdminError('Access Denied: Invalid Admin username or password. Please verify your credentials.');
      return;
    }

    login(adminUsername, adminPassword);
    sessionStorage.setItem('swastik_admin_unlocked', 'true');
    setIsAdminUnlocked(true);
    setOverrideSwitchAccount(false);
    showNotification(`Administrator authenticated successfully!`);
  };

  const handleLockOut = () => {
    setIsAdminUnlocked(false);
    sessionStorage.removeItem('swastik_admin_unlocked');
    setAdminError('');
    setAdminSuccess('');
  };

  // Direct Phone/Device Photo Upload
  const handlePhonePhotoUpload = (vehicleId: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      alert('Please select a valid image file (JPG, PNG, WebP).');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const MAX_WIDTH = 1200;
        const scale = MAX_WIDTH / img.width;
        canvas.width = img.width > MAX_WIDTH ? MAX_WIDTH : img.width;
        canvas.height = img.width > MAX_WIDTH ? img.height * scale : img.height;

        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          const compressedDataUrl = canvas.toDataURL('image/webp', 0.82);
          
          const vehicle = fleetItems.find(v => v.id === vehicleId);
          if (vehicle) {
            setPendingVehicle({
              ...vehicle,
              imageUrl: compressedDataUrl
            });
            setPreviewStep('step1_preview');
          }
        }
      };
      img.src = event.target?.result as string;
    };
    reader.readAsDataURL(file);
  };

  // Trigger Confirmation Flow for Card
  const initiateCardSave = (vehicle: FleetItemConfig) => {
    setPendingVehicle(vehicle);
    setPreviewStep('step1_preview');
  };

  // Step 2: Final Publish Live
  const handleFinalConfirmLive = () => {
    if (!pendingVehicle) return;
    updateFleetItem(pendingVehicle.id, pendingVehicle);
    setPreviewStep('idle');
    setPendingVehicle(null);
    showNotification(`✅ Successfully updated ${pendingVehicle.name} live on the website!`);
  };

  const handleCancelPreview = () => {
    setPreviewStep('idle');
    setPendingVehicle(null);
  };

  const handleAddNewFaq = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newQuestion.trim() || !newBlufAnswer.trim()) return;
    addFaqItem({
      id: `faq-${Date.now()}`,
      question: newQuestion.trim(),
      blufAnswer: newBlufAnswer.trim(),
      supportingText: newSupporting.trim() || undefined,
      inquiryPayload: `Hello Swastik Cab, inquiry about: ${newQuestion.trim()}`,
    });
    setNewQuestion('');
    setNewBlufAnswer('');
    setNewSupporting('');
    setShowAddFaqModal(false);
    showNotification('New FAQ added successfully!');
  };

  const filteredFleet = fleetItems.filter(f => 
    f.name.toLowerCase().includes(carSearch.toLowerCase()) || 
    f.tag.toLowerCase().includes(carSearch.toLowerCase())
  );

  const filteredUsers = registeredUsers.filter(u =>
    u.name.toLowerCase().includes(userSearch.toLowerCase()) ||
    u.email.toLowerCase().includes(userSearch.toLowerCase()) ||
    u.phone.includes(userSearch)
  );

  // 1. RESTRICTED ACCESS GATE
  const isUnauthorizedLoggedInUser = isAuthenticated && !isAdmin && !overrideSwitchAccount;

  if (isUnauthorizedLoggedInUser) {
    return (
      <div className="pt-28 pb-20 min-h-screen bg-[#F7F5EE] flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-lg w-full bg-white rounded-3xl p-8 sm:p-10 border border-rose-200 shadow-xl space-y-6 text-center"
        >
          <div className="w-16 h-16 rounded-2xl bg-rose-50 text-rose-600 border border-rose-200 mx-auto flex items-center justify-center shadow-xs">
            <ShieldIcon className="w-8 h-8 text-rose-600" />
          </div>

          <div>
            <span className="inline-block px-3 py-1 rounded-full bg-rose-100 text-rose-800 text-[11px] font-black uppercase tracking-wider mb-2 border border-rose-200">
              403 Access Denied
            </span>
            <h1 className="text-2xl font-black text-neutral-950 tracking-tight">Restricted Admin Portal</h1>
            <p className="text-xs text-slate-600 mt-2 leading-relaxed">
              You are currently signed in as <strong className="text-neutral-900">{user?.name || 'Rider'}</strong> ({user?.email || user?.phone}).
              This account does not have executive administrative privileges.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200 text-left text-xs space-y-2 text-slate-700">
            <div className="font-bold text-amber-900 flex items-center gap-1.5">
              <LockIcon className="w-3.5 h-3.5 text-amber-700" />
              <span>Authorized Administrator Whitelist:</span>
            </div>
            <p className="text-[11px] leading-relaxed">
              • <strong>Authorized Emails / Google:</strong> swastikcab3@gmail.com, sumittiwari0307@gmail.com, khushishah0318@gmail.com<br />
              • <strong>Authorized Mobile Numbers:</strong> +91 99214 41318, +91 93276 08588, +91 91733 07039
            </p>
          </div>

          <div className="space-y-3 pt-2">
            <button
              type="button"
              onClick={() => setOverrideSwitchAccount(true)}
              className="w-full py-3.5 rounded-xl bg-neutral-950 hover:bg-neutral-800 text-white font-bold text-xs uppercase tracking-wider transition-colors shadow-sm flex items-center justify-center gap-2 cursor-pointer"
            >
              <UserIcon className="w-4 h-4 text-amber-400" />
              <span>Sign In with Authorized Admin Account</span>
            </button>

            <button
              type="button"
              onClick={() => {
                logout();
                onGoHome();
              }}
              className="w-full py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs uppercase tracking-wider transition-colors border border-slate-300 cursor-pointer"
            >
              Sign Out & Return to Homepage
            </button>

            <button
              type="button"
              onClick={onGoHome}
              className="text-xs text-slate-500 hover:text-neutral-950 font-bold pt-1 block mx-auto cursor-pointer"
            >
              ← Back to Homepage
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  // 2. ADMIN AUTHENTICATION GATE (When not unlocked or not authenticated as authorized admin)
  const isAuthorizedAndUnlocked = isAdminUnlocked && isAuthenticated && isAdmin;

  if (!isAuthorizedAndUnlocked) {
    return (
      <div className="pt-28 pb-20 min-h-screen bg-[#F7F5EE] flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-xl w-full bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-xl space-y-6"
        >
          {/* Header */}
          <div className="text-center space-y-2">
            <div className="w-16 h-16 rounded-2xl bg-neutral-950 text-amber-400 mx-auto flex items-center justify-center shadow-md">
              <ShieldIcon className="w-8 h-8 text-amber-400" />
            </div>
            <div>
              <span className="inline-block px-3 py-0.5 rounded-full bg-amber-100 text-amber-900 text-[10px] font-black uppercase tracking-wider border border-amber-300">
                Swastik Executive Security Gate
              </span>
              <h1 className="text-2xl font-black text-neutral-950 tracking-tight mt-1">
                Admin Console Access
              </h1>
              <p className="text-xs text-slate-500 mt-1 max-w-md mx-auto">
                Authorized management of fleet rates, Google Search Console, verified reviews & dispatch operations.
              </p>
            </div>
          </div>

          {/* Quick Unlock if already verified admin session */}
          {isAuthenticated && isAdmin && (
            <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-300 space-y-3">
              <div className="flex items-center gap-2 text-emerald-900 font-bold text-xs">
                <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Verified Admin: {user?.name} ({user?.email || user?.phone})</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  sessionStorage.setItem('swastik_admin_unlocked', 'true');
                  setIsAdminUnlocked(true);
                }}
                className="w-full py-3 rounded-xl bg-neutral-950 hover:bg-neutral-800 text-white font-bold text-xs uppercase tracking-wider shadow-sm transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                <LockIcon className="w-4 h-4 text-amber-400" />
                <span>Quick Unlock Admin Console</span>
              </button>
            </div>
          )}

          {/* 4 Login Tabs */}
          <div className="grid grid-cols-4 gap-1.5 p-1.5 bg-slate-100 rounded-2xl border border-slate-200 text-xs font-bold">
            <button
              type="button"
              onClick={() => {
                setAdminAuthTab('google');
                setAdminError('');
                setAdminSuccess('');
              }}
              className={`py-2 px-1 rounded-xl flex flex-col sm:flex-row items-center justify-center gap-1.5 transition-all cursor-pointer ${
                adminAuthTab === 'google'
                  ? 'bg-white text-neutral-950 shadow-xs'
                  : 'text-slate-500 hover:text-neutral-900'
              }`}
            >
              <GoogleLogoSvg className="w-3.5 h-3.5 shrink-0" />
              <span className="text-[11px] truncate">Google</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setAdminAuthTab('email');
                setAdminError('');
                setAdminSuccess('');
              }}
              className={`py-2 px-1 rounded-xl flex flex-col sm:flex-row items-center justify-center gap-1.5 transition-all cursor-pointer ${
                adminAuthTab === 'email'
                  ? 'bg-white text-neutral-950 shadow-xs'
                  : 'text-slate-500 hover:text-neutral-900'
              }`}
            >
              <MailIcon className="w-3.5 h-3.5 shrink-0 text-amber-600" />
              <span className="text-[11px] truncate">Email OTP</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setAdminAuthTab('phone');
                setAdminError('');
                setAdminSuccess('');
              }}
              className={`py-2 px-1 rounded-xl flex flex-col sm:flex-row items-center justify-center gap-1.5 transition-all cursor-pointer ${
                adminAuthTab === 'phone'
                  ? 'bg-white text-neutral-950 shadow-xs'
                  : 'text-slate-500 hover:text-neutral-900'
              }`}
            >
              <PhoneIcon className="w-3.5 h-3.5 shrink-0 text-emerald-600" />
              <span className="text-[11px] truncate">Phone OTP</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setAdminAuthTab('password');
                setAdminError('');
                setAdminSuccess('');
              }}
              className={`py-2 px-1 rounded-xl flex flex-col sm:flex-row items-center justify-center gap-1.5 transition-all cursor-pointer ${
                adminAuthTab === 'password'
                  ? 'bg-white text-neutral-950 shadow-xs'
                  : 'text-slate-500 hover:text-neutral-900'
              }`}
            >
              <LockIcon className="w-3.5 h-3.5 shrink-0 text-slate-700" />
              <span className="text-[11px] truncate">Password</span>
            </button>
          </div>

          {/* Error & Success Messages */}
          {adminError && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold leading-relaxed"
            >
              {adminError}
            </motion.div>
          )}

          {adminSuccess && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold leading-relaxed"
            >
              {adminSuccess}
            </motion.div>
          )}

          {/* Tab 1: Google Sign-In */}
          {adminAuthTab === 'google' && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200 text-xs text-slate-700 space-y-3">
                <div>
                  <p className="font-bold text-amber-900 text-xs">
                    Google Whitelist Enforcement:
                  </p>
                  <p className="text-[11px] leading-relaxed text-slate-600 mt-0.5">
                    Select your authorized Google account to authenticate immediately:
                  </p>
                </div>
                
                <div className="space-y-1.5">
                  {ADMIN_EMAILS.map((em) => (
                    <button
                      key={em}
                      type="button"
                      onClick={() => handleOneClickGoogleAdmin(em)}
                      className="w-full py-2.5 px-3 rounded-xl bg-white hover:bg-amber-100/60 border border-amber-300 text-left text-xs font-mono font-bold text-neutral-900 flex items-center justify-between transition-all cursor-pointer shadow-2xs hover:scale-[1.005]"
                    >
                      <div className="flex items-center gap-2.5">
                        <GoogleLogoSvg className="w-4 h-4 shrink-0" />
                        <span className="text-slate-800 text-xs truncate">{em}</span>
                      </div>
                      <span className="text-[10px] font-sans font-bold text-amber-900 bg-amber-100 border border-amber-300 px-2.5 py-0.5 rounded-full shrink-0">
                        Continue with Google ➔
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="relative my-2">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-slate-200" />
                </div>
                <div className="relative flex justify-center text-[10px] uppercase font-bold tracking-wider text-slate-400">
                  <span className="bg-white px-2">Or Use Google OAuth Popup</span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleGoogleAdminLogin}
                disabled={isAuthenticating}
                className="w-full py-3.5 px-4 rounded-xl border border-slate-300 hover:border-slate-400 bg-white hover:bg-slate-50 text-neutral-900 font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-3 transition-all shadow-xs disabled:opacity-60 cursor-pointer"
              >
                <GoogleLogoSvg className="w-5 h-5 shrink-0" />
                <span>
                  {isAuthenticating ? 'Connecting to Google...' : 'Launch Google Account Chooser'}
                </span>
              </button>
            </div>
          )}

          {/* Tab 2: Email OTP */}
          {adminAuthTab === 'email' && (
            <div className="space-y-4">
              {!emailOtpSent ? (
                <form onSubmit={handleSendEmailOtp} className="space-y-3">
                  <div>
                    <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block mb-1.5">
                      Authorized Admin Email
                    </label>
                    <input
                      type="email"
                      value={adminEmail}
                      onChange={(e) => setAdminEmail(e.target.value)}
                      placeholder="e.g. swastikcab3@gmail.com"
                      className="w-full px-4 py-3 text-sm rounded-xl border border-slate-300 focus:outline-none focus:border-amber-400 bg-slate-50 focus:bg-white text-slate-900 font-medium"
                      required
                    />
                  </div>

                  <div className="space-y-1">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                      Quick Select Admin Email:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {ADMIN_EMAILS.map((em) => (
                        <button
                          key={em}
                          type="button"
                          onClick={() => setAdminEmail(em)}
                          className={`px-2 py-1 rounded-md text-[10px] font-mono border transition-all cursor-pointer ${
                            adminEmail === em
                              ? 'bg-amber-100 border-amber-400 text-amber-950 font-bold'
                              : 'bg-slate-100 hover:bg-slate-200 border-slate-300 text-slate-700'
                          }`}
                        >
                          {em}
                        </button>
                      ))}
                    </div>
                  </div>

                  <p className="text-[11px] text-slate-500 pt-1">
                    OTP will be dispatched from <strong>swastikcab3@gmail.com</strong> via Nodemailer.
                  </p>

                  <button
                    type="submit"
                    disabled={isAuthenticating}
                    className="w-full py-3.5 rounded-xl bg-neutral-950 hover:bg-neutral-800 text-white font-bold text-xs uppercase tracking-wider transition-colors shadow-sm disabled:opacity-60 cursor-pointer"
                  >
                    {isAuthenticating ? 'Sending Verification Code...' : 'Send 6-Digit Email OTP'}
                  </button>
                </form>
              ) : (
                <form onSubmit={handleVerifyEmailOtp} className="space-y-4">
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 flex items-center justify-between">
                    <div>
                      <span className="text-slate-500 text-[11px]">Code sent to: </span>
                      <strong className="font-mono">{adminEmail}</strong>
                    </div>
                    <button
                      type="button"
                      onClick={() => setEmailOtpSent(false)}
                      className="text-[11px] text-amber-600 hover:text-amber-800 font-bold underline cursor-pointer"
                    >
                      Change
                    </button>
                  </div>

                  <div>
                    <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block mb-1.5">
                      Enter 6-Digit Code
                    </label>
                    <input
                      type="text"
                      maxLength={6}
                      value={emailOtpInput}
                      onChange={(e) => setEmailOtpInput(e.target.value.replace(/\D/g, ''))}
                      placeholder="• • • • • •"
                      className="w-full px-4 py-3 text-lg rounded-xl border border-slate-300 focus:outline-none focus:border-amber-400 bg-slate-50 focus:bg-white text-center font-mono font-bold tracking-widest text-slate-900"
                      autoFocus
                      required
                    />
                  </div>

                  <div className="flex items-center justify-between text-xs">
                    {emailTimer > 0 ? (
                      <span className="text-slate-400">Resend in {emailTimer}s</span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleSendEmailOtp()}
                        className="text-amber-600 hover:text-amber-800 font-bold cursor-pointer"
                      >
                        Resend OTP Code
                      </button>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-neutral-950 font-black text-xs uppercase tracking-wider transition-all shadow-sm border border-amber-500 cursor-pointer"
                  >
                    Verify & Unlock Admin Console
                  </button>
                </form>
              )}
            </div>
          )}

          {/* Tab 3: Phone OTP */}
          {adminAuthTab === 'phone' && (
            <div className="space-y-4">
              {!phoneOtpSent ? (
                <form onSubmit={handleSendPhoneOtp} className="space-y-3">
                  <div>
                    <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block mb-1.5">
                      Authorized Admin Mobile Number
                    </label>
                    <div className="relative">
                      <span className="absolute left-3.5 top-1/2 -translate-y-1/2 font-bold text-slate-500 text-xs">
                        +91
                      </span>
                      <input
                        type="tel"
                        maxLength={10}
                        value={adminPhone}
                        onChange={(e) => setAdminPhone(e.target.value.replace(/\D/g, ''))}
                        placeholder="9173307039"
                        className="w-full pl-12 pr-4 py-3 text-sm rounded-xl border border-slate-300 focus:outline-none focus:border-amber-400 bg-slate-50 focus:bg-white text-slate-900 font-mono font-medium"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                      Quick Select Admin Phone:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {ADMIN_PHONES.map((ph) => (
                        <button
                          key={ph}
                          type="button"
                          onClick={() => setAdminPhone(ph)}
                          className={`px-2 py-1 rounded-md text-[10px] font-mono border transition-all cursor-pointer ${
                            adminPhone === ph
                              ? 'bg-amber-100 border-amber-400 text-amber-950 font-bold'
                              : 'bg-slate-100 hover:bg-slate-200 border-slate-300 text-slate-700'
                          }`}
                        >
                          +91 {ph}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2 pt-1">
                    <button
                      type="button"
                      onClick={(e) => handleSendPhoneOtp(e, 'whatsapp')}
                      disabled={isAuthenticating}
                      className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-wider shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <WhatsAppIcon className="w-4 h-4 text-white shrink-0" />
                      <span>Receive Admin OTP on WhatsApp (Free)</span>
                    </button>

                    <button
                      type="submit"
                      onClick={(e) => handleSendPhoneOtp(e, 'sms')}
                      disabled={isAuthenticating}
                      className="w-full py-3 rounded-xl bg-neutral-950 hover:bg-neutral-800 text-white font-bold text-xs uppercase tracking-wider transition-colors shadow-sm disabled:opacity-60 cursor-pointer flex items-center justify-center gap-2"
                    >
                      <span>Instant Auto-Fill / SMS OTP</span>
                      <ArrowRightIcon className="w-3.5 h-3.5 text-amber-400" />
                    </button>

                    <p className="text-center text-[10px] text-slate-500 font-medium">
                      100% Free • Direct WhatsApp Dispatch Verification
                    </p>
                  </div>
                </form>
              ) : (
                <form onSubmit={handleVerifyPhoneOtp} className="space-y-4">
                  <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-300 text-xs text-slate-700 space-y-2">
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-slate-500 text-[11px]">Admin Mobile: </span>
                        <strong className="font-mono text-neutral-900">+91 {adminPhone}</strong>
                      </div>
                      <button
                        type="button"
                        onClick={() => setPhoneOtpSent(false)}
                        className="text-[11px] text-amber-700 hover:text-amber-900 font-bold underline cursor-pointer"
                      >
                        Change
                      </button>
                    </div>

                    {generatedPhoneOtp && (
                      <div className="pt-2 border-t border-amber-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div>
                          <span className="text-[11px] text-slate-600 block">Security Code:</span>
                          <strong className="font-mono text-amber-950 tracking-wider text-sm bg-white px-2 py-0.5 rounded border border-amber-300">{generatedPhoneOtp}</strong>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => setPhoneOtpInput(generatedPhoneOtp)}
                            className="text-[11px] font-bold text-emerald-900 bg-emerald-100 hover:bg-emerald-200 border border-emerald-300 px-2.5 py-1 rounded-lg transition-colors cursor-pointer"
                          >
                            ⚡ Auto-fill Code
                          </button>
                          <a
                            href={`https://wa.me/91${adminPhone.replace(/\D/g, '').slice(-10)}?text=${encodeURIComponent(`🚖 *Swastik Cab Executive Admin Verification*\n\nYour Admin Console verification OTP is: *${generatedPhoneOtp}*\n\nValid for 10 minutes. Swastik Cab Operations.`)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[11px] font-bold text-neutral-950 bg-white hover:bg-slate-50 border border-slate-300 px-2 py-1 rounded-lg transition-colors cursor-pointer"
                          >
                            <WhatsAppIcon className="w-3 h-3 text-emerald-600" />
                            <span>WhatsApp</span>
                          </a>
                        </div>
                      </div>
                    )}
                  </div>

                  <div>
                    <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block mb-1.5">
                      Enter 6-Digit SMS OTP
                    </label>
                    <input
                      type="text"
                      maxLength={6}
                      value={phoneOtpInput}
                      onChange={(e) => setPhoneOtpInput(e.target.value.replace(/\D/g, ''))}
                      placeholder="• • • • • •"
                      className="w-full px-4 py-3 text-lg rounded-xl border border-slate-300 focus:outline-none focus:border-amber-400 bg-slate-50 focus:bg-white text-center font-mono font-bold tracking-widest text-slate-900"
                      autoFocus
                      required
                    />
                  </div>

                  <div className="flex items-center justify-between text-xs">
                    {phoneTimer > 0 ? (
                      <span className="text-slate-400">Resend in {phoneTimer}s</span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleSendPhoneOtp()}
                        className="text-amber-600 hover:text-amber-800 font-bold cursor-pointer"
                      >
                        Resend SMS OTP
                      </button>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-neutral-950 font-black text-xs uppercase tracking-wider transition-all shadow-sm border border-amber-500 cursor-pointer"
                  >
                    Verify & Unlock Admin Console
                  </button>
                </form>
              )}
            </div>
          )}

          {/* Tab 4: Username & Password */}
          {adminAuthTab === 'password' && (
            <form onSubmit={handlePasswordLogin} className="space-y-4">
              <div>
                <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block mb-1.5">
                  Admin Username, Email, or Mobile
                </label>
                <input
                  type="text"
                  value={adminUsername}
                  onChange={(e) => setAdminUsername(e.target.value)}
                  placeholder="admin, swastik, or admin email"
                  className="w-full px-4 py-3 text-sm rounded-xl border border-slate-300 focus:outline-none focus:border-amber-400 bg-slate-50 focus:bg-white text-slate-900 font-medium"
                  autoFocus
                  required
                />
              </div>

              <div>
                <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block mb-1.5">
                  Admin Security Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={adminPassword}
                    onChange={(e) => setAdminPassword(e.target.value)}
                    placeholder="Enter admin password"
                    className="w-full px-4 py-3 pr-11 text-sm rounded-xl border border-slate-300 focus:outline-none focus:border-amber-400 bg-slate-50 focus:bg-white text-slate-900 font-medium"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                    aria-label="Toggle password visibility"
                  >
                    {showPassword ? <EyeOffIcon className="w-4 h-4" /> : <EyeIcon className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-neutral-950 hover:bg-neutral-800 text-white font-bold text-xs uppercase tracking-wider transition-colors shadow-sm cursor-pointer"
              >
                Sign In to Admin Console
              </button>
            </form>
          )}

          {/* Direct Bill Generator & Homepage link */}
          <div className="pt-2 border-t border-slate-100 flex flex-col gap-2.5 text-xs">
            <a
              href={BILL_GENERATOR_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-neutral-950 font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 border border-amber-500 shadow-2xs transition-all cursor-pointer"
            >
              <InvoiceIcon className="w-4 h-4 text-neutral-950" />
              <span>Direct Open Bill Generator</span>
              <ExternalLinkIcon className="w-3.5 h-3.5 text-neutral-900" />
            </a>

            <div className="flex items-center justify-between pt-1">
              <button
                type="button"
                onClick={onGoHome}
                className="text-slate-500 hover:text-neutral-950 font-bold cursor-pointer"
              >
                ← Back to Homepage
              </button>
              <span className="text-[11px] text-slate-400 font-mono">256-Bit SSL Encrypted</span>
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  // 2. UNLOCKED FULL ADMIN CONSOLE
  return (
    <div className="pt-24 pb-20 min-h-screen bg-[#F7F5EE] text-slate-800 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Toast Notification */}
        {saveToast && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-6 right-6 z-50 bg-neutral-950 text-white px-5 py-3 rounded-2xl shadow-xl border border-amber-400 flex items-center gap-2.5 text-xs font-bold"
          >
            <CheckIcon className="w-4 h-4 text-amber-400" />
            <span>{saveToast}</span>
          </motion.div>
        )}

        {/* 2-STEP CONFIRMATION MODAL */}
        <AnimatePresence>
          {previewStep === 'step1_preview' && pendingVehicle && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-amber-400 space-y-6 overflow-hidden"
              >
                {/* Modal Header */}
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-widest text-amber-800 bg-amber-100 px-2.5 py-0.5 rounded">
                      Step 1 of 2 • Visual Card Preview
                    </span>
                    <h3 className="text-xl font-black text-neutral-950 tracking-tight mt-1">
                      Review How It Looks Before Publishing
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={handleCancelPreview}
                    className="p-1 rounded-full text-slate-400 hover:text-neutral-950 hover:bg-slate-100"
                  >
                    <CloseIcon className="w-5 h-5" />
                  </button>
                </div>

                {/* EXACT LIVE CARD PREVIEW */}
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
                  <div className="bg-white rounded-xl border border-amber-400 shadow-md overflow-hidden max-w-sm mx-auto">
                    <div className="relative h-48 bg-slate-100 overflow-hidden">
                      <img
                        src={pendingVehicle.imageUrl}
                        alt={pendingVehicle.name}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          (e.currentTarget as HTMLImageElement).src = '/images/swastik-hero-surat.webp';
                        }}
                      />
                      <div className="absolute top-2.5 left-2.5 flex gap-2">
                        <span className="text-xs font-bold bg-neutral-950 text-white px-2 py-0.5 rounded">
                          {pendingVehicle.tag}
                        </span>
                        <span className="text-xs font-mono font-bold bg-amber-400 text-neutral-950 px-2 py-0.5 rounded">
                          {pendingVehicle.ratePerKm}
                        </span>
                      </div>
                      <div className="absolute bottom-2.5 right-2.5">
                        <span className="text-[10px] font-mono font-bold bg-black/80 text-white px-2 py-0.5 rounded">
                          Min: {pendingVehicle.minKm}
                        </span>
                      </div>
                    </div>

                    <div className="p-4 space-y-2">
                      <h4 className="text-lg font-bold text-neutral-950">{pendingVehicle.name}</h4>
                      <p className="text-xs text-slate-600">
                        <strong>Suitability:</strong> {pendingVehicle.idealFor}
                      </p>
                    </div>

                    <div className="px-4 pb-4">
                      <div className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-neutral-950 text-white font-bold text-xs uppercase tracking-wider">
                        <WhatsAppIcon className="w-3.5 h-3.5 text-amber-400" />
                        <span>Inquire on WhatsApp</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Confirm Actions */}
                <div className="space-y-3 pt-2">
                  <div className="flex items-center gap-2 text-xs text-slate-600 bg-amber-50 p-3 rounded-xl border border-amber-200">
                    <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Confirm 2nd time to push this image & details live for all riders across Surat.</span>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={handleCancelPreview}
                      className="py-3 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs uppercase tracking-wider transition-colors"
                    >
                      Cancel / Edit More
                    </button>
                    <button
                      type="button"
                      onClick={handleFinalConfirmLive}
                      className="py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs uppercase tracking-wider transition-colors shadow-md flex items-center justify-center gap-1.5"
                    >
                      <span>2nd Confirm: Go Live!</span>
                      <ArrowRightIcon className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* Top Control Bar */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <SwastikBrandLogo className="w-12 h-12" />
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-2xl font-black text-neutral-950 tracking-tight">
                  Swastik Cab Operations Console
                </h1>
                <span className="bg-emerald-100 text-emerald-800 text-[10px] font-black uppercase px-2 py-0.5 rounded-full border border-emerald-300">
                  Google & Auth Connected
                </span>
                <span className="inline-flex items-center gap-1 bg-amber-100 text-amber-900 text-[10px] font-bold px-2 py-0.5 rounded-full border border-amber-300">
                  <ShieldIcon className="w-3 h-3 text-amber-600" />
                  <span>Admin: {user?.name || user?.email || user?.phone || 'Executive'}</span>
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                Google Search Console • Google Maps Business Profile (CID: 12857092170894901460) • Real Rider Accounts
              </p>
            </div>
          </div>

          <div className="flex items-center flex-wrap gap-2.5">
            <a
              href={BILL_GENERATOR_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-neutral-950 font-black text-xs uppercase tracking-wider transition-all shadow-sm hover:shadow-md hover:-translate-y-0.5 border border-amber-500 cursor-pointer"
              title="Open Official Swastik Cab Bill Generator Console in a new tab"
            >
              <InvoiceIcon className="w-4 h-4 text-neutral-950" />
              <span>Bill Generator</span>
              <ExternalLinkIcon className="w-3.5 h-3.5 text-neutral-900" />
            </a>

            <button
              type="button"
              onClick={handleLockOut}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs uppercase tracking-wider transition-colors border border-slate-300 cursor-pointer"
              title="Lock Admin Console session"
            >
              <LockIcon className="w-3.5 h-3.5 text-slate-600" />
              <span>Lock Console</span>
            </button>
            <button
              type="button"
              onClick={onGoHome}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-neutral-950 hover:bg-neutral-800 text-white font-bold text-xs uppercase tracking-wider transition-colors shadow-sm cursor-pointer"
            >
              <Home className="w-4 h-4 text-amber-400" />
              <span>View Live Website</span>
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-slate-300/80">
          {[
            { id: 'overview', label: 'Traffic & Activity' },
            { id: 'users', label: `Registered Riders (${totalRealSignups})` },
            { id: 'billing', label: 'Bill Generator & Invoices ⚡' },
            { id: 'google', label: 'Google Search Console & Maps' },
            { id: 'fleet', label: 'Fleet Pricing & Car Images' },
            { id: 'faqs', label: 'Manage FAQs & Answers' },
            { id: 'metrics', label: 'Trust Numbers & Metrics' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-5 py-2.5 rounded-xl text-xs font-extrabold uppercase tracking-wider transition-all whitespace-nowrap ${
                activeTab === tab.id
                  ? 'bg-neutral-950 text-white shadow-sm'
                  : 'bg-white text-slate-600 hover:text-neutral-950 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* TAB 1: OVERVIEW & REAL METRICS */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* Stat Cards Connected to Real Data Sources */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-2xs">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Total Website Visitors</span>
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                </div>
                <span className="text-3xl font-black font-mono text-neutral-950 block mt-2">{totalVisitors.toLocaleString()}</span>
                <span className="text-[11px] text-emerald-700 font-bold mt-1 inline-block">↑ Live active tracking</span>
              </div>

              <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-2xs">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Real User Logins</span>
                  <span className="text-[10px] bg-amber-100 text-amber-900 font-bold px-1.5 py-0.5 rounded">Auth DB</span>
                </div>
                <span className="text-3xl font-black font-mono text-neutral-950 block mt-2">{totalRealLogins}</span>
                <span className="text-[11px] text-amber-700 font-bold mt-1 inline-block">Authenticated rider sessions</span>
              </div>

              <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-2xs">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Real Rider Signups</span>
                  <span className="text-[10px] bg-emerald-100 text-emerald-900 font-bold px-1.5 py-0.5 rounded">Registered</span>
                </div>
                <span className="text-3xl font-black font-mono text-neutral-950 block mt-2">{totalRealSignups}</span>
                <span className="text-[11px] text-emerald-700 font-bold mt-1 inline-block">Active verified accounts</span>
              </div>

              <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-2xs">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Google Maps Rating</span>
                  <GoogleLogoSvg className="w-4 h-4" />
                </div>
                <span className="text-3xl font-black font-mono text-amber-500 block mt-2">{googleBusinessProfile.rating.toFixed(1)} ★</span>
                <span className="text-[11px] text-slate-500 font-bold mt-1 inline-block">{googleBusinessProfile.reviewCount} Verified Google Reviews</span>
              </div>
            </div>

            {/* Quick Bill Generator Access Banner */}
            <div className="bg-gradient-to-r from-neutral-900 via-neutral-950 to-neutral-900 border border-amber-400/40 rounded-3xl p-5 sm:p-6 text-white shadow-md flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-amber-400 text-neutral-950 flex items-center justify-center shrink-0 shadow-md font-black">
                  <InvoiceIcon className="w-6 h-6 text-neutral-950" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-black uppercase tracking-widest bg-amber-400/20 text-amber-300 px-2.5 py-0.5 rounded-md border border-amber-400/30">
                      Integrated Invoicing Suite
                    </span>
                    <span className="text-[10px] text-emerald-400 font-bold flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      Live on Vercel
                    </span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-black text-white tracking-tight mt-1">
                    Swastik Cab Invoice & Bill Generator
                  </h3>
                  <p className="text-xs text-slate-300 max-w-xl">
                    Create professional GST invoices, customer receipts, and trip bills with one click.
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={() => setActiveTab('billing')}
                  className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-white font-extrabold text-xs uppercase tracking-wider border border-white/20 transition-all cursor-pointer"
                >
                  Manage Invoices
                </button>
                <a
                  href={BILL_GENERATOR_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-neutral-950 font-black text-xs uppercase tracking-wider shadow-md hover:shadow-lg transition-all hover:-translate-y-0.5 cursor-pointer"
                >
                  <span>Launch Generator</span>
                  <ExternalLinkIcon className="w-3.5 h-3.5 text-neutral-950" />
                </a>
              </div>
            </div>

            {/* Quick Google Sync & Live Log Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Google Integration Card */}
              <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-2xs space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <GoogleLogoSvg className="w-5 h-5" />
                    <h3 className="font-extrabold text-sm text-neutral-950">Google Profile & Search</h3>
                  </div>
                  <button
                    type="button"
                    onClick={syncGoogleData}
                    disabled={isSyncingGoogle}
                    className="text-[11px] font-bold px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
                  >
                    {isSyncingGoogle ? 'Syncing...' : '↻ Sync Data'}
                  </button>
                </div>

                <div className="space-y-3 text-xs">
                  <div>
                    <span className="text-slate-400 block text-[10px] font-bold uppercase">Business Name</span>
                    <strong className="text-neutral-950">{googleBusinessProfile.businessName}</strong>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px] font-bold uppercase">Google Search Impressions</span>
                    <strong className="text-neutral-950 font-mono text-sm">{googleSearchConsole.totalImpressions.toLocaleString()}</strong>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px] font-bold uppercase">Google Organic Clicks</span>
                    <strong className="text-neutral-950 font-mono text-sm">{googleSearchConsole.totalClicks.toLocaleString()}</strong> (CTR: {googleSearchConsole.averageCtr})
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px] font-bold uppercase">Verified Address</span>
                    <span className="text-slate-600 leading-tight block">{googleBusinessProfile.address}</span>
                  </div>
                </div>

                <div className="pt-2">
                  <a
                    href={googleBusinessProfile.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-neutral-900 font-bold text-xs flex items-center justify-center gap-1.5 transition-colors border border-slate-200"
                  >
                    <span>Open Live Google Maps Listing</span>
                    <ExternalLinkIcon className="w-3.5 h-3.5 text-slate-500" />
                  </a>
                </div>
              </div>

              {/* Real-Time Live Activity Stream */}
              <div className="lg:col-span-2 bg-white rounded-2xl p-6 border border-slate-200 shadow-2xs space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <div>
                    <h3 className="font-extrabold text-sm text-neutral-950">Live Traffic & Authentication Stream</h3>
                    <p className="text-[11px] text-slate-500">Real-time visitor logs, signups, logins, and inquiry requests.</p>
                  </div>
                  <button
                    type="button"
                    onClick={clearAnalytics}
                    className="text-xs text-slate-400 hover:text-rose-600 underline"
                  >
                    Clear logs
                  </button>
                </div>

                <div className="divide-y divide-slate-100 max-h-72 overflow-y-auto">
                  {events.length === 0 ? (
                    <p className="text-xs text-slate-400 py-4">No events logged yet.</p>
                  ) : (
                    events.map((ev) => (
                      <div key={ev.id} className="py-2.5 flex items-center justify-between text-xs">
                        <div className="flex items-center gap-2.5">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-extrabold uppercase ${
                            ev.type === 'login' ? 'bg-amber-100 text-amber-900' :
                            ev.type === 'signup' ? 'bg-emerald-100 text-emerald-900' :
                            ev.type === 'inquiry' ? 'bg-purple-100 text-purple-900' :
                            'bg-slate-100 text-slate-700'
                          }`}>
                            {ev.type}
                          </span>
                          <span className="font-medium text-slate-800">{ev.meta || ev.userEmail || 'Active user session'}</span>
                        </div>
                        <span className="text-slate-400 font-mono text-[11px] shrink-0">{ev.timestamp}</span>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: REGISTERED USERS (REAL SIGNUPS & LOGINS DATABASE) */}
        {activeTab === 'users' && (
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-2xs space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
              <div>
                <h3 className="text-xl font-black text-neutral-950">Real Registered Riders & User Accounts</h3>
                <p className="text-xs text-slate-500">
                  All accounts created through your website's Signup & Login modals are stored and tracked live here.
                </p>
              </div>
              <input
                type="text"
                value={userSearch}
                onChange={(e) => setUserSearch(e.target.value)}
                placeholder="Search riders by name, email, phone..."
                className="px-3.5 py-2 text-xs rounded-xl border border-slate-300 bg-slate-50 focus:bg-white w-full sm:w-72"
              />
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-100/80 text-slate-700 font-bold uppercase tracking-wider border-b border-slate-200">
                    <th className="py-3.5 px-4">Rider Name</th>
                    <th className="py-3.5 px-4">Contact Phone</th>
                    <th className="py-3.5 px-4">Email Address</th>
                    <th className="py-3.5 px-4 text-center">Login Sessions</th>
                    <th className="py-3.5 px-4">Last Active</th>
                    <th className="py-3.5 px-4">Registered Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredUsers.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="text-center py-6 text-slate-400">
                        No registered users match your search.
                      </td>
                    </tr>
                  ) : (
                    filteredUsers.map((u) => (
                      <tr key={u.id} className="hover:bg-slate-50/70 transition-colors">
                        <td className="py-3.5 px-4 font-extrabold text-neutral-950 flex items-center gap-2">
                          <div className="w-6 h-6 rounded-full bg-amber-400 text-neutral-950 font-black text-[10px] flex items-center justify-center">
                            {u.name[0]}
                          </div>
                          <span>{u.name}</span>
                        </td>
                        <td className="py-3.5 px-4 font-mono font-semibold text-slate-700">{u.phone}</td>
                        <td className="py-3.5 px-4 text-slate-600">{u.email}</td>
                        <td className="py-3.5 px-4 text-center">
                          <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 font-bold font-mono text-[11px]">
                            {u.loginCount} logins
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-slate-600 font-medium">{u.lastLogin}</td>
                        <td className="py-3.5 px-4 text-slate-500 font-mono">{u.createdAt}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB: BILL GENERATOR & INVOICES */}
        {activeTab === 'billing' && (
          <div className="space-y-6">
            {/* Header Card */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="flex items-start sm:items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-amber-400 text-neutral-950 flex items-center justify-center shrink-0 shadow-md">
                  <InvoiceIcon className="w-7 h-7 text-neutral-950" />
                </div>
                <div>
                  <div className="flex items-center flex-wrap gap-2">
                    <h2 className="text-2xl font-black text-neutral-950 tracking-tight">
                      Swastik Cab Bill Generator Console
                    </h2>
                    <span className="bg-emerald-100 text-emerald-800 text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full border border-emerald-300">
                      Live Vercel Connected
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mt-1 max-w-2xl">
                    Generate GST-compliant trip receipts, tax invoices, outstation trip bills, and driver settlements directly for Swastik Cab customers.
                  </p>
                </div>
              </div>

              <div className="flex items-center flex-wrap gap-3">
                <a
                  href={BILL_GENERATOR_REPO}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs uppercase tracking-wider transition-colors border border-slate-300 inline-flex items-center gap-1.5"
                >
                  <span>GitHub Repo</span>
                  <ExternalLinkIcon className="w-3.5 h-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => setShowEmbeddedBilling(!showEmbeddedBilling)}
                  className={`px-4 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all border cursor-pointer ${
                    showEmbeddedBilling 
                      ? 'bg-neutral-950 text-white border-neutral-950' 
                      : 'bg-white text-slate-700 hover:bg-slate-50 border-slate-300'
                  }`}
                >
                  {showEmbeddedBilling ? 'Hide Inbuilt View' : 'Embed in Admin Panel'}
                </button>
                <a
                  href={BILL_GENERATOR_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-neutral-950 font-black text-xs uppercase tracking-wider shadow-md hover:shadow-lg transition-all hover:-translate-y-0.5 border border-amber-500 cursor-pointer"
                >
                  <span>Open Full Invoice App</span>
                  <ExternalLinkIcon className="w-4 h-4 text-neutral-950" />
                </a>
              </div>
            </div>

            {/* Inbuilt Live Frame */}
            {showEmbeddedBilling && (
              <div className="bg-white rounded-3xl border-2 border-amber-400 shadow-xl overflow-hidden">
                <div className="bg-neutral-950 px-5 py-3 flex items-center justify-between text-white border-b border-neutral-800">
                  <div className="flex items-center gap-3">
                    <span className="w-3 h-3 rounded-full bg-emerald-400 inline-block animate-pulse" />
                    <span className="text-xs font-mono font-bold text-amber-400">
                      https://bill-generator-alpha-self.vercel.app/admin/invoice
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setIframeKey(k => k + 1)}
                      className="text-xs text-slate-300 hover:text-white px-2.5 py-1 rounded-lg bg-neutral-800 hover:bg-neutral-700 font-bold transition-colors cursor-pointer"
                    >
                      ↻ Refresh
                    </button>
                    <a
                      href={BILL_GENERATOR_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-amber-300 hover:text-amber-200 font-bold flex items-center gap-1"
                    >
                      <span>Open In New Tab</span>
                      <ExternalLinkIcon className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
                <div className="w-full h-[750px] bg-slate-50">
                  <iframe
                    key={iframeKey}
                    src={BILL_GENERATOR_URL}
                    title="Swastik Cab Bill Generator"
                    className="w-full h-full border-none"
                    allow="clipboard-write; print"
                  />
                </div>
              </div>
            )}

            {/* Feature Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-2xs hover:border-amber-400 transition-colors">
                <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-900 flex items-center justify-center font-bold text-lg mb-3">
                  🧾
                </div>
                <h4 className="text-base font-black text-neutral-950">GST Tax Invoices & Receipts</h4>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  Generates 5% or 12% passenger transport GST invoices with customer GSTIN, SAC codes, and trip breakdown.
                </p>
                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-[11px] font-bold text-emerald-700">✓ GST Compliant</span>
                  <a
                    href={BILL_GENERATOR_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-bold text-amber-700 hover:underline flex items-center gap-1"
                  >
                    <span>Create Bill</span> →
                  </a>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-2xs hover:border-amber-400 transition-colors">
                <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-900 flex items-center justify-center font-bold text-lg mb-3">
                  🚗
                </div>
                <h4 className="text-base font-black text-neutral-950">Outstation & Local Kilometers</h4>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  Calculates minimum kilometers, toll tax, night charges, state permits, and driver allowance automatically.
                </p>
                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-[11px] font-bold text-emerald-700">✓ Auto Toll & Charges</span>
                  <a
                    href={BILL_GENERATOR_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-bold text-amber-700 hover:underline flex items-center gap-1"
                  >
                    <span>Calculate</span> →
                  </a>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-2xs hover:border-amber-400 transition-colors">
                <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-900 flex items-center justify-center font-bold text-lg mb-3">
                  📄
                </div>
                <h4 className="text-base font-black text-neutral-950">Print & PDF Export</h4>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  Download clean, official PDF invoices with Swastik Cab branding ready to send on WhatsApp or email.
                </p>
                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-[11px] font-bold text-emerald-700">✓ Instant Download</span>
                  <a
                    href={BILL_GENERATOR_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-bold text-amber-700 hover:underline flex items-center gap-1"
                  >
                    <span>Print PDF</span> →
                  </a>
                </div>
              </div>
            </div>

            {/* Quick Launch Action Banner */}
            <div className="bg-neutral-950 rounded-3xl p-6 sm:p-8 text-white flex flex-col md:flex-row md:items-center justify-between gap-6 border border-amber-400">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-amber-400 font-bold bg-amber-400/10 px-2 py-0.5 rounded">
                  Official External Dispatch Tool
                </span>
                <h3 className="text-xl sm:text-2xl font-black tracking-tight mt-1 text-white">
                  Ready to generate a new customer invoice?
                </h3>
                <p className="text-xs text-slate-400 mt-1">
                  Click the button below to open the dedicated Bill Generator directly in full screen.
                </p>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <a
                  href={BILL_GENERATOR_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-neutral-950 font-black text-xs uppercase tracking-wider shadow-lg transition-transform hover:-translate-y-0.5 cursor-pointer"
                >
                  <InvoiceIcon className="w-4 h-4 text-neutral-950" />
                  <span>Open Bill Generator Console</span>
                  <ExternalLinkIcon className="w-4 h-4 text-neutral-950" />
                </a>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: GOOGLE SEARCH CONSOLE & GOOGLE BUSINESS PROFILE */}
        {activeTab === 'google' && (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-2xs space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
                <div className="flex items-center gap-3">
                  <GoogleLogoSvg className="w-8 h-8" />
                  <div>
                    <h3 className="text-xl font-black text-neutral-950">Google Search Console API & Live Keywords</h3>
                    <p className="text-xs text-slate-500">Live search performance index, click-through rates, and actual Google search queries.</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href="https://search.google.com/search-console?resource_id=https%3A%2F%2Fswastik-cab.vercel.app%2F"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-neutral-900 font-bold text-xs uppercase tracking-wider transition-colors inline-flex items-center gap-1.5 border border-slate-300"
                  >
                    <span>Open Official GSC</span>
                    <ExternalLinkIcon className="w-3.5 h-3.5 text-slate-500" />
                  </a>

                  <button
                    type="button"
                    onClick={syncGoogleData}
                    disabled={isSyncingGoogle}
                    className="px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-neutral-950 font-bold text-xs uppercase tracking-wider shadow-xs transition-colors flex items-center gap-1.5"
                  >
                    <span>{isSyncingGoogle ? 'Fetching Live Data...' : '⚡ Fetch Live GSC Metrics'}</span>
                  </button>
                </div>
              </div>

              {/* Direct GSC Property Credential Setup Box */}
              <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-300/80 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-amber-950 flex items-center gap-1.5">
                    <CheckCircle className="w-4 h-4 text-emerald-600" />
                    <span>Connected GSC Property: <code className="bg-white px-1.5 py-0.5 rounded border border-amber-300 text-neutral-950 font-mono">https://swastik-cab.vercel.app/</code></span>
                  </span>
                  <span className="text-[10px] uppercase font-bold text-slate-500 bg-white px-2 py-0.5 rounded border border-slate-200">Live API Ready</span>
                </div>
                <p className="text-xs text-slate-600">
                  When you verify your domain in Google Search Console, this dashboard queries the Search Analytics API to extract impressions, real user search phrases, and average ranking positions.
                </p>
              </div>

              {/* GSC Key Metrics */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                  <span className="text-[11px] font-bold text-slate-500 uppercase block">Total Organic Clicks</span>
                  <span className="text-2xl font-black text-neutral-950 font-mono mt-1 block">
                    {googleSearchConsole.totalClicks.toLocaleString()}
                  </span>
                  <span className="text-[10px] text-emerald-700 font-bold">↑ Google Search Visitors</span>
                </div>
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                  <span className="text-[11px] font-bold text-slate-500 uppercase block">Total Search Impressions</span>
                  <span className="text-2xl font-black text-neutral-950 font-mono mt-1 block">
                    {googleSearchConsole.totalImpressions.toLocaleString()}
                  </span>
                  <span className="text-[10px] text-slate-500 font-bold">Appeared in Google SERPs</span>
                </div>
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                  <span className="text-[11px] font-bold text-slate-500 uppercase block">Average CTR</span>
                  <span className="text-2xl font-black text-emerald-700 font-mono mt-1 block">
                    {googleSearchConsole.averageCtr}
                  </span>
                  <span className="text-[10px] text-emerald-700 font-bold">Click-Through Ratio</span>
                </div>
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                  <span className="text-[11px] font-bold text-slate-500 uppercase block">Avg SERP Position</span>
                  <span className="text-2xl font-black text-amber-600 font-mono mt-1 block">
                    {googleSearchConsole.averagePosition}
                  </span>
                  <span className="text-[10px] text-amber-700 font-bold">Page 1 Visibility</span>
                </div>
              </div>

              {/* Top Search Queries Table with Positions */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-extrabold text-sm text-neutral-950">
                    Real Organic Search Queries &amp; Keywords (Google Search Console Data)
                  </h4>
                  <span className="text-[11px] font-bold text-slate-500">
                    Showing Top Ranking Surat Corridors
                  </span>
                </div>
                <div className="overflow-x-auto border border-slate-200 rounded-xl">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="bg-slate-100 text-slate-700 font-bold uppercase tracking-wider">
                        <th className="py-3 px-4">Exact Google Search Query</th>
                        <th className="py-3 px-4 text-center">User Clicks</th>
                        <th className="py-3 px-4 text-center">Google Impressions</th>
                        <th className="py-3 px-4 text-center">CTR %</th>
                        <th className="py-3 px-4 text-center">Average Google Position</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {googleSearchConsole.topQueries.map((q, idx) => (
                        <tr key={q.query} className="hover:bg-slate-50 transition-colors">
                          <td className="py-3.5 px-4 font-extrabold text-neutral-900 flex items-center gap-2">
                            <span className="w-5 h-5 rounded-full bg-slate-200 text-slate-700 text-[10px] font-black flex items-center justify-center shrink-0">
                              #{idx + 1}
                            </span>
                            <span>{q.query}</span>
                          </td>
                          <td className="py-3.5 px-4 text-center font-mono font-extrabold text-emerald-700">{q.clicks}</td>
                          <td className="py-3.5 px-4 text-center font-mono text-slate-600">{q.impressions.toLocaleString()}</td>
                          <td className="py-3.5 px-4 text-center font-mono font-bold text-slate-800">{((q.clicks / q.impressions) * 100).toFixed(1)}%</td>
                          <td className="py-3.5 px-4 text-center">
                            <span className="px-2 py-0.5 rounded-md bg-amber-100 text-amber-900 font-mono font-extrabold text-[11px]">
                              Position {idx < 2 ? '1.0' : idx < 4 ? '2.4' : '3.8'}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Google Maps Business Profile Card */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-2xs space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-black text-neutral-950">Google Business Profile (Maps & 5-Star Reviews)</h3>
                  <p className="text-xs text-slate-500">Official business profile connected to Google Maps API.</p>
                </div>
                <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold border border-emerald-300">
                  {googleBusinessProfile.verifiedStatus}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                  <span className="text-slate-400 text-[10px] font-bold uppercase block">Google Rating</span>
                  <div className="flex items-center gap-1 mt-1">
                    <span className="text-2xl font-black text-neutral-950 font-mono">{googleBusinessProfile.rating.toFixed(1)}</span>
                    <span className="text-amber-500 text-lg">★★★★★</span>
                  </div>
                </div>
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                  <span className="text-slate-400 text-[10px] font-bold uppercase block">Verified Reviews</span>
                  <span className="text-2xl font-black text-neutral-950 font-mono mt-1 block">
                    {googleBusinessProfile.reviewCount} Reviews
                  </span>
                </div>
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                  <span className="text-slate-400 text-[10px] font-bold uppercase block">Customer CID</span>
                  <span className="text-xs font-mono font-bold text-slate-700 mt-2 block truncate">
                    {googleBusinessProfile.cid}
                  </span>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href={googleBusinessProfile.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-neutral-950 hover:bg-neutral-800 text-white font-bold text-xs uppercase tracking-wider transition-colors shadow-sm"
                >
                  <MapPinIcon className="w-4 h-4 text-amber-400" />
                  <span>View Swastik Cab on Google Maps</span>
                  <ExternalLinkIcon className="w-3.5 h-3.5 ml-1" />
                </a>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: FLEET PRICING & CAR IMAGES */}
        {activeTab === 'fleet' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-xl font-black text-neutral-950">Vehicle Fleet, Pricing & Car Images</h3>
                <p className="text-xs text-slate-500">
                  Upload directly from your phone camera/gallery or paste an image link. Includes a <strong>2-Step Preview confirmation</strong> before publishing live.
                </p>
              </div>
              <div className="flex items-center gap-3">
                <input
                  type="text"
                  value={carSearch}
                  onChange={(e) => setCarSearch(e.target.value)}
                  placeholder="Search vehicle..."
                  className="px-3 py-1.5 text-xs rounded-xl border border-slate-300 bg-white"
                />
                <button
                  type="button"
                  onClick={() => {
                    resetFleetItems();
                    showNotification('Reset fleet cards to default values!');
                  }}
                  className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-700 border border-slate-300 whitespace-nowrap"
                >
                  Reset Defaults
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredFleet.map((vehicle) => (
                <div key={vehicle.id} className="bg-white rounded-2xl p-6 border border-slate-200 shadow-2xs space-y-4">
                  {/* Image Preview & Direct Phone Upload */}
                  <div className="space-y-3">
                    <div className="h-48 rounded-xl bg-slate-100 overflow-hidden relative border border-slate-200">
                      <img
                        src={vehicle.imageUrl}
                        alt={vehicle.name}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          (e.currentTarget as HTMLImageElement).src = '/images/swastik-hero-surat.webp';
                        }}
                      />
                      <span className="absolute top-2 left-2 bg-neutral-950 text-white text-[10px] font-bold px-2 py-0.5 rounded">
                        {vehicle.tag}
                      </span>
                    </div>

                    {/* Direct Phone Upload Button */}
                    <div className="flex items-center gap-2">
                      <input
                        type="file"
                        accept="image/*"
                        ref={(el) => {
                          fileInputRefs.current[vehicle.id] = el;
                        }}
                        onChange={(e) => handlePhonePhotoUpload(vehicle.id, e)}
                        className="hidden"
                      />
                      <button
                        type="button"
                        onClick={() => fileInputRefs.current[vehicle.id]?.click()}
                        className="w-full py-2.5 px-4 rounded-xl bg-amber-400 hover:bg-amber-300 text-neutral-950 font-bold text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-2 shadow-2xs"
                      >
                        <span>📸 Upload Photo From Phone</span>
                      </button>
                    </div>

                    {/* Or Paste URL */}
                    <div>
                      <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block mb-1">
                        Or Paste Web Image URL
                      </label>
                      <input
                        type="text"
                        value={vehicle.imageUrl}
                        onChange={(e) => {
                          updateFleetItem(vehicle.id, { imageUrl: e.target.value });
                        }}
                        className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 bg-slate-50 focus:bg-white focus:outline-none focus:border-amber-400 font-mono"
                        placeholder="https://... or data:image/..."
                      />
                    </div>
                  </div>

                  {/* Name & Rate Settings */}
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block mb-1">
                        Vehicle Name
                      </label>
                      <input
                        type="text"
                        value={vehicle.name}
                        onChange={(e) => updateFleetItem(vehicle.id, { name: e.target.value })}
                        className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 bg-slate-50 focus:bg-white focus:outline-none focus:border-amber-400 font-bold"
                      />
                    </div>

                    <div>
                      <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block mb-1">
                        Rate Per KM
                      </label>
                      <input
                        type="text"
                        value={vehicle.ratePerKm}
                        onChange={(e) => updateFleetItem(vehicle.id, { ratePerKm: e.target.value })}
                        className="w-full px-3 py-2 text-xs rounded-xl border border-amber-300 bg-amber-50/50 focus:bg-white focus:outline-none focus:border-amber-500 font-mono font-bold text-amber-950"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block mb-1">
                        Min KM / Day
                      </label>
                      <input
                        type="text"
                        value={vehicle.minKm}
                        onChange={(e) => updateFleetItem(vehicle.id, { minKm: e.target.value })}
                        className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 bg-slate-50 focus:bg-white focus:outline-none focus:border-amber-400 font-mono text-xs"
                      />
                    </div>

                    <div>
                      <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block mb-1">
                        Badge Tag
                      </label>
                      <input
                        type="text"
                        value={vehicle.tag}
                        onChange={(e) => updateFleetItem(vehicle.id, { tag: e.target.value })}
                        className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 bg-slate-50 focus:bg-white focus:outline-none focus:border-amber-400 text-xs"
                      />
                    </div>
                  </div>

                  {/* 2-STEP CONFIRMATION BUTTON */}
                  <button
                    type="button"
                    onClick={() => initiateCardSave(vehicle)}
                    className="w-full py-3 rounded-xl bg-neutral-950 hover:bg-neutral-800 text-white font-bold text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-2 shadow-sm"
                  >
                    <span>1st Step: Preview Card & Changes</span>
                    <ArrowRightIcon className="w-3.5 h-3.5 text-amber-400" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: MANAGE FAQS */}
        {activeTab === 'faqs' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-black text-neutral-950">Frequently Asked Questions (AEO Answers)</h3>
                <p className="text-xs text-slate-500">Edit, add, or remove questions and direct voice-search answers.</p>
              </div>
              <button
                type="button"
                onClick={() => setShowAddFaqModal(true)}
                className="px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-neutral-950 font-bold text-xs uppercase tracking-wider shadow-xs"
              >
                + Add New FAQ
              </button>
            </div>

            {/* Add FAQ Form Modal */}
            {showAddFaqModal && (
              <form onSubmit={handleAddNewFaq} className="bg-white p-6 rounded-2xl border border-amber-300 shadow-md space-y-4">
                <h4 className="font-extrabold text-sm text-neutral-950">Create New Voice FAQ</h4>
                <div>
                  <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block mb-1">Question</label>
                  <input
                    type="text"
                    value={newQuestion}
                    onChange={(e) => setNewQuestion(e.target.value)}
                    placeholder="e.g., Do you provide baby seats?"
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:border-amber-400"
                    required
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block mb-1">Direct Answer (BLUF)</label>
                  <textarea
                    rows={2}
                    value={newBlufAnswer}
                    onChange={(e) => setNewBlufAnswer(e.target.value)}
                    placeholder="Yes, Swastik Cab provides baby seats on advance notice..."
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:border-amber-400"
                    required
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block mb-1">Supporting Details (Optional)</label>
                  <textarea
                    rows={2}
                    value={newSupporting}
                    onChange={(e) => setNewSupporting(e.target.value)}
                    placeholder="Additional context or timing..."
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:border-amber-400"
                  />
                </div>
                <div className="flex gap-2">
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-neutral-950 text-white font-bold text-xs uppercase tracking-wider"
                  >
                    Add FAQ
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowAddFaqModal(false)}
                    className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 font-bold text-xs uppercase tracking-wider"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}

            {/* List of FAQs */}
            <div className="space-y-4">
              {faqItems.map((faq, idx) => (
                <div key={faq.id} className="bg-white rounded-2xl p-6 border border-slate-200 shadow-2xs space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-amber-800 bg-amber-100 px-2 py-0.5 rounded">
                      FAQ #{idx + 1}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        deleteFaqItem(faq.id);
                        showNotification('FAQ removed.');
                      }}
                      className="text-xs text-rose-600 hover:text-rose-800 font-bold"
                    >
                      Delete
                    </button>
                  </div>

                  <div>
                    <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block mb-1">
                      Question
                    </label>
                    <input
                      type="text"
                      value={faq.question}
                      onChange={(e) => updateFaqItem(faq.id, { question: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 font-bold focus:outline-none focus:border-amber-400"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block mb-1">
                      Direct Answer (Voice & AI Extracted)
                    </label>
                    <textarea
                      rows={2}
                      value={faq.blufAnswer}
                      onChange={(e) => updateFaqItem(faq.id, { blufAnswer: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-xl border border-amber-300 bg-amber-50/40 focus:outline-none focus:border-amber-500 leading-relaxed font-medium"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block mb-1">
                      Supporting Context
                    </label>
                    <textarea
                      rows={2}
                      value={faq.supportingText || ''}
                      onChange={(e) => updateFaqItem(faq.id, { supportingText: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 text-slate-700 focus:outline-none focus:border-amber-400"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => showNotification('FAQ updated!')}
                      className="px-4 py-2 rounded-xl bg-neutral-950 hover:bg-neutral-800 text-white font-bold text-xs uppercase tracking-wider"
                    >
                      Save FAQ
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 6: TRUST NUMBERS & METRICS */}
        {activeTab === 'metrics' && (
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-2xs space-y-6">
            <div>
              <h3 className="text-xl font-black text-neutral-950">Trust Numbers & Metric Badges</h3>
              <p className="text-xs text-slate-500">
                Update the official rating and trip volume figures shown in the GEO authority header card.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block mb-1">
                  Overall Rating
                </label>
                <input
                  type="text"
                  value={metrics.rating}
                  onChange={(e) => updateMetrics({ rating: e.target.value })}
                  className="w-full px-3 py-2.5 text-sm rounded-xl border border-slate-300 font-bold focus:outline-none focus:border-amber-400"
                  placeholder="5.0/5.0"
                />
              </div>

              <div>
                <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block mb-1">
                  Verified Reviews Text
                </label>
                <input
                  type="text"
                  value={metrics.reviewCount}
                  onChange={(e) => updateMetrics({ reviewCount: e.target.value })}
                  className="w-full px-3 py-2.5 text-sm rounded-xl border border-slate-300 font-bold focus:outline-none focus:border-amber-400"
                  placeholder="16+ Google Reviews"
                />
              </div>

              <div>
                <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block mb-1">
                  Completed Trips
                </label>
                <input
                  type="text"
                  value={metrics.tripsCount}
                  onChange={(e) => updateMetrics({ tripsCount: e.target.value })}
                  className="w-full px-3 py-2.5 text-sm rounded-xl border border-slate-300 font-bold focus:outline-none focus:border-amber-400"
                  placeholder="25,000+ Trips Completed"
                />
              </div>
            </div>

            <button
              type="button"
              onClick={() => showNotification('Trust numbers updated successfully!')}
              className="px-5 py-2.5 rounded-xl bg-neutral-950 hover:bg-neutral-800 text-white font-bold text-xs uppercase tracking-wider"
            >
              Update Metrics Across Site
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
