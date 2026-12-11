import { useEffect, useState } from "react";
import "./App.css";
import { Vacancy } from "./components/Vacancy";
import { Option } from "./components/Option";
import { type IVacancy } from "./mocks/vacancies";

function isNotVacancies(res: IVacancy[]): res is IVacancy[] {
  return !Array.isArray(res);
}

function App() {
  const [vacancies, setVacancies] = useState([]);
  const [params, setParams] = useState<Set<string>>(new Set());
  const [paramValues, setParamValues] = useState<Map<string, Set<string>>>(
    new Map(),
  );

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/vacancies", { signal: controller.signal })
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        if (isNotVacancies(data)) {
          throw new Error("api data error");
        }

        setVacancies(data);
        const paramsSet = new Set<string>();
        const paramsMap = new Map<string, Set<string>>();

        for (const item of data) {
          for (const key of Object.keys(item)) {
            if (key === "id" || key === "title") continue;
            paramsSet.add(key);
            paramsMap.set(
              key,
              paramsMap.get(key)?.add(item[key]) ??
                new Set<string>().add(item[key]),
            );
          }
        }
        setParams(paramsSet);
        setParamValues(paramsMap);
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
            <aside className="catalog__filters" aria-label="Фильтры">
              <div className="filters">
                <div className="filters__items">
                  {[...params].map((p) => (
                    <div className="filters__item" key={p}>
                      <Option
                        property={p}
                        values={paramValues.get(p) ?? new Set()}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </aside>
            <section className="catalog__list" aria-label="Каталог вакансий">
              <div className="items">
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
