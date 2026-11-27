"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutGroup,
  motion,
  useMotionValueEvent,
  useScroll,
} from "motion/react";
import { FileTextIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { nav } from "@/app/components/content";
import { Button } from "@/components/ui/button";
import { Kbd } from "@/components/ui/kbd";
import { Logo } from "./logo";
import { ScrambleText, spring } from "./motion";
import { useResume } from "./resume-provider";
import { ThemeToggle } from "./theme-toggle";

export function SiteHeader() {
  const pathname = usePathname();
  const { open } = useResume();
  const { scrollY, scrollYProgress } = useScroll();
  const [scrolled, setScrolled] = React.useState(false);
  const [hovered, setHovered] = React.useState<string | null>(null);
  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 8));

  const onHome = pathname === "/";

  return (
    <motion.header
      initial={{ y: -16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "sticky top-0 z-40 border-b transition-[background-color,border-color,backdrop-filter] duration-300",
        scrolled
          ? "border-border bg-background/80 backdrop-blur-xl backdrop-saturate-150"
          : "border-transparent bg-background/0",
      )}
    >
      <div className="mx-auto flex h-14 max-w-5xl items-center gap-4 px-4 sm:px-6">
        <Logo />
        <LayoutGroup id="main-nav">
          <nav
            aria-label="Sections"
            className="ml-6 hidden h-14 items-stretch md:flex"
            onMouseLeave={() => setHovered(null)}
          >
            {nav.map((item, i) => (
              <Link
                key={item.id}
                href={onHome ? `#${item.id}` : `/#${item.id}`}
                onMouseEnter={() => setHovered(item.id)}
                className="relative isolate flex items-center gap-1.5 px-3 font-mono text-[11px] tracking-[0.16em] text-muted-foreground uppercase transition-colors hover:text-foreground"
              >
                {hovered === item.id && (
                  <motion.span
                    layoutId="nav-hover"
                    className="absolute inset-x-0 inset-y-3 -z-10 bg-accent"
                    transition={spring}
                  />
                )}
                <span className="text-[9px] text-muted-foreground/70">
                  0{i + 1}
                </span>
                <ScrambleText text={item.title} trigger="hover" duration={350} />
              </Link>
            ))}
          </nav>
        </LayoutGroup>
        <div className="ml-auto flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={open}
            className="rounded-none"
          >
            <FileTextIcon />
            Resume
            <Kbd className="ml-0.5 hidden sm:inline-flex">R</Kbd>
          </Button>
          <ThemeToggle />
        </div>
      </div>
      <motion.div
        aria-hidden
        className="absolute inset-x-0 -bottom-px h-px origin-left bg-foreground/70"
        style={{ scaleX: scrollYProgress }}
      />
    </motion.header>
  );
}
