import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const title = "Sports Video Editor for YouTube & Reels | Reja Studio";
const description =
  "Sports video editor for NBA, NFL, UFC and soccer YouTube videos, reels and athlete recruitment videos. Book a call with Reja.";

export const metadata: Metadata = {
  metadataBase: new URL("https://rejastudio.com"),
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Reja Studio",
    title,
    description,
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Reja Studio sports video editing" }],
  },
  twitter: { card: "summary_large_image", images: ["/og.jpg"] },
  title,
  description,
  keywords: [
    "Video Editor",
    "Sports Video Editor",
    "NBA Highlights Editor",
    "YouTube Video Editor",
    "Shorts & Reels Editor",
    "Freelance Video Editor",
    "Fiverr Video Editor",
    "Upwork Video Editor",
  ],
  icons: {
    icon: [
      { url: "/icon.png", sizes: "512x512", type: "image/png" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    apple: [
      { url: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://rejastudio.com/#reja",
      name: "Md Rejawanul",
      alternateName: "Reja",
      jobTitle: "Video Editor",
      url: "https://rejastudio.com/",
      image: "https://rejastudio.com/profile.jpg",
      sameAs: [
        "https://www.fiverr.com/md_rejawanul",
        "https://www.upwork.com/freelancers/~01aa3ab3ae87338767",
      ],
    },
    {
      "@type": "ProfessionalService",
      "@id": "https://rejastudio.com/#studio",
      name: "Reja Studio",
      url: "https://rejastudio.com/",
      image: "https://rejastudio.com/og.jpg",
      description,
      email: "rejasstudio@gmail.com",
      founder: { "@id": "https://rejastudio.com/#reja" },
      address: { "@type": "PostalAddress", addressLocality: "Dhaka", addressCountry: "BD" },
      areaServed: "Worldwide",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
