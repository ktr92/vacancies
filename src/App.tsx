import "./App.css";

function App() {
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
                    <h2>Опыт работы</h2>
                    <label htmlFor="filter1_1"><input type="radio" name="filter1" value="1" id="filter1_1"/>Опыт 1</label>
                    <label htmlFor="filter1_2"><input type="radio" name="filter1" value="2" id="filter1_2"/>Опыт 2</label>
                  </div>
                  <div className="filters__item">
                    <h2>Навыки</h2>
                    <label htmlFor="filter2_1"><input type="checkbox" name="filter2" value="1" id="filter2_1"/>Навык 1</label>
                    <label htmlFor="filter2_2"><input type="checkbox" name="filter2" value="2" id="filter2_2"/>Навык 2</label>
                  </div>
                </div>
              </div>
            </aside>
            <section className="catalog__list" aria-label="Каталог вакансий">
              <div className="items">
                <article className="item">
                  <h2>Название</h2>
                  <p>Описание</p>
                  <ul>
                    <li>Опыт</li>
                    <li>Навыки</li>
                    <li>Оплата</li>
                  </ul>
                  <a href="#">Подробнее</a>
                </article>
                <article className="item">
                  <h2>Название</h2>
                  <p>Описание</p>
                  <ul>
                    <li>Опыт</li>
                    <li>Навыки</li>
                    <li>Оплата</li>
                  </ul>
                  <a href="#">Подробнее</a>
                </article>
                <article className="item">
                  <h2>Название</h2>
                  <p>Описание</p>
                  <ul>
                    <li>Опыт</li>
                    <li>Навыки</li>
                    <li>Оплата</li>
                  </ul>
                  <a href="#">Подробнее</a>
                </article>
                <article className="item">
                  <h2>Название</h2>
                  <p>Описание</p>
                  <ul>
                    <li>Опыт</li>
                    <li>Навыки</li>
                    <li>Оплата</li>
                  </ul>
                  <a href="#">Подробнее</a>
                </article>
              </div>
            </section>
          </div>
        </main>
      </div>
    </>
  );
}

export default App;
