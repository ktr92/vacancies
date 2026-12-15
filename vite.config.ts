import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { MOCK_VACANCIES } from "./src/mocks/vacancies";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    {
      name: "mock-vacancies-api",
      configureServer(server) {
        // Vite будет слушать все запросы, начинающиеся с /api/vacancies
        server.middlewares.use("/api/vacancies", async (req, res) => {
          // 1. Читаем параметры из URL (например, ?q=react)
          const url = new URL(req.url ?? "", "http://localhost");
          const q = (url.searchParams.get("search") ?? "").trim().toLowerCase();
          const city = (url.searchParams.get("city") ?? "")
            .trim()
            .toLowerCase().replace('%2C', ',');
          const company = (url.searchParams.get("company") ?? "")
            .trim()
            .toLowerCase().replace('%2C', ',');
          // 2. Имитируем задержку сети (для короткого запроса дольше, для длинного быстрее)
          const delay = q.length <= 2 ? 900 : 200;
          await new Promise((r) => setTimeout(r, delay));

          // 3. Имитация ошибки сервера (если в URL передать ?fail=1)
          if (url.searchParams.get("fail") === "1") {
            res.statusCode = 500;
            res.setHeader("Content-Type", "application/json");
            res.end(JSON.stringify({ message: "Ошибка сервера" }));
            return;
          }

          // 4. Фильтруем наш массив вакансий по поиску q
          let result = MOCK_VACANCIES;
          if (q.length) {
            result = result.filter((item) =>
              item.title.toLowerCase().includes(q),
            );
          }

          if (city.length) {
            result = result.filter((item) =>
              city.split(',').some(c => c.includes(item.city.toLowerCase()))
            );
          }

          if (company.length) {
            result = result.filter((item) => 
               company.split(',').some(c => c.includes(item.company.toLowerCase()))
            );
          }

          // 5. Отдаем ответ фронтенду как настоящий сервер
          res.setHeader("Content-Type", "application/json");
          res.end(JSON.stringify(result));
        });
      },
    },
  ],
});
