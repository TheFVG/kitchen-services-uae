/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  theme: {
    extend: {
      "colors": {
        "surface-tint": "#c8964e",
        "tertiary": "#0c1a2a",
        "primary-fixed-dim": "#a37a3a",
        "surface-variant": "#e8e0d4",
        "primary-fixed": "#c8964e",
        "secondary-fixed": "#0c1a2a",
        "on-secondary-container": "#faf9f7",
        "surface": "#faf9f7",
        "secondary-container": "#1a2d45",
        "on-tertiary-fixed": "#faf9f7",
        "tertiary-fixed": "#0c1a2a",
        "tertiary-container": "#162236",
        "on-background": "#1a1714",
        "on-tertiary-fixed-variant": "#e8e0d4",
        "secondary-fixed-dim": "#0a1520",
        "surface-dim": "#e8e0d4",
        "primary-container": "#c8964e",
        "tertiary-fixed-dim": "#162236",
        "inverse-on-surface": "#faf9f7",
        "on-secondary": "#faf9f7",
        "secondary": "#0c1a2a",
        "outline-variant": "#e8e0d4",
        "surface-container-highest": "#e8e0d4",
        "surface-bright": "#faf9f7",
        "on-primary-fixed-variant": "#a37a3a",
        "inverse-primary": "#c8964e",
        "error-container": "#fde8e8",
        "on-secondary-fixed": "#faf9f7",
        "primary": "#0c1a2a",
        "inverse-surface": "#0c1a2a",
        "on-secondary-fixed-variant": "#f3ede5",
        "on-surface-variant": "#6b6560",
        "on-surface": "#1a1714",
        "outline": "#d4cdc4",
        "error": "#c53030",
        "on-primary-container": "#faf9f7",
        "on-tertiary": "#faf9f7",
        "on-primary-fixed": "#faf9f7",
        "on-primary": "#faf9f7",
        "background": "#faf9f7",
        "on-error-container": "#c53030",
        "on-tertiary-container": "#faf9f7",
        "on-error": "#faf9f7",
        "surface-container-low": "#f8f5f0",
        "surface-container-high": "#f0e9df",
        "surface-container": "#f3ede5",
        "surface-container-lowest": "#ffffff",
        "surface-lowest": "#ffffff",
        "accent": "#c8964e",
        "accent-hover": "#b8863e",
        "success": "#2d8a4e",
        "danger": "#c53030"
      },
      "borderRadius": {
        "DEFAULT": "0.75rem",
        "lg": "1rem",
        "xl": "1.5rem",
        "full": "9999px"
      },
      "spacing": {
        "space-md": "1rem",
        "gutter": "1.5rem",
        "gutter-mobile": "1rem",
        "space-xl": "2.5rem",
        "space-sm": "0.5rem",
        "space-xs": "0.25rem",
        "margin-mobile": "1.25rem",
        "margin": "3rem",
        "space-lg": "1.5rem"
      },
      "fontFamily": {
        "display-hero-mobile": ["'DM Sans'", "var(--font-space-grotesk)", "sans-serif"],
        "body-sm": ["var(--font-inter)", "Inter", "sans-serif"],
        "display-hero": ["'DM Sans'", "var(--font-space-grotesk)", "sans-serif"],
        "label-code": ["'DM Sans'", "var(--font-space-grotesk)", "sans-serif"],
        "headline-sm": ["'DM Sans'", "var(--font-space-grotesk)", "sans-serif"],
        "headline-lg": ["'DM Sans'", "var(--font-space-grotesk)", "sans-serif"],
        "label-lg": ["var(--font-inter)", "Inter", "sans-serif"],
        "headline-lg-mobile": ["'DM Sans'", "var(--font-space-grotesk)", "sans-serif"],
        "headline-md": ["'DM Sans'", "var(--font-space-grotesk)", "sans-serif"],
        "body-lg": ["var(--font-inter)", "Inter", "sans-serif"],
        "body-md": ["var(--font-inter)", "Inter", "sans-serif"],
        "label-md": ["var(--font-inter)", "Inter", "sans-serif"]
      },
      "fontSize": {
        "display-hero-mobile": [
          "36px",
          {
            "lineHeight": "44px",
            "letterSpacing": "-0.02em",
            "fontWeight": "700"
          }
        ],
        "body-sm": [
          "13px",
          {
            "lineHeight": "20px",
            "letterSpacing": "0em",
            "fontWeight": "400"
          }
        ],
        "display-hero": [
          "56px",
          {
            "lineHeight": "64px",
            "letterSpacing": "-0.03em",
            "fontWeight": "700"
          }
        ],
        "label-code": [
          "11px",
          {
            "lineHeight": "14px",
            "letterSpacing": "0.08em",
            "fontWeight": "700"
          }
        ],
        "headline-sm": [
          "20px",
          {
            "lineHeight": "28px",
            "letterSpacing": "0em",
            "fontWeight": "600"
          }
        ],
        "headline-lg": [
          "36px",
          {
            "lineHeight": "44px",
            "letterSpacing": "-0.02em",
            "fontWeight": "700"
          }
        ],
        "label-lg": [
          "14px",
          {
            "lineHeight": "20px",
            "letterSpacing": "0.01em",
            "fontWeight": "600"
          }
        ],
        "headline-lg-mobile": [
          "28px",
          {
            "lineHeight": "36px",
            "letterSpacing": "-0.01em",
            "fontWeight": "700"
          }
        ],
        "headline-md": [
          "24px",
          {
            "lineHeight": "32px",
            "letterSpacing": "-0.01em",
            "fontWeight": "600"
          }
        ],
        "body-lg": [
          "18px",
          {
            "lineHeight": "28px",
            "letterSpacing": "-0.01em",
            "fontWeight": "400"
          }
        ],
        "body-md": [
          "15px",
          {
            "lineHeight": "24px",
            "letterSpacing": "0em",
            "fontWeight": "400"
          }
        ],
        "label-md": [
          "12px",
          {
            "lineHeight": "16px",
            "letterSpacing": "0.02em",
            "fontWeight": "600"
          }
        ]
      }
    },
  },
};
