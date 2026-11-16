export interface Metadata {
  title?: string | { default: string; template: string };
  description?: string;
  keywords?: string[];
  metadataBase?: URL;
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

export const metadata: Metadata = {
  metadataBase: new URL('https://swastik-cab.vercel.app/'),
  title: 'Swastik Cab: #1 Cab Service in Surat | 24/7 Taxi & Outstation',
  description:
    'Book 24/7 sanitized cabs in Surat from ₹12/km. 0% surge pricing, verified chauffeurs, doorstep pickup in Adajan & Vesu, and instant Mumbai/Ahmedabad outstation.',
  keywords: [
    'cab service in surat',
    'taxi service in surat',
    'car rental surat',
    'outstation cab surat',
    'surat to mumbai airport cab',
    'surat to ahmedabad cab',
    'cab service near me surat',
    'taxi near me adajan',
    'cab booking vesu',
    '24 hour taxi near surat railway station',
    'airport taxi near me surat (STV)',
    'who is the best cab service in surat',
    'how much is taxi from surat to mumbai airport',
    'fixed rate taxi surat to statue of unity',
    'taxi with zero surge in surat',
    'Adajan',
    'Vesu',
    'Piplod',
    'Pal',
    'Varachha',
    'Katargam',
    'Ring Road',
    'Dumas Road',
    'Surat International Airport (STV)',
    'Surat Central Railway Station',
  ],
  alternates: {
    canonical: 'https://swastik-cab.vercel.app/',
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
    title: 'Swastik Cab - #1 Cab & Outstation Taxi Service in Surat',
    description:
      'Fixed upfront rates, sanitized vehicles, zero surge guarantee. 24/7 pickups across Surat, Mumbai Airport, Ahmedabad, and Statue of Unity.',
    url: 'https://swastik-cab.vercel.app/',
    siteName: 'Swastik Cab',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: 'https://swastik-cab.vercel.app/images/swastik-hero-surat.webp',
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
    images: ['https://swastik-cab.vercel.app/images/swastik-hero-surat.webp'],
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
