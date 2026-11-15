/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Graphite ramp tokens (from unslop tokens.md)
        canvas: '#141415',
        card: '#19191b',
        raised: '#232325',
        deep: '#0f0f10',
        primary: '#ededed',
        secondary: '#a1a1a6',
        muted: '#85858b',
        hairline: 'rgba(237, 237, 237, 0.08)',
        accent: '#4cc38a',
        accentBlue: '#3b82f6',
        // Backward-compatibility aliases
        darkBg: '#141415',
        textLight: '#ededed',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"Geist Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
        kanit: ['Inter', 'system-ui', 'sans-serif'], // Redirect any legacy references to Inter
      },
      borderRadius: {
        panel: '16px',
        card: '14px',
        control: '8px',
        tag: '6px',
      },
    },
  },
  plugins: [],
}
