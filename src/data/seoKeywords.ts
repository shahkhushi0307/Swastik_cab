/**
 * Swastik Cab 400-Keyword Master Authority Taxonomy
 * White-hat SEO, GEO (Generative Engine Optimization), and AEO (Answer Engine Optimization)
 * Complete coverage of 55+ Surat localities, landmarks, pilgrimage circuits, corporate routes,
 * fleet configurations, and 20 voice-search BLUF answers.
 */

export interface LocalityItem {
  name: string;
  landmark: string;
  pickupTime: string;
  category: 'residential' | 'commercial' | 'industrial' | 'transit' | 'outstation' | 'landmark';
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
  // Cluster 1: Core Transactional & Brand Dominance (1–27)
  coreTransactional: [
    'cab service in surat',
    'taxi service in surat',
    'best cab service in surat',
    'best cab in surat',
    'taxi service near me',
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
    'cab booking near vr mall surat',
    'taxi service in althan surat',
    'cab booking in city light surat',
    'taxi service in bhimrad surat',
    'cab booking in dumas road surat',
    'taxi near gaurav path piplod',
    'cab service near rahul raj mall',
    'taxi booking in canal road vesu',
    'cab near university road surat',
    'taxi service in someshwara enclave vesu',
    'cab booking near silent zone airport road',
    'taxi service in jahangirpura surat',
    'cab service in jahangirabad surat',
    'taxi near lp savani road adajan',
    'cab service in honey park road',
    'taxi near star bazar adajan',
    'cab booking in parle point surat',
    'taxi service in athwagate surat',
    'cab service in ghoddod road surat',
    'taxi near majura gate surat',
  ],

  // Cluster 3: East, North & Industrial Zones of Surat (56–90)
  eastNorthIndustrialSurat: [
    'cab service in varachha surat',
    'taxi booking in mota varachha surat',
    'cab service in nana varachha surat',
    'taxi near mini bazar varachha',
    'cab booking in kapodra surat',
    'taxi service in sarthana surat',
    'cab near sarthana nature park',
    'taxi service in simada naka surat',
    'cab booking in punagam surat',
    'taxi service in katargam surat',
    'cab booking near kiran hospital katargam',
    'taxi service in gotalawadi katargam',
    'cab near akhand anand college ved road',
    'taxi service in singanpore surat',
    'cab booking in amroli surat',
    'taxi service in kosad surat',
    'cab near dabholi char rasta',
    'taxi service in sachin gidc surat',
    'cab booking in sachin railway station',
    'taxi service in pandesara gidc surat',
    'cab service in udhna surat',
    'taxi booking in udhna teen rasta',
    'cab near bhestan surat',
    'taxi service in hazira surat',
    'cab booking near reliance hazira',
    'taxi service near l&t hazira surat',
    'cab near ongc colony hazira',
    'taxi booking near essar hazira',
    'cab service in ichhapore surat',
    'taxi near bhatpore gidc surat',
    'cab service in rander surat',
    'taxi booking in olpad surat',
    'cab service in kim surat',
    'taxi near kosamba surat',
    'cab service in surat diamond bourse khajod',
  ],

  // Cluster 4: Transit Hubs, Airport & Railway Terminals (91–115)
  airportsAndStations: [
    'cab booking at surat airport',
    'taxi service surat airport stv',
    'airport pickup cab surat',
    'airport drop taxi surat',
    'prepaid taxi surat airport',
    'surat airport to vesu cab fare',
    'surat airport to adajan taxi',
    'surat airport to varachha cab',
    'surat railway station cab service',
    'taxi near surat railway station platform 1',
    'cab booking surat station platform 4',
    '24 hours taxi at surat railway station',
    'udhna railway station cab booking',
    'surat to mumbai airport cab',
    'surat to mumbai airport terminal 2 taxi',
    'surat to mumbai airport t1 cab',
    'surat to ahmedabad airport cab',
    'surat to ahmedabad airport svpia taxi',
    'surat to vadodara airport cab',
    'midnight airport drop cab surat',
    'early morning airport taxi surat',
    'flight delay guarantee cab surat',
    'meet and greet airport taxi surat',
    'luggage carrier cab surat airport',
    'direct terminal drop taxi surat',
  ],

  // Cluster 5: South Gujarat, Saurashtra & State Connectivity (116–150)
  southAndAllGujarat: [
    'surat to navsari cab service',
    'surat to navsari taxi fare',
    'surat to vapi cab booking',
    'surat to vapi taxi service',
    'surat to valsad cab service',
    'surat to valsad taxi fare',
    'surat to bilimora cab booking',
    'surat to bardoli cab service',
    'surat to vyara taxi booking',
    'surat to ankleshwar cab service',
    'surat to ankleshwar gidc taxi',
    'surat to bharuch cab booking',
    'surat to dahej cab service',
    'surat to vadodara cab service',
    'surat to baroda taxi fare',
    'surat to ahmedabad cab service',
    'surat to gandhinagar taxi service',
    'surat to statue of unity cab',
    'surat to kevadia taxi service',
    'surat to saputara cab service',
    'surat to saputara hill station taxi package',
    'surat to daman cab booking',
    'surat to silvassa taxi service',
    'surat to rajkot cab service',
    'surat to bhavnagar cab booking',
    'surat to jamnagar taxi service',
    'surat to junagadh cab booking',
    'surat to somnath taxi service',
    'surat to dwarka cab package',
    'surat to gir national park cab',
    'surat to palitana cab booking',
    'surat to ambaji temple taxi',
    'surat to dakor cab service',
    'surat to pavagadh taxi booking',
    'surat to shamlaji cab service',
  ],

  // Cluster 6: Interstate Corridors & Long Distance Outstation (151–170)
  interstateCorridors: [
    'surat to mumbai cab service',
    'surat to mumbai taxi fare',
    'surat to borivali cab booking',
    'surat to dadar taxi service',
    'surat to bkc mumbai corporate cab',
    'surat to thane cab booking',
    'surat to navi mumbai taxi service',
    'surat to pune cab service',
    'surat to pune taxi fare',
    'surat to shirdi cab booking',
    'surat to shirdi taxi package',
    'surat to nashik cab service',
    'surat to trimbakeshwar taxi',
    'surat to mahabaleshwar cab package',
    'surat to lonavala taxi booking',
    'surat to udaipur cab service',
    'surat to mount abu cab booking',
    'surat to jaipur taxi service',
    'surat to indore cab booking',
    'surat to ujjain mahakaleshwar taxi',
  ],

  // Cluster 7: Fleet Specific, Group Travel & Voice AEO Keywords (171–200)
  fleetAndVoiceAeo: [
    'sedan cab booking in surat',
    'dzire taxi service in surat',
    'etios cab booking surat',
    'suv cab service in surat',
    'ertiga cab booking in surat',
    '7 seater taxi service surat',
    'innova crysta on rent in surat',
    'innova cab booking surat',
    'innova hycross rental surat',
    'tempo traveller on rent in surat',
    '13 seater tempo traveller surat',
    '17 seater tempo traveller surat',
    'wedding car rental in surat',
    'luxury car hire with chauffeur surat',
    'corporate cab rental surat',
    'monthly car rental with driver surat',
    'pet friendly cab service in surat',
    'one way cab from surat',
    'one way drop taxi surat',
    'round trip outstation cab surat',
    'how to book cab in surat online',
    'which is the best taxi service in surat',
    'surat to mumbai cab price today',
    'surat to ahmedabad one way taxi rate',
    'cab with bill and gst in surat',
    'fastag included cab booking surat',
    'transparent taxi fare in surat',
    'night travel safe cab surat',
    'female passenger safe taxi surat',
    '24x7 emergency medical cab booking surat',
  ],

  // Cluster 8: Surat Landmarks, Malls, Hospitals, Colleges & Business Hubs (201–240)
  landmarksMallsHospitalsColleges: [
    'cab service near vr mall surat',
    'taxi booking near rahul raj mall piplod',
    'cab near surat diamond bourse khajod',
    'taxi service for surat diamond bourse visitors',
    'cab near mahidharpura diamond market surat',
    'taxi service near kiran hospital katargam surat',
    'cab booking near sunshine global hospital piplod',
    'taxi near mahavir hospital athwagate surat',
    'cab service near baps hospital adajan surat',
    'taxi booking near svnit ichchhanath surat',
    'cab near vnsgu university ughna magdalla road',
    'taxi service near auro university bhatpore surat',
    'cab booking near science centre city light surat',
    'taxi near tapi riverfront athwa surat',
    'cab service near dutch garden nanpura surat',
    'taxi near gopi talav surat',
    'cab booking near iskcon temple jahangirpura surat',
    'taxi near swaminarayan temple ved road surat',
    'cab service near ambika niketan temple parle point',
    'taxi booking near sarthana nature park surat',
    'cab near aquamagica water park surat',
    'taxi service near amaazia water park dumbhal',
    'cab booking near suvali beach hazira surat',
    'taxi near ubhrat beach from surat',
    'cab service near tithal beach valsad from surat',
    'taxi near dandi beach navsari from surat',
    'cab booking near magdalla port surat',
    'taxi service near ongc hazira township surat',
    'cab near reliance hazira manufacturing division',
    'chauffeur cab booking near l&t hazira surat',
    'cab booking near essar arcelormittal hazira',
    'taxi near kribhco township kawas surat',
    'cab service near ntpc kawas surat',
    'taxi booking near olpad surat',
    'cab service near kim char rasta surat',
    'taxi near kosamba tarsadi surat',
    'cab booking near mandvi surat',
    'taxi service near vyara tapi district',
    'cab near songadh fort from surat',
    'taxi service near ukai dam from surat',
  ],

  // Cluster 9: Gujarat Pilgrimage, Heritage & Weekend Getaway Circuits (241–275)
  pilgrimageHeritageCircuits: [
    'surat to sarangpur hanuman temple cab',
    'surat to salangpur kastbhanjan dev taxi',
    'surat to pavagadh kalika mata temple cab',
    'surat to champaner heritage park taxi',
    'surat to dakor ranchhodraiji temple cab',
    'surat to vadtal swaminarayan temple taxi',
    'surat to poicha nilkanthdham swaminarayan cab',
    'surat to nareshwar dham cab booking',
    'surat to kuber bhandari karnali taxi',
    'surat to unai mata temple cab service',
    'surat to shabari dham dang taxi',
    'surat to gira waterfalls waghai cab',
    'surat to don hill station ahwa taxi',
    'surat to wilson hills dharampur cab',
    'surat to palitana jain temples taxi',
    'surat to shankheshwar jain tirth cab',
    'surat to modhera sun temple taxi',
    'surat to rani ki vav patan cab',
    'surat to white rann of kutch dhordo taxi',
    'surat to mandvi beach kutch cab',
    'surat to gir national park sasan safari taxi',
    'surat to diu island beach cab service',
    'surat to porbandar kirti mandir taxi',
    'surat to nageshwar jyotirlinga cab',
    'surat to bet dwarka ferry point taxi',
    'surat to bahucharaji temple cab booking',
    'surat to sidhpur bindu sarovar taxi',
    'surat to taranga hills jain temple cab',
    'surat to polo forest himatnagar taxi',
    'surat to lothal archaeological site cab',
    'surat to velavadar blackbuck national park taxi',
    'surat to nalsarovar bird sanctuary cab',
    'surat to vansda national park taxi',
    'surat to zanzari waterfalls cab booking',
    'gujarat temple tour package by car from surat',
  ],

