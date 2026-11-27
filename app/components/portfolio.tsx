"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon, ArrowUpRightIcon, FileTextIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Kbd } from "@/components/ui/kbd";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  Brackets,
  Crosshair,
  Reveal,
  ScanLine,
  ScrambleText,
  SectionLabel,
  Spotlight,
  Stagger,
  StaggerItem,
  WordReveal,
} from "@/components/site/motion";
import { useResume } from "@/components/site/resume-provider";
import { SocialIcon } from "@/components/site/social-icon";
import { cn } from "@/lib/utils";
import { facts, profile, projects, socials, stack, work } from "./content";

type PostSummary = {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  tags: string[];
};

function formatDate(date: string) {
  if (!date) return "";
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "2-digit",
    timeZone: "UTC",
  });
}

function Section({
  id,
  index,
  title,
  note,
  children,
}: {
  id: string;
  index: string;
  title: string;
  note?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="border-t">
      <div className="mx-auto grid max-w-5xl gap-8 px-4 py-16 sm:px-6 md:grid-cols-[180px_1fr] md:gap-12 md:py-24">
        <div className="md:sticky md:top-24 md:self-start">
          <SectionLabel index={index}>{title}</SectionLabel>
          {note && (
            <p className="mt-3 max-w-[16rem] text-sm text-muted-foreground">
              {note}
            </p>
          )}
        </div>
        <Reveal inView y={16}>
          {children}
        </Reveal>
      </div>
    </section>
  );
}

