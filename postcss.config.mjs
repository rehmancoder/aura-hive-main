// Tailwind CSS runs as a PostCSS plugin. This works with both bundlers: `next dev` (Turbopack)
// and `next build --webpack`, which the production build uses (see package.json).
export default {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};