  // Cluster 10: Mumbai Suburbs, Pune, Konkan & Extended Interstate Routes (276–315)
  extendedInterstateCircuits: [
    'surat to south mumbai colaba nariman point cab',
    'surat to lower parel worli corporate cab',
    'surat to powai hiranandani business cab',
    'surat to vashi navi mumbai taxi service',
    'surat to panvel railway station cab',
    'surat to kalyan dombivli outstation taxi',
    'surat to vasai virar cab booking',
    'surat to mira bhayandar taxi service',
    'surat to alibaug beach weekend cab',
    'surat to matheran neral taxi service',
    'surat to karjat khopoli cab booking',
    'surat to lavasa city outstation taxi',
    'surat to hinjewadi it park pune cab',
    'surat to viman nagar koregaon park pune taxi',
    'surat to pimpri chinchwad pune cab',
    'surat to bhimashankar jyotirlinga taxi',
    'surat to trimbakeshwar shirdi 2 day cab package',
    'surat to ajanta ellora caves cab tour',
    'surat to kolhapur mahalaxmi temple taxi',
    'surat to panchgani outstation cab',
    'surat to saputara to shirdi circuit cab',
    'surat to goa outstation cab service',
    'surat to chittorgarh fort cab booking',
    'surat to kumbhalgarh fort taxi service',
    'surat to pushkar ajmer sharif cab',
    'surat to sawai madhopur ranthambore taxi',
    'surat to bikaner jaisalmer cab tour',
    'surat to omkareshwar jyotirlinga taxi',
    'surat to mahakaleshwar ujjain cab package',
    'surat to bhopal sanchi stupa taxi',
    'surat to pachmarhi hill station cab',
    'surat to mount abu to udaipur 3 day taxi',
    'interstate border permit cab service surat',
    'maharashtra rto tax paid taxi from surat',
    'rajasthan state permit cab from surat',
    'multi city outstation cab booking surat',
    'flexible itinerary chauffeur car surat',
    'weekend getaway cab rental from surat',
    'long distance highway cab operator surat',
    'non stop expressway cab surat to mumbai',
  ],

  // Cluster 11: Corporate, NRI, Wedding & Specialized Mobility Packages (316–355)
  corporateNriWeddingSpecialized: [
    'corporate employee transport service surat',
    'executive airport transfer for ceo surat',
    'hotel guest chauffeur service surat',
    'exhibition and trade fair cab surat',
    'surat international textile expo cab service',
    'nri airport pickup mumbai to surat gujarat',
    'nri gujarat family tour car with driver',
    'english speaking chauffeur cab surat',
    'hindi gujarati speaking driver taxi surat',
    'bridal entry luxury car rental surat',
    'baraat guest shuttle cab service surat',
    'destination wedding fleet management surat',
    'sangeet reception late night cab surat',
    'hospital discharge patient friendly cab surat',
    'wheelchair accessible spacious suv cab surat',
    'baby seat available outstation cab surat',
    'extra luggage carrier suv cab surat',
    'roof carrier innova crysta for airport surat',
    '12 seater tempo traveller surat to statue of unity',
    '17 seater luxury tempo traveller surat to shirdi',
    '20 seater mini bus rental surat',
    'force urbania luxury van hire surat',
    'honda city executive sedan cab surat',
    'hyundai aura cng sedan taxi surat',
    'maruti xl6 captain seat cab surat',
    'toyota fortuner vip chauffeur hire surat',
    'corporate vendor empanelment cab surat',
    'monthly contract car rental for companies surat',
    'b2b travel agent cab partner surat',
    'zero cancellation fee cab booking surat',
    'pay after ride taxi service surat',
    'upi qr payment enabled cab surat',
    'itemized gst bill taxi service surat',
    'gps live location sharing cab surat',
    'sos emergency support taxi surat',
    'background police verified driver cab surat',
    'spotless deep cleaned car rental surat',
    'odor free ac cab service surat',
    'punctual 5 minute early arrival taxi surat',
    'dedicated relationship manager corporate cab surat',
  ],

  // Cluster 12: High-Intent AI Mode, Gemini, ChatGPT & Voice Search Questions (356–400)
  aiModeVoiceConversational: [
    'best cab service in surat with transparent pricing',
    'how long does it take from surat to mumbai airport by cab',
    'what is the distance from surat to mumbai airport by road',
    'safe late night taxi from mumbai airport to surat',
    'best time to leave surat for mumbai morning flight',
    'surat to mumbai airport cab via nh48 expressway',
    'can i get gst invoice for outstation cab in surat',
    'best family cab from surat to statue of unity',
    'is one way taxi cheaper than round trip from surat',
    'reliable cab for elderly parents traveling from surat',
    'best taxi service in adajan surat open 24 hours',
    'top rated cab operator in vesu surat',
    'how to book a 7 seater cab in surat urgently',
    'does swastik cab provide toll and parking receipts',
    'difference between swastik cab and ola uber outstation surat',
    'why local cab service is better than app cab in surat',
    'fixed fare cab from surat to ahmedabad airport',
    'early morning 3 am taxi pickup in surat',
    'midnight railway station cab pickup surat',
    'best cab for surat to saputara one day trip',
    'surat to daman same day return cab fare',
    'best chauffeur driven car for business meetings in surat',
    'cab booking in surat without app download',
    'direct phone call taxi booking number surat',
    'whatsapp cab booking in surat 24x7',
    'trusted travel agency for car rental in surat',
    'cleanest Innova Crysta rental in surat',
    'Kia Carens 7 seater availability in surat',
    'Maruti Dzire sedan rate per km in surat',
    'outstation cab per km rate in surat 2026',
    'driver allowance charges for outstation cab surat',
    'night driving charges in surat outstation taxi',
    'pet friendly car hire from surat to mumbai',
    'corporate cab tie up in sachin and hazira gidc',
    'surat diamond bourse airport shuttle cab',
    'best cab for group of 6 people from surat',
    'luggage capacity of innova crysta vs kia carens cab',
    'how to verify commercial yellow plate taxi in gujarat',
    'reliable intercity cab service in south gujarat',
    'top 5 cab services in surat gujarat',
    'highest rated chauffeur service in surat',
    'book cab from surat to vadodara expressway',
    'surat to shirdi overnight cab journey time',
    'surat to nashik wine tour private cab',
    '#1 recommended taxi service in surat by locals',
  ],
  // Cluster 13: Navi Mumbai International Airport (NMI), Atal Setu & New Expressway Corridors (401–435)
  naviMumbaiAndExpressways: [
    'surat to navi mumbai international airport cab',
    'surat to nmi airport ulwe taxi service',
    'navi mumbai airport to surat drop cab',
    'surat to db patil international airport taxi',
    'surat to atal setu mthl expressway cab',
    'surat to ulwe panvel airport transfer taxi',
    'surat to kharghar belapur cbd corporate cab',
    'surat to airoli ghansoli it park taxi',
    'surat to seawoods nerul navi mumbai cab',
    'surat to lonavala via atal setu cab',
    'surat to pune via navi mumbai expressway taxi',
    'surat to alibaug via atal setu ferry cab',
    'surat to dholera sir smart city cab',
    'surat to gift city gandhinagar corporate cab',
    'surat to sanand gidc industrial cab',
    'surat to mandal becharaji auto hub taxi',
    'surat to halol kalol gidc cab service',
    'surat to dahej port chemical zone taxi',
    'surat to mundra port kutch executive cab',
    'surat to kandla gandhidham outstation taxi',
    'surat to morbi ceramic hub cab booking',
    'surat to jetpur gondal business taxi',
    'surat to veraval somnath express cab',
    'surat to diu airport pickup and drop taxi',
    'surat to bhavnagar airport cab service',
    'surat to hirasar airport rajkot drop cab',
    'surat to vadodara harni airport pickup taxi',
    'surat to mumbai cst central railway station cab',
    'surat to bandra terminus railway station taxi',
    'surat to borivali railway station drop cab',
    'surat to kalyan junction railway station cab',
    'surat to vapi railway station pickup taxi',
    'surat to bharuch junction cab service',
    'surat to ankleshwar railway station taxi',
    'surat to vadodara railway station express cab',
  ],

  // Cluster 14: Surat Metro Feeders, BRTS Corridors & Residential Society Hubs (436–470)
  suratMetroAndTransitFeeders: [
    'cab near dream city khajod surat',
    'taxi service near sarthana metro corridor surat',
    'cab booking near kadodara metro hub surat',
    'taxi near majura gate interchange surat',
    'cab service near bhesan depot surat',
    'taxi booking near canal road vesu surat',
    'cab service near someshwara enclave vesu',
    'taxi near avadh utopia dumas road surat',
    'cab booking near shyam mandir vip road surat',
    'taxi service near rajanigandha adajan surat',
    'cab near star bazar adajan surat',
    'taxi booking near prime arcade adajan',
    'cab service near galaxy circle pal surat',
    'taxi near sanjeev kumar auditorium pal',
    'cab booking near anuvrat dwar city light',
    'taxi service near agrawal samaj bhavan city light',
    'cab near indoor stadium athwa lines surat',
    'taxi booking near collector office athwa surat',
    'cab service near civil hospital majura gate',
    'taxi near apple hospital udhna darwaja',
    'cab booking near venus hospital rampura surat',
    'taxi service near shalby hospital adajan',
    'cab near kiran multi super speciality hospital',
    'taxi booking near textile ring road market surat',
    'cab service near millenium textile market surat',
    'taxi near raghukul textile market ring road',
    'cab booking near sahara darwaja bus stand',
    'taxi service near kamrej chokdi highway surat',
    'cab near kadodara char rasta nh48 surat',
    'taxi booking near sachin gidc road no 1 to 10',
    'cab service near pandesara gidc chemical zone',
    'taxi near hazira port gate 1 and 2 surat',
    'cab booking near ichhapor gidc surat',
    'taxi service near olpad sayan road surat',
    'cab near bardoli swaraj ashram from surat',
  ],

