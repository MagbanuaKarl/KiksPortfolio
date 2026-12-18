import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";
import Navbar from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://kiks-portfolio-eight.vercel.app"),
  title: {
    default: "Karl Caniel — Software Engineer",
    template: "%s | Karl Caniel",
  },
  description:
    "Full-Stack & Systems Developer building reliable web applications, cross-platform mobile apps, and backend automation pipelines with TypeScript, Next.js, Python, Flutter, and PHP.",
  openGraph: {
    type: "website",
    url: "https://kiks-portfolio-eight.vercel.app",
    siteName: "Karl Caniel",
    title: "Karl Caniel — Software Engineer",
    description:
      "Full-Stack & Systems Developer building reliable web applications, cross-platform mobile apps, and backend automation pipelines.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Karl Caniel — Software Engineer",
    description:
      "Full-Stack & Systems Developer | TypeScript, Next.js, Python, Flutter, PHP.",
  },
};

const themeInitScript = `
(function () {
  try {
    var stored = localStorage.getItem('kiks-theme');
    var theme = stored === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', theme);
  } catch (e) {
    document.documentElement.setAttribute('data-theme', 'dark');
  }
})();
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="bg-page text-primary antialiased flex min-h-screen flex-col">
        <Navbar />
        <AuthProvider>
          <div className="flex-1">{children}</div>
        </AuthProvider>
        <Footer />
      </body>
    </html>
  );
}
