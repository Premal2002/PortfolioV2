/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  // Only files that actually exist — the previous entry pointed at public/index.html,
  // which is not part of the build.
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        // `font-mono` is the metadata layer: section labels, tech chips, dates,
        // metrics. Inter carries prose, Space Grotesk carries headings.
        mono: ["'JetBrains Mono'", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      colors: {
        // ─── Portfolio Theme Tokens ───────────────────────────────────────────
        // RGB channel vars (e.g. "19 19 42") enable Tailwind opacity modifiers:
        // bg-brand-surface/20, border-brand-border/50, hover:bg-brand-surface/40
        brand: {
          bg: "rgb(var(--brand-bg)      / <alpha-value>)",
          surface: "rgb(var(--brand-surface) / <alpha-value>)",
          border: "rgb(var(--brand-border)  / <alpha-value>)",
          primary: "rgb(var(--brand-primary) / <alpha-value>)",
          hover: "rgb(var(--brand-hover)   / <alpha-value>)",
          accent: "rgb(var(--brand-accent)  / <alpha-value>)",
          muted: "rgb(var(--brand-muted)   / <alpha-value>)",
          fg: "rgb(var(--brand-fg)      / <alpha-value>)",
        },
        // ─── shadcn/ui System Tokens (do not change) ─────────────────────────
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        chart: {
          1: "hsl(var(--chart-1))",
          2: "hsl(var(--chart-2))",
          3: "hsl(var(--chart-3))",
          4: "hsl(var(--chart-4))",
          5: "hsl(var(--chart-5))",
        },
      },
      // ─── Motion tokens (see src/lib/motion.js) ────────────────────────────
      // Defining these as theme values rather than arbitrary `duration-[280ms]`
      // classes: the arbitrary form is ambiguous between transition- and
      // animation-duration, and Tailwind warns and may drop it.
      transitionDuration: {
        instant: "120ms",
        enter: "280ms",
        reveal: "560ms",
        theme: "200ms",
      },
      transitionTimingFunction: {
        token: "cubic-bezier(0.22, 0.61, 0.36, 1)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        // Bounded scroll-cue drift. Replaces the endless `animate-bounce`, which
        // moved the arrow across a 20px band forever and read as restlessness.
        drift: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(5px)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
