# AstroCraft demos

Both Vercel projects track `main` in `txgde-space/astro-craft`. Use the repository root, Node.js 24, `npm ci`, and the `dist` output directory.

| Site | Build command | Sample posts |
| --- | --- | --- |
| [简体中文](https://astrocraft-zh.vercel.app/) | `npm run demo -- zh` | [zh/](zh/) |
| [English](https://astrocraft-en.vercel.app/) | `npm run demo -- en` | [en/](en/) |

The demos share the theme source and [demo settings](config.ts). Each build uses a temporary copy of the theme with the selected posts and extra icons from [public/](public/). A normal `npm run build` keeps using `craft.config.ts` and `src/content/posts/`.

To preview locally, run either demo command, then `npm run preview`. Each build replaces the previous contents of `dist/`. On Vercel the canonical URLs, RSS and sitemap use `VERCEL_PROJECT_PRODUCTION_URL`.

两个演示项目都跟踪模板仓库的 `main` 分支。修改主题源码后，推送一次即可更新两站。示例文章分别放在 `demos/zh/` 和 `demos/en/`，导航、项目、友链和默认语言在 `demos/config.ts` 中设置。演示构建使用临时目录，保留模板用户自己的文章和配置。常规博客继续用 `npm run build`。
