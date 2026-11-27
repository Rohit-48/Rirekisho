"use client";

import { QRCodeSVG } from "qrcode.react";
import type { ResumeData } from "./resume-data";

const corners = [
  "top-3 left-3 border-t border-l",
  "top-3 right-3 border-t border-r",
  "bottom-3 left-3 border-b border-l",
  "bottom-3 right-3 border-b border-r",
];

function Label({ index, children }: { index: string; children: string }) {
  return (
    <h2 className="mb-4 flex items-center gap-3 font-mono text-[10px] tracking-[0.2em] text-zinc-500 uppercase">
      <span className="text-zinc-950">[{index}]</span>
      <span className="h-px w-8 bg-zinc-400" />
      {children}
    </h2>
  );
}

/** A technical spec-sheet take on the resume: grid paper, registration marks, big type. */
export function PosterResume({ data }: { data: ResumeData }) {
  const [first, ...rest] = data.name.split(" ");

  return (
    <article
      className="relative mx-auto w-full max-w-[210mm] overflow-hidden bg-[#f6f5f1] text-zinc-950 shadow-sm ring-1 ring-zinc-200 print:min-h-[297mm] print:shadow-none print:ring-0"
      style={{
        backgroundImage:
          "linear-gradient(to right, rgb(0 0 0 / 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgb(0 0 0 / 0.05) 1px, transparent 1px)",
        backgroundSize: "24px 24px",
      }}
    >
      {corners.map((c) => (
        <span
          key={c}
          aria-hidden
          className={`absolute size-3 border-zinc-950 ${c}`}
        />
      ))}

      {/* top strip */}
      <div className="flex items-center justify-between border-b border-zinc-950 px-8 py-3 font-mono text-[10px] tracking-[0.2em] uppercase sm:px-12">
        <span>Spec sheet / {new Date().getFullYear()}</span>
        <span className="hidden sm:inline">{data.location}</span>
        <span className="flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-emerald-600" />
          Available
        </span>
      </div>

      <div className="px-8 pt-10 pb-12 sm:px-12">
        <header className="grid gap-8">
          <h1 className="text-[clamp(3.5rem,11vw,6.5rem)] leading-[0.82] font-semibold tracking-[-0.06em] uppercase">
            {first}
            <br />
            <span className="text-zinc-400">{rest.join(" ")}</span>
          </h1>
          <dl className="grid border border-zinc-950 font-mono text-[10px] uppercase sm:grid-cols-3">
            {data.stats.map((s, i) => (
              <div
                key={s.label}
                className={`flex justify-between gap-4 px-3 py-2 ${i > 0 ? "border-t border-zinc-950 sm:border-t-0 sm:border-l" : ""}`}
              >
                <dt className="tracking-[0.2em] text-zinc-500">{s.label}</dt>
                <dd className="font-semibold">{s.value}</dd>
              </div>
            ))}
          </dl>
        </header>

        <p className="mt-8 max-w-md border-l-2 border-zinc-950 pl-4 text-base leading-snug">
          <span className="font-semibold">{data.role}.</span> {data.tagline}
        </p>

        <div className="mt-12 grid gap-10 sm:grid-cols-2">
          <section>
            <Label index="01">Experience</Label>
            <ol className="grid gap-5">
              {data.experience.map((item, i) => (
                <li key={item.name} className="grid grid-cols-[2rem_1fr] gap-2">
                  <span className="font-mono text-[11px] text-zinc-400">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold">{item.name}</h3>
                    <p className="font-mono text-[10px] tracking-wider text-zinc-500 uppercase">
                      {item.role} · {item.period}
                    </p>
                    <p className="mt-1.5 text-[13px] leading-snug text-zinc-700">
                      {item.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section>
            <Label index="02">Projects</Label>
            <ul className="grid border-t border-zinc-950">
              {data.projects.map((item) => (
                <li
                  key={item.name}
                  className="flex items-baseline justify-between gap-4 border-b border-zinc-300 py-2"
                >
                  <span className="text-sm font-semibold">{item.name}</span>
                  <span className="text-right text-[12px] text-zinc-600">
                    {item.description}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <section className="mt-12">
          <Label index="03">Toolkit</Label>
          <ul className="flex flex-wrap gap-1.5">
            {data.skills.map((s) => (
              <li
                key={s}
                className="border border-zinc-950 px-2.5 py-1 font-mono text-[11px] uppercase"
              >
                {s}
              </li>
            ))}
          </ul>
        </section>

        <footer className="mt-12 grid gap-6 border-t border-zinc-950 pt-6 sm:grid-cols-[1fr_auto] sm:items-end">
          <div>
            <Label index="04">Contact</Label>
            <dl className="grid gap-1 font-mono text-[11px]">
              {[
                ["Email", data.contact.email],
                ["Web", data.contact.website],
                ["GitHub", data.contact.github],
                ["LinkedIn", data.contact.linkedin],
              ].map(([k, v]) => (
                <div key={k} className="grid grid-cols-[5rem_1fr] gap-2">
                  <dt className="tracking-[0.2em] text-zinc-500 uppercase">{k}</dt>
                  <dd className="truncate">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="flex items-end gap-3">
            <span className="font-mono text-[10px] leading-tight tracking-[0.2em] text-zinc-500 uppercase">
              Scan
              <br />
              for site
            </span>
            <QRCodeSVG
              value={`https://${data.contact.website}`}
              size={76}
              bgColor="transparent"
              fgColor="#09090b"
              level="M"
            />
          </div>
        </footer>
      </div>
    </article>
  );
}
