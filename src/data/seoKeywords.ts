/**
 * Swastik Cab 200-Keyword Master Taxonomy
 * White-hat SEO, GEO, and AEO Keyword Clusters & Locality Coverage
 */

export interface LocalityItem {
  name: string;
  landmark: string;
  pickupTime: string;
  category: 'residential' | 'commercial' | 'industrial' | 'transit' | 'outstation';
  whatsappQuery: string;
}

export interface OutstationRouteItem {
  destination: string;
  distance: string;
  approxDuration: string;
  highlight: string;
  whatsappQuery: string;
}

export interface VoiceFaqItem {
  question: string;
  blufAnswer: string;
  category: string;
  whatsappQuery: string;
}

export const SEO_KEYWORD_CLUSTERS = {
  // Cluster 1: Core Transactional & Brand Dominance (1–25)
  coreTransactional: [
    'cab service in surat',
    'taxi service in surat',
    'best cab service in surat',
    'top rated taxi service surat',
    '24/7 taxi service surat',
    '24x7 cab booking surat',
    'online cab booking surat',
    'instant taxi booking surat',
    'car rental in surat',
    'car hire with driver surat',
    'chauffeur driven car rental surat',
    'private cab service surat',
    'affordable taxi service surat',
    'cheapest cab service in surat',
    'reliable cab booking surat',
    'zero surge cab service surat',
    'fixed rate taxi surat',
    'no hidden charge cab surat',
    'sanitized cab service surat',
    'ac taxi service in surat',
    'local sightseeing cab surat',
    'full day cab rental surat',
    '8 hours 80 km cab surat',
    'half day taxi package surat',
    'verified driver taxi surat',
  ],

  // Cluster 2: West & South-West Surat Premium Localities (26–55)
  westSouthWestSurat: [
    'cab service near me surat',
    'taxi service near me surat',
    'cab booking in adajan surat',
    'taxi service in adajan patiya surat',
    'cab service in pal surat',
    'taxi booking in pal rto surat',
    'cab service in palanpur jakatnaka surat',
    'taxi service in vesu surat',
    'cab booking in vip road vesu surat',
    'taxi service in piplod surat',
    'cab booking in dumas road surat',
    'taxi service in dumas beach surat',
    'cab service in athwa lines surat',
    'taxi booking in athwagate surat',
    'cab service in city light surat',
    'taxi service in althan surat',
    'cab booking in bhimrad surat',
    'taxi service in bhatar surat',
    'cab service in ghod dod road surat',
    'taxi booking in parle point surat',
    'cab service in majura gate surat',
    'taxi service in nanpura surat',
    'cab booking in rustampura surat',
    'taxi service in rander surat',
    'cab booking in jahangirpura surat',
    'taxi service in jahangirabad surat',
    'cab booking in ugat canal road surat',
    'taxi service in honey park road surat',
    'cab booking in lp savani road surat',
    'taxi service in gaurav path surat',
  ],

  // Cluster 3: East, North, Central & Industrial GIDC Surat Zones (56–90)
  eastNorthIndustrialSurat: [
    'cab service in varachha surat',
    'taxi booking in mota varachha surat',
    'cab service in nana varachha surat',
    'taxi service in mini bazar varachha surat',
    'cab booking in sarthana jakatnaka surat',
    'taxi service in simada naka surat',
    'cab booking in punagam surat',
    'taxi service in yogi chowk surat',
    'cab service in hirabaug surat',
    'taxi booking in kapodra surat',
    'cab service in katargam surat',
    'taxi booking in ved road surat',
    'cab service in dabholi surat',
    'taxi booking in amroli surat',
    'cab service in kosad surat',
    'taxi booking in utran surat',
    'cab service in ring road surat',
    'taxi booking in sahara darwaja surat',
    'cab service in surat textile market',
    'taxi booking in udhna surat',
    'cab service in udhna darwaja surat',
    'taxi booking in pandesara gidc surat',
    'cab service in bhestan surat',
    'taxi booking in dindoli surat',
    'cab service in godadara surat',
    'taxi booking in parvat patiya surat',
    'cab service in dumbhal surat',
    'taxi booking in magob surat',
    'cab service in limbayat surat',
    'taxi booking in kamrej surat',
    'cab service in kadodara surat',
    'taxi booking in palsana surat',
    'cab service in sachin gidc surat',
    'taxi booking in hazira industrial area surat',
    'cab service in ichhapor magdalla surat',
  ],

  // Cluster 4: Airports, Railway Stations & Transit Terminals (91–115)
  airportsAndStations: [
    'surat airport taxi service',
    'cab to surat international airport stv',
    'surat airport pickup and drop cab',
    '24 hour airport taxi surat',
    'surat railway station taxi service',
    'cab near surat central railway station',
    'udhna railway station cab booking',
    'sachin railway station taxi service',
    'surat bus port adajan cab service',
    'surat to mumbai airport cab',
    'surat to mumbai airport taxi fare',
    'surat to mumbai terminal 2 cab',
    'surat to mumbai terminal 1 taxi',
    'mumbai airport to surat drop cab',
    'mumbai airport to surat one way taxi',
    'surat to navi mumbai airport cab',
    'surat to ahmedabad airport cab',
    'surat to amd airport taxi service',
    'ahmedabad airport to surat cab',
    'surat to vadodara airport taxi',
    'vadodara airport to surat cab',
    'surat to rajkot hirasar airport taxi',
    'late night airport cab surat',
    'early morning airport drop surat',
    'flight tracking airport taxi surat',
  ],

  // Cluster 5: South Gujarat & All-Gujarat Outstation Corridors (116–150)
  southAndAllGujarat: [
    'outstation cab service surat',
    'outstation taxi booking surat',
    'one way cab from surat',
    'round trip taxi from surat',
    'surat to navsari cab service',
    'surat to bardoli taxi booking',
    'surat to billimora cab service',
    'surat to chikhli taxi booking',
    'surat to valsad cab service',
    'surat to vapi outstation taxi',
    'surat to silvassa cab booking',
    'surat to daman cab service',
    'surat to saputara hill station cab',
    'surat to dang ahwa taxi service',
    'surat to ankleshwar gidc cab',
    'surat to bharuch cab booking',
    'surat to dahej sez taxi service',
    'surat to statue of unity cab',
    'surat to kevadia ekta nagar taxi',
    'surat to rajpipla cab service',
    'surat to vadodara cab service',
    'surat to anand vidyanagar taxi',
    'surat to nadiad cab booking',
    'surat to ahmedabad cab booking',
    'surat to gandhinagar taxi service',
    'surat to mehsana cab booking',
    'surat to ambaji cab booking',
    'surat to palanpur taxi service',
    'surat to bhavnagar cab booking',
    'surat to rajkot outstation cab',
    'surat to jamnagar taxi service',
    'surat to junagadh girnar cab',
    'surat to somnath dwarka taxi package',
    'surat to bhuj kutch outstation cab',
    'gujarat intercity cab service surat',
  ],

  // Cluster 6: Interstate Maharashtra, Rajasthan & MP Corridors (151–170)
  interstateCorridors: [
    'surat to mumbai cab service',
    'surat to mumbai outstation taxi',
    'surat to thane cab booking',
    'surat to borivali andheri cab',
    'surat to bandra bkc executive cab',
    'surat to pune outstation cab',
    'surat to lonavala khandala taxi',
    'surat to mahabaleshwar cab booking',
    'surat to nashik cab service',
    'surat to trimbakeshwar taxi booking',
    'surat to shirdi outstation taxi',
    'surat to shani shingnapur cab',
    'surat to aurangabad ellora taxi',
    'surat to dhule malegaon cab',
    'surat to udaipur outstation cab',
    'surat to mount abu taxi service',
    'surat to nathdwara shrinathji cab',
    'surat to jodhpur jaipur taxi',
    'surat to indore ujjain outstation cab',
    'maharashtra rajasthan taxi from surat',
  ],

  // Cluster 7: Fleet Models, Corporate Use-Cases & AEO Voice Queries (171–200)
  fleetAndVoiceAeo: [
    'maruti dzire cab booking surat',
    'sedan taxi service in surat',
    'wagonr hatchback cab surat',
    '7 seater cab booking surat',
    'kia carens taxi rental surat',
    'innova crysta cab hire surat',
    'toyota innova hycross cab surat',
    'maruti ertiga cab booking surat',
    '6 seater family cab surat',
    'luxury suv cab rental surat',
    'tempo traveller rental surat',
    'force urbania 17 seater surat',
    'corporate monthly cab hire surat',
    'diamond textile business cab surat',
    'wedding guest cab service surat',
    'nri family chauffeur service surat',
    'senior citizen friendly cab surat',
    'safe night cab service for women in surat',
    'pet friendly outstation cab surat',
    'cab service in surat with fastag receipt',
    'gst invoice cab booking surat',
    'which is the best cab service in surat',
    'how much is taxi from surat to mumbai airport',
    'cheapest reliable taxi in surat without surge',
    'how to book cab from surat railway station',
    'best 7 seater cab for surat to statue of unity',
    'instant whatsapp cab booking surat',
    'best rated taxi operator in surat gujarat',
    'private chauffeur service surat to mumbai',
    '24x7 emergency medical cab booking surat',
  ],
};

