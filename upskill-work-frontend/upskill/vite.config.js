import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Production only: Vite's dev server needs inline scripts.
const csp = [
  "default-src 'self'", "script-src 'self'", "style-src 'self'",
  "connect-src 'self'", "object-src 'none'", "base-uri 'self'", "form-action 'self'",
].join("; ");

const cspPlugin = {
  name: "csp",
  apply: "build",
  transformIndexHtml: () => [{
    tag: "meta",
    attrs: { "http-equiv": "Content-Security-Policy", content: csp },
    injectTo: "head-prepend",
  }],
};

export default defineConfig({
  plugins: [react(), cspPlugin],
  server: { proxy: { "/api": "http://localhost:4000" } },
});
