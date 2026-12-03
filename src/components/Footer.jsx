import { Link } from 'react-router-dom';
import { footerLinks } from '../data/navigation';
import { contacts } from '../data/program';
import styles from './Footer.module.css';

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.grid}`}>
        {/* Колонка 1: логотип и описание */}
        <div className={styles.brand}>
          <Link to="/" className={styles.logo}>
            <span className={styles.logoMark}>
              E<span className={styles.logoBar}>|</span>C
            </span>
            Маркетинг
          </Link>
          <p className={styles.about}>
            Направление «Маркетинг» EC College: цифровой маркетинг, бренд и аналитика.
            2 года, 70% практики, диплом государственного образца.
          </p>
          <Link to="/contacts" className="btn">
            Поступить
          </Link>
        </div>

        {/* Колонки 2–3: ссылки из src/data/navigation.js */}
        {footerLinks.map((column) => (
          <nav key={column.id} className={styles.column} aria-label={column.title}>
            <h3 className={styles.columnTitle}>{column.title}</h3>
            <ul className={styles.links}>
              {column.links.map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className={styles.link}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        {/* Колонка 4: контакты */}
        <div className={styles.column}>
          <h3 className={styles.columnTitle}>Контакты</h3>
          <ul className={styles.links}>
            <li>{contacts.city}</li>
            <li>{contacts.address}</li>
            <li>{contacts.phone}</li>
            <li>{contacts.email}</li>
          </ul>
        </div>
      </div>

      <div className={`container ${styles.bottom}`}>
        <span>© {year} EC College · Направление «Маркетинг»</span>
        <span>Учебный проект</span>
      </div>
    </footer>
  );
}

export default Footer;
