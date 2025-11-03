
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: { brand: { 50:"#eef6ff",100:"#d9eaff",200:"#b7d6ff",300:"#8abaff",400:"#5a96ff",500:"#2e6fff",600:"#1f56db",700:"#1c46b3",800:"#1a3b8f",900:"#182f6f" } }
    }
  },
  plugins: []
}
