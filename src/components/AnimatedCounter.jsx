import { useState, useEffect, useRef } from 'react';
import styles from './AnimatedCounter.module.css';

/**
 * Анимированный счётчик.
 * Число растёт от 0 до `end`, когда блок появляется на экране.
 *
 * Пропсы:
 *  end      — целевое число (например, 92)
 *  label    — подпись под числом («выпускников трудоустроены»)
 *  suffix   — текст после числа («%», «+»)
 *  prefix   — текст перед числом
 *  duration — длительность анимации в мс
 *  variant  — 'dark' (на тёмном фоне) или 'light' (на светлом)
 */
function AnimatedCounter({
  end,
  label,
  suffix = '',
  prefix = '',
  duration = 2000,
  variant = 'dark',
}) {
  const [count, setCount] = useState(0);             // число, которое видно сейчас
  const [isVisible, setIsVisible] = useState(false); // появился ли блок на экране
  const counterRef = useRef(null);                   // ссылка на DOM-элемент

  // Эффект 1: следим через IntersectionObserver, когда блок попадёт в экран
  useEffect(() => {
    const element = counterRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect(); // анимация нужна один раз, дальше не следим
        }
      },
      { threshold: 0.4 } // срабатывает, когда видно 40% блока
    );

    observer.observe(element);

    // Очистка: отключаем наблюдатель, если компонент удалён со страницы
    return () => observer.disconnect();
  }, []);

  // Эффект 2: когда блок стал видимым, плавно увеличиваем число
  useEffect(() => {
    if (!isVisible) return;

    // Если в ОС включено «уменьшить движение», сразу показываем итог
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) {
      setCount(end);
      return;
    }

    let animationId;
    const startTime = performance.now();

    const animate = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1); // от 0 до 1

      // easeOutCubic: быстро в начале, плавно замедляется к концу
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * end));

      if (progress < 1) {
        animationId = requestAnimationFrame(animate);
      }
    };

    animationId = requestAnimationFrame(animate);

    // Очистка: останавливаем анимацию при размонтировании
    return () => cancelAnimationFrame(animationId);
  }, [isVisible, end, duration]);

  return (
    <div ref={counterRef} className={`${styles.counter} ${styles[variant]}`}>
      <span className={styles.number}>
        {prefix}
        {count.toLocaleString('ru-RU')}
        {suffix}
      </span>
      <span className={styles.label}>{label}</span>
    </div>
  );
}

export default AnimatedCounter;
