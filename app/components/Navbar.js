"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, Download } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Blogs", href: "/#blogs" },
    { name: "FAQs", href: "/faqs" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-xs border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <img
              src="/after_motion%20_z.webp"
              alt="After Motion Z Logo"
              className="w-9 h-9 object-cover bg-[#192231] border border-gray-300 group-hover:border-[#057A55] rounded-none transition"
            />
            <span className="text-[#042419] font-extrabold text-lg tracking-tight">
              After Motion <span className="text-[#057A55]">Z</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-[#374151] hover:text-[#057A55] transition-colors"
              >
                {link.name}
              </Link>
            ))}
            <a
              href="#download"
              className="inline-flex items-center gap-2 bg-[#042419] hover:bg-[#057A55] text-white text-sm font-semibold px-4 py-2 rounded-none transition"
            >
              <Download className="w-4 h-4 text-[#00F090]" />
              Download APK
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-[#042419] hover:text-[#057A55] p-2 rounded-none border border-gray-200"
            aria-label="Toggle Menu"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-gray-200 px-4 pt-2 pb-4 space-y-2">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block py-2 text-sm font-medium text-[#374151] hover:text-[#057A55] border-b border-gray-100"
            >
              {link.name}
            </Link>
          ))}
          <a
            href="#download"
            onClick={() => setIsOpen(false)}
            className="mt-3 w-full inline-flex items-center justify-center gap-2 bg-[#042419] hover:bg-[#057A55] text-white text-sm font-semibold px-4 py-2.5 rounded-none"
          >
            <Download className="w-4 h-4 text-[#00F090]" />
            Download APK
          </a>
        </div>
      )}
    </header>
  );
}