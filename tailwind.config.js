/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        lambo: {
          black: '#000000',
          surface1: '#181818',
          surface2: '#313131',
          surface3: '#494949',
          amber: '#ffc000',
          amberHover: '#cc9a00',
          amberActive: '#997300',
          muted: '#969696',
          light: '#f5f5f5',
        },
      },
      fontFamily: {
        display: ['"Barlow Condensed"', '"Oswald"', 'Impact', 'sans-serif'],
        sans: ['"Open Sans"', '"Roboto"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