function Hero() {
  const { open } = useResume();
  const email = socials.find((s) => s.key === "email")!;
  const others = socials.filter((s) => s.key !== "email");

  return (
    <section className="relative overflow-hidden">
      <Crosshair>
        <ScanLine duration={8} />
        <div
          aria-hidden
          className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_70%_70%_at_30%_0%,black,transparent)]"
        />
        <div className="relative z-10 mx-auto grid max-w-5xl gap-14 px-4 pt-16 pb-20 sm:px-6 md:grid-cols-[1fr_auto] md:items-end md:pt-28 md:pb-28">
          <div className="grid gap-7">
            <Reveal>
              <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.18em] text-muted-foreground uppercase">
                <span className="text-foreground">[00]</span>
                <span className="h-px w-10 bg-foreground/40" />
                <ScrambleText text={`${profile.role} / India`} duration={900} />
              </div>
            </Reveal>

            <h1 className="text-5xl font-semibold tracking-[-0.045em] text-balance sm:text-7xl">
              <WordReveal text={profile.name} />
            </h1>

            <Reveal delay={0.25} className="grid max-w-xl gap-4">
              <p className="text-lg text-foreground/90 sm:text-xl sm:leading-snug">
                {profile.tagline}
              </p>
              <p className="text-base leading-7 text-muted-foreground">
                {profile.bio}
              </p>
            </Reveal>

            <Reveal delay={0.35}>
              <div className="inline-flex items-center gap-2.5 border px-3 py-1.5 font-mono text-[11px] tracking-wider text-muted-foreground uppercase">
                <span className="relative flex size-1.5">
                  <span className="absolute inset-0 animate-ping rounded-full bg-success/70" />
                  <span className="relative size-1.5 rounded-full bg-success" />
                </span>
                Now
                <span className="text-foreground">{profile.now}</span>
              </div>
            </Reveal>

            <Reveal delay={0.45} className="flex flex-wrap items-center gap-2">
              <Button onClick={open} className="rounded-none">
                <FileTextIcon />
                View resume
                <Kbd className="ml-1 border-primary-foreground/20 bg-primary-foreground/10 text-primary-foreground/70">
                  R
                </Kbd>
              </Button>
              <Button asChild variant="outline" className="rounded-none">
                <a href={email.href}>
                  <SocialIcon name="email" />
                  Email me
                </a>
              </Button>
              <div className="ml-1 flex items-center">
                {others.map((s) => (
                  <Tooltip key={s.key}>
                    <TooltipTrigger asChild>
                      <Button
                        asChild
                        variant="ghost"
                        size="icon"
                        className="rounded-none text-muted-foreground hover:text-foreground"
                      >
                        <a
                          href={s.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={s.label}
                        >
                          <SocialIcon name={s.key} />
                        </a>
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>{s.handle}</TooltipContent>
                  </Tooltip>
                ))}
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.3} className="grid w-full max-w-xs gap-4 md:w-56">
            <div className="relative p-2">
              <Brackets size={12} />
              <Image
                src="/profile.png"
                alt="Portrait of Rohit Mandavkar"
                width={208}
                height={208}
                priority
                className="aspect-square w-full border object-cover grayscale transition-[filter] duration-500 hover:grayscale-0"
              />
            </div>
            <dl className="grid border-t text-sm">
              {facts.map((f) => (
                <div
                  key={f.label}
                  className="flex items-baseline justify-between gap-3 border-b py-2"
                >
                  <dt className="font-mono text-[10px] tracking-[0.16em] text-muted-foreground uppercase">
                    {f.label}
                  </dt>
                  <dd className="text-right text-[13px]">{f.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </Crosshair>
    </section>
  );
}

function RowArrow({ className }: { className?: string }) {
  return (
    <ArrowUpRightIcon
      aria-hidden
      className={cn(
        "size-4 text-muted-foreground transition-[transform,color] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground",
        className,
      )}
    />
  );
}

export function PortfolioPage({ posts }: { posts: PostSummary[] }) {
  return (
    <main>
      <Hero />

      <Section
        id="work"
        index="01"
        title="Work"
        note="Products I've built and run."
      >
        <ul className="border-t">
          {work.map((item, i) => (
            <li key={item.name}>
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group grid grid-cols-[2.5rem_1fr_auto] items-baseline gap-x-4 gap-y-1 border-b py-5 transition-colors hover:bg-accent/40 sm:px-3"
              >
                <span className="font-mono text-[11px] text-muted-foreground tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span>
                  <span className="font-medium">{item.name}</span>
                  <span className="text-muted-foreground"> · {item.role}</span>
                  <span className="mt-1 block text-sm text-muted-foreground">
                    {item.description}
                  </span>
                </span>
                <span className="flex items-center gap-3">
                  <span className="font-mono text-[11px] text-muted-foreground tabular-nums">
                    {item.years}
                  </span>
                  <RowArrow />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </Section>

      <Section
        id="projects"
        index="02"
        title="Projects"
        note="Side quests, experiments and tools."
      >
        <Stagger className="grid gap-px border bg-border sm:grid-cols-2">
          {projects.map((p, i) => (
            <StaggerItem key={p.name} className="bg-background">
              <Spotlight className="h-full">
                <a
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative z-10 flex h-full flex-col gap-3 p-5"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] text-muted-foreground">
                      P/{String(i + 1).padStart(2, "0")}
                    </span>
                    <Badge
                      variant={p.status === "Building" ? "success" : "outline"}
                      className="rounded-none font-mono text-[10px] tracking-wider uppercase"
                    >
                      {p.status === "Building" && (
                        <span className="size-1 animate-[k-pulse_2s_ease-in-out_infinite] rounded-full bg-current" />
                      )}
                      {p.status}
                    </Badge>
                  </div>
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-medium tracking-tight">{p.name}</h3>
                    <RowArrow className="mt-0.5 shrink-0" />
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {p.description}
                  </p>
                  <div className="mt-auto flex flex-wrap gap-x-3 pt-2 font-mono text-[10px] tracking-wider text-muted-foreground/80 uppercase">
                    {p.tags.map((t) => (
                      <span key={t}>#{t}</span>
                    ))}
                  </div>
                </a>
              </Spotlight>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      <Section
        id="writing"
        index="03"
        title="Writing"
        note="Notes on tools and the way I work."
      >
        <ul className="border-t">
          {posts.map((post) => (
            <li key={post.slug}>
              <Link
                href={`/blog/${post.slug}`}
                className="group grid gap-2 border-b py-5 transition-colors hover:bg-accent/40 sm:grid-cols-[7.5rem_1fr_auto] sm:gap-4 sm:px-3"
              >
                <time
                  dateTime={post.date}
                  className="font-mono text-[11px] text-muted-foreground uppercase tabular-nums sm:pt-0.5"
                >
                  {formatDate(post.date)}
                </time>
                <span>
                  <span className="font-medium text-balance">{post.title}</span>
                  <span className="mt-1 block text-sm text-muted-foreground">
                    {post.excerpt}
                  </span>
                  <span className="mt-3 flex flex-wrap gap-1.5">
                    {post.tags.map((t) => (
                      <Badge
                        key={t}
                        variant="outline"
                        className="rounded-none font-normal text-muted-foreground"
                      >
                        {t}
                      </Badge>
                    ))}
                  </span>
                </span>
                <ArrowRightIcon
                  aria-hidden
                  className="hidden size-4 text-muted-foreground transition-[transform,color] group-hover:translate-x-1 group-hover:text-foreground sm:block"
                />
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section
        id="stack"
        index="04"
        title="Stack"
        note="What I reach for, day to day."
      >
        <div className="grid gap-px border bg-border sm:grid-cols-2">
          {stack.map((group) => (
            <div key={group.category} className="bg-background p-5">
              <h3 className="font-mono text-[10px] tracking-[0.18em] text-muted-foreground uppercase">
                {group.category}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <li key={item}>
                    <Badge
                      variant="secondary"
                      className="rounded-none px-2.5 py-1 font-normal"
                    >
                      {item}
                    </Badge>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>
    </main>
  );
}
