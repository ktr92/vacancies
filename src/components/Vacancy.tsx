import type { IVacancy } from './../mocks/vacancies';

interface VacancyProps {
  vacancy: IVacancy
}

export function Vacancy({vacancy}: VacancyProps) {

  return (
    <>
      <article className="item">
        <h2>{vacancy.title}</h2>
        <ul>
          <li>{vacancy.city}</li>
          <li>{vacancy.company}</li>
        </ul>
        <a href={vacancy.id}>Подробнее</a>
      </article>
    </>
  );
}
