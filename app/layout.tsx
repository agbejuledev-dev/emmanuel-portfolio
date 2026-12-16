import "./globals.css";
import { Fraunces, Inter } from "next/font/google";
import type { Metadata, Viewport } from "next";
import { SITE_URL, SITE_NAME, SITE_TITLE, SITE_DESCRIPTION, EMAIL, LINKEDIN_URL, FORBES_URL } from "./site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME }],
  keywords: [
    "Emmanuel Fadeyi", "consulting", "investment advisory", "financial advisory", "capital markets",
    "aviation", "market entry", "Global Challenges Forum", "youth leadership", "Lagos", "London", "Dubai",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: "/",
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    locale: "en_GB",
    firstName: "Emmanuel",
    lastName: "Fadeyi",
  },
  twitter: { card: "summary_large_image", title: SITE_TITLE, description: SITE_DESCRIPTION },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#0a0f1f", colorScheme: "dark" };

const serif = Fraunces({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--serif", display: "swap" });
const sans = Inter({ subsets: ["latin"], variable: "--sans", display: "swap" });

const personLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE_NAME,
  url: SITE_URL,
  image: `${SITE_URL}/img/portrait.jpg`,
  jobTitle: "Consultant & Investment Advisor",
  description: SITE_DESCRIPTION,
  email: `mailto:${EMAIL}`,
  memberOf: { "@type": "Organization", name: "Global Challenges Forum Foundation", url: "https://globalchallengesforum.org/" },
  sameAs: [LINKEDIN_URL, FORBES_URL].filter(Boolean),
  alumniOf: [
    { "@type": "CollegeOrUniversity", name: "Ladoke Akintola University of Technology (LAUTECH)" },
    { "@type": "CollegeOrUniversity", name: "Massachusetts Institute of Technology (MIT)" },
  ],
  knowsLanguage: ["English", "Yoruba", "Japanese"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }} />
        {children}
      </body>
    </html>
  );
}
