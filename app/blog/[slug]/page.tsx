import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { ArrowLeftIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { getAllPosts, getPostBySlug } from "../../lib/posts";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt || post.title,
  };
}

function readingTime(text: string) {
  return Math.max(1, Math.round(text.split(/\s+/).length / 220));
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const date = post.date
    ? new Date(post.date).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
        timeZone: "UTC",
      })
    : null;

  return (
    <main>
      <header className="relative overflow-hidden border-b">
        <div
          aria-hidden
          className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_70%_90%_at_20%_0%,black,transparent)]"
        />
        <div className="relative mx-auto max-w-3xl px-4 pt-12 pb-14 sm:px-6 md:pt-20">
          <Link
            href="/#writing"
            className="group inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.16em] text-muted-foreground uppercase transition-colors hover:text-foreground"
          >
            <ArrowLeftIcon className="size-3.5 transition-transform group-hover:-translate-x-0.5" />
            All writing
          </Link>
          <h1 className="mt-8 text-3xl font-semibold tracking-[-0.035em] text-balance sm:text-5xl">
            {post.title}
          </h1>
          {post.excerpt && (
            <p className="mt-5 max-w-2xl text-lg text-muted-foreground">
              {post.excerpt}
            </p>
          )}
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 font-mono text-[11px] tracking-wider text-muted-foreground uppercase">
            {date && <time dateTime={post.date}>{date}</time>}
            <span>{readingTime(post.content)} min read</span>
            {post.tags.length > 0 && (
              <span className="flex flex-wrap gap-1.5 normal-case">
                {post.tags.map((tag) => (
                  <Badge
                    key={tag}
                    variant="outline"
                    className="rounded-none font-normal tracking-normal"
                  >
                    {tag}
                  </Badge>
                ))}
              </span>
            )}
          </div>
        </div>
      </header>

      <article className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
        <div className="prose prose-kanso max-w-none prose-headings:font-semibold prose-h2:mt-14 prose-a:font-normal">
          <Markdown remarkPlugins={[remarkGfm]}>{post.content}</Markdown>
        </div>
        <div className="mt-16 border-t pt-8">
          <Link
            href="/#writing"
            className="group inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeftIcon className="size-4 transition-transform group-hover:-translate-x-0.5" />
            Back to all writing
          </Link>
        </div>
      </article>
    </main>
  );
}
