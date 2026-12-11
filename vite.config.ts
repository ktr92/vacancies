import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    {
      name: "mock-vacancies-api",
      configureServer(server) {
        server.middlewares.use("/api/vacancies", async (req, res) => {
          const url = new URL(req.url ?? "", "http://localhost");
          const q = (url.searchParams.get("q") ?? "").trim().toLowerCase();
          const delay = q.length <= 2 ? 900 : 200;

          await new Promise((r) => setTimeout(r, delay));

          if (url.searchParams.get("fail") === "1") {
            res.statusCode = 500;
            res.setHeader("Content-Type", "application/json");
            res.end(JSON.stringify({ message: "Server error" }));
            return;
          }

          res.setHeader("Content-Type", "application/json");
          res.end(JSON.stringify([]));
        });
      },
    },
  ],
});
