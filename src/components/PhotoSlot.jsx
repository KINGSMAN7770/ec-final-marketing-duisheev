import { useState } from 'react';
import styles from './PhotoSlot.module.css';

/**
 * Единое место под фотографию.
 * Все фото на сайте выглядят одинаково: одно скругление, фиксированные пропорции,
 * картинка обрезается по центру (object-fit: cover) и не искажается.
 *
 * Если фото нет (src пустой) или оно не загрузилось (onError),
 * показывается аккуратная заглушка с иконкой и подписью.
 *
 * Пропсы:
 *  src       — путь к фото: '/teachers/photo.jpg' (из папки public) или ссылка
 *  alt       — описание фото для незрячих пользователей и поисковиков
 *  ratio     — пропорции: 'card' (16:10), 'wide' (21:9), 'portrait' (4:5), 'square' (1:1)
 *  label     — текст в заглушке (например, инициалы преподавателя)
 *  className — дополнительный класс снаружи (например, для отступов)
 */
function PhotoSlot({ src, alt = '', ratio = 'card', label = 'Фото скоро появится', className = '' }) {
  // Запоминаем, какой именно адрес не загрузился.
  // Если src поменяется на новый, фото снова попробует загрузиться — без лишнего useEffect.
  const [failedSrc, setFailedSrc] = useState(null);

  const showImage = Boolean(src) && src !== failedSrc;

  return (
    <div className={`${styles.slot} ${styles[ratio]} ${className}`}>
      {showImage ? (
        <img
          className={styles.image}
          src={src}
          alt={alt}
          loading="lazy"   // грузим фото, только когда оно близко к экрану
          decoding="async"
          onError={() => setFailedSrc(src)} // ошибка загрузки → показать заглушку
        />
      ) : (
        <div className={styles.placeholder} role="img" aria-label={alt || label}>
          {/* Простая иконка фотоаппарата, нарисованная SVG — без сторонних библиотек */}
          <svg className={styles.icon} viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 8h3l2-3h6l2 3h3v11H4z" />
            <circle cx="12" cy="13" r="3.5" />
          </svg>
          <span className={styles.label}>{label}</span>
        </div>
      )}
    </div>
  );
}

export default PhotoSlot;
