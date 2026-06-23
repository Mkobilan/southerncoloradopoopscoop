import { Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata = {
  title:
    "Dog Poop Removal & Pooper Scooper Service in Pueblo, CO | Southern Colorado Poop Scoop",
  description:
    "Professional dog poop removal and pet waste cleanup service in Pueblo, Colorado. Weekly visits from just $10. Reliable pooper scooper service for a clean, healthy yard. Call or text 719-297-1125 for a free quote!",
  keywords: [
    "dog poop removal",
    "pooper scooper service",
    "pet waste removal",
    "dog waste removal",
    "dog poop cleanup",
    "dog poop pick up",
    "pooper scooper near me",
    "dog poop service",
    "pet waste removal near me",
    "dog poop removal service",
    "dog poop scooper",
    "poop scoop",
    "dog poop clean up service",
    "dog poop cleaning service",
    "dog waste cleanup",
    "pet waste removal service",
    "dog scooper",
    "scooping poop",
    "poop pick up service",
    "dog poop removal near me",
    "dog poop service near me",
    "Pueblo dog poop removal",
    "Pueblo pooper scooper",
    "Pueblo pet waste removal",
    "Southern Colorado poop scoop",
    "dog poop Pueblo CO",
    "pet waste cleanup Pueblo",
    "dog yard cleanup Pueblo",
    "dog feces removal",
    "pet scooper",
    "dog poop disposal",
    "canine waste removal",
    "puppy poop cleanup",
    "dog waste removal services",
    "best pooper scooper",
    "dog poop pick up service",
    "poop pick up company",
  ],
  authors: [{ name: "Southern Colorado Poop Scoop" }],
  creator: "Southern Colorado Poop Scoop",
  publisher: "Southern Colorado Poop Scoop",
  formatDetection: {
    telephone: true,
    email: true,
  },
  metadataBase: new URL("https://southerncoloradopoopscoop.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title:
      "Dog Poop Removal Service in Pueblo, CO | Southern Colorado Poop Scoop",
    description:
      "Professional dog poop removal and pooper scooper service in Pueblo, Colorado. Weekly visits from $10/visit. Call 719-297-1125 for a free quote!",
    url: "https://southerncoloradopoopscoop.com",
    siteName: "Southern Colorado Poop Scoop",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/logo.png",
        width: 800,
        height: 600,
        alt: "Southern Colorado Poop Scoop - Dog Poop Removal Service in Pueblo, CO",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Dog Poop Removal Service in Pueblo, CO | Southern Colorado Poop Scoop",
    description:
      "Professional dog poop removal service in Pueblo, Colorado. Weekly visits from $10. Call 719-297-1125!",
    images: ["/logo.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {},
};

export const viewport = {
  themeColor: "#002868",
  width: "device-width",
  initialScale: 1,
};

// LocalBusiness + Service + FAQPage structured data
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LocalBusiness",
      "@id": "https://southerncoloradopoopscoop.com/#business",
      name: "Southern Colorado Poop Scoop",
      description:
        "Professional dog poop removal and pet waste cleanup service serving the City of Pueblo, Colorado. Reliable, affordable pooper scooper service for residential yards.",
      url: "https://southerncoloradopoopscoop.com",
      telephone: "+1-719-297-1125",
      email: "matthew.kobilan@gmail.com",
      image: "https://southerncoloradopoopscoop.com/logo.png",
      logo: "https://southerncoloradopoopscoop.com/logo.png",
      priceRange: "$10 - $100",
      currenciesAccepted: "USD",
      paymentAccepted: "Cash, Credit Card",
      areaServed: {
        "@type": "City",
        name: "Pueblo",
        "@id": "https://en.wikipedia.org/wiki/Pueblo,_Colorado",
      },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Pueblo",
        addressRegion: "CO",
        addressCountry: "US",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: "38.2544",
        longitude: "-104.6091",
      },
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
          ],
          opens: "08:00",
          closes: "18:00",
        },
      ],
      sameAs: [],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Dog Poop Removal Services",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "One-Time Dog Poop Cleanup",
              description:
                "Single visit dog poop removal and yard cleanup service in Pueblo, CO.",
            },
            price: "40.00",
            priceCurrency: "USD",
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Initial Yard Cleaning",
              description:
                "Deep initial dog poop cleanup for yards with accumulated waste in Pueblo, CO.",
            },
            price: "40.00",
            priceCurrency: "USD",
            priceSpecification: {
              "@type": "PriceSpecification",
              minPrice: "40.00",
              maxPrice: "100.00",
              priceCurrency: "USD",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Weekly Dog Poop Removal",
              description:
                "Weekly recurring dog waste removal service in Pueblo, CO. Just $10 per visit.",
            },
            price: "10.00",
            priceCurrency: "USD",
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Bi-Weekly Dog Poop Removal",
              description:
                "Bi-weekly dog waste removal service in Pueblo, CO. $20 per visit.",
            },
            price: "20.00",
            priceCurrency: "USD",
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Three Times Per Week Dog Poop Removal",
              description:
                "Premium three-times-weekly dog waste removal service in Pueblo, CO.",
            },
            price: "25.00",
            priceCurrency: "USD",
          },
        ],
      },
    },
    {
      "@type": "FAQPage",
      "@id": "https://southerncoloradopoopscoop.com/#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "How does your dog poop removal service work?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "It's simple! Just call or text us at 719-297-1125 or email matthew.kobilan@gmail.com to schedule. We'll come to your Pueblo home on your scheduled day, thoroughly clean your yard of all dog waste, and haul it away. You don't even need to be home!",
          },
        },
        {
          "@type": "Question",
          name: "How much does dog poop scooping cost in Pueblo?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Our pricing is simple and affordable. Weekly visits are just $10 per visit ($40/month), bi-weekly visits are $20 per visit ($80/month), and three-times-weekly visits are $25 per visit ($100/month). One-time cleanups are $40, and initial cleanings range from $25-$100 depending on yard condition.",
          },
        },
        {
          "@type": "Question",
          name: "Do I need to be home when you come?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No! As long as we have access to your yard (unlocked gate or gate code), we'll take care of everything while you're away. We'll send you a notification when the service is complete.",
          },
        },
        {
          "@type": "Question",
          name: "What areas in Pueblo do you serve?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "We serve the entire City of Pueblo, Colorado including Pueblo West, Belmont, Aberdeen, Mesa Junction, Bessemer, and all surrounding Pueblo neighborhoods.",
          },
        },
        {
          "@type": "Question",
          name: "How do you dispose of the dog waste?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "We bag all waste securely and dispose of it in an eco-friendly manner. We never leave waste in your trash cans — we haul everything away with us.",
          },
        },
        {
          "@type": "Question",
          name: "Is your service safe for my pets and family?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Absolutely! We use no chemicals or harmful products. Our service simply involves the physical removal of pet waste from your yard, making it safer and healthier for your family and pets.",
          },
        },
        {
          "@type": "Question",
          name: "Can I schedule a one-time yard cleanup?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes! Our one-time cleanup service is $40 and is perfect for spring cleaning, moving in/out, or getting your yard back in shape. For yards with heavy accumulation, our initial cleaning service ranges from $25-$100.",
          },
        },
        {
          "@type": "Question",
          name: "What if I have multiple dogs?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No problem! Our pricing stays the same regardless of how many dogs you have. Whether you have one pup or a whole pack, the price per visit remains the same.",
          },
        },
        {
          "@type": "Question",
          name: "Do you offer service during winter months?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, we provide year-round dog poop removal service in Pueblo. Snow or shine, we'll keep your yard clean. In cases of severe weather, we'll communicate any schedule adjustments.",
          },
        },
        {
          "@type": "Question",
          name: "How do I get started with Southern Colorado Poop Scoop?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Getting started is easy! Simply call or text us at 719-297-1125 or email matthew.kobilan@gmail.com. We'll set up your service schedule and have your Pueblo yard looking great in no time.",
          },
        },
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://southerncoloradopoopscoop.com/#website",
      url: "https://southerncoloradopoopscoop.com",
      name: "Southern Colorado Poop Scoop",
      description:
        "Professional dog poop removal and pooper scooper service in Pueblo, Colorado",
      publisher: {
        "@id": "https://southerncoloradopoopscoop.com/#business",
      },
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <meta name="google-site-verification" content="wnwX0v0OGT7E25CuYA6r3_NjExggVU9PFITJXnpMp8U" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
