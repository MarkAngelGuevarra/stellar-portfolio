import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { SpeedInsights } from '@vercel/speed-insights/react';
import '@fontsource-variable/archivo/wdth.css';
import './index.css';
import App from './App.jsx';

const root = document.getElementById('root');
const app = <StrictMode><App /></StrictMode>;

// The production build ships ready-made HTML, so take it over instead of redrawing it.
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);

const extras = document.createElement('div');
document.body.append(extras);
createRoot(extras).render(<SpeedInsights />);
