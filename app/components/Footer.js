import Link from "next/link";

const exploreLinks = [
  { label: "Home", href: "/" },
  { label: "Blogs", href: "/blogs" },
  { label: "Guides", href: "/guides" },
];

const quickLinks = [
  { label: "About Us", href: "/about-us" },
  { label: "Contact Us", href: "/contact-us" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
];

export default function Footer() {
  return (
    <footer className="bg-[#042419] text-white border-t border-[#057A55]/45 mt-auto">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8">
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10">
          {/* Brand & Summary */}
          <div className="md:col-span-6 space-y-4">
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

            <p className="text-xs sm:text-sm text-gray-300 leading-relaxed max-w-md">
              After Motion Z is a video editing app that helps you create
              engaging videos with animations, effects, transitions, and other
              creative tools. Explore useful tutorials and practical tips to
              improve your editing skills and create professional-looking videos.
            </p>
          </div>

          {/* Explore Links */}
          <div className="md:col-span-3">
            <p className="text-[11px] font-bold uppercase tracking-widest text-[#00F090] mb-3.5">
              Explore
            </p>
            <ul className="space-y-2.5">
              {exploreLinks.map((item) => (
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

          {/* Quick Links */}
          <div className="md:col-span-3">
            <p className="text-[11px] font-bold uppercase tracking-widest text-[#00F090] mb-3.5">
              Quick Links
            </p>
            <ul className="space-y-2.5">
              {quickLinks.map((item) => (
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
        </div>

        {/* Bottom Divider + Copyright */}
        <div className="border-t border-white/15 pt-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-gray-400">
          <p>© 2026 After Motion Z. All rights reserved.</p>
          <p className="text-gray-400/90">Android Video Editing & Tutorials</p>
        </div>
      </div>
    </footer>
  );
}