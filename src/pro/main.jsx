import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import '../shared/base.css';
import './pro.css';
import Pro from './Pro.jsx';
import { inject } from '../shared/insights.js';

const root = document.getElementById('root');
const app = <StrictMode><Pro /></StrictMode>;
// The production build ships ready-made HTML, so take it over instead of redrawing it.
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);

inject();
