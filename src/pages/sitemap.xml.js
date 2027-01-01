import { BASE, list } from '../lib/site.js';
export const GET = async ({ site }) => new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${['', ...(await list()).map((p) => p.id + '/')].map((u) => `<url><loc>${new URL(BASE + u, site)}</loc></url>`).join('')}</urlset>\n`, { headers: { 'Content-Type': 'application/xml' } });
