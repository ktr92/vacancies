import type { IVacancy } from './../mocks/vacancies';

interface VacancyProps {
  vacancy: IVacancy;
  addToFavorites: (id: string) => void
}

export function Vacancy({vacancy, addToFavorites}: VacancyProps) {
  return (
    <>
      <article className="item">
        <h2>{vacancy.title}</h2>
        <ul>
          <li>{vacancy.city}</li>
          <li>{vacancy.company}</li>
        </ul>
        <button onClick={() => addToFavorites(vacancy.id)}>В избранное</button>
        <a href={vacancy.id}>Подробнее</a>
      </article>
    </>
  );
}
