import { useCallback, useEffect, useRef, useState } from "react";
import "./App.css";
import { Vacancy } from "./components/Vacancy";
import { type IVacancy } from "./mocks/vacancies";
import { Filter } from "./components/Filter";
import { useCatalog } from "./store/useCatalog";

export type Filters = Record<string, string[]>;

interface PageState {
  data: IVacancy[] | null;
  error: string | null;
}

function isNotVacancies(res: IVacancy[]): res is IVacancy[] {
  return !Array.isArray(res);
}

function App() {
  const [vacancies, setVacancies] = useState<IVacancy[]>([]);
  const [params, setParams] = useState<Set<string>>(new Set());
  const [paramValues, setParamValues] = useState<Map<string, Set<string>>>(
    new Map(),
  );
  const [pageState, setPageState] = useState<PageState>({
    data: null,
    error: null,
  });
  const [reload, setReload] = useState(0);

  const addToFavorites = useCatalog((state) => state.addFavorite);
  const favs = useCatalog((state) => state.fav);
  const currentId = useCatalog((state) => state.id);
  const currentVacancy = vacancies.find((v) => v.id === currentId);
const setCurrent = useCatalog((state) => state.setCurrent);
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

  const dialogRef = useRef<HTMLDialogElement | null>(null)

  useEffect(() => {
    if (currentId) {
      dialogRef.current?.showModal();
    }
    
  }, [currentId])

  // Так как <Filter /> обёрнут в memo, функция handleToggleFilter должна сохранять ссылку между рендерами (useCallback):
  const onToggleFilter = useCallback((prop: string, value: string) => {
    setPageState({ data: null, error: null });
    setSelectedFilters((prev) => {
      const current = prev[prop] ?? [];
      const exists = current.includes(value);

      const newvalue = exists
        ? current.filter((v) => v !== value)
        : [...current, value];

      return { ...prev, [prop]: newvalue };
    });
  }, []);

  const refetch = () => {
    setReload((prev) => prev + 1);
    setPageState({ data: null, error: null });
  }

  useEffect(() => {
    const url = new URL(window.location.href);

    if (query.trim()) {
      url.searchParams.set("search", query);
    } else {
      url.searchParams.delete("search");
    }

    const filters = Object.entries(selectedFilters);
    if (filters.length) {
      filters.forEach(([k, v]) => {
        if (selectedFilters[k].length) {
          url.searchParams.set(k, v.join(","));
        } else {
          url.searchParams.delete(k);
        }
      });
    } else {
      for (const k of [...url.searchParams.keys()]) {
        if (k !== "search") {
          url.searchParams.delete(k);
        }
      }
    }

    window.history.replaceState({}, "", url);
  }, [query, selectedFilters]);

  useEffect(() => {
    const controller = new AbortController();

    const queryString = window.location.search;

    fetch(`/api/vacancies${queryString}`, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) {
          throw new Error('api error')
        }
        return res.json();
      })
      .then((data) => {
        if (isNotVacancies(data)) {
          setPageState({ data: null, error: "api data error" });
          throw new Error("api data error");
        }
        setVacancies(data);
        setPageState({ data, error: null });
      })
      .catch((err) => {
        if (err instanceof DOMException && err.name === "AbortError") return;
        setPageState({ data: null, error: "api data error" });
        console.error(err);
      });

    return () => controller.abort();
  }, [query, selectedFilters, reload]);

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


  function onSearch(value: string): void {
    setPageState({ data: null, error: null });
    setQuery(value);
  }

  function resetFilters(): void {
    setPageState({ data: null, error: null });
    setQuery("");
    setSelectedFilters({});
  }

  function resetCurrent(): void {
    setCurrent(null)
  }
const isFavorite = currentVacancy ? favs.includes(currentVacancy.id) : false;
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
                    onChange={(e) => onSearch(e.target.value)}
                  />
                </search>
              </div>
              <div className="favorites">
               
                  Избранное{" "}
                  <span className="favorites__count">{favs.length}</span>
              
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
                  {pageState.error !== null && (
                    <div className="stateCover"><p>Ошибка...</p> <button onClick={refetch} className="btn">
                        Повторить запрос
                      </button></div>
                  )}
                  {pageState.data === null && pageState.error === null && (
                    <div className="stateCover">Загрузка...</div>
                  )}
                  {!vacancies.length && pageState.data !== null && (
                    <div className="stateCover">
                      <p>Ничего не найдено</p>{" "}
                      <button onClick={resetFilters} className="btn">
                        Сбросить фильтры
                      </button>
                    </div>
                  )}
                  {!!vacancies.length &&
                    pageState.data !== null &&
                    vacancies.map((v: IVacancy) => (
                      <Vacancy
                        vacancy={v}
                        key={v.id}
                        addToFavorites={addToFavorites}
                      />
                    ))}
                </div>
              </section>

              
                <dialog id="details" className="details" closedby="any" ref={dialogRef} onClose={resetCurrent}>
                  <form method="dialog">
                    <div className="details__wrapper">
                      <button
                        type="submit"
                        formNoValidate={true}
                        aria-label="Закрыть"
                        className="details__close"
                      >
                        ✕
                      </button>
                      <div className="details__title">
                        {currentVacancy?.title}
                      </div>
                      <div className="details__param">
                        {currentVacancy?.city}
                      </div>
                      <div className="details__param">
                        {currentVacancy?.company}
                      </div>
                      {currentVacancy &&   <button type="button" onClick={() => addToFavorites(currentVacancy.id)} className='btn'>{isFavorite ? "Удалить из избранного" : "В избранное"}</button>}
                      

                    </div>
                  </form>
                </dialog>
             
            </div>
          </div>
        </main>
      </div>
    </>
  );
}

export default App;
