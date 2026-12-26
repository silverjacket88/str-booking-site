import Link from "next/link";
import { BlogPost } from "@/lib/types";
import BlogHeroArt from "@/components/blog/BlogHeroArt";

export default function BlogCard({
  post,
  compact = false,
}: {
  post: BlogPost;
  /** Small square photo beside the title, for the blog index and "More from the blog". */
  compact?: boolean;
}) {
  if (compact) {
    return (
      <Link
        href={`/blog/${post.slug}`}
        className="group flex items-center gap-4 rounded-lg border border-line bg-paper p-3 transition-colors hover:border-forest"
      >
        <BlogHeroArt
          src={post.heroImage}
          alt={post.heroImageAlt}
          className="aspect-square w-28 flex-none rounded-md"
          sizes="112px"
        />
        <div className="min-w-0">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-forest">
            {post.eyebrow}
          </p>
          <h3 className="mt-1 font-display text-base leading-snug tracking-tight text-ink group-hover:text-forest-dark">
            {post.title}
          </h3>
          <p className="mt-1 text-xs text-ink-soft">{post.readTime}</p>
        </div>
      </Link>
    );
  }

  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group block overflow-hidden rounded-lg border border-line bg-paper transition-colors hover:border-forest"
    >
      <BlogHeroArt
        src={post.heroImage}
        alt={post.heroImageAlt}
        className="aspect-[16/9] w-full"
        sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
      />
      <div className="p-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-forest">
          {post.eyebrow}
        </p>
        <h3 className="mt-2 font-display text-lg leading-snug tracking-tight text-ink group-hover:text-forest-dark">
          {post.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-ink-soft">{post.excerpt}</p>
        <p className="mt-4 text-xs text-ink-soft">{post.readTime}</p>
      </div>
    </Link>
  );
}
