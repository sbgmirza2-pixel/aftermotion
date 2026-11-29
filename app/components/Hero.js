import { Download, ShieldCheck, Smartphone, HardDrive } from "lucide-react";
import ShareButton from "./ShareButton";

const primarySpecs = [
  { label: "Version", value: "5.0.273.1028417" },
  { label: "Size", value: "309.97 MB" },
  { label: "Android", value: "5.0 and Up" },
  { label: "Developer", value: "Alight Creative" },
];

const secondarySpecs = [
  { label: "App Name", value: "After Motion Z" },
  { label: "Package Name", value: "com.alightcreative.motion" },
  { label: "Category", value: "Video Players & Editors" },
];

export default function Hero() {
  return (
    <section className="bg-white text-[#111827] py-12 lg:py-16 border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Content Column */}
          <div className="lg:col-span-7">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#042419] leading-tight mb-5">
              After Motion <span className="text-[#057A55]">Z</span>
            </h1>

            <p className="text-[#374151] text-base leading-relaxed mb-5">
              If you want a tool that will help you create amazing videos on your
              Android phone, then the Motion app is a good option for you. After
              Motion app is a good choice for anyone who loves to make videos.
              It does not matter if you are a professional or a beginner. You
              have a mini movie studio in your hand. It does not weigh down your
              device.
            </p>

            {/* Clean Left-Border Editorial Note */}
            <p className="text-[#4B5563] text-base leading-relaxed pl-4 border-l-2 border-[#057A55] mb-8">
              In this article, we will discuss the After Motion Z app, its
              features, the download process, how to use the app, and some
              problems and their solutions.
            </p>

            {/* Compact Sharp CTA Buttons + ShareButton */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <a
                href="#download"
                className="inline-flex items-center justify-center gap-2 bg-[#057A55] hover:bg-[#046C4E] text-white text-sm font-semibold px-5 py-2.5 rounded-none transition"
              >
                <Download className="w-4 h-4 text-[#00F090]" />
                Download APK
              </a>

              <a
                href="#features"
                className="inline-flex items-center justify-center gap-2 bg-[#F8FAFC] hover:bg-gray-100 text-[#042419] text-sm font-semibold px-5 py-2.5 rounded-none border border-gray-300 transition"
              >
                Explore Features
              </a>

              <ShareButton
                title="After Motion Z APK"
                text="Create amazing videos on your Android phone with After Motion Z."
              />
            </div>

            {/* Minimal Metadata Strip */}
            <div className="mt-8 pt-6 border-t border-gray-200 flex flex-wrap items-center gap-6 text-xs text-[#4B5563]">
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#057A55]" />
                <span>Verified Safe APK</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Smartphone className="w-4 h-4 text-[#057A55]" />
                <span>Android 5.0+</span>
              </div>
              <div className="flex items-center gap-1.5">
                <HardDrive className="w-4 h-4 text-[#057A55]" />
                <span>309.97 MB</span>
              </div>
            </div>
          </div>

          {/* Right Architectural Bento App Info Card */}
          <div className="lg:col-span-5 w-full">
            <div className="bg-[#F8FAFC] border border-gray-200 border-t-4 border-t-[#057A55] rounded-none p-5">
              {/* Header */}
              <div className="flex items-center justify-between pb-4 border-b border-gray-200">
                <div className="flex items-center gap-3.5">
                  <img
                    src="/after_motion%20_z.webp"
                    alt="After Motion Z"
                    className="w-12 h-12 object-cover bg-[#192231] border border-[#042419]/20 rounded-none shrink-0"
                  />
                  <div>
                    <h2 className="text-base font-bold text-[#042419]">
                      App Information
                    </h2>
                    <p className="text-xs text-[#057A55] font-medium">
                      Official Package Details
                    </p>
                  </div>
                </div>
                <span className="text-[11px] font-bold uppercase tracking-wider px-2 py-1 bg-[#042419] text-[#00F090] rounded-none">
                  APK
                </span>
              </div>

              {/* 2x2 Bento Grid for Key Specs */}
              <div className="grid grid-cols-2 gap-px bg-gray-200 border border-gray-200 my-4">
                {primarySpecs.map((item) => (
                  <div key={item.label} className="bg-white p-3">
                    <p className="text-[11px] uppercase tracking-wider text-gray-400 font-semibold">
                      {item.label}
                    </p>
                    <p className="text-sm font-bold text-[#111827] mt-0.5 truncate">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>

              {/* Clean Rows for Remaining Specs */}
              <div className="divide-y divide-gray-200 border border-gray-200 bg-white mb-4">
                {secondarySpecs.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center justify-between gap-3 px-3.5 py-2 text-xs sm:text-sm"
                  >
                    <span className="text-[#4B5563] font-medium shrink-0">
                      {item.label}
                    </span>
                    <span className="text-[#111827] font-semibold text-right break-all">
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>

              {/* Compact Download Button */}
              <a
                href="#download"
                className="w-full inline-flex items-center justify-center gap-2 bg-[#042419] hover:bg-[#057A55] text-white font-semibold py-2.5 px-4 rounded-none transition text-sm"
              >
                <Download className="w-4 h-4 text-[#00F090]" />
                Download APK (309.97 MB)
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}