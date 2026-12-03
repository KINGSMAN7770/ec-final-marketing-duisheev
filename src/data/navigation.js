// Ссылки для навигации в футере.
// TODO: позже подключить этот же список в Header, чтобы меню не дублировалось

export const footerLinks = [
  {
    id: 'program',
    title: 'Направление',
    links: [
      { path: '/about', label: 'О направлении' },
      { path: '/curriculum', label: 'Учебный план' },
      { path: '/teachers', label: 'Преподаватели' },
      { path: '/career', label: 'Карьера' },
    ],
  },
  {
    id: 'students',
    title: 'Студентам',
    links: [
      { path: '/projects', label: 'Проекты' },
      { path: '/cases', label: 'Кейсы' },
      { path: '/news', label: 'Новости' },
      { path: '/contacts', label: 'Контакты' },
    ],
  },
];
