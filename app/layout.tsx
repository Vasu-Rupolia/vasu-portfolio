import type { Metadata } from "next";
import "./globals.css";

const siteUrl = "https://vasurupolia.in";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: "Vasu Rupolia | Full Stack Developer",
    template: "%s | Vasu Rupolia",
  },

  description:
    "Vasu Rupolia is a full stack developer building scalable web applications, APIs, AI-powered products and modern digital experiences.",

  keywords: [
    "Vasu Rupolia",
    "Full Stack Developer",
    "Web Developer",
    "Laravel Developer",
    "Node.js Developer",
    "React Developer",
    "TypeScript Developer",
    "Next.js Developer",
    "AI Developer",
    "Microservices",
    "MySQL",
    "MongoDB",
  ],

  authors: [
    {
      name: "Vasu Rupolia",
      url: siteUrl,
    },
  ],

  creator: "Vasu Rupolia",

  alternates: {
    canonical: siteUrl,
  },

  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "Vasu Rupolia",
    title: "Vasu Rupolia | Full Stack Developer",
    description:
      "Full stack developer building scalable web applications, APIs, AI-powered products and modern digital experiences.",
    images: [
      {
        url: "/images/vasudev.jpg",
        width: 720,
        height: 780,
        alt: "Vasu Rupolia — Full Stack Developer",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Vasu Rupolia | Full Stack Developer",
    description:
      "Full stack developer building scalable web applications, APIs and AI-powered products.",
    images: ["/images/vasudev.jpg"],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  icons: {
    icon: "/favicon.ico",
  },
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Vasu Rupolia",
  url: siteUrl,
  jobTitle: "Full Stack Developer",
  image: `${siteUrl}/images/vasudev.jpg`,
  knowsAbout: [
    "Full Stack Development",
    "Laravel",
    "PHP",
    "Node.js",
    "TypeScript",
    "React",
    "Next.js",
    "MySQL",
    "MongoDB",
    "Microservices",
    "Artificial Intelligence",
  ],
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Vasu Rupolia",
  url: siteUrl,
  description:
    "Portfolio of Vasu Rupolia, a full stack developer.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personSchema),
          }}
        />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteSchema),
          }}
        />
      </body>
    </html>
  );
}