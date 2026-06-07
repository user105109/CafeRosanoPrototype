import { createBrowserRouter } from 'react-router';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { MenuPage } from './pages/MenuPage';
import { AboutPage } from './pages/AboutPage';
import { GalleryPage } from './pages/GalleryPage';
import { ReviewsPage } from './pages/ReviewsPage';
import { ContactPage } from './pages/ContactPage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout><HomePage /></Layout>,
  },
  {
    path: '/menu',
    element: <Layout><MenuPage /></Layout>,
  },
  {
    path: '/about',
    element: <Layout><AboutPage /></Layout>,
  },
  {
    path: '/gallery',
    element: <Layout><GalleryPage /></Layout>,
  },
  {
    path: '/reviews',
    element: <Layout><ReviewsPage /></Layout>,
  },
  {
    path: '/contact',
    element: <Layout><ContactPage /></Layout>,
  },
  {
    path: '*',
    element: <Layout>
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="heading-font text-6xl text-[var(--espresso)] mb-4">404</h1>
          <p className="text-xl text-[var(--espresso)]/70 mb-6">Page not found</p>
          <a href="/" className="text-[var(--terracotta)] hover:underline">Return to home</a>
        </div>
      </div>
    </Layout>,
  },
]);
