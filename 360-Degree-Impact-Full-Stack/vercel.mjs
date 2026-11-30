import { legacyRedirects } from './impact/redirects.mjs';

const value = process.env.BACKEND_ORIGIN?.trim() || '';
let backend = null;
if (value) {
  try {
    backend = new URL(value);
  } catch {
    throw new Error('Set BACKEND_ORIGIN in Vercel to the deployed Node.js HTTPS origin.');
  }
  if (backend.protocol !== 'https:' || ![backend.origin, backend.origin + '/'].includes(value) ||
      ['360degreeimpact.in', 'www.360degreeimpact.in', 'localhost'].includes(backend.hostname) ||
      [process.env.VERCEL_URL, process.env.VERCEL_PROJECT_PRODUCTION_URL].includes(backend.hostname)) {
    throw new Error('BACKEND_ORIGIN must be a separate HTTPS host without a path, query, or credentials.');
  }
}

export const config = {
  framework: null,
  buildCommand: 'node impact/build-vercel.mjs',
  outputDirectory: 'impact/vercel-dist',
  redirects: [...legacyRedirects].map(([source, destination]) => ({ source, destination, permanent: true })),
  rewrites: backend ? [{ source: '/:path*', destination: backend.origin + '/:path*' }] : []
};

export default config;
