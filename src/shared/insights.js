import { injectSpeedInsights } from '@vercel/speed-insights';

// Only runs on the real site, not in local previews.
export const inject = () => { if (/markguevarraportfolio\.me$|vercel\.app$/.test(location.hostname)) injectSpeedInsights(); };
