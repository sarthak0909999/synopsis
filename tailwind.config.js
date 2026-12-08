/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        /* Editorial brand tokens (source of truth; mirrors CSS custom properties in index.css) */
        brand: {
          canvas: '#F7F5F0',
          surface: '#FFFFFF',
          subtle: '#EFECE6',
          ink: '#141514',
          inkSoft: '#5C5E5A',
          inkMuted: '#8A8C87',
          sage: '#2F6B58',
          sageHover: '#245445',
          sageSoft: '#E3EDE8',
          ochre: '#C89B3C',
          ochreSoft: '#F6EEDB',
          hairline: '#E2DFD7',
          strong: '#C9C5BB'
        },
        /*
          Palette remap for the reskin.
          The existing components were written against the dark slate/indigo/emerald
          scale. Each shade is remapped to its editorial equivalent so the markup
          keeps its structure while the surface, text and accent colors all move to
          the cream / ink / sage system:
            dark panels  (slate-700..950) -> white / subtle surfaces
            light text   (slate-100..400) -> ink text scale
            indigo       -> sage accent
            emerald      -> sage success
            amber        -> ochre
        */
        slate: {
          50:  '#F7F5F0',
          100: '#141514',
          200: '#1C1D1C',
          300: '#3A3B38',
          400: '#5C5E5A',
          500: '#5C5E5A',
          600: '#4A4C48',
          700: '#FFFFFF',
          800: '#FFFFFF',
          900: '#FFFFFF',
          950: '#141514'
        },
        indigo: {
          200: '#E3EDE8',
          300: '#7FB39E',
          400: '#3D8A71',
          500: '#2F6B58',
          600: '#245445',
          700: '#245445',
          800: '#E3EDE8',
          900: '#E3EDE8',
          950: '#E3EDE8'
        },
        emerald: {
          50:  '#E3EDE8',
          300: '#3D8A71',
          400: '#2F6B58',
          500: '#2F6B58',
          600: '#245445',
          950: '#E3EDE8'
        },
        amber: {
          300: '#D9B25F',
          400: '#C89B3C',
          500: '#C89B3C',
          600: '#A9812B',
          50:  '#F6EEDB',
          900: '#F6EEDB',
          950: '#F6EEDB'
        },
        white: '#F7F5F0',
        black: '#141514'
      },
      fontFamily: {
        sans: ['Manrope', '-apple-system', 'BlinkMacSystemFont', 'system-ui', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace']
      },
      boxShadow: {
        'card-soft': '0 4px 12px rgba(20, 21, 20, 0.06)',
        'card': '0 1px 2px rgba(20, 21, 20, 0.04)',
        'editorial': '0 24px 60px -30px rgba(20, 21, 20, 0.35)'
      },
      borderRadius: {
        'xl': '8px',
        '2xl': '12px',
        '3xl': '12px'
      }
    },
  },
  plugins: [],
}