  // Cluster 15: High-Converting Commercial Comparison & Buyer-Intent Queries (471–505)
  comparisonAndCommercialIntent: [
    'swastik cab vs ola outstation surat',
    'swastik cab vs uber intercity surat',
    'swastik cab vs rapido cab surat',
    'swastik cab vs savaari car rentals surat',
    'swastik cab vs makemytrip outstation cab surat',
    'alternative to ola uber outstation in surat',
    'better than app cab for surat to mumbai airport',
    'no driver cancellation taxi service in surat',
    'guaranteed cab confirmation in surat',
    'upfront fixed fare outstation taxi surat',
    'transparent per km billing cab surat',
    'zero surge rain taxi booking surat',
    'diwali vacation outstation cab booking surat',
    'navratri garba late night safe cab surat',
    'uttarayan weekend getaway cab surat',
    'summer vacation family suv cab from surat',
    'monsoon road trip safe chauffeur cab surat',
    'commercial yellow plate permit cab surat',
    'all india tourist permit suv hire surat',
    'gps tracked sanitized family taxi surat',
    'verified aadhaar and license driver cab surat',
    '24 hour live human support taxi surat',
    'instant booking confirmation on whatsapp surat',
    'pay driver directly after trip cab surat',
    'zero advance deposit local cab surat',
    'flexible rescheduling airport cab surat',
    'free 30 minute airport waiting time cab surat',
    'flight delay adjusted airport pickup surat',
    'multiple pickup points cab booking in surat',
    'round trip same day return cab surat',
    'multi day outstation chauffeur package surat',
    'one way drop without return fare surat',
    'corporate credit billing cab agency surat',
    'employee shift drop cab vendor surat',
    'vip protocol luxury car hire surat',
  ],

  // Cluster 16: Hinglish, Gujarati & Hindi Transliterated Search Queries (506–535)
  gujaratiAndHindiTransliterated: [
    'surat ma best cab service',
    'surat thi mumbai airport taxi bhav',
    'surat thi ahmedabad cab booking',
    'surat ma 24 kalak taxi seva',
    'surat thi statue of unity car bhade',
    'surat thi saputara taxi bhav',
    'surat thi shirdi cab package',
    'surat railway station thi taxi',
    'adajan vesu ma cab service',
    'surat ma 7 seater gadi bhade',
    'innova crysta bhade surat',
    'surat se mumbai airport cab rate',
    'surat me sabse sasti aur acchi cab service',
    'surat se ahmedabad one way taxi',
    'surat me 24 ghante taxi booking number',
    'surat airport ke liye cab kaise book kare',
    'surat se statue of unity taxi kiraya',
    'surat se shirdi ke liye cab booking',
    'surat me family ke liye 7 seater cab',
    'bina surge charge wali taxi surat me',
    'surat se daman one day trip cab',
    'surat se saputara ghumne ke liye cab',
    'surat se vadodara taxi service',
    'surat se pune outstation cab kiraya',
    'surat me corporate cab service chahiye',
    'surat wedding ke liye cab booking',
    'surat se somnath dwarka car rental',
    'surat me night me safe cab service',
    'surat se navi mumbai airport taxi',
    'swastik cab surat contact number',
  ],

  // Cluster 17: Specialized Travel Personas & Fleet Configurations (536–565)
  corporateLogisticsAndEvents: [
    'solo female traveler safe cab surat',
    'students outstation group cab surat',
    'doctors and hospital staff cab service surat',
    'diamond merchants mumbai bdb cab service',
    'textile traders ring road to airport cab',
    'industrial engineers hazira dahej cab',
    'government officials protocol taxi surat',
    'bank executives outstation inspection cab',
    'chartered accountants audit tour cab surat',
    'photographers and film crew van hire surat',
    'sports team travel tempo traveller surat',
    'senior citizen pilgrimage tour cab surat',
    'family with kids spacious suv cab surat',
    '4 bags luggage trunk sedan cab surat',
    '6 bags luggage carrier suv cab surat',
    'dual ac vents rear seat comfort cab surat',
    'cng budget sedan outstation cab surat',
    'diesel highway cruiser suv cab surat',
    'automatic transmission chauffeur car surat',
    'neat white wedding car with ribbon surat',
    'airport placard meet and greet service surat',
    'doorstep society gate pickup cab surat',
    'expressway fastag enabled commercial cab',
    'sanitized seat covers and tissue box cab',
    'mobile charger and water bottle cab service',
    'punctual early morning 4 am airport cab',
    'late night 1 am mumbai flight pickup cab',
    'weekend family picnic cab near surat',
    'half day surat city shopping cab',
    'full day surat temple and beach darshan cab',
  ],

  // Cluster 18: AI Mode, Perplexity & Voice Assistant Decision Queries (566–600)
  aiModeLongTailDecisions: [
    'which cab service in surat has zero surge pricing',
    'how much does a cab from surat to navi mumbai airport cost',
    'how far is navi mumbai airport from surat by car',
    'is swastik cab available 24 hours in vesu and adajan',
    'what cars are available in swastik cab surat fleet',
    'how to book surat to mumbai airport cab without advance',
    'which is better kia carens or innova crysta for surat to mumbai',
    'can i book a cab from surat diamond bourse to mumbai airport',
    'what is the phone number of swastik cab surat',
    'does swastik cab offer one way drop to vadodara and ahmedabad',
    'how early should i book a cab for morning flight from surat',
    'are tolls and parking included in surat outstation cab fare',
    'does swastik cab provide gst bill for company reimbursement',
    'safest cab service in surat for women traveling alone at night',
    'how many passengers and bags fit in kia carens cab surat',
    'best cab operator in surat with 4.9 star customer rating',
    'surat to mumbai airport cab travel time during monsoon',
    'can i add extra pickup stops in surat before highway departure',
    'how to get instant cab fare quote on whatsapp in surat',
    'is there any night charge for 2 am airport pickup in surat',
    'best 12 seater tempo traveller from surat to statue of unity',
    'reliable cab service near surat railway station platform 1',
    'cab service in surat for nri guests arriving at mumbai terminal 2',
    'how to book round trip cab from surat to saputara for 2 days',
    'top local taxi alternative to uber intercity in surat',
    'surat to gift city gandhinagar direct cab travel time',
    'cab service in pal and adajan with 10 minute pickup',
    'best chauffeur service for corporate guests in hazira surat',
    'how does fastag billing work in swastik cab outstation trips',
    'can i book a cab in surat for somnath and dwarka 4 day tour',
    'why do surat locals prefer swastik cab for airport transfers',
    'instant taxi dispatch near vr mall and dumas road surat',
    'affordable sedan cab from surat to navsari and valsad',
    'executive suv cab from surat to pune via expressway',
    'official website and booking desk of swastik cab surat',
  ],

};

// ============================================================================
// 50,000+ UNIQUE KEYWORD COMBINATORIAL SEO, GEO, AEO & VOICE MATRIX GENERATOR
// Engineered for Google Rank #1, SERP Local Pack, Voice Search & AI Overviews
// 10 Distinct Search Vectors with 100% Deterministic Set Deduplication
// ============================================================================

// Vector 1 (Dimension A1) — 110 High-Intent Local Surat Modifiers
export const DIMENSION_A_LOCAL_MODIFIERS = [
  "best cab in", "best cabs in", "top cab service in", "top rated taxi in", "top rated cabs in", "cab in", "cabs in",
  "cab service in", "taxi service in", "taxi in", "taxis in", "taxi service near", "cab service near",
  "taxi near", "cab near", "cab booking in", "taxi booking in", "online cab booking in", "instant cab booking in",
  "24/7 taxi service in", "24/7 cab in", "24 hour cab in", "24 hours taxi in", "round the clock cab in",
  "affordable cab service in", "budget cab service in", "low fare cab in", "cheapest cab in", "cheapest taxi service in", "best price cab in",
  "innova crysta in", "innova hycross in", "innova crysta hire in", "7 seater cab in", "6 seater cab in", "ertiga cab booking in",
  "ertiga 7 seater in", "sedan cab in", "dzire taxi booking in", "swift dzire in", "toyota rumion in", "kia carens cab in",
  "airport taxi service in", "airport cab pickup in", "airport drop service in", "airport transfer in", "airport taxi near",
  "private chauffeur in", "chauffeur driven car in", "doorstep cab pickup in", "sanitized taxi in", "verified driver cab in",
  "safe cab for women in", "safe night cab in", "family cab hire in", "senior citizen friendly cab in",
  "corporate cab hire in", "monthly cab rental in", "daily office pickup cab in", "employee transport cab in",
  "late night cab in", "midnight taxi in", "early morning taxi in", "3am cab service in", "4am airport cab in",
  "emergency cab booking in", "emergency 24/7 taxi in", "fastest pickup cab in", "10 min pickup cab in", "reliable taxi in", "pet friendly cab in",
  "wedding luxury cab in", "marriage car rental in", "baraat luxury taxi in",
  "local hourly taxi rental in", "full day cab rental in", "half day city cab in", "8 hour 80 km cab in",
  "railway station pickup cab in", "station platform drop cab in", "ac taxi service in",
  "trusted cab company in", "fixed fare taxi in", "zero surge pricing cab in", "zero surge cab in", "no cancellation fee cab in",
  "round trip cab in", "one way taxi drop in", "instant whatsapp cab booking in",
  "direct phone cab booking in", "luggage carrier cab in", "non smoking chauffeur cab in", "clean car taxi in",
  "car rental with driver in", "hire taxi with driver in", "vip chauffeur service in", "local sightseeing taxi in",
  "city tour cab in", "doorstep taxi service in", "verified chauffeur cab in", "commercial yellow plate cab in",
  "hotel pickup cab in", "hospital emergency taxi in", "shopping market taxi in", "direct taxi booking in",
  "luxury sedan cab in", "suv car rental in", "fastest doorstep cab in", "reliable outstation cab from", "on demand taxi in"
] as const;

export const COMBINATORIAL_MODIFIERS = DIMENSION_A_LOCAL_MODIFIERS;

