export const SWASTIK_INFO = {
  name: "Swastik Cab",
  legalName: "Swastik Cab Taxi Service",
  tagline: "Surat's Premier Chauffeur & Outstation Mobility",
  phone: "+91 91733 07039",
  phoneRaw: "+919173307039",
  email: "support@swastikcab.com",
  whatsappUrl: "https://wa.me/919173307039?text=Hello%20Swastik%20Cab%2C%20I%20would%20like%20to%20inquire%20about%20your%20cab%20services.",
  address: "Maa Anandi Township, Royal Star Township, Maa Krupa Society, Deladva Gam, Surat, Gujarat 394210",
  googleMapsShareUrl: "https://share.google/NZ37qkdeiIkD5dtkm",
  googleReviewUrl: "https://g.page/r/CdSApao1kW2yEAE/review",
  googleMapsEmbedQuery: "Maa+Anandi+Township+Royal+Star+Township+Maa+Krupa+Society+Deladva+Gam+Surat+Gujarat+394210",
  domain: "https://swastik-cab.vercel.app",
  features: [
    "Commercial Tourist Permit Fleet",
    "Police Verified Full-Time Drivers",
    "Direct Digital Fastag Billing",
    "24/7 Human Dispatch Desk"
  ]
};

export interface FleetVehicle {
  id: string;
  name: string;
  category: "Sedan" | "SUV" | "Luxury";
  tag: string;
  seats: string;
  bags: string;
  ac: string;
  ratePerKm: string;
  minKm: string;
  features: string[];
  idealFor: string;
  imageUrl: string;
  inquiryMsg: string;
}

export const FLEET_DATA: FleetVehicle[] = [
  {
    id: "dzire-etios",
    name: "Maruti Dzire / Toyota Etios",
    category: "Sedan",
    tag: "Economy Comfort",
    seats: "4 Passengers",
    bags: "2 Medium + 1 Small",
    ac: "Dual Zone AC",
    ratePerKm: "₹11 / KM",
    minKm: "300 KM / Day",
    features: [
      "Ergonomic Pushback Seats",
      "Clean Fabric Upholstery",
      "USB Phone Fast Charger",
      "DA allowance & Tolls not included"
    ],
    idealFor: "Solo travelers, couples, or small family airport runs to Mumbai / Ahmedabad.",
    imageUrl: "/assets/dzire.jpg",
    inquiryMsg: "Hello Swastik Cab, I want to inquire about booking Sedan (Dzire / Etios) at ₹11/km (300 km min)."
  },
  {
    id: "ertiga",
    name: "Maruti Suzuki Ertiga Smart Hybrid",
    category: "SUV",
    tag: "Family 7 Seater",
    seats: "7 Passengers",
    bags: "3 Large + 2 Small",
    ac: "Rear Roof AC Vents",
    ratePerKm: "₹15 / KM",
    minKm: "300 KM / Day",
    features: [
      "3-Row Independent AC Vents",
      "Spacious Legroom",
      "Foldable Luggage Space",
      "DA allowance & Tolls not included"
    ],
    idealFor: "Family trips to Statue of Unity, Saputara hill station, and Shirdi pilgrimages.",
    imageUrl: "/assets/ertiga.jpg",
    inquiryMsg: "Hello Swastik Cab, I want to inquire about booking 7-Seater Family SUV (Ertiga) at ₹15/km (300 km min)."
  },
  {
    id: "kia-carens",
    name: "Kia Carens Premium (7 Seater)",
    category: "SUV",
    tag: "Premium 7 Seater",
    seats: "7 Passengers",
    bags: "4 Medium Bags",
    ac: "Multi-Zone Automatic AC",
    ratePerKm: "₹16 / KM",
    minKm: "300 KM / Day",
    features: [
      "One-Touch Electric Tumble 2nd Row",
      "Rear Dedicated AC Diffuser Vents",
      "Superior Cabin Soundproofing",
      "DA allowance & Tolls not included"
    ],
    idealFor: "Modern family tours, long highway comfort, and executive group transit across Gujarat.",
    imageUrl: "/assets/carens.jpg",
    inquiryMsg: "Hello Swastik Cab, I want to inquire about booking Kia Carens (7 Seater) at ₹16/km (300 km min)."
  },
  {
    id: "innova-crysta",
    name: "Toyota Innova Crysta / HyCross",
    category: "Luxury",
    tag: "Executive Standard",
    seats: "7/8 Passengers",
    bags: "4 Large Suitcases",
    ac: "Climate Controlled AC",
    ratePerKm: "₹19 / KM",
    minKm: "250 KM / Day",
    features: [
      "Plush Captain Leather Chairs",
      "Whisper Quiet Cabin",
      "Ample Airport Luggage Boot",
      "DA allowance & Tolls not included"
    ],
    idealFor: "Corporate delegations, VIP Mumbai airport transfers, and long distance tours.",
    imageUrl: "/assets/innova.jpg",
    inquiryMsg: "Hello Swastik Cab, I want to inquire about booking Toyota Innova Crysta at ₹19/km (250 km min)."
  }
];

