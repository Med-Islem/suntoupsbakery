import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import { AppPreferencesProvider } from './i18n/AppPreferencesContext';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <AppPreferencesProvider>
    <App />
  </AppPreferencesProvider>
);
