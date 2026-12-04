import { Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, Tag, Clock, Calendar } from "lucide-react";
import { guidesData, getGuideBySlug } from "../../lib/guidesData";
import logoImg from "../../../public/after_motion _z.webp";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

export async function generateStaticParams() {
  return guidesData.map((guide) => ({
    slug: guide.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);

  if (!guide) {
    return {
      title: "Guide Not Found | After Motion Z",
    };
  }

  return {
    title: guide.seoTitle,
    description: guide.seoDescription,
    alternates: {
      canonical: `/guides/${guide.slug}`,
    },
    openGraph: {
      title: guide.seoTitle,
      description: guide.seoDescription,
      url: `/guides/${guide.slug}`,
      type: "article",
      publishedTime: guide.publishedAt,
      images: [
        {
          url: "/after_motion _z.webp",
          alt: guide.title,
        },
      ],
    },
  };
}

function renderParagraphWithLinks(text, inlineLinks = [], usedPhrases) {
  for (const item of inlineLinks) {
    if (usedPhrases.has(item.phrase)) continue;

    const index = text.indexOf(item.phrase);
    if (index !== -1) {
      usedPhrases.add(item.phrase);
      const before = text.slice(0, index);
      const matched = text.slice(index, index + item.phrase.length);
      const after = text.slice(index + item.phrase.length);

      return (
        <>
          {before}
          <Link
            href={item.href}
            className="text-[#057A55] font-semibold underline underline-offset-4 hover:text-[#042419] transition-colors"
          >
            {matched}
          </Link>
          {after}
        </>
      );
    }
  }

  return text;
}

function classifyParagraph(para) {
  const stepMatch = para.match(/^(\d+)\.\s+(.*)$/);
  if (stepMatch) {
    const stepNum = stepMatch[1];
    const rest = stepMatch[2];
    const colonIdx = rest.indexOf(":");

    if (colonIdx > 0 && colonIdx < 65) {
      return {
        type: "step",
        stepNum,
        title: rest.slice(0, colonIdx),
        body: rest.slice(colonIdx + 1).trim(),
      };
    }

    return {
      type: "step",
      stepNum,
      title: rest,
      body: "",
    };
  }

  if (para.includes(" | ")) {
    const parts = para.split(" | ").map((p) => p.trim());
    if (parts.length >= 2) {
      return {
        type: "preset-row",
        parts,
      };
    }
  }

  if (para.startsWith("• ")) {
    const content = para.slice(2).trim();
    const colonIdx = content.indexOf(":");
    const isRatioStart = /^\d+:\d+/.test(content);

    if (!isRatioStart && colonIdx > 0 && colonIdx < 55) {
      return {
        type: "bullet",
        label: content.slice(0, colonIdx + 1),
        body: content.slice(colonIdx + 1).trim(),
      };
    }
    return {
      type: "bullet",
      label: "",
      body: content,
    };
  }

  const colonIdx = para.indexOf(":");
  const isRatioStart = /^\d+:\d+/.test(para);

  if (!isRatioStart && colonIdx > 0 && colonIdx < 48 && !para.endsWith(":")) {
    return {
      type: "bullet",
      label: para.slice(0, colonIdx + 1),
      body: para.slice(colonIdx + 1).trim(),
    };
  }

  return {
    type: "text",
    text: para,
  };
}

function renderSectionParagraphs(paragraphs, inlineLinks = [], usedPhrases) {
  const items = paragraphs.map(classifyParagraph);
  const output = [];
  let i = 0;

  while (i < items.length) {
    const current = items[i];

    if (current.type === "step") {
      const stepGroup = [];
      while (i < items.length && items[i].type === "step") {
        stepGroup.push(items[i]);
        i++;
      }

      output.push(
        <div
          key={`steps-${i}`}
          className="border-l-2 border-[#057A55] pl-4 sm:pl-5 space-y-5 my-2"
        >
          {stepGroup.map((step, sIdx) => {
            const nextIsBody =
              !step.body &&
              i === items.length &&
              sIdx === stepGroup.length - 1;

            return (
              <div key={`${step.stepNum}-${sIdx}`} className="space-y-1">
                <h3 className="text-base sm:text-lg font-bold text-[#042419] flex items-baseline gap-2">
                  <span className="font-mono text-xs font-bold text-[#057A55]">
                    {step.stepNum}
                  </span>
                  <span>
                    {renderParagraphWithLinks(
                      step.title,
                      inlineLinks,
                      usedPhrases
                    )}
                  </span>
                </h3>
                {step.body && !nextIsBody && (
                  <p className="text-sm sm:text-base text-[#374151] leading-7">
                    {renderParagraphWithLinks(
                      step.body,
                      inlineLinks,
                      usedPhrases
                    )}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      );
      continue;
    }

    if (current.type === "bullet") {
      const bulletGroup = [];
      while (i < items.length && items[i].type === "bullet") {
        bulletGroup.push(items[i]);
        i++;
      }

      output.push(
        <ul
          key={`bullets-${i}`}
          className="space-y-2.5 pl-4 border-l border-gray-200 my-2"
        >
          {bulletGroup.map((b, bIdx) => (
            <li
              key={bIdx}
              className="flex items-start gap-2.5 text-sm sm:text-base text-[#374151] leading-7"
            >
              <span className="w-1.5 h-1.5 bg-[#057A55] rounded-none shrink-0 mt-3" />
              <div>
                {b.label && (
                  <strong className="font-bold text-[#042419] mr-1.5">
                    {b.label}
                  </strong>
                )}
                {renderParagraphWithLinks(b.body, inlineLinks, usedPhrases)}
              </div>
            </li>
          ))}
        </ul>
      );
      continue;
    }

    if (current.type === "preset-row") {
      const rowGroup = [];
      while (i < items.length && items[i].type === "preset-row") {
        rowGroup.push(items[i]);
        i++;
      }

      output.push(
        <div
          key={`presets-${i}`}
          className="border-t border-b border-gray-200 divide-y divide-gray-200 my-2"
        >
          {rowGroup.map((row, rIdx) => (
            <div
              key={rIdx}
              className="py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 text-sm"
            >
              <span className="font-semibold text-[#042419]">{row.parts[0]}</span>
              <span className="font-mono text-xs text-[#057A55] font-semibold">
                {row.parts.slice(1).join(" • ")}
              </span>
            </div>
          ))}
        </div>
      );
      continue;
    }

    const prevItem = output.length > 0 ? items[i - 1] : null;
    const isStepDescription =
      prevItem &&
      prevItem.type === "step" &&
      !prevItem.body &&
      !current.text.match(/^\d+\.\s+/);

    if (isStepDescription) {
      output.push(
        <p
          key={`p-${i}`}
          className="text-sm sm:text-base text-[#374151] leading-7 pl-4 border-l border-gray-200"
        >
          {renderParagraphWithLinks(current.text, inlineLinks, usedPhrases)}
        </p>
      );
    } else {
      output.push(
        <p
          key={`p-${i}`}
          className="text-sm sm:text-base text-[#374151] leading-7"
        >
          {renderParagraphWithLinks(current.text, inlineLinks, usedPhrases)}
        </p>
      );
    }
    i++;
  }

  return output;
}

async function GuideArticleContent({ params }) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);

  if (!guide) {
    notFound();
  }

  const usedPhrases = new Set();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.seoDescription,
    image: "https://aftermotionz.com/after_motion _z.webp",
    datePublished: guide.publishedAt,
    author: {
      "@type": "Organization",
      name: "After Motion Z",
    },
    publisher: {
      "@type": "Organization",
      name: "After Motion Z",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <header className="bg-[#042419] text-white border-b-2 border-[#057A55]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col sm:flex-row sm:items-start gap-5">
            <Image
              src={logoImg}
              alt={guide.title}
              width={64}
              height={64}
              priority
              className="w-16 h-16 object-cover bg-[#192231] border border-[#057A55] rounded-none shrink-0"
            />

            <div>
              <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
                {guide.title}
              </h1>

              <div className="mt-4 flex flex-wrap items-center gap-3 text-xs font-mono text-gray-300">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#057A55]/20 border border-[#057A55] text-[#00F090] font-semibold rounded-none">
                  <Tag className="w-3.5 h-3.5" />
                  {guide.category}
                </span>

                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-white/5 border border-white/15 text-gray-200 rounded-none">
                  <Clock className="w-3.5 h-3.5 text-[#00F090]" />
                  {guide.readTime}
                </span>

                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-white/5 border border-white/15 text-gray-200 rounded-none">
                  <Calendar className="w-3.5 h-3.5 text-[#00F090]" />
                  <time dateTime={guide.publishedAt}>{guide.publishedAt}</time>
                </span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white border border-gray-200 border-t-4 border-t-[#057A55] rounded-none p-6 sm:p-10 space-y-10">
          {guide.sections.map((section, idx) => (
            <section key={idx} className="space-y-4">
              {section.heading && (
                <div className="flex items-baseline gap-3 pb-2.5 border-b border-gray-200">
                  <span className="px-2 py-0.5 bg-[#042419] text-[#00F090] font-mono text-xs font-bold rounded-none shrink-0">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#042419]">
                    {section.heading}
                  </h2>
                </div>
              )}

              <div className="space-y-3.5">
                {renderSectionParagraphs(
                  section.paragraphs,
                  guide.inlineLinks,
                  usedPhrases
                )}
              </div>
            </section>
          ))}
        </div>

        <div className="mt-8 pt-6 border-t border-gray-200">
          <Link
            href="/guides"
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#042419] hover:bg-[#057A55] text-white text-xs sm:text-sm font-semibold rounded-none transition-colors"
          >
            <ArrowLeft className="w-4 h-4 text-[#00F090]" />
            <span>Guides</span>
          </Link>
        </div>
      </article>
    </>
  );
}

function GuideFallback() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="h-8 w-2/3 bg-gray-200 rounded-none mb-4" />
      <div className="h-4 w-full bg-gray-100 rounded-none mb-2" />
      <div className="h-4 w-5/6 bg-gray-100 rounded-none" />
    </div>
  );
}

export default function GuideDetailPage({ params }) {
  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#042419]">
      <Navbar />

      <main className="flex-1">
        <Suspense fallback={<GuideFallback />}>
          <GuideArticleContent params={params} />
        </Suspense>
      </main>

      <Footer />
    </div>
  );
}
