import { useEffect, useState } from "react";
import "./App.css";
import { Vacancy } from "./components/Vacancy";
import { type IVacancy } from './mocks/vacancies';

function App() {
  const [vacancies, setVacancies] = useState([]);
  
  useEffect(() => {
    const controller = new AbortController();
    fetch('/api/vacancies', {signal: controller.signal})
      .then((res) => res.json())
      .then((data) => setVacancies(data))
      .catch((err) => {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        console.error(err)
      });

      return () => controller.abort();
  }, [])

  console.log(vacancies)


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
                  <div className="filters__item">
                    <h2>Компания</h2>
                    <label htmlFor="filter1_1"><input type="radio" name="filter1" value="1" id="filter1_1"/>Опыт 1</label>
                    <label htmlFor="filter1_2"><input type="radio" name="filter1" value="2" id="filter1_2"/>Опыт 2</label>
                  </div>
                  <div className="filters__item">
                    <h2>Город</h2>
                    <label htmlFor="filter2_1"><input type="checkbox" name="filter2" value="1" id="filter2_1"/>Навык 1</label>
                    <label htmlFor="filter2_2"><input type="checkbox" name="filter2" value="2" id="filter2_2"/>Навык 2</label>
                  </div>
                </div>
              </div>
            </aside>
            <section className="catalog__list" aria-label="Каталог вакансий">
              <div className="items">
                {!!vacancies.length && vacancies.map((v: IVacancy) => <Vacancy vacancy={v} key={v.id}/>)}
              </div>
            </section>
          </div>
        </main>
      </div>
    </>
  );
}

export default App;
