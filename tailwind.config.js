export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}'
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // page/ink/muted/hairline are now CSS variables (defined in theme.css)
        // so the SAME utility classes your components already use
        // (bg-page, text-ink, text-muted, border-hairline) automatically
        // flip between light and dark values when the `dark` class is
        // toggled on <html> — no component changes needed.
        page: 'rgb(var(--color-page) / <alpha-value>)',
        ink: 'rgb(var(--color-ink) / <alpha-value>)',
        muted: 'rgb(var(--color-muted) / <alpha-value>)',
        hairline: 'rgb(var(--color-hairline) / <alpha-value>)',
      },
      fontFamily: {
        sans: ['Poppins', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
      letterSpacing: {
        nav: '0.18em',
      },
    },
  },
}
