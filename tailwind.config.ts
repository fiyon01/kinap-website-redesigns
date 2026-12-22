import type { Config } from "tailwindcss";
const config: Config = { content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"], theme: { extend: { colors: { brand: { red: "#E31E24", ink: "#111111", paper: "#F6F6F4" } } } }, plugins: [] };
export default config;
