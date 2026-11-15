import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Sukhad Sahay — Portfolio',
    short_name: 'Sukhad',
    description: 'Portfolio of Sukhad Sahay, full-stack developer and systems builder.',
    start_url: '/',
    display: 'standalone',
    background_color: '#080d19',
    theme_color: '#080d19',
    icons: [
      { src: '/icon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any' },
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any maskable' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any maskable' },
    ],
  };
}