export interface OutstationRoute {
  id: string;
  type: "outstation" | "local_surat";
  from: string;
  to: string;
  distance: string;
  duration: string;
  oneWayRate: string;
  roundTripRate: string;
  highlights: string[];
  recommendedVehicle: string;
}

export const OUTSTATION_ROUTES: OutstationRoute[] = [
  // Outstation Corridors
  {
    id: "surat-mumbai",
    type: "outstation",
    from: "Surat",
    to: "Mumbai Airport (BOM T1/T2)",
    distance: "285 KM",
    duration: "5h 15m",
    oneWayRate: "₹4,200",
    roundTripRate: "₹6,800",
    highlights: ["Direct Terminal Drop-Off", "Flight Timing Coordination", "NH-48 Smooth Transit"],
    recommendedVehicle: "Innova Crysta / Carens / Sedan"
  },
  {
    id: "surat-ahmedabad",
    type: "outstation",
    from: "Surat",
    to: "Ahmedabad Airport / City",
    distance: "265 KM",
    duration: "4h 30m",
    oneWayRate: "₹3,600",
    roundTripRate: "₹5,900",
    highlights: ["NE-1 Expressway Run", "Fastag Toll Record Provided", "Doorstep Pickup Across Surat"],
    recommendedVehicle: "Kia Carens / Ertiga / Dzire"
  },
  {
    id: "surat-statue-of-unity",
    type: "outstation",
    from: "Surat",
    to: "Statue of Unity (Kevadia)",
    distance: "155 KM",
    duration: "3h 10m",
    oneWayRate: "₹2,600",
    roundTripRate: "₹4,200",
    highlights: ["Same-Day Return or Overnight", "Driver Stays with Vehicle", "Direct Parking Access"],
    recommendedVehicle: "Ertiga / Kia Carens / Innova"
  },
  {
    id: "surat-vadodara",
    type: "outstation",
    from: "Surat",
    to: "Vadodara City / Alkapuri",
    distance: "150 KM",
    duration: "2h 45m",
    oneWayRate: "₹2,200",
    roundTripRate: "₹3,600",
    highlights: ["Golden Corridor Highway Transit", "Fixed Transparent Fare", "Immediate Dispatch Available"],
    recommendedVehicle: "Maruti Dzire"
  },
  {
    id: "surat-saputara",
    type: "outstation",
    from: "Surat",
    to: "Saputara Hill Station",
    distance: "160 KM",
    duration: "3h 45m",
    oneWayRate: "₹2,800",
    roundTripRate: "₹4,500",
    highlights: ["Experienced Hill Ghat Drivers", "Local Sightseeing Included", "Weather-Inspected Vehicles"],
    recommendedVehicle: "Kia Carens / Ertiga"
  },
  {
    id: "surat-vapi-daman",
    type: "outstation",
    from: "Surat",
    to: "Vapi / Daman Coast",
    distance: "125 KM",
    duration: "2h 30m",
    oneWayRate: "₹2,100",
    roundTripRate: "₹3,400",
    highlights: ["GIDC Industrial & Beach Travel", "Clean Corporate Invoicing", "Same-Day Return Friendly"],
    recommendedVehicle: "Maruti Dzire / Etios"
  },

  // Surat Local Intra-City Fixed Runs (Surat me locally)
  {
    id: "surat-airport-local",
    type: "local_surat",
    from: "Anywhere in Surat (Adajan / Vesu / Deladva)",
    to: "Surat Airport (STV - Magdalla)",
    distance: "15 - 25 KM",
    duration: "30 - 45 min",
    oneWayRate: "₹750",
    roundTripRate: "₹1,300",
    highlights: ["Doorstep Luggage Assist", "On-Time Flight Departure", "AC Clean Sedan / SUV"],
    recommendedVehicle: "Maruti Dzire / Ertiga"
  },
  {
    id: "surat-diamond-bourse",
    type: "local_surat",
    from: "Surat Railway Station / Adajan",
    to: "Surat Diamond Bourse (SDB Khajod)",
    distance: "20 - 28 KM",
    duration: "35 - 50 min",
    oneWayRate: "₹850",
    roundTripRate: "₹1,500",
    highlights: ["Corporate Client Transfers", "Full Day Standing Option", "Punctual Executive Chauffeur"],
    recommendedVehicle: "Innova Crysta / Carens / Sedan"
  },
  {
    id: "surat-hazira-gidc",
    type: "local_surat",
    from: "Surat City / Dindoli / Ring Road",
    to: "Hazira Industrial Belt / Port (L&T, Reliance)",
    distance: "32 - 40 KM",
    duration: "45 - 60 min",
    oneWayRate: "₹1,100",
    roundTripRate: "₹1,950",
    highlights: ["Industrial Gate Entry Permitted", "Safety Helmet / Shoes Compliant", "Fixed Flat Fare"],
    recommendedVehicle: "Maruti Ertiga / Carens"
  },
  {
    id: "surat-dumas-beach",
    type: "local_surat",
    from: "Surat City / Deladva / Varachha",
    to: "Dumas Beach & Sultanabad",
    distance: "22 - 30 KM",
    duration: "40 - 55 min",
    oneWayRate: "₹800",
    roundTripRate: "₹1,400",
    highlights: ["Family Leisure Outing", "Chauffeur Waits at Beach", "Bhajiya Spot Sightseeing"],
    recommendedVehicle: "Ertiga / Kia Carens (7 Seater)"
  },
  {
    id: "surat-station-drop",
    type: "local_surat",
    from: "Vesu / Pal / Adajan / Dindoli",
    to: "Surat Main Railway Station",
    distance: "10 - 18 KM",
    duration: "25 - 40 min",
    oneWayRate: "₹650",
    roundTripRate: "₹1,150",
    highlights: ["Heavy Baggage Assistance", "Platform Entry Coordination", "Midnight Train Drop/Pickup"],
    recommendedVehicle: "Maruti Dzire"
  },
  {
    id: "surat-sachin-gidc",
    type: "local_surat",
    from: "Deladva / Royal Star / City",
    to: "Sachin GIDC / Textile Park",
    distance: "18 - 25 KM",
    duration: "30 - 45 min",
    oneWayRate: "₹750",
    roundTripRate: "₹1,350",
    highlights: ["Textile Market & Plant Visits", "Zero Traffic Delay Routing", "Same-Day Return Friendly"],
    recommendedVehicle: "Maruti Dzire / Etios"
  }
];

