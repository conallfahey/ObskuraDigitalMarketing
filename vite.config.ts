import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath } from "node:url";
import type { Connect, Plugin } from "vite";

const vatosRoot = fileURLToPath(new URL("./sites/vatos-painting/", import.meta.url));
const vatosPath = "/sites/vatos-painting";

function vatosPreviewRoutes(): Plugin {
  const serveVatos: Connect.NextHandleFunction = (req, _res, next) => {
    const pathname = req.url?.split("?")[0]?.replace(/\/$/, "");
    const page = pathname?.slice(vatosPath.length);
    if (pathname?.startsWith(vatosPath) && /^\/?[a-z-]*$/.test(page ?? "")) {
      req.url = vatosPath + "/index.html";
    }
    next();
  };
  return {
    name: "vatos-preview-routes",
    configureServer(server) { server.middlewares.use(serveVatos); },
    configurePreviewServer(server) { server.middlewares.use(serveVatos); },
  };
}

export default defineConfig({
  plugins: [vatosPreviewRoutes(), tailwindcss(), react()],
  resolve: { alias: { "@": vatosRoot } },
  build: {
    rollupOptions: {
      input: {
        agency: fileURLToPath(new URL("./index.html", import.meta.url)),
        vatos: fileURLToPath(new URL("./sites/vatos-painting/index.html", import.meta.url)),
      },
    },
  },
});
