import { cp, mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { build } from 'astro';

const lang = process.argv[2];
if (!['zh', 'en'].includes(lang)) throw Error('Usage: npm run demo -- <zh|en>');

// The English demo is the ordinary starter build.
if (lang === 'en') {
  process.env.VERCEL_PROJECT_PRODUCTION_URL ||= 'astrocraft-en.vercel.app';
  await build({});
} else {
  await buildChineseDemo();
}

// Keep the translated sample posts separate from the starter's content.
async function buildChineseDemo() {
  await mkdir('.astro', { recursive: true });
  const root = await mkdtemp('.astro/demo-');
  try {
    for (const path of ['astro.config.mjs', 'tsconfig.json', 'config', 'public', 'src']) {
      await cp(path, root + '/' + path, {
        recursive: true,
        filter: (source) => resolve(source) !== resolve('src/content/posts'),
      });
    }
    await cp('demos/share-zh.png', root + '/public/share-zh.png');
    await cp('demos/zh', root + '/src/content/posts', { recursive: true });
    await writeFile(root + '/craft.config.ts', "export { default } from '../../demos/config.ts';\n");
    await build({ root: resolve(root), outDir: resolve('dist') });
  } finally {
    await rm(root, { recursive: true, force: true });
  }
}
