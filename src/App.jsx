import { Routes, Route } from 'react-router-dom';

import Header from './components/Header';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';

import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import CurriculumPage from './pages/CurriculumPage';
import TeachersPage from './pages/TeachersPage';
import CareerPage from './pages/CareerPage';
import ProjectsPage from './pages/ProjectsPage';
import CasesPage from './pages/CasesPage';
import NewsPage from './pages/NewsPage';
import NewsDetailPage from './pages/NewsDetailPage';
import ContactsPage from './pages/ContactsPage';
import NotFoundPage from './pages/NotFoundPage';

function App() {
  return (
    <div className="app">
      {/* При каждом переходе прокручиваем страницу наверх */}
      <ScrollToTop />

      {/* Header и Footer общие для всех страниц */}
      <Header />

      <main className="main">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/curriculum" element={<CurriculumPage />} />
          <Route path="/teachers" element={<TeachersPage />} />
          <Route path="/career" element={<CareerPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/cases" element={<CasesPage />} />
          <Route path="/news" element={<NewsPage />} />
          {/* Динамический маршрут: id берём через useParams() */}
          <Route path="/news/:id" element={<NewsDetailPage />} />
          <Route path="/contacts" element={<ContactsPage />} />
          {/* Любой несуществующий адрес → 404 */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;
