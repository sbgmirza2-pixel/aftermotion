import Link from "next/link";

const footerLinks = [
  { label: "About Us", href: "/about-us" },
  { label: "Contact Us", href: "/contact-us" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms and Conditions", href: "/terms-and-conditions" },
];

export default function Footer() {
  return (
    <footer className="bg-[#042419] text-white border-t border-[#057A55]/40">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-white/10">
          <Link href="/" className="inline-flex items-center gap-3 w-fit">
            <img
              src="/after_motion _z.webp"
              alt="After Motion Z Logo"
              className="w-9 h-9 object-contain rounded-none"
            />
            <span className="text-base font-extrabold tracking-tight text-white">
              After Motion <span className="text-[#00F090]">Z</span>
            </span>
          </Link>

          <nav
            aria-label="Footer Navigation"
            className="flex flex-wrap gap-x-6 gap-y-2"
          >
            {footerLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-xs sm:text-sm text-gray-300 hover:text-[#00F090] transition"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-gray-400">
          <p>After Motion Z</p>
          <p>© 2026 After Motion Z. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}