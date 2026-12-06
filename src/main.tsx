import { CookieConsent } from './components/common/CookieConsent';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(<><App /><CookieConsent /></>);
