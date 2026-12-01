"use client";

import { useState, useEffect } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import { ArrowUp } from "lucide-react";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

function BackToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 300);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
      className="fixed bottom-6 right-6 z-40 inline-flex items-center justify-center w-11 h-11 bg-[#042419] hover:bg-[#057A55] text-white border border-[#057A55]/60 rounded-none transition cursor-pointer"
      style={{
        boxShadow: "0 6px 20px rgba(4, 36, 25, 0.25)",
      }}
    >
      <ArrowUp className="w-5 h-5 text-[#00F090]" />
    </button>
  );
}

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <title>After Motion Z</title>
        <meta
          name="description"
          content="Create amazing videos on your Android phone with After Motion Z."
        />
      </head>
      <body className="min-h-full flex flex-col">
        {children}
        <BackToTopButton />
      </body>
    </html>
  );
}