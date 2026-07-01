import { Navigate, Route, Routes } from 'react-router-dom';
import { AboutPage } from '@/pages/AboutPage';
import { CreatePage } from '@/pages/CreatePage';
import { GalleryPage } from '@/pages/GalleryPage';
import { PreviewPage } from '@/pages/PreviewPage';
import { ROUTES } from '@/consts/routes';

export const App = () => (
  <Routes>
    <Route path={ROUTES.about} element={<AboutPage />} />
    <Route path={ROUTES.create} element={<CreatePage />} />
    <Route path={ROUTES.gallery} element={<GalleryPage />} />
    <Route path="/gallary" element={<Navigate to={ROUTES.gallery} replace />} />
    <Route path={ROUTES.preview} element={<PreviewPage />} />
    <Route path="*" element={<Navigate to={ROUTES.about} replace />} />
  </Routes>
);
