import { ArrowUpRightIcon } from "lucide-react";
import { socials } from "@/app/components/content";
import { SocialIcon } from "./social-icon";

export function SiteFooter() {
  return (
    <footer className="border-t">
      <div className="mx-auto grid max-w-5xl gap-px bg-border sm:grid-cols-3 lg:grid-cols-6">
        {socials.map((s) => (
          <a
            key={s.key}
            href={s.href}
            target={s.key === "email" ? undefined : "_blank"}
            rel="noopener noreferrer"
            className="group flex items-center justify-between gap-2 bg-background px-4 py-4 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground sm:px-6 lg:px-4"
          >
            <span className="flex items-center gap-2">
              <SocialIcon name={s.key} className="size-3.5" />
              {s.label}
            </span>
            <ArrowUpRightIcon className="size-3.5 opacity-0 transition-[opacity,transform] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
          </a>
        ))}
      </div>
      <div className="border-t">
        <div className="mx-auto flex max-w-5xl flex-col gap-2 px-4 py-6 font-mono text-[11px] tracking-wider text-muted-foreground uppercase sm:flex-row sm:justify-between sm:px-6">
          <p>© {new Date().getFullYear()} Rohit Mandavkar</p>
          <p>
            Built with{" "}
            <a
              href="https://konsa.rohitxyz.me"
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground"
            >
              Kanso UI
            </a>{" "}
            · Next.js · Tailwind
          </p>
        </div>
      </div>
    </footer>
  );
}
