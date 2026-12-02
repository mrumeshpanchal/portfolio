/** Tailwind config – edit colors/fonts here */
module.exports = {
  content: ['./index.html', './404.html', './assets/js/main.js'],
  theme: {
    extend: {
      colors: {
        ink: '#2B2E33',        // graphite (30%)
        paper: '#E7E4DE',      // stone (60%)
        soft: '#F3F1ED',       // light stone (60%)
        mist: '#D6D2CA',       // stone shade
        brand: { DEFAULT: '#0047AB', dark: '#003A8C', soft: '#DCE5F3' }, // cobalt (10%)
        saffron: '#0047AB',    // kept as an alias of cobalt
      },
      fontFamily: {
        display: ['"Bricolage Grotesque Variable"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['"Figtree Variable"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
