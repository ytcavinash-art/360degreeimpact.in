import { mkdirSync, copyFileSync } from 'node:fs';

const dist = new URL('./vercel-dist/', import.meta.url);
const robots = new URL('./public/robots.txt', import.meta.url);

mkdirSync(dist, { recursive: true });
copyFileSync(robots, new URL('robots.txt', dist));
console.log('Vercel distribution build completed.');
