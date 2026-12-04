import Link from "next/link";

const legalLinks = [
  { label: "About Us", href: "/about-us" },
  { label: "Contact Us", href: "/contact-us" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
];

const socialLinks = [
  { label: "FACEBOOK", href: "https://facebook.com" },
  { label: "X", href: "https://x.com" },
  { label: "INSTAGRAM", href: "https://instagram.com" },
  { label: "REDDIT", href: "https://reddit.com" },
  { label: "PINTEREST", href: "https://pinterest.com" },
  { label: "YOUTUBE", href: "https://youtube.com" },
  { label: "TELEGRAM", href: "https://t.me" },
  { label: "TIKTOK", href: "https://tiktok.com" },
];

export default function Footer() {
  return (
    <footer className="bg-[#042419] text-white border-t border-[#057A55]/45 mt-auto">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8">
        {/* 3-Column Layout: Brand | LEGAL | FOLLOW US ON */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10">
          {/* Left: Brand + Description */}
          <div className="md:col-span-5 space-y-4">
            <Link href="/" className="inline-flex items-center gap-3 w-fit group">
              <img
                src="/after_motion _z.webp"
                alt="After Motion Z Logo"
                className="w-9 h-9 object-cover bg-[#192231] border border-white/15 rounded-none"
              />
              <span className="text-base font-extrabold tracking-tight text-white group-hover:text-[#00F090] transition-colors">
                AFTER MOTION <span className="text-[#00F090]">Z</span>
              </span>
            </Link>

            <p className="text-xs sm:text-sm text-gray-300 leading-relaxed max-w-sm">
              After Motion Z is a video editing app that helps you create
              engaging videos with animations, effects, transitions, and other
              creative tools. Explore useful tutorials and practical tips to
              improve your editing skills and create professional-looking videos.
            </p>
          </div>

          {/* Middle: LEGAL */}
          <div className="md:col-span-3">
            <p className="text-[11px] font-bold uppercase tracking-widest text-gray-400 mb-3.5">
              Legal
            </p>
            <ul className="space-y-2.5">
              {legalLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-xs sm:text-sm text-gray-300 hover:text-[#00F090] transition-colors inline-block"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: FOLLOW US ON */}
          <div className="md:col-span-4">
            <p className="text-[11px] font-bold uppercase tracking-widest text-gray-400 mb-3.5">
              Follow Us On
            </p>
            <div className="flex flex-wrap gap-2">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-gray-200 bg-[#073324] hover:bg-[#057A55] hover:text-white border border-white/15 hover:border-[#00F090]/60 rounded-none transition-colors"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="border-t border-white/15 pt-5 flex items-center justify-center text-xs text-gray-400">
          <p>© 2026 After Motion Z. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}