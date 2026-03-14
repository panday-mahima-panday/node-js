// /** @type {import('tailwindcss').Config} */
// module.exports = {
//   content: ["./views/**/*.{html}"],
//   theme: {
//     extend: {},
//   },
//   plugins: [],
// }

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./*.html",          // root-level HTML files
    "./views/*.html"  // all HTML inside 'views' folder
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}

