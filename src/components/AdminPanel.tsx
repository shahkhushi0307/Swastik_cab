import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppConfig, FleetItemConfig } from '../lib/AppConfigContext';
import { 
  SwastikBrandLogo, 
  HomeIcon as Home, 
  CheckIcon, 
  LockIcon,
  CloseIcon,
  CheckIcon as CheckCircle,
  WhatsAppIcon,
  ArrowRightIcon
} from './BrandIcons';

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
    events,
    totalVisitors,
    totalSignups,
    totalLogins,
    clearAnalytics
  } = useAppConfig();

  // Admin Security Pin
  const [isAdminUnlocked, setIsAdminUnlocked] = useState<boolean>(() => {
    return sessionStorage.getItem('swastik_admin_unlocked') === 'true';
  });
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState('');

  const [activeTab, setActiveTab] = useState<'overview' | 'fleet' | 'faqs' | 'metrics'>('overview');
  const [saveToast, setSaveToast] = useState<string | null>(null);

  // New FAQ Form State
  const [newQuestion, setNewQuestion] = useState('');
  const [newBlufAnswer, setNewBlufAnswer] = useState('');
  const [newSupporting, setNewSupporting] = useState('');
  const [showAddFaqModal, setShowAddFaqModal] = useState(false);

  // Filter & Search states
  const [carSearch, setCarSearch] = useState('');

  // 2-STEP CONFIRMATION MODAL STATE FOR CAR IMAGE & DETAILS
  const [pendingVehicle, setPendingVehicle] = useState<FleetItemConfig | null>(null);
  const [previewStep, setPreviewStep] = useState<'idle' | 'step1_preview' | 'step2_confirmed'>('idle');

  // File input ref for camera/gallery upload
  const fileInputRefs = useRef<Record<string, HTMLInputElement | null>>({});

  const showNotification = (msg: string) => {
    setSaveToast(msg);
    setTimeout(() => setSaveToast(null), 3000);
  };

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput.trim() === 'admin' || pinInput.trim() === '91733' || pinInput.trim() === '1234') {
      setIsAdminUnlocked(true);
      sessionStorage.setItem('swastik_admin_unlocked', 'true');
      setPinError('');
    } else {
      setPinError('Invalid passcode. Hint: Use "admin" or "1234" to enter.');
    }
  };

  const handleLockOut = () => {
    setIsAdminUnlocked(false);
    sessionStorage.removeItem('swastik_admin_unlocked');
  };

  // Direct Phone/Device Photo Upload (Base64 conversion with auto-compression)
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
        // Compress canvas to ensure snappy rendering & avoid huge local storage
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
            // Trigger 2-Step Confirmation Flow directly with new uploaded photo!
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

  // 1. PIN LOCK SCREEN
  if (!isAdminUnlocked) {
    return (
      <div className="pt-28 pb-20 min-h-screen bg-[#F7F5EE] flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full bg-white rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-xl space-y-6 text-center"
        >
          <div className="w-16 h-16 rounded-2xl bg-neutral-950 text-amber-400 mx-auto flex items-center justify-center shadow-md">
            <LockIcon className="w-8 h-8" />
          </div>

          <div>
            <h1 className="text-2xl font-black text-neutral-950 tracking-tight">Swastik Operations Portal</h1>
            <p className="text-xs text-slate-500 mt-1">
              Authorized admin access for rates, fleet photography, and dispatch analytics.
            </p>
          </div>

          <form onSubmit={handleUnlock} className="space-y-4 text-left">
            <div>
              <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block mb-1.5">
                Enter Master Passcode
              </label>
              <input
                type="password"
                value={pinInput}
                onChange={(e) => setPinInput(e.target.value)}
                placeholder="Enter 'admin' or '1234'"
                className="w-full px-4 py-3 text-sm rounded-xl border border-slate-300 focus:outline-none focus:border-amber-400 bg-slate-50 focus:bg-white text-center font-mono font-bold tracking-widest"
                autoFocus
                required
              />
            </div>

            {pinError && (
              <p className="text-xs text-rose-600 font-semibold text-center">{pinError}</p>
            )}

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-neutral-950 hover:bg-neutral-800 text-white font-bold text-xs uppercase tracking-wider transition-colors shadow-sm"
            >
              Unlock Admin Console
            </button>
          </form>

          <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
            <button
              type="button"
              onClick={onGoHome}
              className="text-slate-500 hover:text-neutral-950 font-bold"
            >
              ← Back to Homepage
            </button>
            <span className="text-[11px] text-slate-400">Passcode: admin</span>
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

        {/* 2-STEP CONFIRMATION MODAL (Step 1: Preview -> Step 2: Live Publish) */}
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

                {/* EXACT LIVE CARD PREVIEW (Simulating the Showroom card) */}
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

                {/* Confirm / Action Bar */}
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
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-black text-neutral-950 tracking-tight">
                  Swastik Cab Operations Console
                </h1>
                <span className="bg-emerald-100 text-emerald-800 text-[10px] font-black uppercase px-2 py-0.5 rounded-full border border-emerald-300">
                  Live Sync
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                Surat Fleet & Tariff Management • Private URL: <code className="bg-slate-100 px-1 py-0.5 rounded text-neutral-900 font-bold">#admin</code>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleLockOut}
              className="px-3.5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs uppercase tracking-wider transition-colors border border-slate-300"
            >
              Lock Console
            </button>
            <button
              type="button"
              onClick={onGoHome}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-neutral-950 hover:bg-neutral-800 text-white font-bold text-xs uppercase tracking-wider transition-colors shadow-sm"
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

        {/* TAB 1: OVERVIEW & TRAFFIC */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* Stat Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-2xs">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block">Total Website Visitors</span>
                <span className="text-3xl font-black font-mono text-neutral-950 block mt-2">{totalVisitors.toLocaleString()}</span>
                <span className="text-[11px] text-emerald-700 font-bold mt-1 inline-block">↑ Live active tracking</span>
              </div>

              <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-2xs">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block">User Logins</span>
                <span className="text-3xl font-black font-mono text-neutral-950 block mt-2">{totalLogins.toLocaleString()}</span>
                <span className="text-[11px] text-amber-700 font-bold mt-1 inline-block">Verified rider sessions</span>
              </div>

              <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-2xs">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block">Rider Signups</span>
                <span className="text-3xl font-black font-mono text-neutral-950 block mt-2">{totalSignups.toLocaleString()}</span>
                <span className="text-[11px] text-emerald-700 font-bold mt-1 inline-block">New accounts created</span>
              </div>

              <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-2xs">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block">Google Rating</span>
                <span className="text-3xl font-black font-mono text-amber-500 block mt-2">5.0 ★</span>
                <span className="text-[11px] text-slate-500 font-bold mt-1 inline-block">16 Verified Reviews</span>
              </div>
            </div>

            {/* Live Event Stream */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-2xs space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-black text-neutral-950">Live Traffic & Auth Log</h3>
                  <p className="text-xs text-slate-500">Real-time visitor visits, logins, signups, and route inquiries.</p>
                </div>
                <button
                  type="button"
                  onClick={clearAnalytics}
                  className="text-xs text-slate-400 hover:text-rose-600 underline"
                >
                  Clear logs
                </button>
              </div>

              <div className="divide-y divide-slate-100 max-h-80 overflow-y-auto">
                {events.length === 0 ? (
                  <p className="text-xs text-slate-400 py-4">No events logged yet.</p>
                ) : (
                  events.map((ev) => (
                    <div key={ev.id} className="py-3 flex items-center justify-between text-xs">
                      <div className="flex items-center gap-3">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-extrabold uppercase ${
                          ev.type === 'login' ? 'bg-amber-100 text-amber-900' :
                          ev.type === 'signup' ? 'bg-emerald-100 text-emerald-900' :
                          ev.type === 'inquiry' ? 'bg-purple-100 text-purple-900' :
                          'bg-slate-100 text-slate-700'
                        }`}>
                          {ev.type}
                        </span>
                        <span className="font-medium text-slate-800">{ev.meta || ev.userEmail || 'Active session'}</span>
                      </div>
                      <span className="text-slate-400 font-mono text-[11px]">{ev.timestamp}</span>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: FLEET PRICING & CAR IMAGES */}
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

        {/* TAB 3: MANAGE FAQS */}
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

        {/* TAB 4: TRUST NUMBERS & METRICS */}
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
