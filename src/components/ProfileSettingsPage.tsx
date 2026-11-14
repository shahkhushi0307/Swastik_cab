import React, { useState } from 'react';
import { User, Phone, MapPin, Building, Shield, Bell, CheckCircle, Save, LogOut, FileText } from 'lucide-react';
import { useAuth } from '../lib/AuthContext';
import { Card3D } from './Card3D';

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

  if (!isAuthenticated || !user) {
    return (
      <div className="pt-32 pb-24 min-h-screen bg-slate-50 flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-white rounded-3xl p-8 border border-slate-200 shadow-xl text-center space-y-5">
          <div className="w-16 h-16 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center mx-auto">
            <User className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-black text-neutral-950">Rider Portal Login Required</h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Please sign in to view your profile, manage corporate GST billing settings, and access saved route preferences.
          </p>
          <div className="flex flex-col gap-2.5 pt-2">
            <button
              type="button"
              onClick={onOpenAuth}
              className="w-full py-3.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-neutral-950 font-black text-xs uppercase tracking-wider border border-amber-500 shadow-sm transition-all"
            >
              Sign In / Register
            </button>
            <button
              type="button"
              onClick={onBack}
              className="w-full py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs uppercase tracking-wider transition-colors"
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
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <div className="pt-28 pb-20 bg-slate-50 min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Bar with Navigation */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pb-6 border-b border-slate-200">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-700 bg-amber-100 px-3 py-1 rounded-md">
                Verified Rider Dashboard
              </span>
              <span className="text-xs font-bold text-slate-500">• Swastik Cab</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-neutral-950 mt-2">
              Account Profile & Mobility Settings
            </h1>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onBack}
              className="px-4 py-2.5 rounded-xl bg-white hover:bg-slate-100 text-neutral-950 font-bold text-xs uppercase tracking-wider border border-slate-200 shadow-2xs transition-colors"
            >
              ← Back to Site
            </button>
            <button
              type="button"
              onClick={logout}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-red-50 hover:bg-red-100 text-red-700 font-bold text-xs uppercase tracking-wider border border-red-200 transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {/* Success Alert */}
        {savedSuccess && (
          <div className="mb-6 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs sm:text-sm flex items-center gap-2 font-bold animate-fadeIn">
            <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>Profile and settings saved successfully to local storage!</span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Rider Overview Card */}
          <div className="lg:col-span-4 space-y-6">
            <Card3D depth={10} glowColor="rgba(250, 204, 21, 0.2)">
              <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm text-center">
                <div className="w-20 h-20 rounded-full bg-neutral-950 text-amber-400 font-black text-2xl flex items-center justify-center mx-auto mb-4 border-4 border-amber-300 shadow-md">
                  {user.name.split(' ').map(n => n[0]).join('')}
                </div>
                <h2 className="font-black text-lg text-neutral-950">{user.name}</h2>
                <p className="text-xs text-slate-500">{user.email}</p>
                <span className="inline-block mt-2 text-[11px] font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                  ✓ Verified Passenger
                </span>

                <div className="mt-6 pt-5 border-t border-slate-100 text-left text-xs space-y-2.5">
                  <div className="flex items-center gap-2 text-slate-600">
                    <Phone className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                    <span>{user.phone}</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-600">
                    <MapPin className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                    <span className="truncate">{user.city}, Gujarat</span>
                  </div>
                  {user.companyName && (
                    <div className="flex items-center gap-2 text-slate-600">
                      <Building className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                      <span className="truncate">{user.companyName}</span>
                    </div>
                  )}
                </div>
              </div>
            </Card3D>

            {/* Saved Fast Routes Card */}
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-3">
                Saved Preferred Corridors
              </span>
              <div className="space-y-2">
                {user.savedRoutes.map((route) => (
                  <div key={route} className="p-2.5 rounded-xl bg-slate-50 border border-slate-100 text-xs font-semibold text-neutral-900 flex items-center justify-between">
                    <span>{route}</span>
                    <span className="text-[10px] text-amber-700 font-bold font-mono">Fixed</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Editable Profile & Settings Forms */}
          <div className="lg:col-span-8 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm">
            
            {/* Tabs Trigger Bar */}
            <div className="flex items-center gap-3 pb-6 mb-6 border-b border-slate-100">
              <button
                type="button"
                onClick={() => setActiveTab('profile')}
                className={`px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${
                  activeTab === 'profile'
                    ? 'bg-neutral-950 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-600 hover:text-neutral-950 hover:bg-slate-200'
                }`}
              >
                Personal & Corporate Profile
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('settings')}
                className={`px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${
                  activeTab === 'settings'
                    ? 'bg-neutral-950 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-600 hover:text-neutral-950 hover:bg-slate-200'
                }`}
              >
                Dispatch & Alert Settings
              </button>
            </div>

            <form onSubmit={handleProfileSave} className="space-y-6">
              
              {/* TAB 1: PROFILE DETAILS */}
              {activeTab === 'profile' && (
                <div className="space-y-5">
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
                        className="w-full p-3 rounded-xl border border-slate-300 text-sm text-neutral-900 bg-white focus:outline-none focus:ring-2 focus:ring-amber-200"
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
                        className="w-full p-3 rounded-xl border border-slate-300 text-sm text-neutral-900 bg-white focus:outline-none focus:ring-2 focus:ring-amber-200"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-800 mb-1" htmlFor="prof-email">
                        Email Address (For Tax Invoices)
                      </label>
                      <input
                        id="prof-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full p-3 rounded-xl border border-slate-300 text-sm text-neutral-900 bg-white focus:outline-none focus:ring-2 focus:ring-amber-200"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-800 mb-1" htmlFor="prof-city">
                        Primary City
                      </label>
                      <input
                        id="prof-city"
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="w-full p-3 rounded-xl border border-slate-300 text-sm text-neutral-900 bg-white focus:outline-none focus:ring-2 focus:ring-amber-200"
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
                      className="w-full p-3 rounded-xl border border-slate-300 text-sm text-neutral-900 bg-white focus:outline-none focus:ring-2 focus:ring-amber-200"
                    />
                  </div>

                  {/* Corporate GST Section */}
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
                    <span className="text-xs font-bold text-neutral-950 flex items-center gap-1.5 uppercase tracking-wider">
                      <FileText className="w-4 h-4 text-amber-600" /> Corporate GST Billing Details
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
                          placeholder="e.g. Zaveri Gems & Exports"
                          className="w-full p-2.5 rounded-xl border border-slate-300 text-xs text-neutral-900 bg-white focus:outline-none focus:ring-2 focus:ring-amber-200"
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
                          placeholder="e.g. 24AAECZ1234F1Z5"
                          className="w-full p-2.5 rounded-xl border border-slate-300 text-xs text-neutral-900 bg-white focus:outline-none focus:ring-2 focus:ring-amber-200 font-mono"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 2: SETTINGS DETAILS */}
              {activeTab === 'settings' && (
                <div className="space-y-5">
                  <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
                    <span className="text-xs font-bold text-neutral-950 flex items-center gap-1.5 uppercase tracking-wider">
                      <Bell className="w-4 h-4 text-amber-600" /> Notifications & Dispatch Updates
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

                  <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                    <span className="text-xs font-bold text-neutral-950 flex items-center gap-1.5 uppercase tracking-wider">
                      <Shield className="w-4 h-4 text-amber-600" /> Security & Privacy Preferences
                    </span>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Your profile and trip itineraries are securely stored in your browser's private local storage. No advertising identifiers or tracking pixels are ever shared.
                    </p>
                  </div>
                </div>
              )}

              {/* Save Button */}
              <div className="pt-4 border-t border-slate-100 flex items-center justify-end">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-neutral-950 font-black text-xs uppercase tracking-wider border border-amber-500 shadow-sm transition-all"
                >
                  <Save className="w-4 h-4" />
                  <span>Save Changes</span>
                </button>
              </div>

            </form>

          </div>

        </div>

      </div>
    </div>
  );
};
