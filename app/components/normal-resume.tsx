import type { ReactNode } from "react";
import type { ResumeData } from "./resume-data";

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <section className="grid gap-3 border-t border-zinc-200 py-5 sm:grid-cols-[120px_1fr] sm:gap-6">
      <h2 className="font-mono text-[10px] tracking-[0.18em] text-zinc-500 uppercase">
        {label}
      </h2>
      <div>{children}</div>
    </section>
  );
}

export function NormalResume({ data }: { data: ResumeData }) {
  const links = [
    { href: `mailto:${data.contact.email}`, label: data.contact.email },
    { href: `https://${data.contact.website}`, label: data.contact.website },
    { href: `https://${data.contact.github}`, label: data.contact.github },
    { href: `https://${data.contact.linkedin}`, label: data.contact.linkedin },
  ];

  return (
    <article className="mx-auto w-full max-w-[210mm] bg-white px-8 py-10 text-[13px] leading-relaxed text-zinc-900 shadow-sm ring-1 ring-zinc-200 sm:px-12 print:min-h-[297mm] print:px-[16mm] print:py-[14mm] print:shadow-none print:ring-0">
      <header className="pb-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-semibold tracking-[-0.03em]">
              {data.name}
            </h1>
            <p className="mt-1 text-sm text-zinc-600">
              {data.role} · {data.location}
            </p>
          </div>
          <ul className="grid gap-0.5 text-right font-mono text-[11px] text-zinc-600">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="hover:text-zinc-950">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-5 max-w-prose text-sm text-zinc-700">{data.tagline}</p>
      </header>

      <Row label="Experience">
        <div className="grid gap-4">
          {data.experience.map((item) => (
            <div key={item.name}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                <h3 className="font-semibold">
                  {item.name}
                  <span className="font-normal text-zinc-500"> · {item.role}</span>
                </h3>
                <span className="font-mono text-[11px] text-zinc-500 tabular-nums">
                  {item.period}
                </span>
              </div>
              <p className="mt-1 text-zinc-600">{item.description}</p>
            </div>
          ))}
        </div>
      </Row>

      <Row label="Projects">
        <div className="grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
          {data.projects.map((item) => (
            <div key={item.name}>
              <h3 className="font-semibold">{item.name}</h3>
              <p className="text-zinc-600">{item.description}</p>
            </div>
          ))}
        </div>
      </Row>

      <Row label="Skills">
        <ul className="flex flex-wrap gap-1.5">
          {data.skills.map((s) => (
            <li
              key={s}
              className="rounded-full border border-zinc-200 px-2 py-0.5 text-xs text-zinc-700"
            >
              {s}
            </li>
          ))}
        </ul>
      </Row>

      <Row label="Education">
        {data.education.map((item) => (
          <div
            key={item.school}
            className="flex flex-wrap items-baseline justify-between gap-x-4"
          >
            <h3 className="font-semibold">
              {item.school}
              <span className="font-normal text-zinc-500"> · {item.degree}</span>
            </h3>
            <span className="font-mono text-[11px] text-zinc-500">
              {item.period}
            </span>
          </div>
        ))}
      </Row>
    </article>
  );
}
