import Link from "next/link";
import { ArrowLeft, Mail } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export const metadata = {
  title: "Contact Us - After Motion Z",
  description:
    "Contact After Motion Z for website questions, feedback, download-related issues, or other inquiries. Reach our team by email.",
};

export default function ContactUsPage() {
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

        {/* Main Contact Us Section */}
        <section className="bg-white text-[#111827] py-12 lg:py-16 border-b border-gray-200">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              {/* Left Editorial Heading */}
              <div className="lg:col-span-4 border-l-4 border-[#057A55] pl-4">
                <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#042419] leading-tight">
                  Contact <span className="text-[#057A55]">Us</span>
                </h1>
              </div>

              {/* Right Content */}
              <div className="lg:col-span-8 space-y-5 text-[#374151] text-base leading-relaxed">
                <p>
                  Have a question, suggestion, or issue related to our website?
                  Feel free to get in touch with us. We welcome feedback from
                  our visitors and will do our best to respond to your messages.
                </p>

                {/* Sharp Email Strip */}
                <div className="bg-[#F8FAFC] border border-gray-200 border-l-4 border-l-[#057A55] p-4 rounded-none flex items-center gap-3">
                  <Mail className="w-5 h-5 text-[#057A55] shrink-0" />
                  <p className="text-sm sm:text-base font-semibold text-[#042419]">
                    Contact Email:{" "}
                    <a
                      href="mailto:connect@aftermotionz.net"
                      className="text-[#057A55] hover:underline break-all"
                    >
                      connect@aftermotionz.net
                    </a>
                  </p>
                </div>

                <p>
                  For website-related questions, download issues, or other
                  inquiries, send us an email using the address above.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}