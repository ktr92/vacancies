export interface IVacancy {
  id: string;
  title: string;
  company: string;
  city: string;
  
}

export const MOCK_VACANCIES: IVacancy[] = [
  { id: '1', title: 'Frontend Developer (React)', company: 'Yandex', city: 'Москва' },
  { id: '2', title: 'React / TypeScript Engineer', company: 'Ozon', city: 'Удаленно' },
  { id: '3', title: 'Junior Frontend', company: 'VK', city: 'Санкт-Петербург' },
  { id: '4', title: 'HR Manager', company: 'Ozon', city: 'Санкт-Петербург' },
];