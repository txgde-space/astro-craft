import base from '../craft.config.ts';
import type { CraftConfig } from '../src/craft/config.ts';

export default function demo(lang: 'en' | 'zh'): CraftConfig {
  const en = lang === 'en';
  const host = process.env.VERCEL_PROJECT_PRODUCTION_URL || `astrocraft-${lang}.vercel.app`;
  return {
    ...base,
    site: {
      ...base.site,
      url: 'https://' + host,
      description: en ? 'A pixel art blog built with Astro.' : '基于 Astro 构建的像素风个人博客。',
    },
    i18n: { defaultLocale: en ? 'en' : 'zh-CN' },
    profile: {
      name: en ? 'Site Author' : '站点作者',
      avatar: '/leaf.svg',
      bio: en ? 'Field notes, thoughts and code.' : '记录开发笔记、阅读摘录与日常思考。',
      links: [{ name: en ? 'Read the guide' : '使用指南', url: '/posts/welcome/' }],
    },
    navigation: [
      { name: en ? 'Posts' : '文章目录', icon: 'book', url: '/posts/' },
      { name: 'RSS', icon: 'beacon', url: '/rss.xml' },
    ],
    projects: {
      items: [
        { name: en ? 'Prism' : '棱镜', icon: 'prism', url: '/posts/pixel-palettes/' },
        { name: en ? 'Clock' : '日月钟', icon: 'clock', url: '/posts/sun-moon-clock/' },
        { name: en ? 'Portal' : '传送门', icon: 'portal', url: '/posts/map-seed/' },
        { name: en ? 'Beacon' : '信标', icon: 'beacon', url: '/posts/lighthouse/' },
        { name: en ? 'Book' : '手札', icon: 'book', url: '/posts/windmill/' },
      ],
    },
    friends: [
      {
        name: en ? 'Quartz Path' : '青石小径', avatar: '/prism.svg', url: '/posts/pixel-palettes/',
        description: en ? 'Code and pixel art' : '写代码，也画点像素画',
      },
      {
        name: en ? 'Lake Notes' : '湖畔手记', avatar: '/book.svg', url: '/posts/windmill/',
        description: en ? 'The seasons by the lake' : '在湖边记录四季',
      },
      {
        name: en ? 'Sundial' : '暮色时钟', avatar: '/clock.svg', url: '/posts/sun-moon-clock/',
        description: en ? 'Notes on time' : '一枚时钟的旅行笔记',
      },
      {
        name: en ? 'North Light' : '海角灯塔', avatar: '/beacon.svg', url: '/posts/lighthouse/',
        description: en ? 'Stories from the coast' : '收集远方的光',
      },
    ],
    letter: { url: '/posts/friend-guide/' },
  };
}
