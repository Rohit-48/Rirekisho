"use client";

import * as React from "react";
import { ResumeDialog } from "@/app/components/resume-dialog";

const ResumeContext = React.createContext<{ open: () => void } | null>(null);

export function useResume() {
  const ctx = React.useContext(ResumeContext);
  if (!ctx) throw new Error("useResume must be used inside <ResumeProvider>");
  return ctx;
}

function isTyping(target: EventTarget | null) {
  if (!(target instanceof HTMLElement)) return false;
  return (
    target.isContentEditable ||
    ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName)
  );
}

export function ResumeProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setOpen] = React.useState(false);
  const value = React.useMemo(() => ({ open: () => setOpen(true) }), []);

  // Press R anywhere to open the resume.
  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() !== "r" || e.metaKey || e.ctrlKey || e.altKey)
        return;
      if (isTyping(e.target)) return;
      e.preventDefault();
      setOpen(true);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <ResumeContext.Provider value={value}>
      {children}
      <ResumeDialog open={isOpen} onOpenChange={setOpen} />
    </ResumeContext.Provider>
  );
}

export function ResumeButton({
  children,
  ...props
}: React.ComponentProps<"button">) {
  const { open } = useResume();
  return (
    <button type="button" onClick={open} {...props}>
      {children}
    </button>
  );
}
