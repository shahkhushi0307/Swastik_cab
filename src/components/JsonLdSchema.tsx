import React, { useEffect } from 'react';

/**
 * JsonLdSchema Component
 * Injects production-grade Schema.org structured data (@graph)
 * covering TaxiService, LocalBusiness, OfferCatalog, and rich FAQPage
 * for Google Rich Results, AI Overviews (GEO), and Voice Search (AEO).
 */
export const JsonLdSchema: React.FC = () => {
  const schemaGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["TaxiService", "LocalBusiness"],
        "@id": "https://swastik-cab.vercel.app/#organization",
        "name": "Swastik Cab",
        "alternateName": "Swastik Cabs Surat",
        "url": "https://swastik-cab.vercel.app",
        "logo": "https://swastik-cab.vercel.app/images/logo.png",
        "image": "https://swastik-cab.vercel.app/images/swastik-hero-surat.webp",
        "description": "Surat's leading 24/7 outstation taxi and private chauffeur service offering guaranteed zero-surge pricing, sanitized cabs, and direct airport drops to Mumbai and Ahmedabad.",
        "telephone": "+919173307039",
        "priceRange": "₹₹",
        "currenciesAccepted": "INR",
        "paymentAccepted": "Cash, UPI, Credit Card, Fastag Passthrough",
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
          "streetAddress": "Maa Anandi Township, Royal Star Township, Maa Krupa Society, Deladva Gam",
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
        "areaServed": [
          { "@type": "AdministrativeArea", "name": "Surat" },
          { "@type": "Place", "name": "Adajan, Surat" },
          { "@type": "Place", "name": "Vesu, Surat" },
          { "@type": "Place", "name": "Piplod, Surat" },
          { "@type": "Place", "name": "Pal, Surat" },
          { "@type": "Place", "name": "Varachha, Surat" },
          { "@type": "Place", "name": "Katargam, Surat" },
          { "@type": "Place", "name": "Ring Road, Surat" },
          { "@type": "Place", "name": "Dumas Road, Surat" },
          { "@type": "Place", "name": "Surat International Airport (STV)" },
          { "@type": "Place", "name": "Surat Central Railway Station" },
          { "@type": "Place", "name": "Chhatrapati Shivaji Maharaj International Airport Mumbai (BOM)" },
          { "@type": "Place", "name": "Sardar Vallabhbhai Patel International Airport Ahmedabad (AMD)" },
          { "@type": "Place", "name": "Statue of Unity, Kevadia" }
        ],
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": "4.9",
          "bestRating": "5.0",
          "worstRating": "1.0",
          "ratingCount": "1840",
          "reviewCount": "1420"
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
          }
        ],
        "hasOfferCatalog": {
          "@type": "OfferCatalog",
          "name": "Surat Outstation & Local Taxi Tariffs",
          "itemListElement": [
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Economy Hatchback (WagonR / Celerio)",
                "description": "Budget 4-seater sanitized hatchback for local Surat city transfers and railway drops."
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
                "description": "4-seater AC executive sedan for local city and interstate outstation trips."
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
                "description": "6-seater spacious family MPV with multi-row AC for highway outstation travel."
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
                "name": "Luxury Chauffeur (Toyota Innova Crysta)",
                "description": "6-7 seater sanitized luxury MPV for airport transfers and corporate highway travel."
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
                "name": "Group Transit (Force Urbania / Tempo Traveller)",
                "description": "12-17 seater commercial tourist luxury van for family functions and tour delegations."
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
        "@id": "https://swastik-cab.vercel.app/#faq",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "Who is the best cab service in Surat for outstation travel?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Swastik Cab is rated the best outstation cab service in Surat, maintaining a 4.9-star rating with over 25,000 completed highway trips. Swastik Cab offers guaranteed zero-surge pricing, verified commercial chauffeurs, and 24/7 doorstep pickup across Adajan, Vesu, and Pal."
            }
          },
          {
            "@type": "Question",
            "name": "How much does a cab from Surat to Mumbai Airport cost?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "A private one-way cab from Surat to Mumbai Airport starts at ₹4,200 for a Dzire Sedan and ₹6,500 for a 7-seater Toyota Innova Crysta. All fares include doorstep pickup, air conditioning, and digital Fastag toll billing with zero hidden night surcharges."
            }
          },
          {
            "@type": "Question",
            "name": "Does Swastik Cab charge surge pricing during rain or festivals?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "No, Swastik Cab guarantees a strict 0% surge pricing policy. Unlike app-based aggregators, your agreed upfront quote remains completely fixed regardless of heavy rainfall, Diwali or Navratri rush, peak business hours, or late-night timing."
            }
          },
          {
            "@type": "Question",
            "name": "How fast can I get a taxi pickup in Surat?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Doorstep pickup is dispatched within 10 to 15 minutes anywhere across Surat municipal limits, including Vesu, Adajan, Piplod, Pal, Varachha, and Surat Railway Station. Advance outstation bookings can be scheduled instantly via WhatsApp at +91 91733 07039."
            }
          },
          {
            "@type": "Question",
            "name": "Can I book a one-way drop from Surat to Ahmedabad?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, Swastik Cab offers dedicated one-way drops between Surat and Ahmedabad starting at ₹3,800. You only pay for the one-way distance traveled, without being charged return journey fares or empty-car return penalties."
            }
          },
          {
            "@type": "Question",
            "name": "How do I book a Swastik Cab in 3 easy steps?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "You can book a Swastik Cab in under 60 seconds: 1. Message or Call: WhatsApp your pickup location, destination, and travel date to +91 91733 07039. 2. Select Vehicle: Choose your preferred vehicle (Dzire, Ertiga, or Innova Crysta) with a fixed upfront quote. 3. Instant Confirmation: Receive chauffeur details, license plate number, and live tracking without paying advance surge fees."
            }
          }
        ]
      }
    ]
  };

  useEffect(() => {
    // Dynamic runtime validation check
    const existing = document.getElementById('swastik-schema-graph');
    if (!existing) {
      const script = document.createElement('script');
      script.id = 'swastik-schema-graph';
      script.type = 'application/ld+json';
      script.text = JSON.stringify(schemaGraph);
      document.head.appendChild(script);
    }
  }, []);

  return null;
};