export const LOCAL_PACKAGES = [
  {
    package: "4 Hours / 40 KM",
    badge: "City Meetings / Shopping",
    sedan: "₹1,200",
    suv: "₹1,600",
    carens: "₹1,800",
    crysta: "₹2,200",
    extraKm: "₹11/km",
    extraHr: "₹120/hr",
    description: "Ideal for hospital visits, diamond market meetings, or city textile shopping."
  },
  {
    package: "8 Hours / 80 KM",
    badge: "Full Day City Travel",
    sedan: "₹2,100",
    suv: "₹2,800",
    carens: "₹3,100",
    crysta: "₹3,800",
    extraKm: "₹11/km",
    extraHr: "₹120/hr",
    description: "Designed for multi-stop family engagements, Dumas visits, and business trade appointments."
  },
  {
    package: "12 Hours / 120 KM",
    badge: "Extended Industrial Transit",
    sedan: "₹2,900",
    suv: "₹3,900",
    carens: "₹4,300",
    crysta: "₹5,200",
    extraKm: "₹11/km",
    extraHr: "₹120/hr",
    description: "Covers Hazira Port, Sachin GIDC, Kim, and Ankleshwar in complete air-conditioned comfort."
  }
];

export const GOOGLE_REVIEWS = [
  {
    id: "rev-1",
    author: "Bhavin Patel",
    location: "Surat, Gujarat",
    date: "3 weeks ago",
    rating: 5,
    text: "Swastik cab Taxi Service Surat provides excellent service. Clean cars, polite drivers, and a comfortable journey. Highly recommended!",
    routeTaken: "Surat City & Airport"
  },
  {
    id: "rev-2",
    author: "Akshay Ghode",
    location: "Surat, Gujarat",
    date: "3 weeks ago",
    rating: 5,
    text: "One of the best taxi services in Surat. The driver was professional, and the car was neat and clean.",
    routeTaken: "Surat Local Chauffeur"
  },
  {
    id: "rev-3",
    author: "Jayraj Shin",
    location: "Surat, Gujarat",
    date: "3 weeks ago",
    rating: 5,
    text: "Excellent outstation cab service from Surat. Comfortable journey, safe driving, and reasonable fares.",
    routeTaken: "Surat Outstation Highway"
  },
  {
    id: "rev-4",
    author: "DAYASHANKAR UPADHYAY",
    location: "Surat, Gujarat",
    date: "3 weeks ago",
    rating: 5,
    text: "Great airport taxi service in Surat. Timely pickup, smooth driving, and excellent customer service.",
    routeTaken: "Surat Airport (STV) Transfer"
  },
  {
    id: "rev-5",
    author: "Navin Tiwari",
    location: "Surat, Gujarat",
    date: "3 weeks ago",
    rating: 5,
    text: "Excellent cab service with a clean car and punctual pickup. Will recommend to others.",
    routeTaken: "Surat Doorstep Pickup"
  },
  {
    id: "rev-6",
    author: "Khushboo Tiwari",
    location: "Surat, Gujarat",
    date: "3 weeks ago",
    rating: 5,
    text: "Great option for local travel, airport transfers, and outstation trips. Good service and a pleasant experience.",
    routeTaken: "Local & Outstation Trips"
  },
  {
    id: "rev-7",
    author: "Nirbhay Tiwari",
    location: "Surat, Gujarat",
    date: "3 weeks ago",
    rating: 5,
    text: "Great airport pickup service. The driver was punctual and professional. Very smooth experience.",
    routeTaken: "Surat Airport Drop & Pickup"
  },
  {
    id: "rev-8",
    author: "Pooja Mishra",
    location: "Surat, Gujarat",
    date: "4 days ago",
    rating: 5,
    text: "Very excellent cab service thank you Swastik cab in surat taxi service.",
    routeTaken: "Surat Taxi Service"
  }
];

