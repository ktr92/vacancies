import { useCallback, useEffect, useState } from "react";
import "./App.css";
import { Vacancy } from "./components/Vacancy";
import { type IVacancy } from "./mocks/vacancies";
import { Filter } from "./components/Filter";
import { useCatalog } from "./store/useCatalog";

export type Filters = Record<string, string[]>;

function isNotVacancies(res: IVacancy[]): res is IVacancy[] {
  return !Array.isArray(res);
}

function App() {
  const [vacancies, setVacancies] = useState<IVacancy[]>([]);
  const [params, setParams] = useState<Set<string>>(new Set());
  const [paramValues, setParamValues] = useState<Map<string, Set<string>>>(
    new Map(),
  );

  const addToFavorites = useCatalog().addFavorite;
  const favs = useCatalog().fav;
  const currentId = useCatalog().id;
  const currentVacancy = vacancies.find((v) => v.id === currentId);

  const [query, setQuery] = useState(() => {
    const urlparams = new URLSearchParams(window.location.search);
    return urlparams.get("search") ?? "";
  });
  const [selectedFilters, setSelectedFilters] = useState<Filters>(() => {
    const urlparams = new URLSearchParams(window.location.search);
    const filters: Filters = {};
    urlparams.forEach((v, k) => {
      if (k !== "search") {
        filters[k] = v.split(",");
      }
    });

    return filters;
  });

  // Так как <Filter /> обёрнут в memo, функция handleToggleFilter должна сохранять ссылку между рендерами (useCallback):
  const onToggleFilter = useCallback((prop: string, value: string) => {
    setSelectedFilters((prev) => {
      const current = prev[prop] ?? [];
      const exists = current.includes(value);

      const newvalue = exists
        ? current.filter((v) => v !== value)
        : [...current, value];

      return { ...prev, [prop]: newvalue };
    });
  }, []);

  useEffect(() => {
    const url = new URL(window.location.href);

    if (query.trim()) {
      url.searchParams.set("search", query);
    } else {
      url.searchParams.delete("search");
    }

    if (selectedFilters) {
      Object.entries(selectedFilters).forEach(([k, v]) => {
        if (selectedFilters[k].length) {
          url.searchParams.set(k, v.join(","));
        } else {
          url.searchParams.delete(k);
        }
      });
    }

    window.history.replaceState({}, "", url);
  }, [query, selectedFilters]);

  useEffect(() => {
    const controller = new AbortController();

    const queryString = window.location.search;

    fetch(`/api/vacancies${queryString}`, { signal: controller.signal })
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
  }, [query, selectedFilters]);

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

  return (
    <>
      <div className="wrapper">
        <header className="siteheader">
          <div className="container">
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
                Избранное{" "}
                <span className="favorites__count">{favs.length}</span>
              </a>
            </div>
          </div>
          </div>
        </header>
        <main>
          <div className="container">
          <h1>Каталог</h1>
          <div className="catalog">
            <Filter
              params={params}
              paramValues={paramValues}
              selectedFilters={selectedFilters}
              onToggleFilter={onToggleFilter}
            />
            <section className="catalog__list" aria-label="Каталог вакансий">
              <div className="items">
                {!vacancies.length && <p>Ничего не найдено</p>}
                {!!vacancies.length &&
                  vacancies.map((v: IVacancy) => (
                    <Vacancy
                      vacancy={v}
                      key={v.id}
                      addToFavorites={addToFavorites}
                    />
                  ))}
              </div>
            </section>

            {currentVacancy && (
              <dialog id="details" className="details" closedby="any">
                <form method="dialog">
                  <div className="details__wrapper">
                    <button type="submit" formNoValidate={true} aria-label="Закрыть" className="details__close">✕</button>
                    <div className="details__title">
                      {currentVacancy.title}
                    </div>
                    <div className="details__param">
                      {currentVacancy.city}
                    </div>
                    <div className="details__param">
                      {currentVacancy.company}
                    </div>
                  </div>
                  </form>
              </dialog>
            )}
          </div>
          </div>
        </main>
      </div>
    </>
  );
}

export default App;