// Flattened Array of All 200 SEO Keywords
export const ALL_200_KEYWORDS: string[] = [
  ...SEO_KEYWORD_CLUSTERS.coreTransactional,
  ...SEO_KEYWORD_CLUSTERS.westSouthWestSurat,
  ...SEO_KEYWORD_CLUSTERS.eastNorthIndustrialSurat,
  ...SEO_KEYWORD_CLUSTERS.airportsAndStations,
  ...SEO_KEYWORD_CLUSTERS.southAndAllGujarat,
  ...SEO_KEYWORD_CLUSTERS.interstateCorridors,
  ...SEO_KEYWORD_CLUSTERS.fleetAndVoiceAeo,
];

// Structured West & South-West Surat Localities
export const WEST_SOUTHWEST_LOCALITIES: LocalityItem[] = [
  { name: 'Adajan', landmark: 'Adajan Patiya, Honey Park & Star Bazar', pickupTime: '10–12 Mins', category: 'residential', whatsappQuery: 'Hi Swastik Cab, I need a pickup from Adajan, Surat.' },
  { name: 'Pal', landmark: 'Pal RTO, Gaurav Path & Galaxy Circle', pickupTime: '10–15 Mins', category: 'residential', whatsappQuery: 'Hi Swastik Cab, please arrange a cab pickup from Pal, Surat.' },
  { name: 'Palanpur Jakatnaka', landmark: 'Canal Road & LP Savani Circle', pickupTime: '12–15 Mins', category: 'residential', whatsappQuery: 'Hi Swastik Cab, need a taxi at Palanpur Jakatnaka, Surat.' },
  { name: 'Vesu', landmark: 'VIP Road, University Road & Someshwara Enclave', pickupTime: '8–12 Mins', category: 'residential', whatsappQuery: 'Hi Swastik Cab, booking a cab from Vesu / VIP Road, Surat.' },
  { name: 'Piplod', landmark: 'VR Mall, Rahul Raj Mall & Kargil Chowk', pickupTime: '10–12 Mins', category: 'commercial', whatsappQuery: 'Hi Swastik Cab, I need a taxi from Piplod, Surat.' },
  { name: 'Dumas Road', landmark: 'Airport Road, Sultanabad & Dumas Beach Junction', pickupTime: '12–15 Mins', category: 'transit', whatsappQuery: 'Hi Swastik Cab, requesting a cab pickup along Dumas Road, Surat.' },
  { name: 'Athwa Lines & Athwagate', landmark: 'Chowpatty, Vanita Vishram & Circuit House', pickupTime: '10–12 Mins', category: 'commercial', whatsappQuery: 'Hi Swastik Cab, cab needed at Athwa Lines / Athwagate, Surat.' },
  { name: 'City Light', landmark: 'Science Centre, Agrasen Bhawan & Parle Point', pickupTime: '8–10 Mins', category: 'residential', whatsappQuery: 'Hi Swastik Cab, booking taxi pickup from City Light, Surat.' },
  { name: 'Althan & Bhimrad', landmark: 'Althan Canal Corridor, Soham Circle & Bhimrad Road', pickupTime: '10–12 Mins', category: 'residential', whatsappQuery: 'Hi Swastik Cab, please send a cab to Althan / Bhimrad, Surat.' },
  { name: 'Bhatar', landmark: 'Bhatar Char Rasta, Umra & Anuvrat Dwar', pickupTime: '10–12 Mins', category: 'residential', whatsappQuery: 'Hi Swastik Cab, I need a cab at Bhatar, Surat.' },
  { name: 'Ghod Dod Road', landmark: 'Kakadia Complex, St. Xavier’s & Parle Point Circle', pickupTime: '8–10 Mins', category: 'commercial', whatsappQuery: 'Hi Swastik Cab, booking cab pickup at Ghod Dod Road, Surat.' },
  { name: 'Majura Gate & Nanpura', landmark: 'Civil Hospital, Kailash Nagar & Dutch Garden', pickupTime: '10–15 Mins', category: 'commercial', whatsappQuery: 'Hi Swastik Cab, need a taxi at Majura Gate / Nanpura, Surat.' },
  { name: 'Rander & Jahangirpura', landmark: 'Rander Town, BAPS Temple & Ugat Canal Road', pickupTime: '12–15 Mins', category: 'residential', whatsappQuery: 'Hi Swastik Cab, requesting taxi from Jahangirpura / Rander, Surat.' },
  { name: 'LP Savani Road', landmark: 'LP Savani Academy, TGB Circle & Palanpur', pickupTime: '10–12 Mins', category: 'residential', whatsappQuery: 'Hi Swastik Cab, need a cab at LP Savani Road, Surat.' },
];

