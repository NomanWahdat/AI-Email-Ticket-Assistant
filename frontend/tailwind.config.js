module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  safelist: [
    'lg:grid-cols-[1.08fr_0.92fr]',
    'lg:grid-cols-[1fr_0.35fr]',
    'lg:grid-cols-[1fr_0.4fr]',
    'sm:grid-cols-2',
    'md:grid-cols-2',
    'lg:grid-cols-3',
    'lg:grid-cols-4',
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}