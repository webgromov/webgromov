// Pulls the latest posts from the gromov.live CMS into README.md between the BLOG markers.
import { readFile, writeFile } from 'node:fs/promises';

const url = 'https://cms.gromov.live/api/posts?limit=5&sort=-createdAt&depth=0&where[_status][equals]=published';
const { docs } = await (await fetch(url)).json();

const fmt = (d) => new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
const rows = docs
  .map((p) => `| [${p.title}](https://gromov.live/blog/${p.slug}?utm_source=github&utm_medium=profile) | ${fmt(p.createdAt)} |`)
  .join('\n');
const block = `<!-- BLOG:START -->\n| Post | Date |\n|---|---|\n${rows}\n<!-- BLOG:END -->`;

const readme = await readFile('README.md', 'utf8');
await writeFile('README.md', readme.replace(/<!-- BLOG:START -->[\s\S]*<!-- BLOG:END -->/, block));