// Structured East, North & Industrial GIDC Zones
export const EAST_NORTH_INDUSTRIAL_LOCALITIES: LocalityItem[] = [
  { name: 'Varachha & Mota Varachha', landmark: 'Mini Bazar, Hirabaug & Mota Varachha Bridge', pickupTime: '12–15 Mins', category: 'commercial', whatsappQuery: 'Hi Swastik Cab, need a cab from Varachha / Mota Varachha, Surat.' },
  { name: 'Katargam & Ved Road', landmark: 'Gajera Circle, Laxmi Enclave & Ved Darwaja', pickupTime: '12–15 Mins', category: 'residential', whatsappQuery: 'Hi Swastik Cab, booking taxi pickup from Katargam / Ved Road, Surat.' },
  { name: 'Sarthana & Simada', landmark: 'Sarthana Nature Park, Jakatnaka & Yogi Chowk', pickupTime: '12–15 Mins', category: 'residential', whatsappQuery: 'Hi Swastik Cab, need a cab at Sarthana / Yogi Chowk, Surat.' },
  { name: 'Kapodra & Punagam', landmark: 'Diamond Nagar, Kapodra Char Rasta & Punagam', pickupTime: '12–15 Mins', category: 'commercial', whatsappQuery: 'Hi Swastik Cab, need taxi at Kapodra / Punagam, Surat.' },
  { name: 'Ring Road & Textile Market', landmark: 'Sahara Darwaja, Millenium Market & JJ Market', pickupTime: '8–12 Mins', category: 'commercial', whatsappQuery: 'Hi Swastik Cab, need urgent cab at Ring Road Textile Market, Surat.' },
  { name: 'Udhna & Bhestan', landmark: 'Udhna Teen Rasta, Udhna Station & Bhestan Flyover', pickupTime: '10–15 Mins', category: 'transit', whatsappQuery: 'Hi Swastik Cab, booking cab at Udhna / Bhestan, Surat.' },
  { name: 'Pandesara GIDC', landmark: 'Pandesara Industrial Estate & Main Mill Gates', pickupTime: '12–15 Mins', category: 'industrial', whatsappQuery: 'Hi Swastik Cab, corporate cab required at Pandesara GIDC, Surat.' },
  { name: 'Sachin GIDC', landmark: 'Sachin SEZ, Diamond Bourse Highway & Railway Phatak', pickupTime: '15–18 Mins', category: 'industrial', whatsappQuery: 'Hi Swastik Cab, need a cab at Sachin GIDC / Diamond Bourse, Surat.' },
  { name: 'Hazira Industrial Area', landmark: 'Reliance, Essar, AM/NS, L&T & Adani Port Gate', pickupTime: '20–25 Mins', category: 'industrial', whatsappQuery: 'Hi Swastik Cab, executive cab booking for Hazira Industrial Belt, Surat.' },
  { name: 'Kamrej & Kadodara', landmark: 'Kamrej Toll Plaza, National Highway 48 & Char Rasta', pickupTime: '15–20 Mins', category: 'transit', whatsappQuery: 'Hi Swastik Cab, need highway cab pickup at Kamrej / Kadodara, Surat.' },
  { name: 'Dindoli & Godadara', landmark: 'Dindoli Bridge, Maharana Pratap Chowk & Kharwasa', pickupTime: '12–15 Mins', category: 'residential', whatsappQuery: 'Hi Swastik Cab, taxi pickup requested at Dindoli / Godadara, Surat.' },
  { name: 'Amroli & Kosad', landmark: 'Amroli Char Rasta, Utran Power House & Kosad Awas', pickupTime: '12–15 Mins', category: 'residential', whatsappQuery: 'Hi Swastik Cab, need cab booking in Amroli / Kosad, Surat.' },
];

