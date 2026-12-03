import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
// Порядок важен: глобальные стили подключаем ДО App.
// Тогда стили компонентов (CSS Modules) идут позже и могут переопределять
// общие классы вроде .btn — например, скрывать мобильную кнопку на десктопе.
import './styles/theme.css';
import './styles/global.css';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);