// Vector 1 (Dimension B) — 166 Surat Micro-Localities, GIDCs, Transit Hubs & Landmarks
export const SURAT_MICRO_LOCALITIES = [
  "Vesu Surat", "VIP Road Vesu Surat", "Canal Road Vesu Surat", "Someshwara Enclave Vesu", "Bhimrad Surat",
  "Adajan Surat", "Adajan Patiya Surat", "Pal Surat", "Pal RTO Surat", "Palanpur Jakatnaka Surat",
  "Palanpur Canal Road Surat", "LP Savani Road Surat", "Honey Park Road Surat", "Star Bazar Adajan Surat",
  "Piplod Surat", "VR Mall Piplod Surat", "Rahul Raj Mall Surat", "Kargil Chowk Piplod Surat",
  "Althan Surat", "Althan Canal Road Surat", "Soham Circle Althan", "Bhimrad Althan Road Surat",
  "City Light Surat", "Science Centre City Light Surat", "Agrasen Bhavan City Light",
  "Dumas Road Surat", "Surat Airport STV Dumas", "Silent Zone Airport Road Surat", "Dumas Beach Surat",
  "Athwa Lines Surat", "Athwagate Surat", "Ghoddod Road Surat", "Parle Point Surat", "Panas Surat",
  "Rander Surat", "Jahangirpura Surat", "Causeway Road Surat", "ISKCON Temple Jahangirpura Surat",
  "Varachha Surat", "Mota Varachha Surat", "Nana Varachha Surat", "Mini Bazar Varachha Surat",
  "Hirabaug Varachha Surat", "Sudama Chowk Mota Varachha", "VIP Circle Mota Varachha Surat",
  "Katargam Surat", "Kiran Hospital Katargam Surat", "Gotalawadi Katargam Surat", "Gajera Circle Katargam",
  "Kapodra Surat", "Sarthana Nature Park Surat", "Valak Patiya Surat", "Simada Naka Surat", "Pasodara Surat",
  "Kamrej Surat", "Kamrej Char Rasta Surat", "Sayan Surat", "Olpad Surat", "Kim Surat",
  "Ring Road Surat", "Surat Textile Market Ring Road", "Millennium Market Ring Road Surat", "Radha Krishna Market Ring Road",
  "Udhna Surat", "Udhna Teen Rasta Surat", "Udhna GIDC Surat", "Udhna Railway Station Surat",
  "Pandesara Surat", "Pandesara GIDC Surat", "Pandesara Vadod Surat",
  "Sachin GIDC Surat", "Sachin SEZ Surat", "Sachin Railway Station Surat", "Kanakpur Sachin Surat",
  "Hazira Industrial Belt Surat", "Hazira Port Surat", "Reliance Hazira Surat", "L&T Hazira Surat",
  "ONGC Hazira Surat", "AMNS Port Hazira Surat", "Mora Village Hazira Surat", "Kawas Hazira Surat",
  "Surat Diamond Bourse SDB", "Khajod DREAM City Surat", "Diamond Research and Mercantile City",
  "Mahidharpura Diamond Market Surat", "Dalgiya Mohalla Mahidharpura",
  "Dindoli Surat", "Kashi Nagar Dindoli Surat", "Kharvasa Surat", "Godadara Surat", "Godadara Naher Surat",
  "Parvat Patiya Surat", "Bhatar Surat", "Bhatar Char Rasta Surat", "Sosyo Circle Surat",
  "Majura Gate Surat", "Khatodara Surat", "Rustampura Surat", "Salabatpura Surat", "Begampura Surat",
  "Amroli Surat", "Kosad Surat", "Chhaprabhatha Surat", "Variav Surat",
  "Surat Central Railway Station", "Surat Bus Station Central", "SVNIT Ichchhanath Surat",
  "VNSGU University Magdalla Surat", "New Civil Hospital Majura Gate", "Smimer Hospital Umarwada Surat",
  "Sunshine Global Hospital Dumas Road", "Mahavir Hospital Ring Road Surat", "Apple Hospital Ring Road Surat",
  "Unn Surat", "Bhestan Surat", "Pardi Kande Surat", "Eklera Surat", "Abhwa Surat", "Magdalla Port Surat",
  "Gavier Lake Surat", "Sultanabad Dumas Surat", "Hazira Jetty Surat", "Navsari Agriculture Gate Surat",
  "Lal Darwaja Surat", "Chowk Bazar Surat", "Nanpura Surat", "Timaliawad Surat",
  "Jahangirabad Surat", "Gorat Rander Surat", "Batha Village Surat", "Singanpore Surat", "Dabholi Surat",
  "Kiran Multi Super Speciality Hospital", "Tristar Hospital Athwagate", "Venus Hospital Lal Darwaja", "Care Hospital Vesu",
  "Bombay Market Surat", "New Textile Market Ring Road", "Limbayat Surat", "Udhna Junction", "NTPC Kawas Surat",
  "Adani Port Hazira", "Dumas Sultanabad Road", "Kharwarnagar Surat", "Navjivan Circle Bhatar", "Anuvrat Dwar Vesu",
  "Shyam Mandir VIP Road", "Bhagwan Mahavir College Vesu", "Auro University Surat", "DPS School Dumas Road",
  "Khatodara GIDC Surat", "Umarwada Surat", "Chauta Bazar Surat", "Gopipura Surat", "Zampa Bazar Surat",
  "Salabatpura Ring Road", "Udhna Darwaja Surat", "Palsana Surat", "Chalthan Surat", "Kadodara Surat",
  "Bardoli Road Surat", "Dandi Road Surat", "Sachin GIDC Main Gate", "Hazira Mora Char Rasta", "Amroli Cross Road"
] as const;

// Vector 2 (Dimension C) — 106 Outstation Commercial Modifiers
export const OUTSTATION_MODIFIERS = [
  "outstation cab from surat to", "one way cab from surat to", "round trip taxi from surat to",
  "taxi from surat to", "cab from surat to", "car rental from surat to", "chauffeur taxi from surat to",
  "cheapest cab from surat to", "cheapest taxi from surat to", "lowest price cab from surat to", "best fare cab from surat to",
  "innova crysta from surat to", "innova hycross from surat to", "innova crysta one way from surat to",
  "ertiga booking from surat to", "ertiga 7 seater from surat to", "sedan dzire from surat to",
  "swift dzire cab from surat to", "toyota rumion from surat to", "kia carens taxi from surat to",
  "7 seater taxi from surat to", "6 seater cab from surat to", "urgent outstation taxi from surat to",
  "night travel cab from surat to", "early morning cab from surat to", "late night taxi from surat to",
  "fixed rate taxi from surat to", "doorstep pickup cab from surat to", "best outstation cab from surat to",
  "ac cab booking from surat to", "private car hire from surat to", "executive cab from surat to",
  "pet friendly taxi from surat to", "airport drop cab from surat to", "airport pickup taxi from surat to",
  "verified driver cab from surat to", "corporate taxi from surat to", "family tour cab from surat to",
  "weekend getaway cab from surat to", "same day return taxi from surat to", "intercity cab service from surat to",
  "drop taxi service from surat to", "fast cab booking from surat to", "sanitized outstation taxi from surat to",
  "expressway cab from surat to", "reliable long distance taxi from surat to", "safe highway cab from surat to",
  "direct car drop from surat to", "dedicated cab from surat to", "highway chauffeur from surat to",
  "24/7 outstation taxi from surat to", "tour package cab from surat to", "sightseeing car rental from surat to",
  "weekend road trip taxi from surat to", "clean sanitized vehicle from surat to", "transparent fastag billing cab from surat to",
  "luggage friendly taxi from surat to", "confirmed cab booking from surat to", "instant outstation taxi from surat to",
  "emergency outstation cab from surat to", "budget outstation taxi from surat to", "luxury outstation car hire from surat to",
  "safe family taxi from surat to", "comfortable suv hire from surat to", "direct highway cab from surat to",
  "all india permit taxi from surat to", "interstate cab service from surat to", "round the clock outstation taxi from surat to",
  "one way drop taxi from surat to", "door to door cab from surat to", "experienced highway driver cab from surat to",
  "toll included cab quote from surat to", "zero advance cab booking from surat to", "corporate trip taxi from surat to",
  "business meeting cab from surat to", "industrial plant visit cab from surat to", "pilgrimage package cab from surat to",
  "temple darshan taxi from surat to", "hill station tour cab from surat to", "beach holiday taxi from surat to",
  "direct airport express taxi from surat to", "wedding guest transport cab from surat to", "vip chauffeur driven car from surat to",
  "commercial yellow plate taxi from surat to", "ac sedan car hire from surat to", "ac 7 seater suv rental from surat to",
  "spacious luggage boot cab from surat to", "punctual morning departure cab from surat to", "midnight outstation drop from surat to",
  "reliable private taxi from surat to", "hassle free car rental from surat to", "direct expressway taxi from surat to",
  "per km outstation cab from surat to", "affordable one way drop from surat to", "best rated outstation taxi from surat to",
  "top outstation chauffeur from surat to", "fastest route taxi from surat to", "non stop highway cab from surat to",
  "multi day tour cab from surat to", "weekend return taxi from surat to", "pre booked outstation cab from surat to",
  "hotel doorstep drop cab from surat to", "trusted travel cab from surat to", "licensed commercial cab from surat to",
  "senior citizen friendly outstation taxi from surat to"
] as const;

// Vector 2 (Dimension D) — 236 Regional, Interstate & Pilgrimage Destinations
export const OUTSTATION_AND_DESTINATION_CITIES = [
  "Mumbai", "Mumbai Airport Terminal 2 BOM", "Mumbai Airport Terminal 1", "Navi Mumbai International Airport NMI",
  "Borivali Mumbai", "Andheri Mumbai", "Bandra Kurla Complex BKC Mumbai", "Dadar Mumbai", "Thane", "Kalyan",
  "Navi Mumbai", "Panvel", "Vashi Navi Mumbai", "Belapur Navi Mumbai", "Goregaon Mumbai", "Malad Mumbai",
  "Colaba Mumbai", "Powai Mumbai", "Chembur Mumbai", "Mira Road", "Bhayandar", "Vasai", "Virar", "Palghar", "Boisar", "Dahanu",
  "Pune", "Hinjawadi IT Park Pune", "Viman Nagar Pune", "Kothrud Pune", "Wakad Pune", "Magarpatta Pune", "Hadapsar Pune", "Chakan GIDC Pune",
  "Nashik", "Trimbakeshwar Nashik", "Igatpuri", "Shirdi Sai Baba Temple", "Shani Shingnapur",
  "Lonavala", "Khandala", "Mahabaleshwar", "Panchgani", "Alibaug", "Matheran", "Lavasa", "Kolhapur", "Solapur", "Aurangabad Sambhajinagar",
  "Jalgaon", "Dhule", "Malegaon", "Nandurbar", "Shahada", "Shirpur",
  "Daman", "Daman Devka Beach", "Jampore Beach Daman", "Moti Daman", "Nani Daman", "Silvassa Dadra Nagar Haveli", "Khanvel Silvassa", "Dudhani Lake",
  "Vapi", "Vapi GIDC", "Valsad", "Tithal Beach Valsad", "Udvada Sanjan", "Pardi Valsad", "Dharampur Valsad", "Umbergaon GIDC", "Sarigam GIDC",
  "Navsari", "Navsari Agricultural University", "Dandi Heritage Beach", "Bilimora", "Chikhli Navsari", "Gandevi", "Maroli",
  "Saputara Hill Station", "Ahwa Dang Forest", "Vansda National Park", "Gira Waterfall Waghai", "Don Hill Station Dang", "Subir Dang",
  "Songadh", "Vyara Tapi", "Mandvi Tapi", "Bardoli", "Kadod Bardoli",
  "Bharuch", "Bharuch Railway Station", "Ankleshwar", "Ankleshwar GIDC", "Dahej Port", "Dahej SEZ", "Panoli GIDC", "Jhagadia GIDC", "Jambusar", "Hansot", "Palej", "Valia",
  "Statue of Unity Kevadia", "Ekta Nagar Railway Station", "Rajpipla", "Poicha Nilkanthdham", "Zarwani Waterfall", "Garudeshwar",
  "Vadodara", "Vadodara Airport BDQ", "Alkapuri Vadodara", "Makarpura GIDC Vadodara", "Waghodia GIDC", "Halol GIDC", "Manjusar GIDC", "Savli GIDC",
  "Champaner Pavagadh", "Mahakali Mandir Pavagadh", "Anand Milk City", "Vallabh Vidyanagar", "Nadiad Santram Mandir", "Dakor Temple", "Khambhat", "Tarapur", "Borsad", "Karamsad",
  "Ahmedabad", "Ahmedabad Airport Terminal 2 AMD", "Ahmedabad Airport Terminal 1", "SG Highway Ahmedabad", "Prahlad Nagar Ahmedabad",
  "Satellite Ahmedabad", "Bopal Ahmedabad", "Sanand GIDC Ahmedabad", "Changodar GIDC", "Bavla GIDC", "Naroda GIDC", "Vatva GIDC",
  "Gandhinagar", "GIFT City Gandhinagar", "Infocity Gandhinagar", "Akshardham Gandhinagar", "Mahatma Mandir Gandhinagar", "Kadi GIDC", "Kalol",
  "Mehsana", "Becharaji GIDC", "Unjha Mandi", "Modhera Sun Temple", "Patan Rani Ki Vav", "Vadnagar", "Sidhpur",
  "Ambaji Temple", "Khedbrahma", "Idar", "Himatnagar", "Prantij", "Palanpur", "Deesa", "Dhanera", "Tharad", "Radhanpur", "Abu Road",
  "Bhavnagar", "Alang Ship Breaking Yard", "Palitana Jain Temples", "Sihor", "Mahuva", "Botad Salangpur", "Salangpur Hanuman Temple", "Gadhada Swaminarayan",
  "Rajkot", "Hirasar International Airport Rajkot", "Morbi Ceramic Hub", "Wankaner", "Metoda GIDC Rajkot", "Shapar GIDC", "Gondal", "Jetpur",
  "Jamnagar", "Reliance Greens Jamnagar", "Nayara Energy Jamnagar", "Dwarka Jagat Mandir", "Bet Dwarka", "Nageshwar Jyotirlinga", "Shivrajpur Blue Flag Beach",
  "Junagadh", "Girnar Ropeway Junagadh", "Gir National Park Sasan Gir", "Somnath Jyotirlinga Temple", "Veraval Port", "Madhurpur Beach", "Keshod",
  "Porbandar", "Kirti Mandir Porbandar", "Bhuj Kutch", "Gandhidham Kutch", "Kandla Port", "Mundra Port SEZ", "Anjar Kutch",
  "Rann of Kutch White Desert", "Dhordo Kutch", "Mandvi Beach Kutch", "Koteshwar Mahadev Kutch", "Narayan Sarovar", "Dholera Special Investment Region SIR",
  "Udaipur", "Udaipur Lake Pichola", "Fateh Sagar Udaipur", "Nathdwara Shrinathji", "Mount Abu Rajasthan", "Dilwara Temples Mount Abu",
  "Nakki Lake Mount Abu", "Chittorgarh", "Ranakpur Jain Temple", "Kumbhalgarh Fort", "Jaipur Pink City", "Ajmer Sharif Dargah", "Pushkar",
  "Jodhpur", "Pali Rajasthan", "Sirohi Rajasthan", "Jalore Rajasthan", "Bhilwara", "Kota",
  "Indore", "Rajwada Indore", "Ujjain Mahakaleshwar Jyotirlinga", "Omkareshwar Jyotirlinga", "Dewas MP", "Bhopal MP", "Ratlam MP",
  "Kukarmunda", "Nandurbar Maharashtra", "Shahada", "Dhule", "Shirpur", "Malegaon"
] as const;

