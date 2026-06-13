import type { Metadata } from "next";
import { Outfit, Inter } from "next/font/google";
import { ThemeProvider } from "@/context/ThemeContext";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "ZuvoOne | Digital Marketing, AI Automation & Growth Solutions",
  description: "Accelerate your business growth with ZuvoOne. We help small and medium businesses generate more leads, increase sales, and automate marketing through AI-powered solutions.",
  keywords: [
    "Digital Marketing Agency",
    "AI Marketing Automation",
    "Lead Generation",
    "Branding Services",
    "Web Design and Development",
    "SEO Services",
    "Paid Advertising",
    "ZuvoOne"
  ],
  authors: [{ name: "ZuvoOne Team" }],
  openGraph: {
    title: "ZuvoOne | Digital Marketing & AI Solutions",
    description: "Accelerate your business growth with ZuvoOne. We help SMBs grow through Digital Marketing, AI Automation, Lead Gen, and Custom Software.",
    url: "https://zuvoone.com",
    siteName: "ZuvoOne",
    images: [
      {
        url: "https://zuvoone.com/og-image.png",
        width: 1200,
        height: 630,
        alt: "ZuvoOne Digital Marketing & AI Solutions"
      }
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ZuvoOne | Digital Marketing & AI Solutions",
    description: "Accelerate your business growth with AI-powered marketing and automation solutions.",
    images: ["https://zuvoone.com/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} ${inter.variable}`} suppressHydrationWarning>
      <head>
        {/* Anti-flash inline script */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  const stored = localStorage.getItem('theme');
                  const supportDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                  if (stored === 'dark' || (!stored && supportDark) || !stored) {
                    document.documentElement.classList.add('dark');
                  } else {
                    document.documentElement.classList.remove('dark');
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col font-body">
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
