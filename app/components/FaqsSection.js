import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { faqsList } from "../data/faqsData";

function renderAnswerWithGuideLink(answer) {
  if (typeof answer !== "string") return answer;

  const target = "Export settings";
  const index = answer.indexOf(target);
  if (index === -1) return answer;

  return (
    <>
      {answer.slice(0, index)}
      <Link
        href="/guides/best-export-settings-after-motion-z"
        className="text-[#057A55] font-semibold underline underline-offset-4 hover:text-[#042419] transition-colors"
      >
        {target}
      </Link>
      {answer.slice(index + target.length)}
    </>
  );
}

export default function FaqsSection({ limit = 3, showViewMore = true }) {
  const visibleFaqs = limit ? faqsList.slice(0, limit) : faqsList;

  return (
    <section
      id="faqs"
      className="bg-[#F8FAFC] text-[#111827] py-12 lg:py-16 border-b border-gray-200"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#042419] leading-tight">
            <span className="text-[#057A55]">FAQs</span>
          </h2>

          {showViewMore && (
            <Link
              href="/faqs"
              className="inline-flex items-center gap-2 bg-[#042419] hover:bg-[#057A55] text-white text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-none transition w-fit"
            >
              <span>View More</span>
              <ArrowRight className="w-4 h-4 text-[#00F090]" />
            </Link>
          )}
        </div>

        <div className="max-w-4xl border-t border-gray-200 divide-y divide-gray-200">
          {visibleFaqs.map((faq, index) => (
            <div key={faq.question} className="py-5">
              <h3 className="text-base sm:text-lg font-bold text-[#042419] mb-2">
                <span className="text-[#057A55] mr-2">0{index + 1}.</span>
                {faq.question}
              </h3>
              <p className="text-sm sm:text-base text-[#374151] leading-relaxed pl-6 border-l-2 border-[#057A55]">
                {renderAnswerWithGuideLink(faq.answer)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}