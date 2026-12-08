import { useEffect, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { BLOG_POSTS } from "../constants/blog";

// Blog — same pattern as the other sections: light, blue #2563eb accents.
// List lives at #blog. An open post uses a hash route so its URL is
// shareable: https://shahzamaniqbal.vercel.app/#/blog/<slug>
// No router in this app, so the hash is the route.

function postFromHash() {
  const hash = window.location.hash || "";
  const match = hash.match(/^#\/blog\/([\w-]+)/);
  if (!match) return null;
  return BLOG_POSTS.find((p) => p.slug === match[1]) || null;
}

export default function Blog() {
  const [activePost, setActivePost] = useState(() => postFromHash());

  useEffect(() => {
    const onHashChange = () => setActivePost(postFromHash());
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  // Whenever an article opens — by clicking a card or by loading its
  // #/blog/<slug> link directly — bring the article into view. (The
  // article replaces the list mid-page, so without this a direct link
  // would land the visitor on the hero instead.)
  // Instant scroll, repeated a few times: the hero preloader, font
  // loading and the pinned Deconstruction section all shift layout in
  // the first seconds, and a single early smooth scroll gets lost.
  // Any manual scroll by the visitor cancels the remaining attempts.
  useEffect(() => {
    if (!activePost) return;
    const scroll = () => {
      document.getElementById("blog-article")?.scrollIntoView({ behavior: "auto", block: "start" });
    };
    const timers = [60, 1200, 3000, 5000].map((ms) => setTimeout(scroll, ms));
    const cancel = () => timers.forEach(clearTimeout);
    window.addEventListener("wheel", cancel, { once: true, passive: true });
    window.addEventListener("touchstart", cancel, { once: true, passive: true });
    return () => {
      cancel();
      window.removeEventListener("wheel", cancel);
      window.removeEventListener("touchstart", cancel);
    };
  }, [activePost]);

  const openPost = (post) => {
    window.location.hash = `/blog/${post.slug}`;
    setActivePost(post);
  };

  const closePost = () => {
    window.location.hash = "blog";
    setActivePost(null);
    document.getElementById("blog")?.scrollIntoView({ behavior: "smooth" });
  };

  // Full-article view
  if (activePost) {
    return (
      <section id="blog-article" className="max-w-3xl w-full mx-auto px-6 py-16">
        <button
          onClick={closePost}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-neon-400 hover:text-neon-600 transition-colors mb-8"
        >
          ← All posts
        </button>
        <div className="font-mono text-[10px] tracking-[0.3em] text-slate-500 uppercase mb-3">
          Blog // {activePost.date} · {activePost.readTime}
        </div>
        <h1 className="font-heading text-3xl md:text-5xl font-bold text-slate-900 leading-tight">
          {activePost.title}
        </h1>
        <div className="mt-4 pb-6 border-b border-slate-200 text-sm text-slate-500">
          Shahzaman Iqbal — AI Automation Engineer, Multan, Pakistan
        </div>
        <div className="prose max-w-none mt-8 text-slate-600 leading-relaxed space-y-4 text-base [&_h2]:font-heading [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-slate-900 [&_h2]:mt-10 [&_h2]:mb-2 [&_p]:mb-4 [&_blockquote]:border-l-4 [&_blockquote]:border-neon-500 [&_blockquote]:bg-neon-500/5 [&_blockquote]:px-5 [&_blockquote]:py-4 [&_blockquote]:rounded-r-xl [&_blockquote]:text-slate-900 [&_blockquote]:font-medium [&_blockquote]:not-italic [&_strong]:text-slate-900">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {activePost.content}
          </ReactMarkdown>
        </div>
        <div className="mt-12 p-6 rounded-2xl bg-slate-50 border border-neon-500/30 text-center space-y-3">
          <h3 className="font-heading text-slate-900 font-bold text-lg">
            Want your work turned into a system?
          </h3>
          <p className="text-slate-600 text-sm">
            Tell me about your work. I&rsquo;ll show you what a smart system can do.
          </p>
          <a
            href="https://wa.me/923241736180?text=Hi%20Shahzaman%2C%20I%20read%20your%20blog%20and%20want%20my%20work%20turned%20into%20a%20system"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 bg-neon-500 hover:bg-neon-400 text-white text-sm font-bold px-6 py-3 rounded-xl transition-all duration-300 shadow-[0_0_30px_rgba(37,99,235,0.25)] hover:scale-105"
          >
            Chat on WhatsApp →
          </a>
        </div>
      </section>
    );
  }

  // List view
  return (
    <section
      id="blog"
      className="max-w-6xl w-full mx-auto px-6 py-16 border-b border-slate-200 gsap-reveal opacity-0 translate-y-10"
    >
      <div className="space-y-2 mb-10">
        <div className="section-label">
          <b>06</b> Blog
        </div>
        <h2 className="section-title text-3xl md:text-5xl text-slate-900">Blog</h2>
        <p className="text-slate-600 text-sm max-w-lg">
          What I learn building AI systems — written down, so it works the same
          way every time.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {BLOG_POSTS.map((post) => (
          <article
            key={post.slug}
            className="group relative rounded-2xl transition-all duration-300 hover:-translate-y-1.5 cursor-pointer"
            onClick={() => openPost(post)}
          >
            <div className="absolute -inset-0.5 bg-gradient-to-r from-neon-500 to-neon-600 rounded-2xl blur opacity-0 group-hover:opacity-50 transition duration-500"></div>
            <div className="relative p-7 rounded-2xl bg-white border border-slate-200 group-hover:border-neon-500/50 flex flex-col justify-between gap-4 h-full">
              <div className="space-y-2.5">
                <div className="text-xs font-mono text-neon-400 tracking-wider font-bold uppercase">
                  {post.date} · {post.readTime}
                </div>
                <h3 className="font-heading text-slate-900 font-bold text-xl group-hover:text-neon-600 transition-colors leading-snug">
                  {post.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {post.excerpt}
                </p>
              </div>
              <div className="pt-4 border-t border-slate-200">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-neon-400 group-hover:text-neon-600 transition-colors">
                  Read the post →
                </span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
