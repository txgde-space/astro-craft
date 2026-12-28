import base from '../craft.config.ts';
import type { CraftConfig } from '../src/craft/config.ts';

const host = process.env.VERCEL_PROJECT_PRODUCTION_URL || 'astrocraft-zh.vercel.app';

export default {
  ...base,
  site: {
    ...base.site,
    url: 'https://' + host,
    description: '基于 Astro 构建的像素风个人博客。',
  },
  seo: { ...base.seo, image: '/share-zh.png' },
  i18n: { defaultLocale: 'zh-CN' },
  profile: {
    name: '站点作者',
    avatar: '/leaf.svg',
    bio: '记录开发笔记、阅读摘录与日常思考。',
    links: [{ name: '使用指南', url: '/posts/welcome/' }],
  },
  navigation: [
    { name: '文章目录', icon: 'book', url: '/posts/' },
    { name: 'RSS', icon: 'beacon', url: '/rss.xml' },
  ],
  projects: {
    items: [
      { name: '棱镜', icon: 'prism', url: '/posts/pixel-palettes/' },
      { name: '日月钟', icon: 'clock', url: '/posts/sun-moon-clock/' },
      { name: '传送门', icon: 'portal', url: '/posts/map-seed/' },
      { name: '信标', icon: 'beacon', url: '/posts/lighthouse/' },
      { name: '手札', icon: 'book', url: '/posts/windmill/' },
    ],
  },
  friends: [
    {
      name: '青石小径', avatar: '/prism.svg', url: '/posts/pixel-palettes/',
      description: '写代码，也画点像素画',
    },
    {
      name: '湖畔手记', avatar: '/book.svg', url: '/posts/windmill/',
      description: '在湖边记录四季',
    },
    {
      name: '暮色时钟', avatar: '/clock.svg', url: '/posts/sun-moon-clock/',
      description: '一枚时钟的旅行笔记',
    },
    {
      name: '海角灯塔', avatar: '/beacon.svg', url: '/posts/lighthouse/',
      description: '收集远方的光',
    },
  ],
} satisfies CraftConfig;
