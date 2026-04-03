import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./config/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1rem",
        sm: "1.25rem",
        lg: "1.5rem",
        xl: "2rem",
        "2xl": "2.5rem"
      }
    },
    extend: {
      colors: {
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))"
        },
        border: "hsl(var(--border))",
        ring: "hsl(var(--ring))",
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))"
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))"
        },
        success: {
          DEFAULT: "hsl(var(--success))",
          foreground: "hsl(var(--success-foreground))"
        },
        warning: {
          DEFAULT: "hsl(var(--warning))",
          foreground: "hsl(var(--warning-foreground))"
        },
        danger: {
          DEFAULT: "hsl(var(--danger))",
          foreground: "hsl(var(--danger-foreground))"
        },
        brand: {
          50: "#f3f7ff",
          100: "#dfe8ff",
          200: "#b9ccff",
          300: "#83a5ff",
          400: "#4a78ff",
          500: "#2950ff",
          600: "#1a35f5",
          700: "#1628d8",
          800: "#1728af",
          900: "#18298a"
        },
        cyan: "#40d3f6",
        gold: "#f5c65f"
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"]
      },
      borderRadius: {
        xl: "1.25rem",
        "2xl": "1.5rem",
        "3xl": "1.875rem"
      },
      boxShadow: {
        shell: "0 22px 80px -30px rgba(0, 0, 0, 0.55)",
        card: "0 18px 45px -28px rgba(18, 21, 36, 0.9)",
        glow: "0 0 0 1px rgba(73, 121, 255, 0.28), 0 18px 55px -24px rgba(41, 80, 255, 0.45)",
        accent: "0 24px 80px -34px rgba(64, 211, 246, 0.45)"
      },
      backgroundImage: {
        "hero-radial":
          "radial-gradient(circle at top, rgba(73, 121, 255, 0.25), transparent 28%), radial-gradient(circle at 20% 20%, rgba(64, 211, 246, 0.12), transparent 26%)",
        "card-shine":
          "linear-gradient(135deg, rgba(255, 255, 255, 0.14), rgba(255, 255, 255, 0) 50%)",
        grid: "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)"
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translate3d(0, 16px, 0)" },
          "100%": { opacity: "1", transform: "translate3d(0, 0, 0)" }
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" }
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" }
        }
      },
      animation: {
        "fade-up": "fade-up 0.55s ease-out",
        shimmer: "shimmer 1.85s linear infinite",
        float: "float 7s ease-in-out infinite"
      },
      screens: {
        xs: "360px",
        phone: "430px",
        laptop: "1366px"
      }
    }
  },
  plugins: []
};

export default config;
