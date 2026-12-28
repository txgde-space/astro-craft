import type { CraftConfig } from './src/craft/config.ts';

// Set site.url to your own domain if your host does not provide it.
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;

// Advanced options live in config/*.ts.
export default {
  site: {
    title: 'AstroCraft',
    url: host ? 'https://' + host : 'https://example.org',
    description: 'An interactive pixel art blog theme for Astro with a searchable bookshelf, four window scenes, and a map of friends’ sites.',
    favicon: '/leaf.svg',
    logo: true,
  },

  i18n: { defaultLocale: 'en' }, // languages: ['zh-CN', 'en']

  siteInfo: { since: '2026-01-01T00:00:00+08:00' },

  analytics: { vercount: false, scripts: [] },

  profile: {
    name: 'Site Author',
    avatar: '/leaf.svg',
    bio: 'Field notes, thoughts and code.',
    links: [{ name: 'Read the guide', url: '/posts/welcome/' }],
  },

  navigation: [
    { name: 'Posts', icon: 'book', url: '/posts/' },
    { name: 'RSS', icon: 'beacon', url: '/rss.xml' },
  ],

  footer: {
    customHtml: '',
    scripts: [], // e.g. [{ src: '/footer.js' }]
    copyright: '© {year} {author}. All Rights Reserved.',
    links: [
      { name: 'RSS', url: '/rss.xml' },
      { name: 'Sitemap', url: '/sitemap.xml' },
    ],
    poweredBy: [
      { name: 'Astro', url: 'https://astro.build/' },
      { name: 'AstroCraft', url: 'https://github.com/txgde-space/astro-craft' },
    ],
    records: [], // Registration links with name and url
  },

  posts: { perPage: 6, shelfSize: 8, historyLimit: 30 },

  license: {
    enable: true,
    name: 'CC BY-NC-SA 4.0',
    url: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
  },

  projects: {
    items: [
      { name: 'Prism', icon: 'prism', url: '/posts/pixel-palettes/' },
      { name: 'Clock', icon: 'clock', url: '/posts/sun-moon-clock/' },
      { name: 'Portal', icon: 'portal', url: '/posts/map-seed/' },
      { name: 'Beacon', icon: 'beacon', url: '/posts/lighthouse/' },
      { name: 'Book', icon: 'book', url: '/posts/windmill/' },
    ],
  },

  friends: [
    {
      name: 'Quartz Path', avatar: '/prism.svg', url: '/posts/pixel-palettes/',
      description: 'Code and pixel art',
    },
    {
      name: 'Lake Notes', avatar: '/book.svg', url: '/posts/windmill/',
      description: 'The seasons by the lake',
    },
    {
      name: 'Sundial', avatar: '/clock.svg', url: '/posts/sun-moon-clock/',
      description: 'Notes on time',
    },
    {
      name: 'North Light', avatar: '/beacon.svg', url: '/posts/lighthouse/',
      description: 'Stories from the coast',
    },
  ],

  letter: { url: '/posts/friend-guide/' },

  music: {
    // api: 'https://example.org/api/playlist',
    // fields: { list: 'data.songs', title: 'name', artist: 'artist.name', src: 'url' },
    volume: 0.4,
    loop: true,
  },

  features: {},

  seo: { image: '/share.png', verification: { google: '', bing: '', baidu: '' } },
} satisfies CraftConfig;