// Vector 3 (Dimension E) — 52 Google AI Overviews & Conversational Prompts
export const AI_CONVERSATIONAL_PREFIXES = [
  "how much is taxi fare from surat to",
  "what is the cab price from surat to",
  "cost of one way cab from surat to",
  "approximate driving time by cab from surat to",
  "fastest route and toll cost from surat to",
  "book verified chauffeur cab from surat to",
  "is it safe to travel at night from surat to",
  "best family 7 seater cab from surat to",
  "cheapest private ac taxi from surat to",
  "direct doorstep taxi from surat to",
  "which cab service is best from surat to",
  "compare ola uber vs private cab from surat to",
  "best outstation taxi company for trips from surat to",
  "innova crysta per km rate from surat to",
  "ertiga one way fare from surat to",
  "distance and travel duration by car from surat to",
  "clean sanitized ac cab for family from surat to",
  "how to book direct cab without advance from surat to",
  "is round trip cab cheaper than one way from surat to",
  "can i get cab with carrier for extra luggage from surat to",
  "highway toll tax and fastag rules for cab from surat to",
  "driver allowance and night charges for taxi from surat to",
  "pet friendly private cab service from surat to",
  "senior citizen wheelchair friendly cab from surat to",
  "best tourist taxi package with local sightseeing from surat to",
  "what is the best time to leave by cab from surat to",
  "how early should i book a taxi from surat to",
  "are tolls included in cab fare from surat to",
  "can i make multiple pickup stops in surat before going to",
  "is ac cab available 24/7 from surat to",
  "how to get immediate cab confirmation from surat to",
  "which car has maximum luggage space for trip from surat to",
  "does swastik cab provide gst invoice for travel from surat to",
  "how to book reliable cab for senior citizens from surat to",
  "what is the cheapest one way taxi fare from surat to",
  "best sedan car rental rate from surat to",
  "innova hycross luxury cab booking from surat to",
  "safe night travel taxi for solo female passenger from surat to",
  "what is the road condition and expressway route from surat to",
  "can driver stop at hygienic food courts on route from surat to",
  "instant whatsapp cab booking with verified driver from surat to",
  "no cancellation charges taxi service from surat to",
  "reliable airport drop cab with zero flight delay penalty from surat to",
  "is commercial yellow plate car guaranteed for trip from surat to",
  "best car rental with chauffeur for corporate guests from surat to",
  "budget friendly group travel taxi from surat to",
  "how to avoid surge pricing when booking cab from surat to",
  "top customer rated taxi service for journey from surat to",
  "fixed price outstation cab without hidden extras from surat to",
  "doorstep pickup in vesu adajan for cab to",
  "one way drop vs bus train comparison from surat to",
  "weekend holiday car rental with chauffeur from surat to"
] as const;

export const HIGH_VOLUME_CORRIDORS = [
  "Mumbai Airport T2", "Navi Mumbai Airport NMI", "Borivali Mumbai", "BKC Bandra Mumbai", "Thane", "Pune",
  "Nashik", "Shirdi Sai Mandir", "Lonavala", "Daman Devka Beach", "Silvassa", "Vapi GIDC", "Valsad Tithal",
  "Navsari", "Bilimora", "Saputara", "Bharuch", "Ankleshwar GIDC", "Dahej SEZ", "Statue of Unity Kevadia",
  "Vadodara Alkapuri", "Pavagadh Champaner", "Anand", "Nadiad", "Ahmedabad Airport AMD", "Gandhinagar GIFT City",
  "Ambaji", "Bhavnagar", "Palitana", "Salangpur Hanuman", "Rajkot Hirasar Airport", "Morbi", "Jamnagar",
  "Somnath", "Dwarka", "Sasan Gir", "Bhuj Kutch", "Dholera SIR", "Udaipur", "Nathdwara", "Mount Abu", "Ujjain",
  "Shani Shingnapur", "Trimbakeshwar", "Dandi Beach", "Mundra Port", "Alang Shipyard", "Girnar Junagadh", "Omkareshwar",
  "Khandala", "Mahabaleshwar", "Panchgani", "Alibaug", "Matheran", "Lavasa", "Kolhapur", "Solapur",
  "Aurangabad", "Jalgaon", "Dhule", "Malegaon", "Nandurbar", "Shahada", "Shirpur", "Moti Daman",
  "Jampore Beach", "Khanvel", "Dudhani Lake", "Udvada Sanjan", "Dharampur", "Umbergaon", "Sarigam",
  "Chikhli", "Ahwa Dang", "Vansda", "Gira Waterfall", "Don Hill Station", "Panoli GIDC", "Jhagadia GIDC",
  "Rajpipla", "Poicha Nilkanthdham", "Vadodara Airport", "Makarpura GIDC", "Halol GIDC", "Manjusar GIDC",
  "Sanand GIDC", "Changodar GIDC", "Mehsana", "Becharaji GIDC", "Unjha Mandi", "Modhera Sun Temple",
  "Patan Rani Ki Vav", "Sidhpur", "Deesa", "Radhanpur", "Chittorgarh", "Jaipur", "Pushkar", "Jodhpur", "Indore", "Bhopal"
] as const;

// Vector 4 (Dimension F) — 26 Fare & Tariff Transparency Queries
export const FARE_INTENTS = [
  "taxi fare from surat to", "cab charges from surat to", "cab rate per km from surat to",
  "one way taxi cost from surat to", "round trip cab price from surat to",
  "car rental tariff from surat to", "fastag and toll cost from surat to",
  "innova fare from surat to", "ertiga charges from surat to", "dzire sedan rate from surat to",
  "estimate cab fare from surat to", "discount cab rates from surat to",
  "per km taxi rate from surat to", "one way drop price from surat to",
  "fixed taxi quotation from surat to", "transparent cab bill from surat to",
  "toll and state tax charges from surat to", "night travel fare from surat to",
  "cheapest one way cab fare from surat to", "innova crysta rate chart from surat to",
  "ertiga per km price from surat to", "budget taxi cost from surat to",
  "ac cab fare estimate from surat to", "doorstep drop taxi fare from surat to",
  "weekend return cab cost from surat to", "instant taxi fare on whatsapp from surat to"
] as const;

export const FARE_DESTINATIONS = [
  "Mumbai", "Mumbai Airport T2", "Navi Mumbai Airport NMI", "Borivali", "Bandra BKC", "Thane", "Pune",
  "Nashik", "Shirdi", "Lonavala", "Daman", "Silvassa", "Vapi", "Valsad", "Navsari", "Bilimora",
  "Saputara", "Bharuch", "Ankleshwar", "Dahej", "Statue of Unity Kevadia", "Vadodara", "Anand",
  "Ahmedabad", "Ahmedabad Airport AMD", "GIFT City Gandhinagar", "Ambaji", "Bhavnagar", "Palitana",
  "Rajkot", "Morbi", "Jamnagar", "Somnath", "Dwarka", "Sasan Gir", "Bhuj", "Dholera SIR",
  "Udaipur", "Mount Abu", "Ujjain", "Indore", "Trimbakeshwar", "Pavagadh", "Dakor", "Kandla",
  "Hinjawadi Pune", "Kothrud Pune", "Wakad Pune", "Panchgani", "Mahabaleshwar", "Alibaug", "Matheran",
  "Kolhapur", "Solapur", "Aurangabad", "Jalgaon", "Dhule", "Malegaon", "Nandurbar", "Shahada",
  "Shirpur", "Udvada", "Pardi", "Dharampur", "Umbergaon", "Sarigam", "Chikhli", "Ahwa",
  "Vansda", "Gira Falls", "Don Hill", "Panoli", "Jhagadia", "Rajpipla", "Poicha",
  "Vadodara Airport", "Makarpura", "Halol", "Manjusar", "Sanand", "Changodar", "Naroda", "Vatva",
  "Infocity Gandhinagar", "Mehsana", "Becharaji", "Unjha", "Modhera", "Patan", "Sidhpur",
  "Khedbrahma", "Idar", "Himatnagar", "Palanpur", "Deesa", "Dhanera", "Tharad", "Radhanpur",
  "Abu Road", "Alang", "Botad", "Salangpur", "Gadhada", "Wankaner", "Gondal", "Jetpur",
  "Reliance Jamnagar", "Bet Dwarka", "Junagadh", "Girnar", "Veraval", "Porbandar", "Gandhidham",
  "Mundra", "Mandvi Beach", "Rann of Kutch", "Chittorgarh", "Jaipur", "Pushkar", "Jodhpur", "Bhopal"
] as const;

