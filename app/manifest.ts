import { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'NaijaCivic Rights',
    short_name: 'NaijaCivic',
    description: 'Know your rights, calculate tax, and stay safe on Nigerian roads.',
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#006b3f',
    icons: [
      {
        src: '/favicon.ico',
        sizes: 'any',
        type: 'image/x-icon',
      },
      {
        src: '/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  };
}
