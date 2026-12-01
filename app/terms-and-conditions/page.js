import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export const metadata = {
  title: "Terms and Conditions - After Motion Z",
  description:
    "Review After Motion Z Terms and Conditions covering website content, downloads, intellectual property, external links, and visitor responsibilities.",
};

const termsSections = [
  {
    number: "1.",
    title: "Website Content",
    content:
      "The information published on this website is provided for general informational purposes. We try to keep the content accurate and updated, but we cannot guarantee that every detail will always be complete or current.",
  },
  {
    number: "2.",
    title: "Downloads and Files",
    content:
      "Any files available on this website are provided for users to download at their own discretion. You are responsible for checking downloaded files and ensuring they are compatible with your device before installation.",
  },
  {
    number: "3.",
    title: "Intellectual Property",
    content:
      "All original text, website design elements, and other materials created for this website belong to their respective owners. Third-party names, logos, trademarks, and application content remain the property of their respective owners.",
  },
  {
    number: "4.",
    title: "Third-Party Links",
    content:
      "Our website may contain links to external websites or services. We do not control those websites and are not responsible for their content, privacy practices, or services.",
  },
  {
    number: "5.",
    title: "User Responsibility",
    content:
      "Visitors are responsible for how they use the information and files available on this website. We are not responsible for problems caused by improper installation, device incompatibility, or the use of downloaded files.",
  },
  {
    number: "6.",
    title: "Limitation of Liability",
    content:
      "We are not responsible for direct or indirect losses resulting from the use of this website or its available content, to the extent permitted by applicable law.",
  },
  {
    number: "7.",
    title: "Changes to These Terms",
    content:
      "We may update these Terms and Conditions whenever necessary. Any changes will appear on this page. Continued use of the website after an update means you accept the revised terms.",
  },
];

export default function TermsAndConditionsPage() {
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

        {/* Main Terms and Conditions Section */}
        <section className="bg-white text-[#111827] py-12 lg:py-16 border-b border-gray-200">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              {/* Left Editorial Heading */}
              <div className="lg:col-span-4 border-l-4 border-[#057A55] pl-4">
                <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#042419] leading-tight">
                  Terms and <span className="text-[#057A55]">Conditions</span>
                </h1>
              </div>

              {/* Right Content */}
              <div className="lg:col-span-8">
                <p className="text-[#374151] text-base leading-relaxed mb-8">
                  Welcome to After Motion Z. By accessing or using this website,
                  you agree to follow the Terms and Conditions listed below.
                  Please read them before using our website or downloading any
                  available files.
                </p>

                <div className="border-t border-gray-200 divide-y divide-gray-200">
                  {termsSections.map((item) => (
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