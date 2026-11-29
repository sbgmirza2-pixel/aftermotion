import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const tocItems = [
  { id: "about", title: "What is After Motion Z App?" },
  { id: "features", title: "Features of After Motion Z App" },
  { id: "install", title: "How to Download and Install After Motion Z?" },
  { id: "tips", title: "Tips for Using After Motion Z" },
  { id: "why-choose", title: "Why Choose After Motion Z Editing App?" },
  { id: "comparison", title: "After Motion Z vs. Other Editing Apps" },
  { id: "troubleshooting", title: "Common Problems and Their Solutions" },
  { id: "faqs", title: "FAQs" },
  { id: "conclusion", title: "Conclusion" },
];

export default function TableOfContents() {
  return (
    <section
      aria-label="Table of Contents"
      className="bg-white text-[#111827] py-12 lg:py-16 border-b border-gray-200"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Clean Editorial Heading */}
          <div className="lg:col-span-4 border-l-4 border-[#057A55] pl-4">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#057A55] block mb-1.5">
              0{tocItems.length} Sections
            </span>
            <h2 className="text-2xl font-extrabold tracking-tight text-[#042419] leading-tight">
              Table of <span className="text-[#057A55]">Contents</span>
            </h2>
          </div>

          {/* Right Continuous Editorial Index Rows */}
          <div className="lg:col-span-8">
            <ol className="border-t border-gray-200 divide-y divide-gray-200">
              {tocItems.map((item, index) => (
                <li key={item.id}>
                  <Link
                    href={`/#${item.id}`}
                    className="group py-3.5 px-2 flex items-center justify-between gap-4 hover:bg-[#F8FAFC] transition"
                  >
                    <span className="flex items-baseline gap-4 min-w-0">
                      <span className="text-xs font-extrabold text-[#057A55] shrink-0">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="text-sm sm:text-base font-semibold text-[#042419] group-hover:text-[#057A55] transition truncate">
                        {item.title}
                      </span>
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-gray-400 group-hover:text-[#057A55] shrink-0 transition" />
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}