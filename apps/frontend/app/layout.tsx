import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Geist, Geist_Mono } from "next/font/google";
import ModeOverlay from "@/components/mode/ModeOverlay";
import { experience, site } from "@/lib/content";
import "./globals.css";

const geist = Geist({ variable: "--font-geist", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
// headings: a friendly grotesque with optical sizes, so big titles stay crisp
const display = Bricolage_Grotesque({ variable: "--font-bricolage", subsets: ["latin"], axes: ["opsz"] });

// the city is in the title on purpose: other developers share this name in other cities
const title = `${site.name} · Full-stack engineer in ${site.location.split(",")[0]}, building AI agents`;
const description = `${site.name} is a full-stack engineer in ${site.location}, earlier at ${experience[1].company}. Portfolio of ${site.name}: AI agents live in production, payment and restaurant systems, and Candor, his own app on Google Play.`;
// the searches this page should answer; the name comes first in each
const keywords = [
  site.name,
  `${site.name} portfolio`,
  `${site.name} developer`,
  `${site.name} full-stack engineer`,
  `${site.name} software engineer`,
  `${site.name} ${site.location.split(",")[0]}`,
  `${site.name} ${experience[1].company}`,
  `${site.name} AI agents`,
  `${site.name} Candor app`,
  "kunnu223",
];

// Tells search engines which Kunal Kumawat this is: one person, this site, these profiles.
const [city, country] = site.location.split(", ");
const person = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  // lets Google label the result "Kunal Kumawat" instead of the bare address
  isPartOf: { "@type": "WebSite", name: site.name, url: site.url },
  mainEntity: {
    "@type": "Person",
    "@id": `${site.url}/#kunal`,
    name: site.name,
    alternateName: "kunnu223",
    url: site.url,
    jobTitle: experience[0].title,
    description,
    ...(site.photo ? { image: `${site.url}${site.photo}` } : {}),
    address: { "@type": "PostalAddress", addressLocality: city, addressCountry: country },
    sameAs: [site.linkedin, site.github],
    knowsAbout: ["AI agents", "LLM features", "Node.js", "JavaScript", "TypeScript", "React", "Next.js", "NestJS"],
    alumniOf: { "@type": "CollegeOrUniversity", name: "Sagar Group of Institutions, Bhopal" },
  },
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description,
  keywords,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  alternates: { canonical: "/" },
  verification: site.googleVerification ? { google: site.googleVerification } : undefined,
  openGraph: { title, description, type: "profile", siteName: site.name, url: site.url, images: [{ url: "/island-day.webp", width: 960, height: 600 }] },
  twitter: { card: "summary_large_image", title, description, images: ["/island-day.webp"] },
};

export const viewport: Viewport = {
  themeColor: "#fbfaf7",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${geist.variable} ${geistMono.variable} ${display.variable}`}
      suppressHydrationWarning
    >
      <body className="antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }}
        />
        {children}
        <ModeOverlay />
      </body>
    </html>
  );
}
