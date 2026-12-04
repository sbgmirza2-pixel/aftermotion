import { Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, Tag, Clock, Calendar } from "lucide-react";
import { blogsData, getBlogBySlug } from "../../lib/blogsData";
import logoImg from "../../../public/after_motion _z.webp";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

export async function generateStaticParams() {
  return blogsData.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);

  if (!post) {
    return {
      title: "Article Not Found | After Motion Z",
    };
  }

  return {
    title: post.seoTitle,
    description: post.seoDescription,
    alternates: {
      canonical: `/blogs/${post.slug}`,
    },
    openGraph: {
      title: post.seoTitle,
      description: post.seoDescription,
      url: `/blogs/${post.slug}`,
      type: "article",
      publishedTime: post.publishedAt,
      images: [
        {
          url: "/after_motion _z.webp",
          alt: post.title,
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

async function BlogArticleContent({ params }) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);

  if (!post) {
    notFound();
  }

  const usedPhrases = new Set();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.seoDescription,
    image: "https://aftermotionz.com/after_motion _z.webp",
    datePublished: post.publishedAt,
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
              alt={post.title}
              width={64}
              height={64}
              priority
              className="w-16 h-16 object-cover bg-[#192231] border border-[#057A55] rounded-none shrink-0"
            />

            <div>
              <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
                {post.title}
              </h1>

              <div className="mt-4 flex flex-wrap items-center gap-3 text-xs font-mono text-gray-300">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#057A55]/20 border border-[#057A55] text-[#00F090] font-semibold rounded-none">
                  <Tag className="w-3.5 h-3.5" />
                  {post.category}
                </span>

                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-white/5 border border-white/15 text-gray-200 rounded-none">
                  <Clock className="w-3.5 h-3.5 text-[#00F090]" />
                  {post.readTime}
                </span>

                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-white/5 border border-white/15 text-gray-200 rounded-none">
                  <Calendar className="w-3.5 h-3.5 text-[#00F090]" />
                  <time dateTime={post.publishedAt}>{post.publishedAt}</time>
                </span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white border border-gray-200 border-t-4 border-t-[#057A55] rounded-none p-6 sm:p-10 space-y-9">
          {post.sections.map((section, idx) => (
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
                {section.paragraphs.map((para, pIdx) => (
                  <p
                    key={pIdx}
                    className="text-sm sm:text-base text-[#374151] leading-7"
                  >
                    {renderParagraphWithLinks(para, post.inlineLinks, usedPhrases)}
                  </p>
                ))}
              </div>
            </section>
          ))}
        </div>

        <div className="mt-8 pt-6 border-t border-gray-200">
          <Link
            href="/blogs"
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#042419] hover:bg-[#057A55] text-white text-xs sm:text-sm font-semibold rounded-none transition-colors"
          >
            <ArrowLeft className="w-4 h-4 text-[#00F090]" />
            <span>Blogs</span>
          </Link>
        </div>
      </article>
    </>
  );
}

function ArticleFallback() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="h-8 w-2/3 bg-gray-200 rounded-none mb-4" />
      <div className="h-4 w-full bg-gray-100 rounded-none mb-2" />
      <div className="h-4 w-5/6 bg-gray-100 rounded-none" />
    </div>
  );
}

export default function BlogDetailPage({ params }) {
  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#042419]">
      <Navbar />

      <main className="flex-1">
        <Suspense fallback={<ArticleFallback />}>
          <BlogArticleContent params={params} />
        </Suspense>
      </main>

      <Footer />
    </div>
  );
}
