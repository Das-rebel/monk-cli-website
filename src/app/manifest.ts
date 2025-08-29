/**
 * Web App Manifest
 * TreeQuest Content Track - PWA optimization
 */

import { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'MONK CLI — AI-Powered Command Line for Developers',
    short_name: 'MONK CLI',
    description: 'Next-gen AI-powered CLI with modular agents and persistent memory',
    start_url: '/',
    display: 'standalone',
    background_color: '#0b1220',
    theme_color: '#0b1220',
    orientation: 'portrait-primary',
    categories: ['developer tools', 'productivity', 'utilities'],
    lang: 'en-US',
    dir: 'ltr',
    icons: [
      {
        src: '/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'maskable',
      },
      {
        src: '/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/icon-apple-touch.png',
        sizes: '180x180',
        type: 'image/png',
        purpose: 'any',
      },
    ],
    shortcuts: [
      {
        name: 'Documentation',
        short_name: 'Docs',
        description: 'View MONK CLI documentation',
        url: '/docs',
        icons: [{ src: '/icon-docs.png', sizes: '96x96' }],
      },
      {
        name: 'Download',
        short_name: 'Download',
        description: 'Download MONK CLI',
        url: '/download',
        icons: [{ src: '/icon-download.png', sizes: '96x96' }],
      },
    ],
    screenshots: [
      {
        src: '/screenshot-desktop.png',
        sizes: '1280x720',
        type: 'image/png',
        form_factor: 'wide',
        label: 'MONK CLI Desktop Interface',
      },
      {
        src: '/screenshot-mobile.png',
        sizes: '390x844',
        type: 'image/png',
        form_factor: 'narrow',
        label: 'MONK CLI Mobile Interface',
      },
    ],
  };
}