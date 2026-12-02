import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import styles from './Header.module.css';

// Пункты меню вынесены в массив, чтобы не дублировать разметку
const navLinks = [
  { path: '/', label: 'Главная' },
  { path: '/about', label: 'О направлении' },
  { path: '/curriculum', label: 'Учебный план' },
  { path: '/teachers', label: 'Преподаватели' },
  { path: '/projects', label: 'Проекты' },
  { path: '/cases', label: 'Кейсы' },
  { path: '/career', label: 'Карьера' },
  { path: '/news', label: 'Новости' },
  { path: '/contacts', label: 'Контакты' },
];

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false); // открыто ли мобильное меню
  const [isScrolled, setIsScrolled] = useState(false); // прокручена ли страница (для тени)
  const location = useLocation();

  // 1. Закрываем меню при переходе на другую страницу
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  // 2. Блокируем прокрутку страницы, пока меню открыто
  useEffect(() => {
    document.body.classList.toggle('no-scroll', isMenuOpen);
    return () => document.body.classList.remove('no-scroll');
  }, [isMenuOpen]);

  // 3. Закрываем меню клавишей Escape
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // 4. Добавляем тень шапке после прокрутки
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setIsMenuOpen((prev) => !prev);

  return (
    <header className={`${styles.header} ${isScrolled ? styles.scrolled : ''}`}>
      <div className={`container ${styles.inner}`}>
        {/* Логотип: знак колледжа E|C + название направления */}
        <Link to="/" className={styles.logo} aria-label="EC College — Маркетинг, на главную">
          <span className={styles.logoMark}>
            E<span className={styles.logoBar}>|</span>C
          </span>
          <span className={styles.logoText}>
            <span className={styles.logoTitle}>Маркетинг</span>
            <span className={styles.logoSub}>Engineering College</span>
          </span>
        </Link>

        {/* Навигация: на десктопе строка, на мобильных выезжающая панель */}
        <nav
          id="main-nav"
          className={`${styles.nav} ${isMenuOpen ? styles.navOpen : ''}`}
          aria-label="Основная навигация"
        >
          <ul className={styles.navList}>
            {navLinks.map((link) => (
              <li key={link.path}>
                <NavLink
                  to={link.path}
                  end={link.path === '/'} // иначе «Главная» активна на всех страницах
                  className={({ isActive }) =>
                    `${styles.navLink} ${isActive ? styles.active : ''}`
                  }
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <Link to="/contacts" className={`btn ${styles.ctaMobile}`}>
            Поступить
          </Link>
        </nav>

        <Link to="/contacts" className={`btn ${styles.ctaDesktop}`}>
          Поступить
        </Link>

        {/* Бургер-кнопка (видна только на мобильных и планшетах) */}
        <button
          type="button"
          className={`${styles.burger} ${isMenuOpen ? styles.burgerOpen : ''}`}
          onClick={toggleMenu}
          aria-label={isMenuOpen ? 'Закрыть меню' : 'Открыть меню'}
          aria-expanded={isMenuOpen}
          aria-controls="main-nav"
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {/* Затемнение фона; клик по нему закрывает меню */}
      {isMenuOpen && (
        <div className={styles.overlay} onClick={() => setIsMenuOpen(false)} />
      )}
    </header>
  );
}

export default Header;
