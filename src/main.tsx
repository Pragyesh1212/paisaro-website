import { GlobalCopyProvider } from './components/content/GlobalCopy';
import { CookieConsent } from './components/common/CookieConsent';
import { createRoot } from 'react-dom/client';
import { lazy, Suspense } from 'react';
import App from './App.tsx';
import './index.css';

const AdminApp = lazy(() => import('./admin/AdminApp'));
const HomepagePreviewFrame = lazy(() => import('./admin/HomepagePreviewFrame'));

const pathname = window.location.pathname.replace(/\/+$/, '') || '/';

const isPreviewRoute = pathname === '/admin/homepage-preview';
if (isPreviewRoute) {
  document.querySelector('meta[name=robots]')?.setAttribute('content','noindex, nofollow');
  document.title = 'Paisaro — draft preview';
}

const isAdminRoute =
  pathname === '/admin' || pathname.startsWith('/admin/');

createRoot(document.getElementById('root')!).render(
  isPreviewRoute ? (
    <Suspense fallback={<div>Loading preview…</div>}><HomepagePreviewFrame /></Suspense>
  ) : isAdminRoute ? (
    <Suspense fallback={<div>Loading Paisaro Content Studio...</div>}>
      <AdminApp />
    </Suspense>
  ) : (
    <>
      <GlobalCopyProvider><App />
      <CookieConsent /></GlobalCopyProvider>
    </>
  )
);
