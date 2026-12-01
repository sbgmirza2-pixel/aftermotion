import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { blogsData } from "../lib/blogsData";
import Footer from "../components/Footer";

export const metadata = {
  title: "Blog & Editing Guides | After Motion Z",
  description:
    "Read After Motion Z guides on keyframe animations, multi-layer editing, real-time previews, export settings, and beginner tips for Android video creators.",
  alternates: {
    canonical: "/blogs",
  },
  openGraph: {
    title: "Blog & Editing Guides | After Motion Z",
    description:
      "Practical guides and tips for video editing, keyframes, and multi-layer workflows with After Motion Z on Android.",
    url: "/blogs",
    type: "website",
  },
};

export default function BlogsPage() {
  const posts = Array.isArray(blogsData) ? blogsData : [];

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#042419]">
      <main className="flex-1">
        {/* Top Editorial Header */}
        <section className="bg-[#042419] text-white border-b border-[#057A55]/40">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
            <div className="flex items-center gap-2 text-xs font-mono text-[#00F090] mb-3">
              <Link href="/" className="hover:underline">
                Home
              </Link>
              <span>/</span>
              <span className="text-gray-300">Blogs</span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
              After Motion <span className="text-[#00F090]">Z</span> Guides &amp;
              Articles
            </h1>
            <p className="mt-3 text-sm sm:text-base text-gray-300 max-w-2xl leading-relaxed">
              Explore practical articles on keyframe animations, multi-layer
              editing, real-time previews, and export workflows for creating
              videos on Android.
            </p>
          </div>
        </section>

        {/* All Blogs List */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="divide-y divide-gray-200 border-t border-b border-gray-200">
            {posts.map((post, index) => (
              <article
                key={post.slug}
                className="py-8 flex flex-col md:flex-row md:items-center justify-between gap-6 group"
              >
                <div className="space-y-2.5 max-w-3xl">
                  <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-gray-500">
                    <span className="text-[#057A55] font-semibold">
                      0{index + 1}
                    </span>
                    <span>•</span>
                    <span className="uppercase tracking-wider text-[#042419] font-semibold">
                      {post.category}
                    </span>
                    <span>•</span>
                    <span>{post.readTime}</span>
                  </div>

                  <h2 className="text-lg sm:text-2xl font-bold tracking-tight text-[#042419] group-hover:text-[#057A55] transition-colors">
                    <Link href={`/blogs/${post.slug}`}>{post.title}</Link>
                  </h2>

                  <p className="text-sm text-gray-600 leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>

                <div className="shrink-0">
                  <Link
                    href={`/blogs/${post.slug}`}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold bg-[#042419] hover:bg-[#057A55] text-white border border-[#042419] rounded-none transition-colors"
                  >
                    <span>Read Article</span>
                    <ArrowUpRight className="w-4 h-4 text-[#00F090]" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}