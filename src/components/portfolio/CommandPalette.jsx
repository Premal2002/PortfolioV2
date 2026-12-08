import React, { useCallback, useEffect, useState } from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { Command } from "cmdk";
import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Mail,
  Monitor,
  Moon,
  Sun,
} from "lucide-react";

import { navLinks } from "../../data/navigation";
import { personalInfo } from "../../data/mock";
import { useToast } from "../../hooks/use-toast";
import { cn } from "../../lib/utils";
import { copyText } from "../../lib/clipboard";

// cmd-K palette. Built on the already-installed cmdk + Radix Dialog primitives, so
// focus trapping, escape handling, scroll locking and aria wiring come for free.
//
// Design intent: it is *invisible* until invoked. Nothing autoplays, nothing
// advertises itself except a discreet hint in the header. That is the whole point
// of shipping it on a portfolio aimed at developers — the affordance is the reward
// for people who try, not a demand on people who don't.

const isApplePlatform = () =>
  typeof navigator !== "undefined" && /Mac|iP(hone|ad)/.test(navigator.platform);

const scrollToSection = (href) => {
  const el = document.querySelector(href);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
};

const CommandPalette = ({ onToggleTheme, isDark }) => {
  const [open, setOpen] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        setOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // cmdk closes itself on select; we close after running the action so the
  // command's side effect (scroll/clipboard) is not interrupted by unmount.
  const run = useCallback((action) => {
    setOpen(false);
    // Defer a frame so Radix can release the scroll lock it applied on open.
    requestAnimationFrame(() => action());
  }, []);

  const handleCopy = useCallback(
    (value, label) => {
      copyText(value)
        .then(() =>
          toast({ title: `Copied ${label}`, description: value })
        )
        .catch(() =>
          toast({
            title: "Could not copy",
            description: `Copy manually: ${value}`,
            variant: "destructive",
          })
        );
    },
    [toast]
  );

  const shortcut = isApplePlatform() ? "⌘" : "Ctrl";

  return (
    <>
      {/* Discreet header hint. Hidden from screen readers because the palette is
          reachable by keyboard alone and the hint adds no information. */}
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-hidden="true"
        tabIndex={-1}
        className="hidden lg:inline-flex items-center gap-2 text-brand-muted/70 text-xs font-medium min-h-[24px] px-2.5 py-1.5 rounded-none border border-brand-border/50 hover:border-brand-accent/60 hover:text-brand-accent transition-colors duration-instant ease-token"
        style={{ fontFamily: "'JetBrains Mono', ui-monospace, monospace" }}
      >
        <span>{shortcut} K</span>
      </button>

      <DialogPrimitive.Root open={open} onOpenChange={setOpen}>
        <DialogPrimitive.Portal>
          <DialogPrimitive.Overlay className="fixed inset-0 z-[70] bg-brand-bg/80 backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
          <DialogPrimitive.Content
            className="fixed left-1/2 top-[18%] z-[71] w-[92vw] max-w-xl -translate-x-1/2 border border-brand-border bg-brand-bg shadow-2xl data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95"
            aria-describedby={undefined}
          >
            <DialogPrimitive.Title className="sr-only">
              Command palette
            </DialogPrimitive.Title>

            <Command
              loop
              className="flex flex-col bg-brand-bg text-brand-fg"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              <div className="flex items-center gap-3 border-b border-brand-border/60 px-4">
                <Command.Input
                  autoFocus
                  placeholder="Jump to a section, copy an address…"
                  className="h-14 w-full bg-transparent text-sm text-brand-fg outline-none placeholder:text-brand-muted/60"
                  style={{ fontFamily: "'JetBrains Mono', ui-monospace, monospace" }}
                />
                <kbd
                  className="hidden sm:inline-flex items-center border border-brand-border/60 px-1.5 py-0.5 text-[10px] text-brand-muted"
                  style={{ fontFamily: "'JetBrains Mono', ui-monospace, monospace" }}
                >
                  ESC
                </kbd>
              </div>

              <Command.List className="max-h-[60vh] overflow-y-auto p-2">
                <Command.Empty
                  className="py-8 text-center text-sm text-brand-muted"
                  style={{ fontFamily: "'JetBrains Mono', ui-monospace, monospace" }}
                >
                  No matching command.
                </Command.Empty>

                <Command.Group
                  heading="Navigate"
                  className="[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-2 [&_[cmdk-group-heading]]:text-[10px] [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-[0.2em] [&_[cmdk-group-heading]]:text-brand-muted"
                >
                  {navLinks.map((link) => (
                    <PaletteItem
                      key={link.href}
                      onSelect={() => run(() => scrollToSection(link.href))}
                      icon={<ArrowRight size={14} />}
                      label={link.label}
                      hint={link.href}
                    />
                  ))}
                </Command.Group>

                <Command.Separator className="my-2 h-px bg-brand-border/40" />

                <Command.Group
                  heading="Actions"
                  className="[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-2 [&_[cmdk-group-heading]]:text-[10px] [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-[0.2em] [&_[cmdk-group-heading]]:text-brand-muted"
                >
                  <PaletteItem
                    onSelect={() => run(() => handleCopy(personalInfo.email, "email"))}
                    icon={<Mail size={14} />}
                    label="Copy email address"
                    hint={personalInfo.email}
                  />
                  <PaletteItem
                    onSelect={() =>
                      run(() =>
                        window.open(personalInfo.github, "_blank", "noopener,noreferrer")
                      )
                    }
                    icon={<Github size={14} />}
                    label="Open GitHub"
                    hint="github.com"
                  />
                  <PaletteItem
                    onSelect={() =>
                      run(() =>
                        window.open(personalInfo.linkedin, "_blank", "noopener,noreferrer")
                      )
                    }
                    icon={<Linkedin size={14} />}
                    label="Open LinkedIn"
                    hint="linkedin.com"
                  />
                  <PaletteItem
                    onSelect={() =>
                      run(() => {
                        const a = document.createElement("a");
                        a.href = "/Premal_Kadam_Resume.pdf";
                        a.download = "Premal_Kadam_Resume.pdf";
                        a.click();
                      })
                    }
                    icon={<Download size={14} />}
                    label="Download resume"
                    hint="PDF"
                  />
                  <PaletteItem
                    onSelect={() => run(() => onToggleTheme())}
                    icon={isDark ? <Sun size={14} /> : <Moon size={14} />}
                    label={isDark ? "Switch to light mode" : "Switch to dark mode"}
                    hint="theme"
                  />
                  <PaletteItem
                    onSelect={() => run(() => window.print())}
                    icon={<Monitor size={14} />}
                    label="Print / save as PDF"
                    hint="⌘P"
                  />
                </Command.Group>
              </Command.List>

              <div className="flex items-center justify-between border-t border-brand-border/60 px-4 py-2.5 text-[10px] uppercase tracking-[0.15em] text-brand-muted/70">
                <span style={{ fontFamily: "'JetBrains Mono', ui-monospace, monospace" }}>
                  ↑↓ navigate · ↵ select
                </span>
                <span style={{ fontFamily: "'JetBrains Mono', ui-monospace, monospace" }}>
                  {shortcut} K to close
                </span>
              </div>
            </Command>
          </DialogPrimitive.Content>
        </DialogPrimitive.Portal>
      </DialogPrimitive.Root>
    </>
  );
};

const PaletteItem = ({ onSelect, icon, label, hint }) => (
  <Command.Item
    onSelect={onSelect}
    className={cn(
      "flex cursor-pointer items-center gap-3 px-2 py-2.5 text-sm text-brand-muted",
      "data-[selected=true]:bg-brand-border/40 data-[selected=true]:text-brand-fg",
      "transition-colors duration-instant ease-token"
    )}
  >
    <span className="shrink-0 text-brand-accent/70">{icon}</span>
    <span className="flex-1 truncate">{label}</span>
    <span
      className="hidden shrink-0 text-[10px] text-brand-muted/60 sm:inline"
      style={{ fontFamily: "'JetBrains Mono', ui-monospace, monospace" }}
    >
      {hint}
    </span>
  </Command.Item>
);

export default CommandPalette;
