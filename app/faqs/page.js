import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Navbar from "../components/Navbar";
import FaqsSection from "../components/FaqsSection";
import Footer from "../components/Footer";


export const metadata = {
  title: "FAQs - After Motion Z",
};

export default function FaqsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <main className="flex-grow">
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
        <FaqsSection limit={null} showViewMore={false} />

      </main>
      <Footer />
    </div>
  );
}