import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import Pro from './Pro.jsx';

export const render = () => renderToString(<StrictMode><Pro /></StrictMode>);
