import { CookieConsent } from './components/common/CookieConsent';
import { createRoot } from 'react-dom/client';
import { lazy, Suspense } from 'react';
import App from './App.tsx';
import './index.css';

const AdminApp = lazy(() => import('./admin/AdminApp'));

const pathname = window.location.pathname.replace(/\/+$/, '') || '/';

const isAdminRoute =
  pathname === '/admin' || pathname.startsWith('/admin/');

createRoot(document.getElementById('root')!).render(
  isAdminRoute ? (
    <Suspense fallback={<div>Loading Paisaro Content Studio...</div>}>
      <AdminApp />
    </Suspense>
  ) : (
    <>
      <App />
      <CookieConsent />
    </>
  )
);