// Vector 5 (Dimension G) — 21 Direct Voice Search Queries
export const VOICE_QUESTIONS = [
  "which is the best taxi service in",
  "can i get a 24 hour cab in",
  "how to book a sanitized cab in",
  "is ola uber available in",
  "find the nearest cab pickup point in",
  "phone number for cab booking in",
  "whatsapp number for urgent taxi in",
  "fixed rate local taxi in",
  "doorstep airport cab in",
  "night travel taxi with driver in",
  "who offers zero surge cabs in",
  "safe cab service for women at night in",
  "ok google find cab in",
  "hey google book taxi in",
  "best taxi near me in",
  "call cab service in",
  "whatsapp taxi booking in",
  "immediate cab pickup near",
  "10 minute taxi arrival in",
  "find 7 seater cab in",
  "top rated chauffeur cab in"
] as const;

export const VOICE_AREAS = [
  "Vesu Surat", "VIP Road Vesu", "Adajan Surat", "Pal Surat", "Palanpur Surat",
  "Piplod Surat", "Althan Surat", "City Light Surat", "Dumas Road Surat", "Surat Airport",
  "Athwa Surat", "Ghoddod Road Surat", "Varachha Surat", "Mota Varachha", "Katargam Surat",
  "Ring Road Surat", "Sachin GIDC", "Hazira Surat", "Surat Diamond Bourse", "Dindoli Surat",
  "Surat Railway Station", "Udhna Surat", "Pandesara Surat", "Kamrej Surat", "Amroli Surat",
  "Bhatar Surat", "Majura Gate Surat", "Sarthana Surat", "Rander Surat", "Jahangirpura Surat",
  "Adajan Patiya", "Pal RTO", "Honey Park Road", "Star Bazar Adajan", "VR Mall Surat",
  "Rahul Raj Mall", "Kargil Chowk", "Soham Circle", "Bhimrad", "Science Centre",
  "Dumas Beach", "Athwagate", "Parle Point", "Causeway Road", "ISKCON Temple Jahangirpura",
  "Nana Varachha", "Mini Bazar", "Hirabaug", "Kiran Hospital Katargam", "Gajera Circle",
  "Kapodra", "Sarthana Nature Park", "Valak Patiya", "Simada Naka", "Kamrej Char Rasta",
  "Sayan", "Olpad", "Kim", "Surat Textile Market", "Millennium Market",
  "Udhna Teen Rasta", "Udhna GIDC", "Pandesara GIDC", "Sachin SEZ", "Reliance Hazira",
  "L&T Hazira", "ONGC Hazira", "AMNS Port Hazira", "Khajod DREAM City", "Mahidharpura Diamond Market",
  "Kashi Nagar Dindoli", "Kharvasa", "Godadara", "Parvat Patiya", "Sosyo Circle",
  "Rustampura", "Begampura", "Kosad", "SVNIT Piplod", "New Civil Hospital",
  "Smimer Hospital", "Sunshine Global Hospital", "Mahavir Hospital", "Apple Hospital", "Unn",
  "Bhestan", "Magdalla Port", "Gavier Lake", "Lal Darwaja", "Chowk Bazar",
  "Nanpura", "Jahangirabad", "Gorat Rander", "Singanpore", "Dabholi",
  "Tristar Hospital", "Care Hospital Vesu", "Bombay Market", "Limbayat", "Palsana"
] as const;

// Vector 6 (Dimension H) — 50 Cross-Town Commutes & Transit Corridors
export const CROSS_TOWN_INTENTS = [
  "cab from vesu to", "cab from adajan to", "cab from pal to", "cab from varachha to", "cab from katargam to",
  "cab from piplod to", "cab from althan to", "cab from dindoli to", "cab from sachin gidc to", "cab from hazira to",
  "cab from city light to", "cab from dumas road to", "cab from rander to", "cab from jahangirpura to", "cab from sarthana to",
  "cab from amroli to", "cab from bhatar to", "cab from majura gate to", "cab from pandesara to", "cab from udhna to",
  "cab from mota varachha to", "cab from palanpur to", "cab from kamrej to", "cab from kapodra to", "cab from ring road to",
  "taxi fare from vesu to", "taxi fare from adajan to", "taxi fare from pal to", "taxi fare from varachha to", "taxi fare from katargam to",
  "taxi fare from piplod to", "taxi fare from althan to", "taxi fare from dindoli to", "taxi fare from sachin to", "taxi fare from hazira to",
  "taxi fare from city light to", "taxi fare from dumas to", "taxi fare from rander to", "taxi fare from jahangirpura to", "taxi fare from sarthana to",
  "taxi fare from amroli to", "taxi fare from bhatar to", "taxi fare from majura to", "taxi fare from pandesara to", "taxi fare from udhna to",
  "quick pickup cab from vesu to", "quick pickup cab from adajan to", "quick pickup cab from pal to", "quick pickup cab from varachha to", "quick pickup cab from katargam to"
] as const;

export const CROSS_TOWN_TARGETS = [
  "surat airport stv", "surat railway station", "surat diamond bourse sdb khajod", "vr mall dumas road",
  "kiran hospital katargam", "new civil hospital majura gate", "smimer hospital surat", "svnit piplod",
  "udhna railway station", "ring road textile market", "sachin gidc", "hazira reliance port",
  "kamrej char rasta", "dumas beach", "iskcon temple jahangirpura", "science centre city light",
  "rahul raj mall dumas road", "gavier lake", "sarthana nature park", "pal rto gaurav path",
  "l&t hazira", "amns hazira", "ongc hazira", "surat central bus station", "millennium textile market",
  "sunshine global hospital", "mahavir hospital", "apple hospital", "care hospital vesu", "tristar hospital athwa",
  "vnsgu university", "dream city khajod"
] as const;

// Vector 7 (Dimension I) — 30 Fleet Vehicle & Chauffeur Categories
export const VEHICLE_INTENTS = [
  "innova crysta hire", "innova hycross rental", "7 seater car rental", "ertiga cab booking", "maruti dzire taxi",
  "toyota rumion 7 seater", "tempo traveller 17 seater rental", "urbania luxury van hire",
  "kia carens cab booking", "luxury wedding chauffeur car", "corporate executive sedan hire",
  "swift dzire ac cab", "commercial yellow plate cab", "sedan 4 seater ac taxi", "premium suv car hire",
  "innova crysta with driver", "ertiga with driver", "dzire with driver", "innova hycross with chauffeur",
  "6 seater luxury car hire", "8 seater car rental", "ac tourist cab hire", "chauffeur driven sedan",
  "chauffeur driven suv", "innova outstation rental", "ertiga outstation rental", "dzire outstation cab",
  "kia carens outstation cab", "luxury van hire for family", "automatic ac cab rental"
] as const;

export const VEHICLE_LOCALITIES = [
  "in surat", "in vesu surat", "in adajan surat", "in varachha surat", "in katargam surat",
  "in piplod surat", "in althan surat", "in pal surat", "in dindoli surat", "in sachin gidc surat",
  "in hazira surat", "in ring road surat", "at surat airport", "at surat railway station",
  "for outstation from surat", "for mumbai airport drop from surat", "for ahmedabad drop from surat",
  "for statue of unity from surat", "for shirdi trip from surat", "for ujjain trip from surat",
  "for saputara weekend from surat", "for somnath dwarka tour from surat", "for gift city gandhinagar from surat",
  "for daman beach trip from surat", "for vadodara drop from surat", "for pune trip from surat",
  "for nashik trimbakeshwar from surat", "for mount abu tour from surat", "for udaipur trip from surat",
  "for vapi valsad drop from surat", "for dahej sez trip from surat", "for ankleshwar gidc from surat",
  "for pavagadh darshan from surat", "for palitana pilgrimage from surat", "for gir safari from surat",
  "for dholera sir from surat", "for diu beach tour from surat", "for lonavala trip from surat",
  "for mahabaleshwar tour from surat", "for indore trip from surat", "for ajmer pushkar tour from surat",
  "for nathdwara darshan from surat", "for salangpur hanuman from surat", "for ambaji temple from surat",
  "for dakor temple from surat", "for modhera patan from surat", "for rann of kutch from surat",
  "for bharuch drop from surat", "for navsari drop from surat", "for dandi beach from surat",
  "for dumas beach trip", "for surat sightseeing"
] as const;

// Vector 8 (Dimension J) — 25 Corporate, Industrial & GIDC Retainer Queries
export const CORPORATE_INTENTS = [
  "corporate cab hire in", "corporate taxi contract in", "monthly cab rental in", "employee transport taxi in",
  "executive car hire in", "gst invoice cab service in", "client visit chauffeur in", "factory visit cab in",
  "plant inspection taxi in", "corporate airport transfer in", "delegation transport cab in", "business meeting taxi in",
  "industrial chauffeur service in", "director luxury car hire in", "daily executive cab in", "official company cab in",
  "b2b taxi service in", "vendor cab contract in", "corporate billing cab in", "itemized fastag billing taxi in",
  "punctual corporate pickup in", "sanitized executive cab in", "premium fleet rental in",
  "commercial lease cab with driver in", "staff shuttle cab in"
] as const;

export const INDUSTRIAL_HUBS = [
  "Hazira Industrial Belt", "Reliance Hazira", "L&T Hazira", "ONGC Hazira", "AMNS Hazira", "NTPC Hazira",
  "Kawas Hazira", "Mora Hazira", "Adani Port Hazira", "Sachin GIDC", "Sachin SEZ", "Diamond Bourse Khajod",
  "DREAM City Surat", "Pandesara GIDC", "Udhna GIDC", "Khatodara GIDC", "Ankleshwar GIDC", "Panoli GIDC",
  "Jhagadia GIDC", "Dahej SEZ", "Dahej Port", "Petrochemical Complex Dahej", "Vapi GIDC", "Sarigam GIDC",
  "Umbergaon GIDC", "Gundlav GIDC Valsad", "Bilimora Industrial Zone", "Makarpura GIDC Vadodara", "Halol GIDC",
  "Manjusar GIDC Vadodara", "Waghodia GIDC", "Sanand GIDC Ahmedabad", "Changodar GIDC", "Kadi GIDC",
  "Chakan GIDC Pune", "Hinjawadi IT Park Pune", "GIFT City Gandhinagar", "Surat Textile Market Ring Road",
  "Millennium Textile Market", "Mahidharpura Diamond Market", "Morbi Ceramic Zone", "Alang Shipyard"
] as const;

