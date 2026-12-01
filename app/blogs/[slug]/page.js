import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { blogsData, getBlogBySlug } from "../../../lib/blogsData";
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
    },
  };
}

export default async function BlogDetailPage({ params }) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = blogsData.filter((item) => item.slug !== post.slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.seoDescription,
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
    <div className="min-h-screen flex flex-col bg-white text-[#042419]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <main className="flex-1">
        {/* Article Header */}
        <header className="bg-[#042419] text-white border-b border-[#057A55]/40">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="flex items-center gap-2 text-xs font-mono text-[#00F090] mb-4">
              <Link href="/" className="hover:underline">
                Home
              </Link>
              <span>/</span>
              <Link href="/blogs" className="hover:underline">
                Blogs
              </Link>
              <span>/</span>
              <span className="text-gray-300 truncate">{post.category}</span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
              {post.title}
            </h1>

            <div className="mt-4 flex flex-wrap items-center gap-3 text-xs font-mono text-gray-300">
              <span>{post.category}</span>
              <span>•</span>
              <span>{post.readTime}</span>
              <span>•</span>
              <time dateTime={post.publishedAt}>{post.publishedAt}</time>
            </div>
          </div>
        </header>

        {/* Article Body */}
        <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="space-y-8">
            {post.sections.map((section, idx) => (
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
                    {para}
                  </p>
                ))}
              </section>
            ))}
          </div>

          {/* Back to All Blogs */}
          <div className="mt-12 pt-6 border-t border-gray-200 flex items-center justify-between">
            <Link
              href="/blogs"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#042419] hover:text-[#057A55] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>All Blogs</span>
            </Link>
          </div>

          {/* More Guides */}
          <div className="mt-12 pt-8 border-t border-gray-200">
            <p className="text-xs font-mono uppercase tracking-wider text-[#057A55] font-bold mb-4">
              More Guides
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {relatedPosts.map((item) => (
                <Link
                  key={item.slug}
                  href={`/blogs/${item.slug}`}
                  className="p-4 border border-gray-200 hover:border-[#057A55] rounded-none transition-colors flex flex-col justify-between gap-3 group"
                >
                  <div className="space-y-1.5">
                    <span className="text-[11px] font-mono text-gray-500">
                      {item.category} • {item.readTime}
                    </span>
                    <h3 className="text-sm sm:text-base font-bold text-[#042419] group-hover:text-[#057A55] transition-colors">
                      {item.title}
                    </h3>
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#057A55]">
                    <span>Read more</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
}