"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, Download } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const installationSteps = [
  {
    number: "1.",
    text: "Click the download button for each file if multiple files are provided.",
  },
  {
    number: "2.",
    text: "Select OK if your browser asks for permission to download the file.",
  },
  {
    number: "3.",
    text: "Wait for the download to finish.",
  },
  {
    number: "4.",
    text: "Open the downloaded file from your browser's download section or notification panel.",
  },
  {
    number: "5.",
    text: "Follow the on-screen instructions to complete the installation.",
  },
  {
    number: "6.",
    text: "Some browsers may display security warnings during the download. Read the warning before deciding whether to continue.",
  },
  {
    number: "7.",
    text: "Avoid granting unnecessary permissions to the app. Only allow access to features that are needed for its normal use.",
  },
];

const primaryDownload = {
  label: "Download After Motion Z APK v5.0.273.1028427",
  href: "https://apkdownloader.cc/storage/files/2026/11/after.motion.z.apk.v5.0.273.1028427.apk",
};

const alternateDownloadLinks = [
  {
    label: "Alternate Download Link v5.0.273.1028417",
    href: "https://apkdownloader.cc/storage/files/2026/03/after.motion.z.apk.v5.0.273.1028417.xapk",
  },
  {
    label: "Alternate Download Link v5.0.273.1028414",
    href: "https://apkdownloader.cc/storage/files/2026/01/after.motion.z.apk.v5.0.273.1028414.xapk",
  },
  {
    label: "Alternate Download Link v5.0.273.1028413",
    href: "https://apkdownloader.cc/storage/files/2025/12/after.motion.z.apk.v5.0.273.1028413.xapk",
  },
  {
    label: "Alternate Download Link v5.0.273.1028412",
    href: "https://apkdownloader.cc/storage/files/2025/12/after.motion.z.apk.v5.0.273.1028412.xapk",
  },
  {
    label: "Alternate Download Link v5.0.272.1028407",
    href: "https://apkdownloader.cc/storage/files/2025/11/after.motion.z.apk.v5.0.272.1028407.xapk",
  },
  {
    label: "Alternate Download Link v5.0.272.1028406",
    href: "https://apkdownloader.cc/storage/files/2025/10/after.motion.z.apk.v5.0.272.1028406.xapk",
  },
  {
    label: "Alternate Download Link v5.0.272.1028401",
    href: "https://apkdownloader.cc/storage/files/2025/10/after.motion.z.apk.v5.0.272.1028401.xapk",
  },
  {
    label: "Alternate Download Link v5.0.272.1028400",
    href: "https://apkdownloader.cc/storage/files/2025/09/after.motion.z.apk.v5.0.272.1028400.xapk",
  },
  {
    label: "Alternate Download Link v5.0.256.1002290",
    href: "https://apkdownloader.cc/storage/files/2025/07/after.motion.z.apk.v5.0.256.1002290.apk",
  },
];

