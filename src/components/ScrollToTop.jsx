import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// При смене адреса прокручивает окно в начало.
// Без него новая страница открывается на той же высоте, что и предыдущая.
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null; // ничего не рисует
}

export default ScrollToTop;
