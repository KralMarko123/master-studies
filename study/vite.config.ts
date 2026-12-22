import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  // Hash routes and relative assets work at both localhost and a Pages project URL.
  base: "./",
  plugins: [tailwindcss()],
});
