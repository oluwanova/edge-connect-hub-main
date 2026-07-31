// tailwind.config.ts
import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: { "2xl": "1400px" },
    },
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        gold: {
          500: "hsl(var(--gold))",
          400: "hsl(var(--gold-glow))",
          DEFAULT: "hsl(var(--gold))",
        },
        sky: {
          400: "hsl(var(--info))",
          DEFAULT: "hsl(var(--info))",
        },
        navy: {
          black: "#0A1929"
        }
      },
      fontFamily: {
        // ✅ OSWALD ONLY - NO OTHER FONTS
        sans: ['Oswald', 'sans-serif'],
        display: ['Oswald', 'sans-serif'],
        mono: ['Oswald', 'sans-serif'],
        serif: ['Oswald', 'sans-serif'],
        body: ['Oswald', 'sans-serif'],
      },
      fontSize: {
        // ✅ INCREASED SIZES FOR OSWALD
        'xs': ['0.5rem', { lineHeight: '1.25rem', letterSpacing: '0.05em' }],      // 14px
        'sm': ['0.75rem', { lineHeight: '1.5rem', letterSpacing: '0.05em' }],           // 16px
        'base': ['0.85rem', { lineHeight: '1.75rem', letterSpacing: '0.02em' }],    // 18px
        'lg': ['1rem', { lineHeight: '1.75rem', letterSpacing: '0.02em' }],       // 20px
        'xl': ['1.1rem', { lineHeight: '1.75rem', letterSpacing: '0.02em' }],      // 22px
        '2xl': ['1.25rem', { lineHeight: '2rem', letterSpacing: '0.02em' }],          // 24px
        '3xl': ['1.5rem', { lineHeight: '2.25rem', letterSpacing: '0.01em' }],     // 30px
        '4xl': ['2rem', { lineHeight: '2.5rem', letterSpacing: '0.01em' }],       // 36px
        '5xl': ['2.6rem', { lineHeight: '1', letterSpacing: '-0.01em' }],              // 48px
        '6xl': ['3.3rem', { lineHeight: '1', letterSpacing: '-0.02em' }],           // 60px
        '7xl': ['4.25rem', { lineHeight: '1', letterSpacing: '-0.02em' }],            // 72px
        '8xl': ['5rem', { lineHeight: '1', letterSpacing: '-0.03em' }],              // 96px
        '9xl': ['7rem', { lineHeight: '1', letterSpacing: '-0.03em' }],              // 128px
      },
      fontWeight: {
        thin: '200',
        light: '300',
        normal: '400',
        medium: '500',
        semibold: '600',
        bold: '700',
        extrabold: '800',
        black: '900',
      },
      letterSpacing: {
        tighter: '-0.05em',
        tight: '-0.025em',
        normal: '0',
        wide: '0.025em',
        wider: '0.05em',
        widest: '0.1em',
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
        "fade-in": {
          from: { opacity: "0", transform: "translateY(10px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "slide-in-right": {
          from: { opacity: "0", transform: "translateX(20px)" },
          to: { opacity: "1", transform: "translateX(0)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "fade-in": "fade-in 0.5s ease-out forwards",
        "slide-in-right": "slide-in-right 0.5s ease-out forwards",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;