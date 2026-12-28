# AstroCraft demos

Both projects deploy the `main` branch of [txgde-space/astro-craft](https://github.com/txgde-space/astro-craft) on Vercel. Use Node.js 24, run `npm ci` in the repository root, and publish `dist/`.

| Site | Build command | Content | Settings |
| --- | --- | --- | --- |
| [English](https://astrocraft-en.vercel.app/) | `npm run build` | [Starter posts](../src/content/posts/) | [craft.config.ts](../craft.config.ts) |
| [简体中文](https://astrocraft-zh.vercel.app/) | `npm run demo -- zh` | [中文示例文章](zh/) | [config.ts](config.ts) |

The English site is the standard starter build. Run `npm run dev` to explore it locally. The Chinese demo loads translated posts and settings in a temporary directory. Both builds write to `dist/`. Run `npm run preview` after either build to inspect the result.

Vercel supplies the production hostname through `VERCEL_PROJECT_PRODUCTION_URL`. When deploying your own site elsewhere, set `site.url` to its public origin in `craft.config.ts`.

## 中文说明

英文演示站直接构建仓库默认内容。中文演示站使用 `demos/zh/` 下的示例文章和 `demos/config.ts` 中的中文配置，两站共用主题源码。向 `main` 推送更新会触发两站部署。

自己的博客使用 `npm run build`。要把界面改成中文，在根目录的 `craft.config.ts` 中设置 `i18n.defaultLocale` 为 `'zh-CN'`，然后替换文章和自定义文案。可以参考 [中文配置](config.ts) 和 [中文示例文章](zh/)。
