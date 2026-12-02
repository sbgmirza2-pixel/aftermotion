import { Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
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
          <div className="flex flex-col sm:flex-row sm:items-center gap-5">
            <Image
              src={logoImg}
              alt={guide.title}
              width={60}
              height={60}
              priority
              className="w-15 h-15 object-cover bg-[#192231] border border-[#057A55] rounded-none shrink-0"
            />

            <div>
              <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
                {guide.title}
              </h1>

              <div className="mt-3 flex flex-wrap items-center gap-3 text-xs font-mono text-gray-300">
                <span className="text-[#00F090] font-semibold">
                  {guide.category}
                </span>
                <span>•</span>
                <span>{guide.readTime}</span>
                <span>•</span>
                <time dateTime={guide.publishedAt}>{guide.publishedAt}</time>
              </div>
            </div>
          </div>
        </div>
      </header>

      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="space-y-8">
          {guide.sections.map((section, idx) => (
            <section key={idx} className="space-y-3">
              {section.heading && (
                <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#042419] pt-2 border-l-2 border-[#057A55] pl-3.5">
                  {section.heading}
                </h2>
              )}

              {section.paragraphs.map((para, pIdx) => (
                <p
                  key={pIdx}
                  className="text-sm sm:text-base text-gray-700 leading-7"
                >
                  {renderParagraphWithLinks(para, guide.inlineLinks, usedPhrases)}
                </p>
              ))}
            </section>
          ))}
        </div>

        <div className="mt-12 pt-6 border-t border-gray-200">
          <Link
            href="/guides"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#042419] hover:text-[#057A55] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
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
    <div className="min-h-screen flex flex-col bg-white text-[#042419]">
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