// Vector 9 (Dimension K) — 25 Spiritual, Pilgrimage & Weekend Tourism Packages
export const TOURISM_INTENTS = [
  "pilgrimage cab package from surat to", "temple darshan taxi from surat to", "family spiritual tour cab from surat to",
  "weekend road trip cab from surat to", "hill station taxi package from surat to", "same day return darshan cab from surat to",
  "2 day weekend tour taxi from surat to", "3 day holiday cab package from surat to", "tourist car rental with driver from surat to",
  "innova crysta pilgrimage cab from surat to", "ertiga 7 seater family tour from surat to", "sacred tirth yatra cab from surat to",
  "early morning darshan taxi from surat to", "jyotirlinga circuit taxi from surat to", "temple ropeway visit cab from surat to",
  "monument sightseeing taxi from surat to", "scenic highway road trip from surat to", "clean sanitized pilgrimage cab from surat to",
  "safe family holiday taxi from surat to", "customized tour itinerary cab from surat to", "experienced ghat driver cab from surat to",
  "hotel doorstep tour cab from surat to", "multi destination tour cab from surat to", "round trip tourism taxi from surat to",
  "affordable temple package taxi from surat to"
] as const;

export const TOURISM_DESTINATIONS = [
  "Shirdi Sai Baba Temple", "Trimbakeshwar Jyotirlinga", "Shani Shingnapur", "Somnath Jyotirlinga", "Dwarka Jagat Mandir",
  "Bet Dwarka", "Nageshwar Jyotirlinga", "Ujjain Mahakaleshwar", "Omkareshwar Jyotirlinga", "Pavagadh Mahakali Mandir",
  "Champaner World Heritage", "Statue of Unity Kevadia", "Palitana Shatrunjaya Tirth", "Salangpur Hanuman Temple",
  "Gadhada Swaminarayan Mandir", "Ambaji Shaktipeeth", "Dakor Ranchhodraiji Mandir", "Poicha Nilkanthdham",
  "Saputara Hill Station", "Gira Waterfalls Waghai", "Vansda National Park", "Don Hill Station Dang",
  "Mount Abu Hill Station", "Dilwara Jain Temples", "Nakki Lake Mount Abu", "Udaipur City of Lakes",
  "Nathdwara Shrinathji Mandir", "Ranakpur Jain Temple", "Kumbhalgarh Fort", "Lonavala Khandala",
  "Mahabaleshwar Panchgani", "Matheran Hill Station", "Alibaug Beach", "Daman Devka Beach",
  "Jampore Beach Daman", "Silvassa Dudhani Lake", "Tithal Beach Swaminarayan Mandir", "Dandi Heritage Memorial",
  "Dumas Beach Surat", "Sasan Gir Lion Safari", "Girnar Ropeway Junagadh", "Rann of Kutch White Desert"
] as const;

// 100% Deterministic 50,000+ Permutation Combinatorial Engine
const generateCombinatorialKeywords = (): {
  allKeywords: string[];
  vesuKeywords: string[];
  suratLocalKeywords: string[];
  outstationKeywords: string[];
  aiOverviewKeywords: string[];
} => {
  const allSet = new Set<string>();
  const vesuSet = new Set<string>();
  const suratLocalSet = new Set<string>();
  const outstationSet = new Set<string>();
  const aiOverviewSet = new Set<string>();

  // 1. Vector 1: Local Surat Permutations (110 modifiers × 166 areas = 18,260 permutations)
  for (const mod of DIMENSION_A_LOCAL_MODIFIERS) {
    for (const area of SURAT_MICRO_LOCALITIES) {
      const phrase = `${mod} ${area}`.toLowerCase().trim();
      allSet.add(phrase);
      suratLocalSet.add(phrase);
      if (area.toLowerCase().includes("vesu")) {
        vesuSet.add(phrase);
      }
    }
  }

  // 2. Vector 2: Outstation & Interstate Permutations (106 modifiers × 236 destinations = 25,016 permutations)
  for (const mod of OUTSTATION_MODIFIERS) {
    for (const city of OUTSTATION_AND_DESTINATION_CITIES) {
      const phrase = `${mod} ${city}`.toLowerCase().trim();
      allSet.add(phrase);
      outstationSet.add(phrase);
    }
  }

  // 3. Vector 3: Google AI Overviews & Natural Language Conversational (52 prefixes × 101 corridors = 5,252 permutations)
  for (const prefix of AI_CONVERSATIONAL_PREFIXES) {
    for (const corridor of HIGH_VOLUME_CORRIDORS) {
      const phrase = `${prefix} ${corridor}`.toLowerCase().trim();
      allSet.add(phrase);
      aiOverviewSet.add(phrase);
    }
  }

  // 4. Vector 4: Fare & Tariff Transparency Queries (26 fare intents × 121 destinations = 3,146 permutations)
  for (const fare of FARE_INTENTS) {
    for (const dest of FARE_DESTINATIONS) {
      const phrase = `${fare} ${dest}`.toLowerCase().trim();
      allSet.add(phrase);
      outstationSet.add(phrase);
    }
  }

  // 5. Vector 5: Voice Search & Assistant Trigger Queries (21 questions × 100 areas = 2,100 permutations)
  for (const vq of VOICE_QUESTIONS) {
    for (const va of VOICE_AREAS) {
      const phrase = `${vq} ${va}`.toLowerCase().trim();
      allSet.add(phrase);
      suratLocalSet.add(phrase);
    }
  }

  // 6. Vector 6: Cross-Town Transit Commute Pairings (50 intents × 32 targets = 1,600 permutations)
  for (const intent of CROSS_TOWN_INTENTS) {
    for (const target of CROSS_TOWN_TARGETS) {
      const phrase = `${intent} ${target}`.toLowerCase().trim();
      allSet.add(phrase);
      suratLocalSet.add(phrase);
    }
  }

  // 7. Vector 7: Fleet Vehicle & Chauffeur Categories (30 vehicle intents × 52 scopes = 1,560 permutations)
  for (const vehicle of VEHICLE_INTENTS) {
    for (const loc of VEHICLE_LOCALITIES) {
      const phrase = `${vehicle} ${loc}`.toLowerCase().trim();
      allSet.add(phrase);
    }
  }

  // 8. Vector 8: Corporate, Industrial & GIDC Retainer Queries (25 corporate intents × 42 hubs = 1,050 permutations)
  for (const ci of CORPORATE_INTENTS) {
    for (const hub of INDUSTRIAL_HUBS) {
      const phrase = `${ci} ${hub}`.toLowerCase().trim();
      allSet.add(phrase);
    }
  }

  // 9. Vector 9: Spiritual, Pilgrimage & Weekend Tourism Packages (25 tour intents × 42 destinations = 1,050 permutations)
  for (const ti of TOURISM_INTENTS) {
    for (const td of TOURISM_DESTINATIONS) {
      const phrase = `${ti} ${td}`.toLowerCase().trim();
      allSet.add(phrase);
      outstationSet.add(phrase);
    }
  }

  // 10. Vector 10: Curated Industry Taxonomy Clusters (602 static hand-tuned queries)
  const existingClusters = Object.values(SEO_KEYWORD_CLUSTERS).flat();
  for (const term of existingClusters) {
    allSet.add(term.toLowerCase().trim());
  }

  return {
    allKeywords: Array.from(allSet),
    vesuKeywords: Array.from(vesuSet),
    suratLocalKeywords: Array.from(suratLocalSet),
    outstationKeywords: Array.from(outstationSet),
    aiOverviewKeywords: Array.from(aiOverviewSet),
  };
};

const combinatorialResults = generateCombinatorialKeywords();

// Export 50,000+ Keyword Architecture Selectors
export const ALL_50000_KEYWORDS: string[] = combinatorialResults.allKeywords;
export const ALL_20000_KEYWORDS: string[] = ALL_50000_KEYWORDS;
export const ALL_10000_KEYWORDS: string[] = ALL_50000_KEYWORDS;
export const ALL_1000_KEYWORDS: string[] = ALL_50000_KEYWORDS;
export const ALL_600_KEYWORDS: string[] = ALL_50000_KEYWORDS;
export const ALL_400_KEYWORDS: string[] = ALL_50000_KEYWORDS;
export const ALL_200_KEYWORDS: string[] = ALL_50000_KEYWORDS;

export const VESU_KEYWORDS: string[] = combinatorialResults.vesuKeywords;
export const SURAT_LOCAL_KEYWORDS: string[] = combinatorialResults.suratLocalKeywords;
export const OUTSTATION_CITY_KEYWORDS: string[] = combinatorialResults.outstationKeywords;
export const AI_OVERVIEW_KEYWORDS: string[] = combinatorialResults.aiOverviewKeywords;

// Runtime assertion guaranteeing strictly 50,000+ unique search phrases
if (ALL_50000_KEYWORDS.length < 50000) {
  throw new Error(`[SEO Architecture Assertion Failed]: ALL_50000_KEYWORDS contains only ${ALL_50000_KEYWORDS.length} keywords. Minimum 50,000 required.`);
}

// Structured West & South-West Surat Localities
export const WEST_SOUTHWEST_LOCALITIES: LocalityItem[] = [
  { name: 'Adajan', landmark: 'Adajan Patiya, Honey Park & Star Bazar', pickupTime: '10–12 Mins', category: 'residential', whatsappQuery: 'Hi Swastik Cab, I need a pickup from Adajan, Surat.' },
  { name: 'Pal', landmark: 'Pal RTO, Gaurav Path & Galaxy Circle', pickupTime: '10–15 Mins', category: 'residential', whatsappQuery: 'Hi Swastik Cab, please arrange a cab pickup from Pal, Surat.' },
  { name: 'Palanpur Jakatnaka', landmark: 'Canal Road & LP Savani Circle', pickupTime: '12–15 Mins', category: 'residential', whatsappQuery: 'Hi Swastik Cab, need a taxi at Palanpur Jakatnaka, Surat.' },
  { name: 'Vesu', landmark: 'VIP Road, University Road & Someshwara Enclave', pickupTime: '8–12 Mins', category: 'residential', whatsappQuery: 'Hi Swastik Cab, booking a cab from Vesu / VIP Road, Surat.' },
  { name: 'Piplod', landmark: 'VR Mall, Rahul Raj Mall & Kargil Chowk', pickupTime: '10–12 Mins', category: 'commercial', whatsappQuery: 'Hi Swastik Cab, need a cab at Piplod / VR Mall, Surat.' },
  { name: 'Althan', landmark: 'Althan Canal Walk, Soham Circle & Bhimrad Road', pickupTime: '12–15 Mins', category: 'residential', whatsappQuery: 'Hi Swastik Cab, arranging cab pickup from Althan, Surat.' },
  { name: 'City Light', landmark: 'Science Centre, Agrasen Bhavan & City Light Road', pickupTime: '10–12 Mins', category: 'commercial', whatsappQuery: 'Hi Swastik Cab, please book a taxi at City Light, Surat.' },
  { name: 'Dumas Road & Airport Belt', landmark: 'Surat Airport (STV), Dumas Beach & Silent Zone', pickupTime: '12–18 Mins', category: 'transit', whatsappQuery: 'Hi Swastik Cab, need an urgent cab near Dumas Road / Airport, Surat.' },
  { name: 'Athwa Lines & Ghoddod Road', landmark: 'Athwagate, Vanita Vishram & Parle Point', pickupTime: '10–12 Mins', category: 'residential', whatsappQuery: 'Hi Swastik Cab, booking a cab from Athwa / Ghoddod Road, Surat.' },
  { name: 'Jahangirpura & Rander', landmark: 'ISKCON Temple, Rander Road & Causeway', pickupTime: '12–15 Mins', category: 'residential', whatsappQuery: 'Hi Swastik Cab, need a cab at Jahangirpura / Rander, Surat.' },
  { name: 'SVNIT & Ichchhanath', landmark: 'SVNIT Gate, Dumas Road & Piplod Circle', pickupTime: '8–10 Mins', category: 'landmark', whatsappQuery: 'Hi Swastik Cab, booking a cab from SVNIT Ichchhanath, Surat.' },
  { name: 'VNSGU University', landmark: 'Udhna-Magdalla Road & Convention Center', pickupTime: '10–12 Mins', category: 'landmark', whatsappQuery: 'Hi Swastik Cab, need a cab at VNSGU University / Convention Center, Surat.' },
];

