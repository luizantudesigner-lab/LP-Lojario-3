import { createRoot } from 'react-dom/client';
import '@fontsource-variable/plus-jakarta-sans/index.css';
import './index.css';
import App from './App';
import { startAnalytics } from './lib/analytics';

startAnalytics();
createRoot(document.getElementById('root')!).render(<App />);
