import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Talha Waheed | Flutter Architect & Software Engineer",
  description: "Personal portfolio of Talha Waheed. Specializing in high-performance Flutter mobile apps, frontend architectures, and AI/ML system integrations.",
  keywords: [
    "Talha Waheed", 
    "Flutter", 
    "Flutter Architect", 
    "Software Engineer", 
    "Mobile Developer", 
    "AI/ML Developer", 
    "SmartCare AI", 
    "Creative Engineer"
  ],
  authors: [{ name: "Talha Waheed" }],
  openGraph: {
    title: "Talha Waheed | Flutter Architect & Software Engineer",
    description: "Personal portfolio of Talha Waheed. Specializing in high-performance Flutter mobile apps, frontend architectures, and AI/ML system integrations.",
    type: "website",
    locale: "en_US",
    url: "https://talhawaheed.dev",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable}`} style={{ scrollBehavior: 'smooth' }}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              "name": "Talha Waheed",
              "jobTitle": "Software Engineer & Flutter Developer",
              "url": "https://talhawaheed.dev",
              "sameAs": [
                "https://github.com/Talha-Waheedd",
                "https://www.linkedin.com/in/talha-waheedd/"
              ],
              "knowsAbout": [
                "Flutter", 
                "Dart", 
                "Next.js", 
                "AI/ML Development", 
                "Software Engineering"
              ]
            })
          }}
        />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
