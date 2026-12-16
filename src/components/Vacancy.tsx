import { useCatalog } from '../store/useCatalog';
import type { IVacancy } from './../mocks/vacancies';

interface VacancyProps {
  vacancy: IVacancy;
  addToFavorites: (id: string) => void
}

export function Vacancy({vacancy, addToFavorites}: VacancyProps) {

  const setCurrent = useCatalog((state) => state.setCurrent);

  const isFavorite = useCatalog((state) => state.fav).includes(vacancy.id)

  return (
    <>
      <article className="item">
        <h2>{vacancy.title}</h2>
        <ul>
          <li>{vacancy.city}</li>
          <li>{vacancy.company}</li>
        </ul>
        <button onClick={() => addToFavorites(vacancy.id)} className='btn'>{isFavorite ? "Удалить из избранного" : "В избранное"}</button>
        <button onClick={() => setCurrent(vacancy.id)} className='btn'>Подробнее</button>
      </article>
    </>
  );
}
