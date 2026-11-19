export interface Metadata {
  title?: string | { default: string; template: string };
  description?: string;
  applicationName?: string;
  authors?: { name: string; url?: string }[];
  creator?: string;
  publisher?: string;
  icons?: {
    icon?: string | { url: string; sizes?: string; type?: string }[];
    apple?: string | { url: string; sizes?: string; type?: string }[];
  };
  keywords?: string[];
  metadataBase?: URL;
  verification?: {
    google?: string;
    yandex?: string;
    other?: Record<string, string>;
  };
  other?: Record<string, string>;
  alternates?: {
    canonical?: string;
  };
  robots?: {
    index?: boolean;
    follow?: boolean;
    googleBot?: {
      index?: boolean;
      follow?: boolean;
      'max-image-preview'?: string;
      'max-snippet'?: number;
      'max-video-preview'?: number;
    };
  };
  openGraph?: {
    title?: string;
    description?: string;
    url?: string;
    siteName?: string;
    locale?: string;
    type?: string;
    images?: {
      url: string;
      width?: number;
      height?: number;
      alt?: string;
    }[];
  };
  twitter?: {
    card?: string;
    title?: string;
    description?: string;
    images?: string[];
  };
}

import { ALL_1000_KEYWORDS } from '../data/seoKeywords';

const SITE_URL =
  (typeof process !== 'undefined' && process.env?.NEXT_PUBLIC_SITE_URL) ||
  (typeof process !== 'undefined' && process.env?.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : 'https://swastik-cab.vercel.app');

const GSC_VERIFICATION =
  (typeof process !== 'undefined' && process.env?.NEXT_PUBLIC_GSC_VERIFICATION) ||
  'googleb77fca0ac8889d25';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Swastik Cab Surat: 24/7 Taxi Service Near Me | From ₹12/km (0% Surge)',
  description:
    '⚡ 10-Min Doorstep Pickup in Surat (Vesu, Adajan, Pal). Call +91 91733 07039. ₹12/km Sedan & 7-Seater Innova. Zero advance, 0% surge, 5.0★ verified drivers for Mumbai Airport & outstation.',
  applicationName: 'Swastik Cab',
  authors: [{ name: 'Swastik Cab Surat', url: SITE_URL }],
  creator: 'Swastik Cab Surat',
  publisher: 'Swastik Cab Surat',
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/favicon-48x48.png', sizes: '48x48', type: 'image/png' },
      { url: '/favicon-96x96.png', sizes: '96x96', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
  keywords: ALL_1000_KEYWORDS,
  verification: {
    google: GSC_VERIFICATION,
  },
  other: {
    'geo.region': 'IN-GJ',
    'geo.placename': 'Surat, Gujarat',
    'geo.position': '21.1702;72.8311',
    'ICBM': '21.1702, 72.8311',
  },
  alternates: {
    canonical: `${SITE_URL}/`,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  openGraph: {
    title: 'Swastik Cab Surat: 24/7 Taxi Service Near Me | From ₹12/km (0% Surge)',
    description:
      '⚡ 10-Min Doorstep Pickup in Surat (Vesu, Adajan, Pal). Call +91 91733 07039. ₹12/km Sedan & 7-Seater Innova. Zero advance, 0% surge, 5.0★ verified drivers for Mumbai Airport & outstation.',
    url: `${SITE_URL}/`,
    siteName: 'Swastik Cab',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: `${SITE_URL}/images/swastik-hero-surat.webp`,
        width: 1200,
        height: 630,
        alt: 'Swastik Cab Surat Premium Taxi & Airport Chauffeur Fleet',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: "Swastik Cab - Surat's Trusted Taxi & Airport Fleet",
    description:
      'Zero surge pricing, background-verified chauffeurs, 24/7 human dispatch in Surat. Call +91 91733 07039.',
    images: [`${SITE_URL}/images/swastik-hero-surat.webp`],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </head>
      <body>{children}</body>
    </html>
  );
}
