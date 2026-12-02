import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { blogsData } from "../lib/blogsData";
import logoImg from "../../public/after_motion _z.webp";
import Navbar from "../components/Navbar";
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
      <Navbar />

      <main className="flex-1">
        {/* Top Editorial Header */}
        <section className="bg-[#042419] text-white border-b-2 border-[#057A55]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
            <div className="flex flex-col sm:flex-row sm:items-center gap-5">
              <Image
                src={logoImg}
                alt="After Motion Z"
                width={60}
                height={60}
                priority
                className="w-15 h-15 object-cover bg-[#192231] border border-[#057A55] rounded-none shrink-0"
              />

              <div>
                <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
                  After Motion <span className="text-[#00F090]">Z</span>
                </h1>
              </div>
            </div>

            {/* Quick Jump Links to Articles */}
            <nav
              aria-label="All Blog Posts"
              className="mt-7 pt-4 border-t border-white/15 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs sm:text-sm"
            >
              {posts.map((post, index) => (
                <Link
                  key={post.slug}
                  href={`/blogs/${post.slug}`}
                  className="inline-flex items-center gap-1.5 text-gray-300 hover:text-[#00F090] transition-colors"
                >
                  <span className="font-mono text-[11px] text-[#00F090]">
                    0{index + 1}
                  </span>
                  <span className="underline underline-offset-4">
                    {post.title}
                  </span>
                </Link>
              ))}
            </nav>
          </div>
        </section>

        {/* All Blogs Cards / Rows */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="space-y-6">
            {posts.map((post, index) => (
              <article
                key={post.slug}
                className="p-6 bg-white border border-gray-200 border-l-4 border-l-[#057A55] hover:border-[#057A55] rounded-none flex flex-col md:flex-row md:items-center justify-between gap-6 transition-colors group"
              >
                <div className="flex items-start gap-4 max-w-3xl">
                  <Link href={`/blogs/${post.slug}`} className="shrink-0 mt-1">
                    <Image
                      src={logoImg}
                      alt={post.title}
                      width={52}
                      height={52}
                      className="w-13 h-13 object-cover bg-[#192231] border border-gray-200 rounded-none"
                    />
                  </Link>

                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-gray-500">
                      <span className="px-2 py-0.5 bg-[#042419] text-[#00F090] font-semibold rounded-none">
                        0{index + 1}
                      </span>
                      <span className="uppercase tracking-wider text-[#057A55] font-bold">
                        {post.category}
                      </span>
                      <span>•</span>
                      <span>{post.readTime}</span>
                    </div>

                    <h2 className="text-lg sm:text-2xl font-bold tracking-tight text-[#042419] group-hover:text-[#057A55] transition-colors">
                      <Link href={`/blogs/${post.slug}`}>{post.title}</Link>
                    </h2>

                    <p className="text-sm text-gray-600 leading-relaxed">
                      <Link
                        href={`/blogs/${post.slug}`}
                        className="hover:text-[#042419] transition-colors"
                      >
                        {post.excerpt}
                      </Link>
                    </p>
                  </div>
                </div>

                <div className="shrink-0">
                  <Link
                    href={`/blogs/${post.slug}`}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold bg-[#042419] hover:bg-[#057A55] text-white border border-[#042419] rounded-none transition-colors"
                  >
                    <span>{post.title}</span>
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