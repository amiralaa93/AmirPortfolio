import "@/styles/globals.css";

import { type Metadata } from "next";
import { Geist } from "next/font/google";

export const metadata: Metadata = {
  title: {
    default: "Amir Mahgoub | Senior Software QA Engineer",
    template: "%s | Your Name",
  },
  description:
    "Senior Software QA Engineer specializing in test automation, system reliability, and quality-driven engineering.",
  openGraph: {
    title: "Amir Mahgoub | Senior Software QA Engineer",
    description:
      "Portfolio of a Senior Software QA Engineer focused on automation, CI/CD, and system quality.",
    url: "https://your-domain.com",
    siteName: "Amir Mahgoub Portfolio",
    type: "website",
  },
  icons: [{ rel: "icon", url: "/amBlack.png" }],
};

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
});

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={geist.variable} suppressHydrationWarning>
      <body className="bg-[#00031a]">{children}</body>
    </html>
  );
}