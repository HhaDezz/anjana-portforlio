import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { site, experience, education } from "./data";

// Fonts are self-hosted from app/fonts (no Google Fonts request at runtime).
const display = localFont({
  src: [{ path: "./fonts/bricolage-grotesque-latin-wght-normal.woff2", weight: "200 800", style: "normal" }],
  variable: "--font-display",
  display: "swap",
});
const body = localFont({
  src: [
    { path: "./fonts/ibm-plex-sans-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/ibm-plex-sans-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "./fonts/ibm-plex-sans-latin-600-normal.woff2", weight: "600", style: "normal" },
  ],
  variable: "--font-body",
  display: "swap",
});
const code = localFont({
  src: [
    { path: "./fonts/ibm-plex-mono-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/ibm-plex-mono-latin-500-normal.woff2", weight: "500", style: "normal" },
  ],
  variable: "--font-code",
  display: "swap",
});

const title = `${site.name} | ${site.role} in Colombo`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description: site.description,
  keywords: [
    "Anjana Ariyasinghe",
    "Software Engineer Sri Lanka",
    "Spring Boot developer",
    "Full stack developer Colombo",
    "Next.js developer",
    "SEO front-end developer",
  ],
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: "/",
    title,
    description: site.description,
    siteName: site.name,
    locale: "en_US",
  },
  twitter: { card: "summary_large_image", title, description: site.description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f3f5f8" },
    { media: "(prefers-color-scheme: dark)", color: "#0e1a2b" },
  ],
};

// Sets the theme before first paint so there is no flash.
// Runs before first paint: applies the saved theme, and handles the toggle button
// with a plain click listener so it works even before React has loaded.
const themeScript = `(function(){
var r=document.documentElement;
function sys(){return matchMedia('(prefers-color-scheme: light)').matches?'light':'dark'}
try{var t=localStorage.getItem('theme');r.dataset.theme=t||sys()}catch(e){r.dataset.theme=sys()}
document.addEventListener('click',function(e){
var b=e.target&&e.target.closest&&e.target.closest('[data-theme-toggle]');if(!b)return;
var n=(r.dataset.theme||sys())==='light'?'dark':'light';r.dataset.theme=n;
try{localStorage.setItem('theme',n)}catch(e){}
});
})()`;

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.role,
  url: site.url,
  email: `mailto:${site.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Colombo", addressCountry: "LK" },
  worksFor: { "@type": "Organization", name: experience[0].company },
  alumniOf: education.map((e) => ({ "@type": "CollegeOrUniversity", name: e.school.split(",")[0] })),
  knowsAbout: ["Java", "Spring Boot", "SQL", "React", "Next.js", "Laravel", "SEO", "Docker", "AWS", "Azure"],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${display.variable} ${body.variable} ${code.variable} antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-full">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        {children}
      </body>
    </html>
  );
}
