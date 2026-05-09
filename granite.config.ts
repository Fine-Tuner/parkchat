import { defineConfig } from "@apps-in-toss/web-framework/config";

export default defineConfig({
  appName: "parktalk",
  brand: {
    displayName: "공원톡",
    primaryColor: "#22c55e",
    icon: "https://static.toss.im/appsintoss/41671/d1a8cad4-2646-4d19-9393-92007260bd16.png",
  },
  web: {
    host: "localhost",
    port: 5173,
    commands: { dev: "vite dev", build: "vite build" },
  },
  permissions: [{ name: "geolocation", access: "access" }],
  outdir: "dist",
});