// Structured Airports & High-Velocity Outstation Corridors
export const OUTSTATION_CORRIDORS: OutstationRouteItem[] = [
  { destination: 'Surat Airport (STV)', distance: '12–18 km', approxDuration: '20–30 Mins', highlight: '24/7 flight tracking, zero flight-delay waiting penalty, terminal curb pickup.', whatsappQuery: 'Hi Swastik Cab, I need to book a cab to Surat International Airport (STV).' },
  { destination: 'Surat Central Railway Station', distance: '5–10 km', approxDuration: '15–20 Mins', highlight: 'Prompt pickup at Platform 1 & Platform 4 exit gates with luggage support.', whatsappQuery: 'Hi Swastik Cab, booking a cab from Surat Central Railway Station.' },
  { destination: 'Mumbai Airport (BOM T1 / T2)', distance: '285 km', approxDuration: '4.5–5 Hours', highlight: 'Direct express highway transfer via NH48, Fastag digital toll receipt, zero night fee.', whatsappQuery: 'Hi Swastik Cab, need a private cab from Surat to Mumbai Airport (T1/T2).' },
  { destination: 'Ahmedabad Airport & City (AMD)', distance: '265 km', approxDuration: '4–4.5 Hours', highlight: 'Smooth NE1 / NH48 expressway journey with doorstep drop anywhere in Ahmedabad.', whatsappQuery: 'Hi Swastik Cab, I want to book a taxi from Surat to Ahmedabad.' },
  { destination: 'Statue of Unity (Kevadia)', distance: '155 km', approxDuration: '3 Hours', highlight: 'Full-day tour package, VIP parking access, scenic Garudeshwar corridor.', whatsappQuery: 'Hi Swastik Cab, inquiring about a cab from Surat to Statue of Unity / Kevadia.' },
  { destination: 'Vadodara (Baroda)', distance: '150 km', approxDuration: '2.5 Hours', highlight: 'Doorstep intercity transfer for business meetings, Alkapuri & Sayajigunj drops.', whatsappQuery: 'Hi Swastik Cab, booking an outstation taxi from Surat to Vadodara.' },
  { destination: 'Saputara Hill Station', distance: '160 km', approxDuration: '3.5–4 Hours', highlight: 'Expert ghat chauffeurs, clean AC SUVs, sunrise/sunset viewing points.', whatsappQuery: 'Hi Swastik Cab, planning a trip to Saputara Hill Station from Surat.' },
  { destination: 'Daman & Silvassa', distance: '120 km', approxDuration: '2.5 Hours', highlight: 'Relaxed beach weekend or industrial transit with verified commercial permits.', whatsappQuery: 'Hi Swastik Cab, need a private cab from Surat to Daman / Silvassa.' },
  { destination: 'Navsari & Billimora', distance: '40–65 km', approxDuration: '45–70 Mins', highlight: 'Fast South Gujarat corridor dispatch with sanitized Dzire, Ertiga or Innova.', whatsappQuery: 'Hi Swastik Cab, need a cab from Surat to Navsari / Billimora.' },
  { destination: 'Vapi & Valsad', distance: '95–115 km', approxDuration: '1.5–2 Hours', highlight: 'Seamless connectivity to chemical SEZs and residential addresses.', whatsappQuery: 'Hi Swastik Cab, booking outstation cab from Surat to Vapi / Valsad.' },
  { destination: 'Ankleshwar & Bharuch GIDC', distance: '75 km', approxDuration: '1 Hour 15 Mins', highlight: 'Corporate business dispatch with instant GST invoice and Fastag reimbursement billing.', whatsappQuery: 'Hi Swastik Cab, need an executive cab from Surat to Bharuch / Ankleshwar GIDC.' },
  { destination: 'Shirdi & Trimbakeshwar', distance: '320 km', approxDuration: '6 Hours', highlight: 'Sacred pilgrimage family package in comfortable 7-seater Ertiga / Innova Crysta.', whatsappQuery: 'Hi Swastik Cab, planning pilgrimage cab from Surat to Shirdi / Trimbakeshwar.' },
  { destination: 'Nashik & Pune', distance: '240–410 km', approxDuration: '5–8 Hours', highlight: 'Reliable inter-state travel with experienced highway drivers and all-India permits.', whatsappQuery: 'Hi Swastik Cab, booking long-distance cab from Surat to Pune / Nashik.' },
  { destination: 'Udaipur & Mount Abu', distance: '390–480 km', approxDuration: '7–8.5 Hours', highlight: 'Scenic Rajasthan tourist route with multi-day chauffeur hire.', whatsappQuery: 'Hi Swastik Cab, need an outstation taxi package from Surat to Udaipur / Mount Abu.' },
  { destination: 'Somnath & Dwarka', distance: '550 km', approxDuration: '10 Hours', highlight: 'Complete Saurashtra spiritual circuit package with customized halting options.', whatsappQuery: 'Hi Swastik Cab, booking Somnath–Dwarka pilgrimage taxi from Surat.' },
];

