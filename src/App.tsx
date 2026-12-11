import { useEffect, useState } from "react";
import "./App.css";
import { Vacancy } from "./components/Vacancy";
import { type IVacancy } from "./mocks/vacancies";
import { Filter } from "./components/Filter";

function isNotVacancies(res: IVacancy[]): res is IVacancy[] {
  return !Array.isArray(res);
}

function App() {
  const [query, setQuery] = useState(() => {
    const urlparams = new URLSearchParams(window.location.search);
    return urlparams.get("search") ?? "";
  });
  const [vacancies, setVacancies] = useState([]);
  const [params, setParams] = useState<Set<string>>(new Set());
  const [paramValues, setParamValues] = useState<Map<string, Set<string>>>(
    new Map(),
  );

  useEffect(() => {
    const controller = new AbortController();
    fetch(`/api/vacancies?search=${query}`, { signal: controller.signal })
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        if (isNotVacancies(data)) {
          throw new Error("api data error");
        }
        setVacancies(data);
      })
      .catch((err) => {
        if (err instanceof DOMException && err.name === "AbortError") return;
        console.error(err);
      });

    return () => controller.abort();
  }, [query]);

  useEffect(() => {
    const controller = new AbortController();
    fetch(`/api/vacancies`, { signal: controller.signal })
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        if (isNotVacancies(data)) {
          throw new Error("api data error");
        }

        const paramsSet = new Set<string>();
        const paramsMap = new Map<string, Set<string>>();

        for (const item of data) {
          for (const key of Object.keys(item)) {
            if (key === "id" || key === "title") continue;
            paramsSet.add(key);
            const existingSet = paramsMap.get(key) ?? new Set<string>();
            existingSet.add(item[key]);
            paramsMap.set(key, existingSet);
          }
        }
        setParams((prev) => {
          if (prev.size > 0) return prev;
          return paramsSet;
        });
        setParamValues((prev) => {
          if (prev.size > 0) return prev;
          return paramsMap;
        });
      })
      .catch((err) => {
        if (err instanceof DOMException && err.name === "AbortError") return;
        console.error(err);
      });

    return () => controller.abort();
  }, []);

  useEffect(() => {
    const url = new URL(window.location.href);

    if (query.trim()) {
      url.searchParams.set('search', query)
    } else {
      url.searchParams.delete('seatch')
    }

    window.history.replaceState({}, '', url)
  }, [query])

  return (
    <>
      <div className="wrapper">
        <header>
          <div className="header">
            <div className="search">
              <search>
                <label htmlFor="search" hidden>
                  Поиск
                </label>
                <input
                  id="search"
                  name="q"
                  type="search"
                  placeholder="Поиск"
                  autoComplete="off"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </search>
            </div>
            <div className="favorites">
              <a href="#">
                Избранное <span className="favorites__count">0</span>
              </a>
            </div>
          </div>
        </header>
        <main>
          <h1>Каталог</h1>
          <div className="catalog">
            <Filter params={params} paramValues={paramValues} />
            <section className="catalog__list" aria-label="Каталог вакансий">
              <div className="items">
                {!vacancies.length && <p>Ничего не найдено</p>}
                {!!vacancies.length &&
                  vacancies.map((v: IVacancy) => (
                    <Vacancy vacancy={v} key={v.id} />
                  ))}
              </div>
            </section>
          </div>
        </main>
      </div>
    </>
  );
}

export default App;
