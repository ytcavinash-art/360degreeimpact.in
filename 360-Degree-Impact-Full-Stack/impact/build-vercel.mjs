import { mkdirSync, copyFileSync } from 'node:fs';

mkdirSync('vercel-dist', { recursive: true });
copyFileSync('public/robots.txt', 'vercel-dist/robots.txt');
console.log('Vercel distribution build completed.');