export const TRUST_PILLARS = [
  {
    title: "Verified Professional Chauffeurs",
    desc: "Commercial driver license verification, police background audit, and professional highway conduct standard.",
    badge: "Verified ID"
  },
  {
    title: "Punctual Doorstep Pickup",
    desc: "Drivers arrive at your pickup location 15 minutes before scheduled departure time.",
    badge: "On-Time"
  },
  {
    title: "Digital Fastag Toll Billing",
    desc: "Zero hidden fuel markups. Toll deductions are verified directly with official Fastag records.",
    badge: "Fair Billing"
  },
  {
    title: "Direct Human Dispatch Desk",
    desc: "Speak directly with local Surat coordinators who understand routes, flyovers, and local traffic.",
    badge: "24/7 Support"
  }
];

export const FAQS = [
  {
    question: "Do you provide local rides inside Surat city?",
    answer: "Yes! In addition to outstation travel, we offer fixed-rate Surat local transfers (e.g. Surat Airport STV, Surat Diamond Bourse SDB, Hazira Port/L&T, Dumas Beach, and Railway Station drops) as well as hourly packages (4 Hrs / 8 Hrs / 12 Hrs) with unlimited stops."
  },
  {
    question: "How do I confirm a cab without paying an online booking fee?",
    answer: "Call or send a WhatsApp message to our Surat office. We share vehicle details and chauffeur contact immediately. Payment is handled directly after service completion via UPI, Cash, or Net Banking."
  },
  {
    question: "Where is Swastik Cab's office located in Surat?",
    answer: "Our office is located at Maa Anandi Township, Royal Star Township, Maa Krupa Society, Deladva Gam, Surat, Gujarat 394210. You can visit us or navigate using our Google Maps location: https://share.google/NZ37qkdeiIkD5dtkm."
  },
  {
    question: "What are the rates for 7-seater cars?",
    answer: "We offer two premium 7-seater options: Maruti Suzuki Ertiga at ₹15 / KM (300 KM min/day) and Kia Carens Premium at ₹16 / KM (300 KM min/day). Both feature 7 seats, multi-row AC, and ample luggage capacity."
  },
  {
    question: "Are DA (Driver Allowance) and highway tolls included in the per-km rate?",
    answer: "No. Driver Allowance (DA) and highway tolls/taxes are not included in the base per-KM rate. Tolls and parking are billed at actuals via Fastag electronic receipts, and standard DA applies for outstation/overnight travel."
  },
  {
    question: "What is the minimum per-day kilometer rule for outstation cabs?",
    answer: "For Sedan (Maruti Dzire/Etios), SUV (Ertiga), and Kia Carens, the outstation minimum is 300 KM per calendar day. For Toyota Innova Crysta, the outstation minimum is 250 KM per calendar day."
  },
  {
    question: "What is your cancellation policy?",
    answer: "We do not charge cancellation penalties if informed at least 3 hours prior to scheduled departure within Surat."
  },
  {
    question: "Do you operate midnight and early morning airport transfers?",
    answer: "Yes, our drivers operate 24 hours a day for flights departing from Surat Airport (STV), Mumbai CSIA (BOM) or Ahmedabad SVPIA (AMD)."
  }
];
