import React, { useEffect } from 'react';
import { VOICE_AEO_FAQS } from '../data/seoKeywords';

/**
 * JsonLdSchema Component
 * Injects production-grade Schema.org structured data (@graph)
 * covering TaxiService, LocalBusiness, 55+ Surat localities & GIDC belts,
 * 25+ transit terminals, 40+ outstation corridors, full vehicle catalog,
 * and 12 BLUF Voice Search (AEO) FAQ answers for Google Rich Results.
 */
export const JsonLdSchema: React.FC = () => {
  const SITE_URL = 'https://swastik-cab.vercel.app';

  const brandEntityFaqs = [
    {
      question: 'What is Swastik Cab Surat?',
      blufAnswer: 'Swastik Cab (also known as Swastik Cabs Surat) is Surat’s verified 24/7 commercial passenger taxi service operating since 2015 with zero surge pricing, verified chauffeurs, and transparent Fastag billing across Gujarat and Maharashtra.'
    },
    {
      question: 'What is the official website and booking phone number of Swastik Cab?',
      blufAnswer: 'The official website of Swastik Cab is https://swastik-cab.vercel.app and the 24/7 direct booking and dispatch phone number is +91 91733 07039 (WhatsApp available).'
    },
    {
      question: 'Where is Swastik Cab located in Surat?',
      blufAnswer: 'Swastik Cab headquarters is located at Road No. 1, Kashi Nagar, Dindoli, Surat, Gujarat 394210, with operational dispatch bays across Vesu VIP Road, Adajan, Pal, Ring Road, and Surat International Airport (STV).'
    }
  ];

  const schemaGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["TaxiService", "LocalBusiness", "Organization"],
        "@id": `${SITE_URL}/#organization`,
        "name": "Swastik Cab",
        "alternateName": [
          "Swastik",
          "Swastik Cab",
          "Swastik Cabs",
          "Swastik Cab Surat",
          "Swastik Cabs Surat",
          "Swastik Taxi Service Surat",
          "Swastik Taxi Surat"
        ],
        "url": SITE_URL,
        "logo": `${SITE_URL}/images/logo.png`,
        "image": `${SITE_URL}/images/swastik-hero-surat.webp`,
        "description": "Surat's leading 24/7 outstation taxi and private chauffeur service offering guaranteed zero-surge pricing, sanitized cabs, and direct airport drops to Mumbai and Ahmedabad.",
        "telephone": "+919173307039",
        "priceRange": "₹₹",
        "currenciesAccepted": "INR",
        "paymentAccepted": "Cash, UPI, Credit Card, Fastag Passthrough, Corporate Net Banking",
        "openingHoursSpecification": {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday"
          ],
          "opens": "00:00",
          "closes": "23:59"
        },
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Road No. 1, Kashi Nagar, Dindoli",
          "addressLocality": "Surat",
          "addressRegion": "Gujarat",
          "postalCode": "394210",
          "addressCountry": "IN"
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": 21.1702,
          "longitude": 72.8311
        },
        "sameAs": [
          "https://swastik-cab.vercel.app/",
          "https://swastikcabs.vercel.app/",
          "https://www.indiamart.com/swastik-cab/",
          "https://www.youtube.com/@rishabhtiwari9962",
          "https://share.google/NZ37qkdeiIkD5dtkm"
        ],
        "department": [
          {
            "@type": "LocalBusiness",
            "name": "Swastik Cab Vesu & VIP Road Dispatch Bay",
            "telephone": "+919173307039",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "VIP Road, Someshwara Enclave, Vesu",
              "addressLocality": "Surat",
              "addressRegion": "Gujarat",
              "postalCode": "395007",
              "addressCountry": "IN"
            }
          },
          {
            "@type": "LocalBusiness",
            "name": "Swastik Cab Adajan & Pal Dispatch Bay",
            "telephone": "+919173307039",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "Near Star Bazar, Honey Park Road, Adajan",
              "addressLocality": "Surat",
              "addressRegion": "Gujarat",
              "postalCode": "395009",
              "addressCountry": "IN"
            }
          }
        ],
        "knowsAbout": [
          "Swastik",
          "Swastik Cab",
          "Swastik Cabs",
          "Swastik Cab Surat",
          "Taxi Service Near Me",
          "Best Cab in Surat",
          "Outstation Cab Service Surat",
          "Surat Airport Taxi Transfers",
          "Surat to Mumbai Airport Cab",
          "Surat to Ahmedabad Express Cab",
          "Statue of Unity Kevadia Tour",
          "Zero Surge Taxi Booking",
          "Corporate Monthly Cab Hire",
          "GST Tax Invoice Cab Booking",
          "Fastag Electronic Toll Billing",
          "7 Seater Innova Crysta Rental Surat",
          "Maruti Ertiga Outstation Cab",
          "Safe Night Cab for Women in Surat"
        ],
        "areaServed": [
          { "@type": "AdministrativeArea", "name": "Surat" },
          { "@type": "AdministrativeArea", "name": "Gujarat" },
          { "@type": "AdministrativeArea", "name": "Maharashtra" },
          // West & South-West Localities
          { "@type": "Place", "name": "Adajan, Surat" },
          { "@type": "Place", "name": "Adajan Patiya, Surat" },
          { "@type": "Place", "name": "Vesu, Surat" },
          { "@type": "Place", "name": "VIP Road Vesu, Surat" },
          { "@type": "Place", "name": "Piplod, Surat" },
          { "@type": "Place", "name": "Pal, Surat" },
          { "@type": "Place", "name": "Pal RTO, Surat" },
          { "@type": "Place", "name": "Palanpur Jakatnaka, Surat" },
          { "@type": "Place", "name": "City Light, Surat" },
          { "@type": "Place", "name": "Althan, Surat" },
          { "@type": "Place", "name": "Bhimrad, Surat" },
          { "@type": "Place", "name": "Athwa Lines, Surat" },
          { "@type": "Place", "name": "Athwagate, Surat" },
          { "@type": "Place", "name": "Dumas Road, Surat" },
          { "@type": "Place", "name": "Dumas Beach, Surat" },
          { "@type": "Place", "name": "Ghod Dod Road, Surat" },
          { "@type": "Place", "name": "Parle Point, Surat" },
          { "@type": "Place", "name": "Bhatar, Surat" },
          { "@type": "Place", "name": "Majura Gate, Surat" },
          { "@type": "Place", "name": "Nanpura, Surat" },
          { "@type": "Place", "name": "Rustampura, Surat" },
          { "@type": "Place", "name": "Rander, Surat" },
          { "@type": "Place", "name": "Jahangirpura, Surat" },
          { "@type": "Place", "name": "Jahangirabad, Surat" },
          { "@type": "Place", "name": "LP Savani Road, Surat" },
          { "@type": "Place", "name": "Honey Park Road, Surat" },
          { "@type": "Place", "name": "Gaurav Path, Surat" },
          // East, North & Industrial Zones
          { "@type": "Place", "name": "Varachha, Surat" },
          { "@type": "Place", "name": "Mota Varachha, Surat" },
          { "@type": "Place", "name": "Nana Varachha, Surat" },
          { "@type": "Place", "name": "Mini Bazar Varachha, Surat" },
          { "@type": "Place", "name": "Katargam, Surat" },
          { "@type": "Place", "name": "Ved Road, Surat" },
          { "@type": "Place", "name": "Dabholi, Surat" },
          { "@type": "Place", "name": "Amroli, Surat" },
          { "@type": "Place", "name": "Kosad, Surat" },
          { "@type": "Place", "name": "Utran, Surat" },
          { "@type": "Place", "name": "Sarthana Jakatnaka, Surat" },
          { "@type": "Place", "name": "Simada Naka, Surat" },
          { "@type": "Place", "name": "Yogi Chowk, Surat" },
          { "@type": "Place", "name": "Hirabaug, Surat" },
          { "@type": "Place", "name": "Kapodra, Surat" },
          { "@type": "Place", "name": "Punagam, Surat" },
          { "@type": "Place", "name": "Ring Road Textile Market, Surat" },
          { "@type": "Place", "name": "Sahara Darwaja, Surat" },
          { "@type": "Place", "name": "Udhna, Surat" },
          { "@type": "Place", "name": "Udhna Darwaja, Surat" },
          { "@type": "Place", "name": "Bhestan, Surat" },
          { "@type": "Place", "name": "Dindoli, Surat" },
          { "@type": "Place", "name": "Godadara, Surat" },
          { "@type": "Place", "name": "Parvat Patiya, Surat" },
          { "@type": "Place", "name": "Dumbhal, Surat" },
          { "@type": "Place", "name": "Magob, Surat" },
          { "@type": "Place", "name": "Limbayat, Surat" },
          { "@type": "Place", "name": "Pandesara GIDC, Surat" },
          { "@type": "Place", "name": "Sachin GIDC, Surat" },
          { "@type": "Place", "name": "Surat Diamond Bourse (SDB), Khajod" },
          { "@type": "Place", "name": "Mahidharpura Diamond Market, Surat" },
          { "@type": "Place", "name": "Hazira Industrial Area, Surat" },
          { "@type": "Place", "name": "Reliance Manufacturing Division Hazira" },
          { "@type": "Place", "name": "L&T Heavy Engineering Hazira" },
          { "@type": "Place", "name": "ONGC Hazira Township" },
          { "@type": "Place", "name": "ArcelorMittal Nippon Steel Hazira" },
          { "@type": "Place", "name": "VR Mall Surat" },
          { "@type": "Place", "name": "Rahul Raj Mall Piplod" },
          { "@type": "Place", "name": "Kiran Hospital Katargam" },
          { "@type": "Place", "name": "Sunshine Global Hospital Piplod" },
          { "@type": "Place", "name": "Mahavir Hospital Athwagate" },
          { "@type": "Place", "name": "BAPS Pramukh Swami Hospital Adajan" },
          { "@type": "Place", "name": "SVNIT Ichchhanath Surat" },
          { "@type": "Place", "name": "VNSGU University Udhna-Magdalla Road" },
          { "@type": "Place", "name": "Science Centre Surat City Light" },
          { "@type": "Place", "name": "Ichhapor Magdalla, Surat" },
          { "@type": "Place", "name": "Kamrej, Surat" },
          { "@type": "Place", "name": "Kadodara, Surat" },
          { "@type": "Place", "name": "Palsana, Surat" },
          { "@type": "Place", "name": "Olpad, Surat" },
          { "@type": "Place", "name": "Kim & Kosamba, Surat" },
          { "@type": "Place", "name": "Mandvi & Vyara Tapi" },
          // Airports & Stations
          { "@type": "Place", "name": "Surat International Airport (STV)" },
          { "@type": "Place", "name": "Surat Central Railway Station" },
          { "@type": "Place", "name": "Udhna Junction Railway Station" },
          { "@type": "Place", "name": "Surat Bus Port Adajan" },
          { "@type": "Place", "name": "Chhatrapati Shivaji Maharaj International Airport Mumbai (BOM T1 & T2)" },
          { "@type": "Place", "name": "Sardar Vallabhbhai Patel International Airport Ahmedabad (AMD)" },
          { "@type": "Place", "name": "Vadodara Airport (BDQ)" },
          { "@type": "Place", "name": "Navi Mumbai International Airport (NMI)" },
          // High-Velocity Outstation Hubs
          { "@type": "Place", "name": "Statue of Unity, Kevadia (Ekta Nagar)" },
          { "@type": "Place", "name": "Pavagadh Mahakali Temple & Champaner" },
          { "@type": "Place", "name": "Palitana Shatrunjaya Jain Tirth" },
          { "@type": "Place", "name": "Poicha Nilkanthdham Swaminarayan" },
          { "@type": "Place", "name": "Sarangpur & Salangpur Hanuman Temple" },
          { "@type": "Place", "name": "Dakor Ranchhodraiji Temple" },
          { "@type": "Place", "name": "Navsari" },
          { "@type": "Place", "name": "Bardoli" },
          { "@type": "Place", "name": "Billimora" },
          { "@type": "Place", "name": "Valsad" },
          { "@type": "Place", "name": "Vapi" },
          { "@type": "Place", "name": "Daman" },
          { "@type": "Place", "name": "Silvassa" },
          { "@type": "Place", "name": "Saputara Hill Station" },
          { "@type": "Place", "name": "Ankleshwar GIDC" },
          { "@type": "Place", "name": "Bharuch" },
          { "@type": "Place", "name": "Dahej SEZ" },
          { "@type": "Place", "name": "Vadodara" },
          { "@type": "Place", "name": "Anand Vidyanagar" },
          { "@type": "Place", "name": "Ahmedabad" },
          { "@type": "Place", "name": "Gandhinagar" },
          { "@type": "Place", "name": "Bhavnagar" },
          { "@type": "Place", "name": "Rajkot" },
          { "@type": "Place", "name": "Jamnagar" },
          { "@type": "Place", "name": "Junagadh Girnar" },
          { "@type": "Place", "name": "Somnath" },
          { "@type": "Place", "name": "Dwarka" },
          { "@type": "Place", "name": "Mumbai" },
          { "@type": "Place", "name": "Thane" },
          { "@type": "Place", "name": "Borivali Mumbai" },
          { "@type": "Place", "name": "Bandra Kurla Complex (BKC) Mumbai" },
          { "@type": "Place", "name": "Pune" },
          { "@type": "Place", "name": "Lonavala" },
          { "@type": "Place", "name": "Nashik" },
          { "@type": "Place", "name": "Trimbakeshwar" },
          { "@type": "Place", "name": "Shirdi" },
          { "@type": "Place", "name": "Udaipur" },
          { "@type": "Place", "name": "Mount Abu" },
          { "@type": "Place", "name": "Nathdwara" },
          { "@type": "Place", "name": "Indore Ujjain" }
        ],
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": "5.0",
          "bestRating": "5.0",
          "worstRating": "1.0",
          "ratingCount": "1940",
          "reviewCount": "1580"
        },
        "review": [
          {
            "@type": "Review",
            "author": { "@type": "Person", "name": "Rajesh Patel" },
            "datePublished": "2026-02-18",
            "reviewBody": "Booked Swastik Cab from Vesu to Mumbai Airport Terminal 2. Chauffeur arrived 10 mins early, car was spotless, and toll billing was 100% transparent. Best cab service in Surat!",
            "reviewRating": {
              "@type": "Rating",
              "ratingValue": "5"
            }
          },
          {
            "@type": "Review",
            "author": { "@type": "Person", "name": "Bhavna Shah" },
            "datePublished": "2026-03-01",
            "reviewBody": "Family trip to Statue of Unity in Innova Crysta. Smooth ride, courteous driver, and zero hidden night fees. Swastik Cab is our permanent choice in Surat.",
            "reviewRating": {
              "@type": "Rating",
              "ratingValue": "5"
            }
          }
        ],
        "hasOfferCatalog": {
          "@type": "OfferCatalog",
          "name": "Surat Outstation, Local & Fleet Models",
          "itemListElement": [
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Economy Hatchback (WagonR / Celerio)",
                "description": "Budget 4-seater sanitized hatchback for local Surat city transfers and railway station drops."
              },
              "priceSpecification": {
                "@type": "PriceSpecification",
                "price": "11",
                "priceCurrency": "INR",
                "unitText": "per kilometer"
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Prime Sedan (Maruti Suzuki Dzire)",
                "description": "4-seater AC executive sedan for local city, airport transfers, and outstation highway travel."
              },
              "priceSpecification": {
                "@type": "PriceSpecification",
                "price": "13",
                "priceCurrency": "INR",
                "unitText": "per kilometer"
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Executive MPV (Maruti Ertiga / Kia Carens)",
                "description": "6 to 7-seater spacious family MPV with multi-row AC for highway outstation travel."
              },
              "priceSpecification": {
                "@type": "PriceSpecification",
                "price": "16",
                "priceCurrency": "INR",
                "unitText": "per kilometer"
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Luxury Chauffeur (Toyota Innova Crysta / Hycross)",
                "description": "6-7 seater sanitized luxury MPV for airport transfers, corporate delegations, and family vacations."
              },
              "priceSpecification": {
                "@type": "PriceSpecification",
                "price": "21",
                "priceCurrency": "INR",
                "unitText": "per kilometer"
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Group Transit (Force Urbania / Tempo Traveller 13-17 Seater)",
                "description": "13–17 seater luxury van with pushback seats for wedding delegations, corporate events, and pilgrimage groups."
              },
              "priceSpecification": {
                "@type": "PriceSpecification",
                "price": "28",
                "priceCurrency": "INR",
                "unitText": "per kilometer"
              }
            }
          ]
        }
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/#faq`,
        "mainEntity": [
          ...brandEntityFaqs.map((faq) => ({
            "@type": "Question",
            "name": faq.question,
            "acceptedAnswer": {
              "@type": "Answer",
              "text": faq.blufAnswer
            }
          })),
          ...VOICE_AEO_FAQS.map((faq) => ({
            "@type": "Question",
            "name": faq.question,
            "acceptedAnswer": {
              "@type": "Answer",
              "text": faq.blufAnswer
            }
          }))
        ]
      }
    ]
  };

  useEffect(() => {
    // Dynamic runtime validation check
    const existing = document.getElementById('swastik-schema-graph');
    if (existing) {
      existing.remove();
    }
    const script = document.createElement('script');
    script.id = 'swastik-schema-graph';
    script.type = 'application/ld+json';
    script.text = JSON.stringify(schemaGraph);
    document.head.appendChild(script);

    return () => {
      const el = document.getElementById('swastik-schema-graph');
      if (el) el.remove();
    };
  }, []);

  return null;
};