export default function DownloadPage() {
  const totalSeconds = 10;
  const [secondsLeft, setSecondsLeft] = useState(totalSeconds);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const startTime = Date.now();
    const durationMs = totalSeconds * 1000;

    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const clampedElapsed = Math.min(durationMs, Math.max(0, elapsed));
      const remaining = Math.max(
        0,
        Math.ceil((durationMs - clampedElapsed) / 1000)
      );

      setSecondsLeft(remaining);
      setProgress(clampedElapsed / durationMs);

      if (clampedElapsed >= durationMs) {
        clearInterval(interval);
      }
    }, 50);

    return () => clearInterval(interval);
  }, []);

  const isReady = secondsLeft === 0;

  // Calculate moving light position along a 100x100 square perimeter (0 -> 1)
  const perimeterPos = progress * 400;
  let lightLeft = "0%";
  let lightTop = "0%";

  if (perimeterPos <= 100) {
    lightLeft = `${perimeterPos}%`;
    lightTop = "0%";
  } else if (perimeterPos <= 200) {
    lightLeft = "100%";
    lightTop = `${perimeterPos - 100}%`;
  } else if (perimeterPos <= 300) {
    lightLeft = `${100 - (perimeterPos - 200)}%`;
    lightTop = "100%";
  } else {
    lightLeft = "0%";
    lightTop = `${100 - (perimeterPos - 300)}%`;
  }

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />

      <main className="flex-grow">
        {/* Top Breadcrumb Bar */}
        <div className="bg-white border-b border-gray-200 py-4">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#042419] hover:text-[#057A55] transition"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Home</span>
            </Link>
          </div>
        </div>

        {/* Main Download Section */}
        <section className="bg-white text-[#111827] py-12 lg:py-16">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
            {/* Top Block: Heading, Timer + Download Links */}
            <div className="space-y-8">
              <div className="border-l-4 border-[#057A55] pl-4 max-w-2xl">
                <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#042419] leading-tight">
                  Download
                </h1>
                <p className="mt-3 text-[#374151] text-base leading-relaxed">
                  Your{" "}
                  <Link
                    href="/"
                    className="font-semibold text-[#057A55] underline underline-offset-4 hover:text-[#042419] transition"
                  >
                    After Motion Z
                  </Link>{" "}
                  download will be ready shortly. Wait for the timer to finish,
                  then download and install the file on your device.
                </p>
              </div>

              {/* Square Timer + Status / Main Download Button */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-6 py-2 max-w-2xl">
                <div className="relative w-28 h-28 bg-[#042419] border border-[#057A55]/40 rounded-none flex flex-col items-center justify-center overflow-visible select-none shrink-0">
                  <span
                    className="pointer-events-none absolute w-3.5 h-3.5 -translate-x-1/2 -translate-y-1/2 bg-[#00F090]"
                    style={{
                      left: lightLeft,
                      top: lightTop,
                      boxShadow:
                        "0 0 12px 3px rgba(0, 240, 144, 0.95), 0 0 24px 6px rgba(5, 122, 85, 0.6)",
                    }}
                  />

                  <span className="text-2xl font-extrabold font-mono text-white tabular-nums leading-none">
                    {secondsLeft}s
                  </span>
                  <span className="mt-1.5 text-[10px] font-bold uppercase tracking-widest text-[#00F090]">
                    {isReady ? "Ready" : "Timer"}
                  </span>
                </div>

                <div className="flex-1">
                  {isReady ? (
                    <a
                      href={primaryDownload.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 bg-[#057A55] hover:bg-[#042419] text-white text-sm font-semibold px-5 py-3.5 rounded-none transition"
                    >
                      <Download className="w-4 h-4 text-[#00F090]" />
                      <span>{primaryDownload.label}</span>
                    </a>
                  ) : (
                    <p className="text-sm font-medium text-[#4B5563] tabular-nums">
                      Preparing download links in {secondsLeft}s...
                    </p>
                  )}
                </div>
              </div>

              {/* Alternate Download Link Buttons (Shown after timer finishes) */}
              {isReady && (
                <div className="pt-6 border-t border-gray-200 max-w-2xl flex flex-col gap-3">
                  {alternateDownloadLinks.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 bg-[#057A55] hover:bg-[#042419] text-white text-sm font-semibold px-5 py-3 rounded-none border border-[#042419] transition"
                    >
                      <Download className="w-4 h-4 text-[#00F090] shrink-0" />
                      <span>{item.label}</span>
                    </a>
                  ))}
                </div>
              )}
            </div>

            {/* Bottom Block: Installation Steps */}
            <div id="installation-steps" className="pt-4 border-t border-gray-200">
              <h2 className="text-2xl font-extrabold tracking-tight text-[#042419] mb-5 pb-3 border-b border-gray-200">
                Installation <span className="text-[#057A55]">Steps</span>
              </h2>

              <ol className="divide-y divide-gray-200 border-b border-gray-200">
                {installationSteps.map((step) => (
                  <li
                    key={step.number}
                    className="py-4 flex items-start gap-4 text-sm sm:text-base text-[#374151] leading-relaxed"
                  >
                    <span className="text-sm font-extrabold text-[#057A55] shrink-0 pt-0.5">
                      {step.number}
                    </span>
                    <span>{step.text}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
