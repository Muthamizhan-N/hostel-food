import { Routes, Route } from 'react-router-dom';
import HomePage from '../pages/HomePage';
import MenuPage from '../pages/MenuPage';
import ComplaintPage from '../pages/ComplaintPage';
import SuggestionPage from '../pages/SuggestionPage';
import FeePage from '../pages/FeePage';
import TransparencyPage from '../pages/TransparencyPage';
import AboutPage from '../pages/AboutPage';

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/menu" element={<MenuPage />} />
      <Route path="/complaints" element={<ComplaintPage />} />
      <Route path="/suggestions" element={<SuggestionPage />} />
      <Route path="/fees" element={<FeePage />} />
      <Route path="/transparency" element={<TransparencyPage />} />
      <Route path="/about" element={<AboutPage />} />
    </Routes>
  );
};

export default AppRoutes;