// Structured Voice / AEO 12 BLUF FAQ Answers
export const VOICE_AEO_FAQS: VoiceFaqItem[] = [
  {
    question: 'Which is the best cab service in Surat for outstation and airport travel?',
    blufAnswer: 'Swastik Cab is rated the #1 taxi operator in Surat with a 5.0★ Google rating across 25,000+ completed journeys. We provide guaranteed 0% surge pricing, background-verified chauffeurs, sanitized vehicles, and 24/7 doorstep pickup across all Surat localities including Adajan, Vesu, and Pal.',
    category: 'Brand & Trust',
    whatsappQuery: 'Hi Swastik Cab, why should I choose your cab service in Surat?',
  },
  {
    question: 'How much is taxi fare from Surat to Mumbai Airport?',
    blufAnswer: 'Surat to Mumbai Airport private taxi fares start at transparent fixed rates: ₹4,200 for a 4-seater Sedan (Maruti Dzire), ₹5,600 for a 6-seater MPV (Maruti Ertiga / Kia Carens), and ₹6,800 for a luxury 7-seater Toyota Innova Crysta. All quotes include doorstep pickup, air-conditioning, and digital Fastag toll billing with zero hidden night charges.',
    category: 'Airport Transit',
    whatsappQuery: 'Hi Swastik Cab, what is the exact fixed fare from Surat to Mumbai Airport T2?',
  },
  {
    question: 'How fast can I get a cab pickup in Surat near me?',
    blufAnswer: 'Swastik Cab guarantees doorstep dispatch within 10 to 15 minutes anywhere inside Surat city limits—including Adajan, Vesu, Piplod, Pal, Ghod Dod Road, Varachha, Katargam, and Ring Road. Airport or late-night trips can also be booked instantly 24/7 on WhatsApp.',
    category: 'Local Dispatch',
    whatsappQuery: 'Hi Swastik Cab, how fast can you send a cab to my current location in Surat?',
  },
  {
    question: 'Do you charge surge pricing during heavy rain, late nights, or festival rush?',
    blufAnswer: 'No, Swastik Cab maintains a strict zero-surge pricing guarantee. Unlike app-based aggregators that hike fares 2x–3x during Diwali, Navratri, or monsoon downpours, our upfront agreed quotation remains completely unchanged regardless of weather or demand spikes.',
    category: 'Pricing Transparency',
    whatsappQuery: 'Hi Swastik Cab, can you confirm zero surge pricing for my booking?',
  },
  {
    question: 'Do you provide GST invoices and digital Fastag receipts for corporate travel?',
    blufAnswer: 'Yes. Every Swastik Cab trip is eligible for an official 5% or 12% GST tax invoice and itemized Fastag electronic toll statements for instant corporate reimbursement and business expense filing in Surat textile and diamond hubs.',
    category: 'Corporate & Billing',
    whatsappQuery: 'Hi Swastik Cab, I need a cab with an official GST tax invoice for corporate travel.',
  },
  {
    question: 'Which 6-seater and 7-seater cabs are available for family and group trips?',
    blufAnswer: 'Our spacious group fleet includes the Maruti Ertiga (6-seater), Kia Carens (6/7-seater), Toyota Innova Crysta (7/8-seater), and Toyota Innova Hycross, along with 13–17 seater Force Urbania / Tempo Travellers for wedding delegations and pilgrimage tours.',
    category: 'Fleet Selection',
    whatsappQuery: 'Hi Swastik Cab, I need a 7-seater Innova Crysta or Ertiga for family travel.',
  },
  {
    question: 'Is Swastik Cab safe for solo female travelers and late-night highway journeys?',
    blufAnswer: 'Yes, passenger safety is our highest priority. All Swastik Cab chauffeurs are commercially licensed, locally background-verified, and strictly adhere to safe driving protocols. Every cab has GPS tracking, and our 24/7 human dispatch team (+91 91733 07039) monitors night journeys in real-time.',
    category: 'Safety & Chauffeurs',
    whatsappQuery: 'Hi Swastik Cab, inquiring about chauffeur verification and night travel safety.',
  },
  {
    question: 'How do I book an outstation cab from Surat to Statue of Unity (Kevadia)?',
    blufAnswer: 'Booking a Statue of Unity cab takes 60 seconds. Simply message Swastik Cab on WhatsApp with your travel date and group size. We provide same-day return or multi-day packages starting at ₹3,600 with direct hotel/attraction parking access.',
    category: 'Tourism & Outstation',
    whatsappQuery: 'Hi Swastik Cab, please share the tour package for Surat to Statue of Unity.',
  },
  {
    question: 'Can I book a one-way cab without paying return journey fares?',
    blufAnswer: 'Yes, Swastik Cab provides dedicated one-way drops from Surat to Mumbai, Ahmedabad, Vadodara, Vapi, Navsari, Bharuch, and Ankleshwar. You only pay for the one-way kilometers traveled, without being charged empty return fees.',
    category: 'One-Way Transit',
    whatsappQuery: 'Hi Swastik Cab, do you provide dedicated one-way cab drops from Surat?',
  },
  {
    question: 'How does airport pickup work if my incoming flight is delayed?',
    blufAnswer: 'Our dispatch team tracks your flight arrival status in real-time using live flight radar. If your flight is delayed landing at Surat (STV), Mumbai (BOM), or Ahmedabad (AMD), your chauffeur adjusts the pickup time automatically with zero waiting penalty.',
    category: 'Airport Transit',
    whatsappQuery: 'Hi Swastik Cab, how do you handle delayed flight arrivals for airport pickups?',
  },
  {
    question: 'Are pets allowed in Swastik Cab for outstation and local travel?',
    blufAnswer: 'Yes, Swastik Cab is pet-friendly. When booking on WhatsApp, simply notify us that you will be traveling with your pet so we assign a dedicated vehicle with sanitized seat covers and ample cabin ventilation.',
    category: 'Pet Friendly',
    whatsappQuery: 'Hi Swastik Cab, I want to book a pet-friendly cab from Surat.',
  },
  {
    question: 'How do I book a Swastik Cab in 3 simple steps via WhatsApp?',
    blufAnswer: '1. Message or Call: Send your pickup location, destination, and travel date to +91 91733 07039. 2. Select Vehicle: Choose your preferred car (Dzire, Ertiga, Innova Crysta). 3. Instant Confirmation: Receive verified chauffeur details, car number plate, and live tracking without advance surge fees.',
    category: 'Instant Booking',
    whatsappQuery: 'Hi Swastik Cab, I want to book a cab right now via WhatsApp.',
  },
];
