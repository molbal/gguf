import { defineConfig } from 'vitepress'
import { cpSync, mkdirSync } from 'node:fs'
import { fileURLToPath, URL } from 'node:url'

const rootAssetsDir = fileURLToPath(new URL('../../assets/', import.meta.url))
const publicAssetsDir = fileURLToPath(new URL('../public/assets/', import.meta.url))

const syncRootAssets = (): void => {
  mkdirSync(publicAssetsDir, { recursive: true })
  cpSync(rootAssetsDir, publicAssetsDir, { recursive: true })
}

const syncRootAssetsPlugin = {
  name: 'sync-root-assets',
  buildStart() {
    syncRootAssets()
  }
}

const base = process.env.GITHUB_ACTIONS ? '/gguf/' : '/'

export default defineConfig({
  base,
  lang: 'en-US',
  title: 'molbal',
  titleTemplate: ':title | GGUF Diffusion infopage',
  description:
    'GGUF quantization, open-source diffusion tooling, model registries, and ComfyUI workflows by molbal.',
  lastUpdated: true,
  vite: {
    plugins: [syncRootAssetsPlugin]
  },
    head: [
      ['link', { rel: 'icon', type: 'image/png', href: base + 'gguf-diffusion-icon.png' }],
      [
        'script',
        { async: '', src: 'https://www.googletagmanager.com/gtag/js?id=G-6RHBBPS3J5' }
      ],
      [
        'script',
        {},
        `window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-6RHBBPS3J5');`
      ]
    ],
    themeConfig: {
    siteTitle: 'GGUF Diffusion',
    logo: '/gguf-diffusion-icon.png',
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Docs', link: '/getting-started/' },
      { text: 'Custom nodes', link: 'https://github.com/molbal/ComfyUI-GGUF' },
      { text: 'Models', link: '/models/' }
    ],
    sidebar: [
      {
        text: 'Getting Started',
        collapsed: false,
        items: [{ text: 'Introduction', link: '/getting-started/' }]
      },
      {
        text: 'Ecosystem and Tooling',
        collapsed: false,
        items: [
          { text: 'Overview', link: '/ecosystem/' },
          { text: 'Load GGUF models in ComfyUI', link: '/ecosystem/comfyui-gguf' },
          { text: 'Using the custom nodes', link: '/ecosystem/using-the-custom-nodes' },
          { text: 'Quant Formats', link: '/ecosystem/quant-formats' },
          { text: 'Quantizing Models', link: '/ecosystem/quantizing-models' }
        ]
      },
      {
        text: 'Models Registry',
        collapsed: false,
        items: [
          { text: 'Overview', link: '/models/' },
          { text: 'Fibo 2.0', link: '/models/fibo-2.0' },
          { text: 'Flux 3 Klein', link: '/models/flux-3-klein' },
          { text: 'MiniMax Music 3', link: '/models/minimax-music3' },
          { text: 'MiniMax H3 Turbo', link: '/models/minimax-h3-turbo' },
          { text: 'MiniMax H3 Image', link: '/models/minimax-h3-image' },
          { text: 'LTX 2.5', link: '/models/ltx-2-5' },
          { text: 'MiniMax H3', link: '/models/minimax-h3' },
          { text: 'Krea 2', link: '/models/krea2' },
          { text: 'Ideogram 4', link: '/models/ideogram-4' },
          { text: 'Ideogram 4.6', link: '/models/ideogram-4.6' },
          { text: 'Qwen Image 2.1', link: '/models/qwen-image-2-1' },
          { text: 'Qwen Image 2.1 Turbo', link: '/models/qwen-image-2-1-turbo' },
          { text: 'MOSS-Image', link: '/models/moss-image' },
          { text: 'Kromoss', link: '/models/kromoss' }
        ]
      },
      {
        text: 'Workflows',
        collapsed: false,
        items: [
          { text: 'Overview', link: '/workflows/' },
          { text: 'Text to Image', link: '/workflows/text-to-image' },
          { text: 'Image Edit', link: '/workflows/image-edit' },
          { text: 'Text to Video', link: '/workflows/text-to-video' },
          { text: 'Multimodal to Video', link: '/workflows/multimodal-to-video' },
          { text: 'Text to Sound', link: '/workflows/text-to-sound' }
        ]
      },
      {
        text: 'Community',
        collapsed: false,
        items: [
          { text: 'Community and Support', link: '/community/' },
          { text: 'Social Profiles', link: '/community/socials' },
          { text: 'Books', link: '/community/books' }
        ]
      }
    ],
    search: {
      provider: 'local'
    },
    socialLinks: [
      { icon: 'github', link: 'https://github.com/molbal/gguf' },
      {
        icon: {
          svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="currentColor" d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45z"/></svg>'
        },
        link: 'https://www.linkedin.com/in/balint-molnar/',
        ariaLabel: 'LinkedIn'
      }
    ],
    editLink: {
      pattern: 'https://github.com/molbal/gguf/edit/main/docs/:path',
      text: 'Edit this page on GitHub'
    },
    footer: {
      message: 'GGUF quantization and open-source tools.',
      copyright: 'Copyright © 2026 molbal'
    }
  }
})
