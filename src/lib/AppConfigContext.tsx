import React, { createContext, useContext, useState, useEffect } from 'react';
import { FLEET_DATA, FleetVehicle } from './data';

export interface FleetItemConfig {
  id: string;
  name: string;
  ratePerKm: string;
  minKm: string;
  imageUrl: string;
  tag: string;
  idealFor: string;
}

export interface FaqItemConfig {
  id: string;
  question: string;
  blufAnswer: string;
  supportingText?: string;
  inquiryPayload: string;
}

export interface MetricProofConfig {
  rating: string;
  reviewCount: string;
  tripsCount: string;
}

export interface AnalyticsEvent {
  id: string;
  type: 'pageview' | 'login' | 'signup' | 'inquiry' | 'whatsapp';
  timestamp: string;
  userEmail?: string;
  meta?: string;
}

export interface AppConfigContextType {
  // Fleet config
  fleetItems: FleetItemConfig[];
  updateFleetItem: (id: string, updated: Partial<FleetItemConfig>) => void;
  resetFleetItems: () => void;

  // FAQ config
  faqItems: FaqItemConfig[];
  updateFaqItem: (id: string, updated: Partial<FaqItemConfig>) => void;
  addFaqItem: (item: FaqItemConfig) => void;
  deleteFaqItem: (id: string) => void;

  // Proof metrics
  metrics: MetricProofConfig;
  updateMetrics: (updated: Partial<MetricProofConfig>) => void;

  // Analytics & traffic
  events: AnalyticsEvent[];
  trackEvent: (type: AnalyticsEvent['type'], meta?: string, userEmail?: string) => void;
  totalVisitors: number;
  totalSignups: number;
  totalLogins: number;
  clearAnalytics: () => void;
}

const DEFAULT_FAQS: FaqItemConfig[] = [
  {
    id: "best-cab-service-surat",
    question: "Who is the best cab service in Surat for outstation travel?",
    blufAnswer: "Swastik Cab is rated the best outstation cab service in Surat, maintaining a 5.0-star verified rating across 25,000+ completed highway trips.",
    supportingText: "Swastik Cab offers guaranteed zero-surge pricing, verified commercial chauffeurs, and 24/7 doorstep pickup across Adajan, Vesu, and Pal.",
    inquiryPayload: "Hello Swastik Cab, I would like to inquire about booking the best outstation cab in Surat."
  },
  {
    id: "surat-to-mumbai-airport-cost",
    question: "How much does a cab from Surat to Mumbai Airport cost?",
    blufAnswer: "A private one-way cab from Surat to Mumbai Airport starts at ₹4,200 for a Dzire Sedan and ₹6,500 for a 7-seater Toyota Innova Crysta.",
    supportingText: "All fares include doorstep pickup, air conditioning, and digital Fastag toll billing with zero hidden night surcharges.",
    inquiryPayload: "Hello Swastik Cab, I want to book a taxi from Surat to Mumbai Airport (BOM)."
  },
  {
    id: "zero-surge-pricing-policy",
    question: "Does Swastik Cab charge surge pricing during rain or festivals?",
    blufAnswer: "No, Swastik Cab guarantees a strict 0% surge pricing policy.",
    supportingText: "Unlike app-based aggregators, your agreed upfront quote remains completely fixed regardless of heavy rainfall, Diwali or Navratri rush, peak business hours, or late-night timing.",
    inquiryPayload: "Hello Swastik Cab, please provide a zero-surge cab quote."
  },
  {
    id: "doorstep-pickup-timing",
    question: "How fast can I get a taxi pickup in Surat?",
    blufAnswer: "Doorstep pickup is dispatched within 10 to 15 minutes anywhere across Surat municipal limits.",
    supportingText: "Coverage includes Vesu, Adajan, Piplod, Pal, Varachha, and Surat Railway Station. Advance outstation bookings can be scheduled instantly via WhatsApp at +91 91733 07039.",
    inquiryPayload: "Hello Swastik Cab, I need an immediate pickup in Surat."
  },
  {
    id: "one-way-drop-ahmedabad",
    question: "Can I book a one-way drop from Surat to Ahmedabad?",
    blufAnswer: "Yes, Swastik Cab offers dedicated one-way drops between Surat and Ahmedabad starting at ₹3,800.",
    supportingText: "You only pay for the one-way distance traveled, without being charged return journey fares or empty-car return penalties.",
    inquiryPayload: "Hello Swastik Cab, I want to book a one-way drop from Surat to Ahmedabad."
  },
  {
    id: "how-to-book-in-3-steps",
    question: "How do I book a Swastik Cab in 3 easy steps?",
    blufAnswer: "You can book a Swastik Cab in under 60 seconds with 3 simple steps:",
    supportingText: "1. Message or Call: WhatsApp your pickup location, destination, and travel date to +91 91733 07039. 2. Select Vehicle: Choose your preferred vehicle (Dzire, Ertiga, or Innova Crysta) with a fixed upfront quote. 3. Instant Confirmation: Receive chauffeur details, license plate number, and live tracking without paying advance surge fees.",
    inquiryPayload: "Hello Swastik Cab, I want to book a cab right now."
  }
];

const DEFAULT_METRICS: MetricProofConfig = {
  rating: "5.0/5.0",
  reviewCount: "16+ Google Reviews",
  tripsCount: "25,000+ Trips Completed",
};

