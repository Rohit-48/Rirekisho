"use client";

import * as React from "react";
import { DownloadIcon, FileTextIcon, LayoutTemplateIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { Kbd } from "@/components/ui/kbd";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { resumeData } from "./resume-data";
import { NormalResume } from "./normal-resume";
import { PosterResume } from "./poster-resume";

export function ResumeDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const [view, setView] = React.useState("normal");

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showClose={false}
        className="flex max-h-[calc(100svh-2rem)] max-w-4xl flex-col gap-0 overflow-hidden p-0"
      >
        <Tabs
          value={view}
          onValueChange={setView}
          className="min-h-0 flex-1 gap-0"
        >
          <div className="print-hidden flex flex-wrap items-center justify-between gap-3 border-b px-4 py-3">
            <div className="grid gap-0.5">
              <DialogTitle className="flex items-center gap-2 font-mono text-[11px] font-normal tracking-[0.18em] text-muted-foreground uppercase">
                <span className="text-foreground">[CV]</span>
                Resume
              </DialogTitle>
              <DialogDescription className="sr-only">
                Rohit Mandavkar&apos;s resume, in a plain or poster layout.
              </DialogDescription>
            </div>
            <TabsList>
              <TabsTrigger value="normal">
                <FileTextIcon />
                Normal
              </TabsTrigger>
              <TabsTrigger value="poster">
                <LayoutTemplateIcon />
                Poster
              </TabsTrigger>
            </TabsList>
            <div className="flex items-center gap-2">
              <Button size="sm" variant="outline" onClick={() => window.print()}>
                <DownloadIcon />
                Save PDF
              </Button>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => onOpenChange(false)}
                className="gap-1.5 text-muted-foreground"
              >
                Close <Kbd>Esc</Kbd>
              </Button>
            </div>
          </div>
          <div className="resume-scroll min-h-0 flex-1 overflow-y-auto bg-muted/50 p-4 sm:p-8">
            <TabsContent value="normal">
              <NormalResume data={resumeData} />
            </TabsContent>
            <TabsContent value="poster">
              <PosterResume data={resumeData} />
            </TabsContent>
          </div>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
