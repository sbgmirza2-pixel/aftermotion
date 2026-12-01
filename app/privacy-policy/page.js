import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export const metadata = {
  title: "Privacy Policy - After Motion Z",
  description:
    "Read the After Motion Z Privacy Policy to learn how we collect, use, and protect visitor information when you browse our website.",
};

const policySections = [
  {
    number: "1.",
    title: "Information We Collect",
    content:
      "We may collect basic technical information, such as your IP address, browser type, device details, and pages visited. We may also receive personal information that you choose to share with us through email or contact forms.",
  },
  {
    number: "2.",
    title: "How We Use Your Information",
    content:
      "The information we collect may be used to maintain the website, understand visitor activity, improve our content, and respond to questions or support requests.",
  },
  {
    number: "3.",
    title: "Cookies",
    content:
      "Our website may use cookies to remember certain preferences and understand how visitors use the site. Third-party services may also use cookies for analytics or advertising purposes. You can manage or disable cookies through your browser settings.",
  },
  {
    number: "4.",
    title: "Third-Party Services",
    content:
      "We may use third-party services, such as analytics or advertising providers, to help manage and improve our website. These services may collect information according to their own privacy policies and terms.",
  },
  {
    number: "5.",
    title: "Data Protection",
    content:
      "We take reasonable steps to protect the information shared with us. However, no method of online communication or data storage can be guaranteed to be completely secure.",
  },
  {
    number: "6.",
    title: "Policy Updates",
    content:
      "We may update this Privacy Policy when necessary. Any changes will be published on this page, and visitors are encouraged to review it from time to time.",
  },
];

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />

      <main className="flex-grow">
        {/* Top Breadcrumb Bar */}
        <div className="bg-white border-b border-gray-200 py-4">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#042419] hover:text-[#057A55] transition"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Home</span>
            </Link>
          </div>
        </div>

        {/* Main Privacy Policy Section */}
        <section className="bg-white text-[#111827] py-12 lg:py-16 border-b border-gray-200">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              {/* Left Editorial Heading */}
              <div className="lg:col-span-4 border-l-4 border-[#057A55] pl-4">
                <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#042419] leading-tight">
                  Privacy <span className="text-[#057A55]">Policy</span>
                </h1>
              </div>

              {/* Right Content */}
              <div className="lg:col-span-8">
                <p className="text-[#374151] text-base leading-relaxed mb-8">
                  Your privacy matters to us. This Privacy Policy explains what
                  information may be collected when you visit After Motion Z and
                  how that information is used.
                </p>

                <div className="border-t border-gray-200 divide-y divide-gray-200">
                  {policySections.map((item) => (
                    <div key={item.number} className="py-5">
                      <h2 className="text-base sm:text-lg font-bold text-[#042419] mb-2">
                        <span className="text-[#057A55] mr-1.5">
                          {item.number}
                        </span>
                        {item.title}
                      </h2>
                      <p className="text-sm sm:text-base text-[#374151] leading-relaxed pl-5 border-l-2 border-[#057A55]">
                        {item.content}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}