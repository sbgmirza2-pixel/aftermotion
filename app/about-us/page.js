import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export const metadata = {
  title: "About Us - After Motion Z",
  description:
    "Learn about After Motion Z, our website, the information we provide, and how we help visitors explore the Android video editing app.",
};

export default function AboutUsPage() {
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

        {/* Main About Us Section */}
        <section className="bg-white text-[#111827] py-12 lg:py-16 border-b border-gray-200">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              {/* Left Editorial Heading */}
              <div className="lg:col-span-4 border-l-4 border-[#057A55] pl-4">
                <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#042419] leading-tight">
                  About <span className="text-[#057A55]">Us</span>
                </h1>
              </div>

              {/* Right Content */}
              <div className="lg:col-span-8 space-y-5 text-[#374151] text-base leading-relaxed">
                <p>
                  Welcome to After Motion Z! We created this website to help
                  Android users learn more about the After Motion Z video
                  editing app and its features. Here, you can explore
                  information about the app, its editing tools, installation
                  process, and available updates.
                </p>

                <p>
                  Our aim is to keep the information simple and useful for
                  visitors. We also provide the latest available APK files on
                  this website so users can download the app and explore its
                  features on their Android devices.
                </p>

                {/* Sharp Left-Accent Notice */}
                <p className="bg-[#F8FAFC] text-[#042419] font-medium p-4 border-l-4 border-[#057A55] border-y border-r border-gray-200 rounded-none">
                  After Motion Z is a third-party information website and is not
                  the official developer of the application.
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