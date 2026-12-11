// stamp.mjs — stamps site.config.mjs onto the engine -> dist/<slug>/index.html
import config from './site.config.mjs';
import { page as spine } from './templates/spine.mjs';
import { page as cursor } from './templates/cursor.mjs';
import { page as grooming, favicon } from './templates/grooming.mjs';
import { mkdirSync, writeFileSync, copyFileSync } from 'node:fs';
const c = { ...config, img: true };
mkdirSync(`dist/${c.slug}`, { recursive: true });
const tpl = c.template === 'grooming' ? grooming : (c.style === 'C' ? cursor : spine);
writeFileSync(`dist/${c.slug}/index.html`, tpl(c));
if (c.template === 'grooming') {
  // site layer lives beside the page; the engine stays untouched in _shared/
  mkdirSync(`dist/${c.slug}/_site`, { recursive: true });
  copyFileSync('templates/grooming.css', `dist/${c.slug}/_site/grooming.css`);
  copyFileSync('templates/grooming.js', `dist/${c.slug}/_site/grooming.js`);
  mkdirSync(`dist/${c.slug}/assets`, { recursive: true });
  writeFileSync(`dist/${c.slug}/assets/favicon.svg`, favicon());
}
// engine lives INSIDE the site folder so dist/<slug>/ is fully self-contained and deploys as-is
mkdirSync(`dist/${c.slug}/_shared`, { recursive: true });
copyFileSync('engine/premium2.css', `dist/${c.slug}/_shared/premium2.css`);
copyFileSync('engine/premium2.js', `dist/${c.slug}/_shared/premium2.js`);
console.log(`stamped dist/${c.slug}/index.html`);
