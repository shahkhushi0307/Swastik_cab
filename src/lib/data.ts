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
  googleMapsEmbedQuery: "Maa+Anandi+Township+Royal+Star+Township+Maa+Krupa+Society+Deladva+Gam+Surat+Gujarat+394210",
  domain: "https://swastikcab.com",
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
  {
    id: "surat-mumbai",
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
    from: "Surat",
    to: "Vapi / Daman Coast",
    distance: "125 KM",
    duration: "2h 30m",
    oneWayRate: "₹2,100",
    roundTripRate: "₹3,400",
    highlights: ["GIDC Industrial & Beach Travel", "Clean Corporate Invoicing", "Same-Day Return Friendly"],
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
    author: "Prashant Zaveri",
    location: "Surat, Gujarat",
    date: "1 week ago",
    rating: 5,
    text: "Booked Innova Crysta for Mumbai CSIA airport drop from Deladva. Driver arrived 20 minutes prior to time, vehicle was spotless and AC was excellent. Transparent billing with exact Fastag deduction.",
    routeTaken: "Surat ➔ Mumbai Airport T2"
  },
  {
    id: "rev-2",
    author: "Bhavna Patel",
    location: "Maa Krupa Society, Surat",
    date: "2 weeks ago",
    rating: 5,
    text: "Took Kia Carens 7 seater for our family trip to Statue of Unity Kevadia. Very comfortable seating for 6 adults and child, driver drove with utmost care on highway. Genuine rate without any hidden surprise.",
    routeTaken: "Surat ➔ Statue of Unity (Roundtrip)"
  },
  {
    id: "rev-3",
    author: "Hardik Shah",
    location: "Royal Star Township, Surat",
    date: "3 weeks ago",
    rating: 5,
    text: "Best cab operator in Deladva & Dindoli area. Regularly book Dzire for business trips to Ahmedabad and Vadodara. Always polite chauffeurs and zero surge charge even during heavy monsoon rains.",
    routeTaken: "Surat ➔ Ahmedabad City"
  },
  {
    id: "rev-4",
    author: "Kiranbhai Desai",
    location: "Adajan, Surat",
    date: "1 month ago",
    rating: 5,
    text: "Superb service by Swastik Cab. Ertiga was very neat and sanitized. Driver helped our elderly parents with luggage. Highly recommend for any outstation travel in Gujarat.",
    routeTaken: "Surat ➔ Saputara Hill Tour"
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
    answer: "Yes, our drivers operate 24 hours a day for flights departing from Mumbai CSIA (BOM) or Ahmedabad SVPIA (AMD)."
  }
];