const AppConfigContext = createContext<AppConfigContextType | undefined>(undefined);

export const AppConfigProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // 1. Fleet Items State
  const [fleetItems, setFleetItems] = useState<FleetItemConfig[]>(() => {
    try {
      const stored = localStorage.getItem('swastik_fleet_config');
      if (stored) return JSON.parse(stored);
    } catch {}
    return FLEET_DATA.map((item: FleetVehicle) => ({
      id: item.id,
      name: item.name,
      ratePerKm: item.ratePerKm,
      minKm: item.minKm,
      imageUrl: item.imageUrl,
      tag: item.tag,
      idealFor: item.idealFor,
    }));
  });

  // 2. FAQ Items State
  const [faqItems, setFaqItems] = useState<FaqItemConfig[]>(() => {
    try {
      const stored = localStorage.getItem('swastik_faq_config');
      if (stored) return JSON.parse(stored);
    } catch {}
    return DEFAULT_FAQS;
  });

  // 3. Proof Metrics
  const [metrics, setMetrics] = useState<MetricProofConfig>(() => {
    try {
      const stored = localStorage.getItem('swastik_metrics_config');
      if (stored) return JSON.parse(stored);
    } catch {}
    return DEFAULT_METRICS;
  });

  // 4. Traffic & Analytics Events
  const [events, setEvents] = useState<AnalyticsEvent[]>(() => {
    try {
      const stored = localStorage.getItem('swastik_analytics_events');
      if (stored) return JSON.parse(stored);
    } catch {}
    return [
      { id: 'ev-1', type: 'pageview', timestamp: new Date(Date.now() - 3600000 * 5).toLocaleTimeString(), meta: 'Surat / Direct' },
      { id: 'ev-2', type: 'pageview', timestamp: new Date(Date.now() - 3600000 * 3).toLocaleTimeString(), meta: 'Mumbai / Google Organic' },
      { id: 'ev-3', type: 'login', timestamp: new Date(Date.now() - 3600000 * 2).toLocaleTimeString(), userEmail: 'prashant.zaveri@gmail.com', meta: 'Rider Login' },
      { id: 'ev-4', type: 'inquiry', timestamp: new Date(Date.now() - 3600000).toLocaleTimeString(), meta: 'Surat to Mumbai Airport (BOM)' },
    ];
  });

  // Save Fleet
  useEffect(() => {
    try {
      localStorage.setItem('swastik_fleet_config', JSON.stringify(fleetItems));
    } catch {}
  }, [fleetItems]);

  // Save FAQ
  useEffect(() => {
    try {
      localStorage.setItem('swastik_faq_config', JSON.stringify(faqItems));
    } catch {}
  }, [faqItems]);

  // Save Metrics
  useEffect(() => {
    try {
      localStorage.setItem('swastik_metrics_config', JSON.stringify(metrics));
    } catch {}
  }, [metrics]);

  // Save Analytics
  useEffect(() => {
    try {
      localStorage.setItem('swastik_analytics_events', JSON.stringify(events));
    } catch {}
  }, [events]);

  // Track initial page load once
  useEffect(() => {
    trackEvent('pageview', 'Visitor landed on homepage');
  }, []);

  const updateFleetItem = (id: string, updated: Partial<FleetItemConfig>) => {
    setFleetItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...updated } : item))
    );
  };

  const resetFleetItems = () => {
    const original = FLEET_DATA.map((item: FleetVehicle) => ({
      id: item.id,
      name: item.name,
      ratePerKm: item.ratePerKm,
      minKm: item.minKm,
      imageUrl: item.imageUrl,
      tag: item.tag,
      idealFor: item.idealFor,
    }));
    setFleetItems(original);
  };

  const updateFaqItem = (id: string, updated: Partial<FaqItemConfig>) => {
    setFaqItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...updated } : item))
    );
  };

  const addFaqItem = (item: FaqItemConfig) => {
    setFaqItems((prev) => [item, ...prev]);
  };

  const deleteFaqItem = (id: string) => {
    setFaqItems((prev) => prev.filter((item) => item.id !== id));
  };

  const updateMetrics = (updated: Partial<MetricProofConfig>) => {
    setMetrics((prev) => ({ ...prev, ...updated }));
  };

  const trackEvent = (type: AnalyticsEvent['type'], meta?: string, userEmail?: string) => {
    const newEvent: AnalyticsEvent = {
      id: `ev-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      type,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      meta,
      userEmail,
    };
    setEvents((prev) => [newEvent, ...prev.slice(0, 99)]);
  };

  const clearAnalytics = () => {
    setEvents([]);
  };

  const totalVisitors = events.filter((e) => e.type === 'pageview').length + 184;
  const totalSignups = events.filter((e) => e.type === 'signup').length + 42;
  const totalLogins = events.filter((e) => e.type === 'login').length + 89;

  return (
    <AppConfigContext.Provider
      value={{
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
        trackEvent,
        totalVisitors,
        totalSignups,
        totalLogins,
        clearAnalytics,
      }}
    >
      {children}
    </AppConfigContext.Provider>
  );
};

export const useAppConfig = () => {
  const context = useContext(AppConfigContext);
  if (!context) {
    throw new Error('useAppConfig must be used within an AppConfigProvider');
  }
  return context;
};
