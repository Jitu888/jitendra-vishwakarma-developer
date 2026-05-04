import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Jitendra Vishwakarma — Full-Stack Web Developer",
  description:
    "Portfolio of Jitendra Vishwakarma: React, Next.js, Angular, Node.js, MongoDB. Experience with Times of India, Economic Times, Doceree, and Builder AI.",
  openGraph: {
    title: "Jitendra Vishwakarma — Full-Stack Web Developer",
    description:
      "Full-stack developer specializing in React, Next.js, Angular, Node.js, and MongoDB.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
