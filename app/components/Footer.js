import Link from "next/link";
import { ShieldCheck, Smartphone, HardDrive } from "lucide-react";

const quickLinks = [
  { label: "About Us", href: "/about-us" },
  { label: "Contact Us", href: "/contact-us" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
];

const apkSpecs = [
  { label: "Verified Safe APK", icon: ShieldCheck },
  { label: "Android 5.0+", icon: Smartphone },
  { label: "309.97 MB", icon: HardDrive },
];

export default function Footer() {
  return (
    <footer className="bg-[#042419] text-white border-t border-[#057A55]/40">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Top Row: Left Brand + Paragraph + APK Specs | Right Quick Links */}
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-10 pb-10">
          <div className="space-y-4 max-w-md">
            <Link href="/" className="inline-flex items-center gap-3 w-fit group">
              <img
                src="/after_motion _z.webp"
                alt="After Motion Z Logo"
                className="w-9 h-9 object-cover bg-[#192231] border border-white/15 group-hover:border-[#00F090] rounded-none transition"
              />
              <span className="text-base font-extrabold tracking-tight text-white">
                AFTER MOTION <span className="text-[#00F090]">Z</span>
              </span>
            </Link>

            <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
              After Motion Z is a video editing app that helps you create
              engaging videos with animations, effects, transitions, and other
              creative tools. Explore useful tutorials and practical tips to
              improve your editing skills and create professional-looking videos.
            </p>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-xs font-mono text-gray-300">
              {apkSpecs.map((item) => {
                const IconComponent = item.icon;
                return (
                  <span
                    key={item.label}
                    className="inline-flex items-center gap-1.5"
                  >
                    <IconComponent className="w-3.5 h-3.5 text-[#00F090]" />
                    <span>{item.label}</span>
                  </span>
                );
              })}
            </div>
          </div>

          <div className="md:min-w-[200px]">
            <p className="text-[11px] font-bold uppercase tracking-widest text-[#00F090] mb-3.5">
              Quick Links
            </p>
            <ul className="space-y-2.5">
              {quickLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-xs sm:text-sm text-gray-300 hover:text-[#00F090] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Divider + Copyright */}
        <div className="border-t border-white/15 pt-5 flex items-center justify-center text-xs text-gray-400">
          <p>© 2026 After Motion Z. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}