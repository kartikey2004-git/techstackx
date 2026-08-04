import path from "node:path";
import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Configured to keep the Create React App developer experience:
// - dev server on port 3000 (matches docker-compose port mapping)
// - REACT_APP_* env vars still readable via process.env in existing source files
// - build output in "build/" instead of Vite's default "dist/"
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");

  return {
    plugins: [react(), tailwindcss()],
    envPrefix: ["VITE_", "REACT_APP_"],
    resolve: {
      // CRA's `baseUrl: "."` let the app do `import "src/store/hooks"`; replicate that here.
      // "@" alias follows shadcn/ui's convention for its generated components.
      alias: {
        src: path.resolve(import.meta.dirname, "src"),
        "@": path.resolve(import.meta.dirname, "src"),
      },
    },
    define: {
      "process.env.NODE_ENV": JSON.stringify(mode === "production" ? "production" : "development"),
      "process.env.REACT_APP_API_URL": JSON.stringify(env.REACT_APP_API_URL),
      "process.env.PUBLIC_URL": JSON.stringify(""),
    },
    server: {
      port: 3000,
      host: true,
      hmr: {
        clientPort: 3000,
      },
    },
    preview: {
      port: 3000,
      host: true,
    },
    build: {
      outDir: "build",
    },
  };
});
