import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import fs from "node:fs";
import path from "node:path";

// File .geojson disimpan di folder utama repo (bukan di public/).
// Plugin kecil ini menyajikannya saat `npm run dev` dan menyalinnya ke dist/ saat build.
function geojsonDiRoot() {
  const root = process.cwd();
  const files = () => fs.readdirSync(root).filter((f) => f.endsWith(".geojson"));
  return {
    name: "geojson-di-root",
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const name = decodeURIComponent((req.url || "").split("?")[0].replace(/^\//, ""));
        if (name.endsWith(".geojson") && !name.includes("/") && fs.existsSync(path.join(root, name))) {
          res.setHeader("Content-Type", "application/geo+json");
          fs.createReadStream(path.join(root, name)).pipe(res);
          return;
        }
        next();
      });
    },
    closeBundle() {
      const out = path.join(root, "dist");
      if (!fs.existsSync(out)) return;
      for (const f of files()) fs.copyFileSync(path.join(root, f), path.join(out, f));
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), geojsonDiRoot()],
});
