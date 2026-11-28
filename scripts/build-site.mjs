import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url));
for(const script of ['sync-public-brands','build-search-pages','build-product-pages','sync-site-presentation','build-sitemap'])execFileSync(process.execPath,['scripts/'+script+'.mjs'],{cwd:root,stdio:'inherit'});
