import { cp, mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { build } from 'astro';

const lang = process.argv[2];
if (!['zh', 'en'].includes(lang)) throw Error('Usage: npm run demo -- <zh|en>');

// Use a disposable project root so demo posts never mix with the author's posts.
await mkdir('.astro', { recursive: true });
const root = await mkdtemp('.astro/demo-');
try {
  for (const path of ['astro.config.mjs', 'tsconfig.json', 'config', 'public', 'src']) {
    await cp(path, root + '/' + path, {
      recursive: true,
      filter: (source) => resolve(source) !== resolve('src/content/posts'),
    });
  }
  await cp('demos/public', root + '/public', { recursive: true });
  await cp('demos/' + lang, root + '/src/content/posts', { recursive: true });
  await writeFile(root + '/craft.config.ts',
    `import demo from '../../demos/config.ts';\nexport default demo('${lang}');\n`);
  await build({ root: resolve(root), outDir: resolve('dist') });
} finally {
  await rm(root, { recursive: true, force: true });
}