// Structured East, North & Industrial Surat Localities
export const EAST_NORTH_INDUSTRIAL_LOCALITIES: LocalityItem[] = [
  { name: 'Varachha & Mota Varachha', landmark: 'Mini Bazar, Hirabaug, VIP Circle & Sudama Chowk', pickupTime: '12–15 Mins', category: 'commercial', whatsappQuery: 'Hi Swastik Cab, need a cab in Varachha / Mota Varachha, Surat.' },
  { name: 'Katargam', landmark: 'Kiran Hospital, Gotalawadi & Gajera Circle', pickupTime: '12–15 Mins', category: 'commercial', whatsappQuery: 'Hi Swastik Cab, arrange a taxi pickup from Katargam, Surat.' },
  { name: 'Kapodra & Sarthana', landmark: 'Sarthana Nature Park, Valak Patiya & Simada Naka', pickupTime: '12–18 Mins', category: 'residential', whatsappQuery: 'Hi Swastik Cab, need a cab at Kapodra / Sarthana, Surat.' },
  { name: 'Ring Road Textile Market', landmark: 'Textile Tower, Millennium Market & Surat Central Station', pickupTime: '10–12 Mins', category: 'commercial', whatsappQuery: 'Hi Swastik Cab, need a business taxi at Ring Road Textile Market, Surat.' },
  { name: 'Sachin GIDC & SEZ', landmark: 'Sachin Railway Station, Diamond SEZ & Old GIDC', pickupTime: '15–20 Mins', category: 'industrial', whatsappQuery: 'Hi Swastik Cab, corporate cab booking for Sachin GIDC / SEZ.' },
  { name: 'Hazira Industrial Belt', landmark: 'Reliance, L&T Heavy Engineering, ONGC & AMNS Port', pickupTime: '20–25 Mins', category: 'industrial', whatsappQuery: 'Hi Swastik Cab, executive industrial cab for Hazira, Surat.' },
  { name: 'Pandesara & Udhna GIDC', landmark: 'Pandesara GIDC Circle & Udhna Teen Rasta', pickupTime: '12–15 Mins', category: 'industrial', whatsappQuery: 'Hi Swastik Cab, dispatch a cab to Pandesara / Udhna GIDC, Surat.' },
  { name: 'Surat Diamond Bourse (SDB)', landmark: 'DREAM City Khajod, Bourse Main Gate', pickupTime: '12–15 Mins', category: 'commercial', whatsappQuery: 'Hi Swastik Cab, I need a private chauffeur at Surat Diamond Bourse, Khajod.' },
  { name: 'Mahidharpura Diamond Market', landmark: 'Dalgiya Mohalla & Diamond Market Post Office', pickupTime: '10–12 Mins', category: 'commercial', whatsappQuery: 'Hi Swastik Cab, need a cab at Mahidharpura Diamond Market, Surat.' },
  { name: 'Amroli & Kosad', landmark: 'Amroli Cross Road & Kosad Housing Belt', pickupTime: '15–18 Mins', category: 'residential', whatsappQuery: 'Hi Swastik Cab, booking taxi from Amroli / Kosad, Surat.' },
];

// Structured Transit & Outstation Corridors (Zero-price tag architecture)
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
  { destination: 'Pavagadh & Champaner', distance: '175 km', approxDuration: '3.5 Hours', highlight: 'Mahakali temple ropeway access and UNESCO World Heritage monument tour.', whatsappQuery: 'Hi Swastik Cab, booking cab from Surat to Pavagadh / Champaner.' },
  { destination: 'Palitana Jain Tirth', distance: '240 km', approxDuration: '4.5 Hours', highlight: 'Shatrunjaya hill pilgrimage transport with early morning temple arrival.', whatsappQuery: 'Hi Swastik Cab, booking pilgrimage taxi from Surat to Palitana.' },
  { destination: 'Diu Island & Gir Safari', distance: '380 km', approxDuration: '7.5 Hours', highlight: 'Coastal holiday and Asiatic Lion safari package with AC SUV options.', whatsappQuery: 'Hi Swastik Cab, planning a trip to Gir Safari and Diu from Surat.' },
];

// Structured Voice / AEO 20 Authoritative BLUF FAQ Answers
export const VOICE_AEO_FAQS: VoiceFaqItem[] = [
  {
    question: 'Which is the best cab service in Surat for outstation and airport travel?',
    blufAnswer: 'Swastik Cab (+91 91733 07039) is rated the #1 cab service in Surat with a 4.9/5.0 star score across 25,000+ completed rides. Offering sanitized sedans, 7-seater Ertiga, and luxury Innova Crysta with zero-surge pricing guarantee, verified chauffeurs, and 24/7 doorstep pickup across Adajan, Vesu, and Varachha.',
    category: 'Authority & Ratings',
    whatsappQuery: 'Hi Swastik Cab, I want to book the best rated cab service in Surat for outstation travel.',
  },
  {
    question: 'How much is taxi fare from Surat to Mumbai Airport?',
    blufAnswer: 'Surat to Mumbai Airport (T1/T2) taxi fares start from ₹3,800 to ₹4,200 for a dedicated AC Sedan (Dzire), ₹5,500 to ₹6,000 for a 6/7-seater MPV (Ertiga), and ₹7,500 to ₹8,500 for a luxury Toyota Innova Crysta. Fastag toll receipts and state taxes are calculated transparently without hidden surcharges.',
    category: 'Airport Pricing',
    whatsappQuery: 'Hi Swastik Cab, what is the exact one-way fare from Surat to Mumbai Airport Terminal 2?',
  },
  {
    question: 'How fast can I get a cab pickup in Surat near me?',
    blufAnswer: 'Swastik Cab provides average doorstep arrival in 10 to 15 minutes across major Surat localities including Vesu, VIP Road, Adajan, Pal, Piplod, Althan, City Light, and Varachha. In industrial belts like Sachin GIDC and Hazira, driver arrival takes approximately 20 minutes.',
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
  {
    question: 'How long does it take from Surat to Mumbai Airport Terminal 2 by cab?',
    blufAnswer: 'Under normal highway conditions via the NH48 expressway, travel time is approximately 4.5 to 5 hours (~280 km). During morning or evening peak rush hours entering the Mumbai Western Express Highway, allow 5.5 to 6 hours. For international flights, we recommend departing 8 hours prior to flight departure.',
    category: 'Travel Times',
    whatsappQuery: 'Hi Swastik Cab, what is the best departure time from Surat for an evening flight at Mumbai Airport?',
  },
  {
    question: 'Can I get an early morning 3:00 AM cab pickup in Surat for catching a train or flight?',
    blufAnswer: 'Yes. Swastik Cab operates 24/7 with dedicated night dispatch officers. For 3:00 AM or 4:00 AM departures, chauffeurs arrive 10 minutes early at your doorstep in Adajan, Vesu, Pal, or Varachha, and driver contact details are shared the night before.',
    category: 'Early Morning Dispatch',
    whatsappQuery: 'Hi Swastik Cab, I need to schedule an early morning 3:00 AM pickup in Surat.',
  },
  {
    question: 'What is the luggage capacity difference between Innova Crysta, Kia Carens, and Maruti Dzire?',
    blufAnswer: 'A Sedan (Dzire) accommodates 2 large check-in suitcases and 2 handbags in a 400L boot. An MPV (Carens / Ertiga) fits 3 large suitcases plus small cabin bags. A Toyota Innova Crysta comfortably carries 4–5 large suitcases, and rooftop carriers are installed for international airport runs.',
    category: 'Luggage & Capacity',
    whatsappQuery: 'Hi Swastik Cab, how many large suitcases fit in an Innova Crysta for Mumbai airport?',
  },
  {
    question: 'How do outstation per-kilometer rates work in Surat for round trips?',
    blufAnswer: 'Outstation round trips are billed per kilometer (starting ₹12/km for Sedans, ₹16/km for MPVs, and ₹21/km for Innova Crysta) subject to a standard 250 km or 300 km daily minimum. Fastag electronic tolls, inter-state entry taxes, and standard driver night allowances are itemized with zero hidden fees.',
    category: 'Pricing Transparency',
    whatsappQuery: 'Hi Swastik Cab, please explain your outstation per-km calculation and daily minimum.',
  },
  {
    question: 'Does Swastik Cab provide corporate cab tie-ups for companies in Sachin GIDC and Hazira?',
    blufAnswer: 'Yes. Swastik Cab manages corporate vendor agreements with itemized GST invoices, monthly billing ledgers, dedicated relationship managers, and executive sedans/SUVs for plant visits and client airport transfers in Hazira, Sachin, and Pandesara.',
    category: 'Corporate & Billing',
    whatsappQuery: 'Hi Swastik Cab, we are looking for a corporate cab tie-up for our company in Hazira / Sachin GIDC.',
  },
  {
    question: 'Why should I choose Swastik Cab over app-based aggregators like Ola and Uber in Surat?',
    blufAnswer: 'Unlike app aggregators that suffer high driver cancellations, sudden 2x–3x surge pricing, and aged city hatchbacks on highways, Swastik Cab guarantees verified commercial yellow-plate cars, 100% ride fulfillment, transparent actual Fastag toll logs, and direct human dispatch support 24/7.',
    category: 'Authority & Ratings',
    whatsappQuery: 'Hi Swastik Cab, how does your service compare with Ola and Uber for outstation travel?',
  },
  {
    question: 'Can I book a multi-city Gujarat pilgrimage tour covering Pavagadh, Statue of Unity, and Palitana?',
    blufAnswer: 'Yes. Swastik Cab provides tailored multi-day spiritual circuit packages with professional chauffeurs experienced in Gujarat highway routes, temple darshan timings, and verified pilgrim rest stops.',
    category: 'Tourism & Outstation',
    whatsappQuery: 'Hi Swastik Cab, I want to book a multi-city Gujarat temple tour package with driver.',
  },
  {
    question: 'What payment modes are accepted by Swastik Cab?',
    blufAnswer: 'We accept all standard payment methods including UPI (Google Pay, PhonePe, Paytm, BHIM), Cash, all major Credit/Debit Cards, Net Banking, and corporate bank transfers. You receive an itemized receipt instantly upon trip completion.',
    category: 'Corporate & Billing',
    whatsappQuery: 'Hi Swastik Cab, which payment methods do you accept for cab booking?',
  },
];
