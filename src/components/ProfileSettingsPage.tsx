import React, { useState, useEffect } from 'react';
import { useAuth } from '../lib/AuthContext';
import { UserIcon, PhoneIcon, MapPinIcon, CheckIcon, MailIcon, ShieldIcon, GoogleLogoSvg } from './BrandIcons';

interface ProfileSettingsPageProps {
  onBack: () => void;
  onOpenAuth: () => void;
}

export const ProfileSettingsPage: React.FC<ProfileSettingsPageProps> = ({ onBack, onOpenAuth }) => {
  const { user, isAuthenticated, logout, updateProfile } = useAuth();
  
  const [activeTab, setActiveTab] = useState<'profile' | 'settings'>('profile');

  // Form states
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [city, setCity] = useState(user?.city || 'Surat');
  const [address, setAddress] = useState(user?.address || '');
  const [gstNumber, setGstNumber] = useState(user?.gstNumber || '');
  const [companyName, setCompanyName] = useState(user?.companyName || '');

  // Settings states
  const [smsNotifications, setSmsNotifications] = useState(user?.smsNotifications ?? true);
  const [whatsappAlerts, setWhatsappAlerts] = useState(user?.whatsappAlerts ?? true);

  const [savedSuccess, setSavedSuccess] = useState(false);

  useEffect(() => {
    if (user) {
      setName(user.name || '');
      setEmail(user.email || '');
      setPhone(user.phone || '');
      setCity(user.city || 'Surat');
      setAddress(user.address || '');
      setGstNumber(user.gstNumber || '');
      setCompanyName(user.companyName || '');
      setSmsNotifications(user.smsNotifications ?? true);
      setWhatsappAlerts(user.whatsappAlerts ?? true);
    }
  }, [user]);

  if (!isAuthenticated || !user) {
    return (
      <div className="pt-32 pb-24 min-h-screen bg-slate-50 flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-white rounded-xl p-8 border border-slate-200 shadow-sm text-center space-y-4">
          <div className="w-12 h-12 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center mx-auto">
            <UserIcon className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-bold text-neutral-950">Rider Portal Login Required</h2>
          <p className="text-xs text-slate-600 leading-relaxed">
            Please sign in to view your profile, manage corporate GST billing settings, and access saved route preferences.
          </p>
          <div className="flex flex-col gap-2.5 pt-2">
            <button
              type="button"
              onClick={onOpenAuth}
              className="w-full flex items-center justify-center gap-2.5 py-2.5 px-4 rounded-lg bg-white hover:bg-slate-50 text-slate-800 font-bold text-xs border border-slate-300 shadow-2xs transition-all"
            >
              <GoogleLogoSvg className="w-4 h-4 shrink-0" />
              <span>Continue with Google</span>
            </button>
            <button
              type="button"
              onClick={onOpenAuth}
              className="w-full py-2.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-neutral-950 font-bold text-xs uppercase tracking-wider border border-amber-500 shadow-2xs transition-colors"
            >
              Sign In with Email OTP / Password
            </button>
            <button
              type="button"
              onClick={onBack}
              className="w-full py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs uppercase tracking-wider transition-colors"
            >
              Back to Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      name,
      email,
      phone,
      city,
      address,
      gstNumber,
      companyName,
      smsNotifications,
      whatsappAlerts,
    });
    setSavedSuccess(true);
    setTimeout(() => {
      onBack();
    }, 850);
  };

  return (
    <div className="pt-28 pb-20 bg-slate-50 min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Bar with Navigation */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-200">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-800 bg-amber-100 border border-amber-300 px-2 py-0.5 rounded">
                Verified Rider Dashboard
              </span>
              <span className="text-xs font-bold text-slate-500">• Swastik Cab</span>
            </div>
            <h1 className="text-2xl font-black text-neutral-950 mt-1">
              Account Profile & Settings
            </h1>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onBack}
              className="px-3.5 py-2 rounded-lg bg-white hover:bg-slate-100 text-neutral-950 font-bold text-xs uppercase tracking-wider border border-slate-200 transition-colors"
            >
              Back to Site
            </button>
            <button
              type="button"
              onClick={logout}
              className="px-3.5 py-2 rounded-lg bg-red-50 hover:bg-red-100 text-red-700 font-bold text-xs uppercase tracking-wider border border-red-200 transition-colors"
            >
              Sign Out
            </button>
          </div>
        </div>

        {/* Success Alert */}
        {savedSuccess && (
          <div className="mb-5 p-3.5 rounded-lg bg-emerald-50 border border-emerald-300 text-emerald-800 text-xs font-bold flex items-center justify-between gap-3 shadow-xs">
            <div className="flex items-center gap-2">
              <CheckIcon className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Profile updated successfully! Returning to home...</span>
            </div>
            <button
              type="button"
              onClick={onBack}
              className="text-[11px] underline text-emerald-900 font-bold hover:text-emerald-700"
            >
              Go Now ➔
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Left Column: Rider Overview Card */}
          <div className="lg:col-span-4 space-y-5">
            <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-2xs text-center">
              {user.avatarUrl ? (
                <img 
                  src={user.avatarUrl} 
                  alt={user.name} 
                  referrerPolicy="no-referrer"
                  className="w-16 h-16 rounded-full object-cover mx-auto mb-3 border-2 border-amber-400 shadow-sm"
                />
              ) : (
                <div className="w-16 h-16 rounded-full bg-neutral-950 text-amber-400 font-bold text-xl flex items-center justify-center mx-auto mb-3 border-2 border-amber-400">
                  {user.name.split(' ').map(n => n[0]).join('')}
                </div>
              )}
              <h2 className="font-bold text-base text-neutral-950">{user.name}</h2>
              <p className="text-xs text-slate-500">{user.email}</p>
              
              {user.authProvider === 'google' ? (
                <div className="inline-flex items-center gap-1.5 mt-2 text-[11px] font-semibold text-blue-800 bg-blue-50 border border-blue-200 px-2.5 py-0.5 rounded-full">
                  <GoogleLogoSvg className="w-3.5 h-3.5 shrink-0" />
                  <span>Google Account</span>
                </div>
              ) : user.authProvider === 'phone' ? (
                <div className="inline-flex items-center gap-1.5 mt-2 text-[11px] font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                  <PhoneIcon className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>Mobile OTP Verified</span>
                </div>
              ) : (
                <span className="inline-block mt-2 text-[11px] font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded">
                  Verified Passenger
                </span>
              )}

              <div className="mt-4 pt-4 border-t border-slate-100 text-left text-xs space-y-2">
                <div className="flex items-center gap-2 text-slate-600">
                  <PhoneIcon className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                  <span className={user.phone ? 'text-slate-700' : 'text-slate-400 italic'}>
                    {user.phone || 'Add contact number below'}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-slate-600">
                  <MapPinIcon className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                  <span className="truncate">{user.city}, Gujarat</span>
                </div>
                {user.companyName && (
                  <div className="flex items-center gap-2 text-slate-600">
                    <MailIcon className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                    <span className="truncate">{user.companyName}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Saved Fast Routes Card */}
            <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-2xs">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-2.5">
                Saved Preferred Corridors
              </span>
              <div className="space-y-1.5">
                {user.savedRoutes.map((route) => (
                  <div key={route} className="p-2 rounded bg-slate-50 border border-slate-100 text-xs text-neutral-900 flex items-center justify-between">
                    <span>{route}</span>
                    <span className="text-[10px] text-amber-800 font-bold font-mono">Fixed</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Editable Profile & Settings Forms */}
          <div className="lg:col-span-8 bg-white rounded-xl p-6 border border-slate-200 shadow-2xs">
            
            {/* Tabs Trigger Bar */}
            <div className="flex items-center gap-2 pb-4 mb-5 border-b border-slate-100">
              <button
                type="button"
                onClick={() => setActiveTab('profile')}
                className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors ${
                  activeTab === 'profile'
                    ? 'bg-neutral-950 text-white'
                    : 'bg-slate-100 text-slate-600 hover:text-neutral-950 hover:bg-slate-200'
                }`}
              >
                Personal & Corporate Profile
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('settings')}
                className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors ${
                  activeTab === 'settings'
                    ? 'bg-neutral-950 text-white'
                    : 'bg-slate-100 text-slate-600 hover:text-neutral-950 hover:bg-slate-200'
                }`}
              >
                Dispatch & Alert Settings
              </button>
            </div>

            <form onSubmit={handleProfileSave} className="space-y-4">
              
              {/* TAB 1: PROFILE DETAILS */}
              {activeTab === 'profile' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-800 mb-1" htmlFor="prof-name">
                        Full Name
                      </label>
                      <input
                        id="prof-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full p-2.5 rounded-lg border border-slate-300 text-xs sm:text-sm text-neutral-900 bg-white focus:outline-none focus:ring-1 focus:ring-amber-300"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-800 mb-1" htmlFor="prof-phone">
                        Contact Number
                      </label>
                      <input
                        id="prof-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full p-2.5 rounded-lg border border-slate-300 text-xs sm:text-sm text-neutral-900 bg-white focus:outline-none focus:ring-1 focus:ring-amber-300"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-800 mb-1" htmlFor="prof-email">
                        Email Address
                      </label>
                      <input
                        id="prof-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full p-2.5 rounded-lg border border-slate-300 text-xs sm:text-sm text-neutral-900 bg-white focus:outline-none focus:ring-1 focus:ring-amber-300"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-800 mb-1" htmlFor="prof-city">
                        City
                      </label>
                      <input
                        id="prof-city"
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="w-full p-2.5 rounded-lg border border-slate-300 text-xs sm:text-sm text-neutral-900 bg-white focus:outline-none focus:ring-1 focus:ring-amber-300"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-800 mb-1" htmlFor="prof-address">
                      Default Pickup Address in Surat
                    </label>
                    <textarea
                      id="prof-address"
                      rows={2}
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="w-full p-2.5 rounded-lg border border-slate-300 text-xs sm:text-sm text-neutral-900 bg-white focus:outline-none focus:ring-1 focus:ring-amber-300"
                    />
                  </div>

                  {/* Corporate GST Section */}
                  <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 space-y-3">
                    <span className="text-xs font-bold text-neutral-950 uppercase tracking-wider block">
                      Corporate GST Billing Details
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-bold text-slate-700 mb-1" htmlFor="corp-company">
                          Company Legal Name
                        </label>
                        <input
                          id="corp-company"
                          type="text"
                          value={companyName}
                          onChange={(e) => setCompanyName(e.target.value)}
                          placeholder="Zaveri Gems & Exports"
                          className="w-full p-2 rounded border border-slate-300 text-xs text-neutral-900 bg-white focus:outline-none focus:ring-1 focus:ring-amber-300"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-slate-700 mb-1" htmlFor="corp-gst">
                          GSTIN Number
                        </label>
                        <input
                          id="corp-gst"
                          type="text"
                          value={gstNumber}
                          onChange={(e) => setGstNumber(e.target.value)}
                          placeholder="24AAECZ1234F1Z5"
                          className="w-full p-2 rounded border border-slate-300 text-xs text-neutral-900 bg-white focus:outline-none focus:ring-1 focus:ring-amber-300 font-mono"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 2: SETTINGS DETAILS */}
              {activeTab === 'settings' && (
                <div className="space-y-4">
                  <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 space-y-3">
                    <span className="text-xs font-bold text-neutral-950 uppercase tracking-wider block">
                      Notifications & Dispatch Updates
                    </span>

                    <div className="flex items-center justify-between py-2 border-b border-slate-200">
                      <div>
                        <span className="font-bold text-xs text-neutral-950 block">WhatsApp Trip Confirmation</span>
                        <span className="text-[11px] text-slate-500">Receive chauffeur contact & vehicle number directly on WhatsApp.</span>
                      </div>
                      <input
                        type="checkbox"
                        checked={whatsappAlerts}
                        onChange={(e) => setWhatsappAlerts(e.target.checked)}
                        className="toggle toggle-warning"
                      />
                    </div>

                    <div className="flex items-center justify-between py-2">
                      <div>
                        <span className="font-bold text-xs text-neutral-950 block">SMS Invoice & Toll Alerts</span>
                        <span className="text-[11px] text-slate-500">Receive Fastag toll deduction receipts via SMS.</span>
                      </div>
                      <input
                        type="checkbox"
                        checked={smsNotifications}
                        onChange={(e) => setSmsNotifications(e.target.checked)}
                        className="toggle toggle-warning"
                      />
                    </div>
                  </div>

                  <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 space-y-2">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-neutral-950 uppercase tracking-wider">
                      <ShieldIcon className="w-3.5 h-3.5 text-amber-700" />
                      <span>Security & Privacy Preferences</span>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Your profile and trip itineraries are securely stored in your browser's private local storage. No advertising identifiers or tracking pixels are ever shared.
                    </p>
                  </div>
                </div>
              )}

              {/* Save Button */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={onBack}
                  className="px-4 py-2.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs uppercase tracking-wider transition-colors"
                >
                  Back to Site
                </button>
                <button
                  type="submit"
                  disabled={savedSuccess}
                  className="px-5 py-2.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-neutral-950 font-bold text-xs uppercase tracking-wider border border-amber-500 shadow-2xs transition-colors disabled:opacity-75"
                >
                  {savedSuccess ? 'Saved! Redirecting...' : 'Save Changes'}
                </button>
              </div>

            </form>

          </div>

        </div>

      </div>
    </div>
  );
};
