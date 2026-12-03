import styles from './SectionTitle.module.css';

/**
 * Единый заголовок секции в стиле college.edu.kg:
 * маленький надзаголовок капсом + крупный заголовок (вторая строка выделена цветом).
 *
 * Пропсы:
 *  eyebrow     — надзаголовок («О программе»)
 *  title       — первая строка заголовка
 *  accent      — вторая строка, выделенная акцентным цветом (необязательно)
 *  description — абзац под заголовком (необязательно)
 *  inverse     — true, если секция на тёмном фоне
 *  center      — выравнивание по центру
 */
function SectionTitle({ eyebrow, title, accent, description, inverse = false, center = false }) {
  const classes = [styles.wrapper, inverse ? styles.inverse : '', center ? styles.center : '']
    .filter(Boolean)
    .join(' ');

  return (
    <div className={classes}>
      {eyebrow && <p className={styles.eyebrow}>{eyebrow}</p>}
      <h2 className={styles.title}>
        {title}
        {accent && <span className={styles.accent}>{accent}</span>}
      </h2>
      {description && <p className={styles.description}>{description}</p>}
    </div>
  );
}

export default SectionTitle;
