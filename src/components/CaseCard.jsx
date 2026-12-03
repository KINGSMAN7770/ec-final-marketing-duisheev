import PhotoSlot from './PhotoSlot';
import styles from './CaseCard.module.css';

/**
 * Карточка кейса: строго «Задача → Что сделали → Результат в цифрах».
 *
 * Пропсы:
 *  item    — объект кейса из src/data/cases.js
 *  compact — true для превью на главной: показываем только 2 действия
 */
function CaseCard({ item, compact = false }) {
  const actions = compact ? item.actions.slice(0, 2) : item.actions;

  return (
    <article className={styles.card}>
      <div className={styles.media}>
        <PhotoSlot src={item.image} alt={item.title} ratio="card" label="Фото кейса" />
        <span className={styles.badge}>{item.category}</span>
      </div>

      <div className={styles.body}>
        <p className={styles.meta}>
          {item.client} · {item.team}
        </p>
        <h3 className={styles.title}>{item.title}</h3>

        <div className={styles.block}>
          <h4 className={styles.blockTitle}>Задача</h4>
          <p className={styles.text}>{item.task}</p>
        </div>

        <div className={styles.block}>
          <h4 className={styles.blockTitle}>Что сделали</h4>
          <ul className={styles.list}>
            {actions.map((action) => (
              <li key={action}>{action}</li>
            ))}
          </ul>
        </div>

        <div className={styles.block}>
          <h4 className={styles.blockTitle}>Результат в цифрах</h4>
          <ul className={styles.results}>
            {item.results.map((result) => (
              <li key={result.id} className={styles.result}>
                <span className={styles.resultValue}>{result.value}</span>
                <span className={styles.resultLabel}>{result.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}

export default CaseCard;
