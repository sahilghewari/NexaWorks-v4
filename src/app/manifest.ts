import { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Muster AI',
    short_name: 'Muster AI',
    description: 'The AI customer success manager',
    start_url: '/',
    display: 'standalone',
    background_color: '#0d0d0d',
    theme_color: '#5b2a7a',
    icons: [
      {
        src: '/muster-icon-512.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  };
}
