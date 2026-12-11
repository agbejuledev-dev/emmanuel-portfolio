import "./globals.css";
import type { Metadata, Viewport } from "next";
import { SITE_URL, SITE_NAME, SITE_TITLE, SITE_DESCRIPTION } from "./site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME }],
  keywords: [
    "Emmanuel Fadeyi", "real estate", "investor relations", "business development",
    "partnerships", "Dubai real estate", "Binghatti", "cross-border sales", "Lagos", "London",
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

const personLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE_NAME,
  url: SITE_URL,
  image: `${SITE_URL}/img/portrait.jpg`,
  jobTitle: "Real Estate & Partnerships Specialist",
  description: SITE_DESCRIPTION,
  email: "mailto:fadeyiemmanuel962@gmail.com",
  alumniOf: [
    { "@type": "CollegeOrUniversity", name: "Ladoke Akintola University of Technology (LAUTECH)" },
    { "@type": "CollegeOrUniversity", name: "Massachusetts Institute of Technology (MIT)" },
  ],
  knowsLanguage: ["English", "Yoruba", "Japanese"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }} />
        {children}
      </body>
    </html>
  );
}
