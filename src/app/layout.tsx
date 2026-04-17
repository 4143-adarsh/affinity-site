import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/navbar/Navbar";
import Footer from "@/components/footer/Footer";
import { ThemeProvider } from "@/components/ThemeProvider";

export const metadata: Metadata = {
  title: {
    default: "Aaffinity Sports Infra — India's Most Trusted Sports Infrastructure Company",
    template: "%s | Aaffinity Sports Infra",
  },
  description:
    "Aaffinity Sports Infra is an ISO 9001:2015 certified sports exporter and manufacturer specializing in basketball poles, outdoor gym equipment, sports flooring, goal posts, and children's play equipment across Bihar, Jharkhand, and pan-India.",
  keywords: [
    "sports infrastructure",
    "basketball pole",
    "outdoor gym equipment",
    "sports flooring",
    "EPDM flooring",
    "acrylic flooring",
    "goal post",
    "children play equipment",
    "sports court construction",
    "Bihar sports infra",
    "Jharkhand sports",
    "Aaffinity Sports Infra",
  ],
  authors: [{ name: "Aaffinity Sports Infra" }],
  creator: "Aaffinity Sports Infra",
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Aaffinity Sports Infra",
    title: "Aaffinity Sports Infra — ISO 9001:2015 Certified Sports Infrastructure Company",
    description:
      "Complete sports infrastructure solutions — construction, equipment, flooring, and maintenance across Bihar, Jharkhand, and India.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body className="antialiased min-h-screen flex flex-col" suppressHydrationWarning>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
