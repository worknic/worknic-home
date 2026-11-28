import fs from 'node:fs';
const brands=JSON.parse(fs.readFileSync(new URL('../data/public-brands.json',import.meta.url),'utf8'));fs.writeFileSync(new URL('../public-brands.js',import.meta.url),'window.WORKNIC_PUBLIC_BRANDS='+JSON.stringify(brands)+';\n'+"if(/^(?:\\/catalog\\/|\\/supplies\\/)/.test(location.pathname)&&location.search)document.documentElement.classList.add('catalog-waiting');\n");
