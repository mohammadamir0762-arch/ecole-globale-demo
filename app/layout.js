import { Cinzel, Inter } from "next/font/google";
import "./globals.css";

// Fonts are self-hosted by next/font: no request to Google Fonts, no layout shift.
// Only one heading weight is preloaded; the body font loads later so it does not compete with the hero image.
const cinzel = Cinzel({ subsets: ["latin"], weight: "700", variable: "--font-serif", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap", preload: false, adjustFontFallback: true });

const title = "No. 1 Girls Boarding School in Dehradun | Admissions 2027-28";
const description =
  "Ecole Globale is an all-girls boarding school in Dehradun offering CBSE and Cambridge (CIE) curricula, world-class faculty and a safe, nurturing campus. Admissions 2027-28 open.";
const ogImage =
  "https://res.cloudinary.com/dzpi2dpkl/image/upload/f_auto,q_auto,w_1200,h_630,c_fill,g_auto/v1782724493/payload-media/hero-slider_1782724491296.jpg";

export const metadata = {
  // FIX: canonical was "https://www.ecoleglobale.com/ecoleglobale.com/"
  metadataBase: new URL("https://www.ecoleglobale.com"),
  title,
  description,
  alternates: { canonical: "/" },
  robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  // FIX: og:image and twitter:image pointed to http://localhost:3000/...
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Ecole Globale International Girls' School",
    title,
    description,
    locale: "en_IN",
    images: [{ url: ogImage, width: 1200, height: 630, alt: "Ecole Globale International Girls' School, Dehradun" }],
  },
  twitter: { card: "summary_large_image", title, description, images: [ogImage] },
  icons: { icon: "/favicon.svg" },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#7a1f2b",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN" className={`${cinzel.variable} ${inter.variable}`}>
      <head>
        {/* FIX: no preconnect to the image CDN before */}
        <link rel="preconnect" href="https://res.cloudinary.com" crossOrigin="" />
      </head>
      <body>{children}</body>
    </html>
  );
}
