import fs from 'node:fs';import assert from 'node:assert/strict';
const read=f=>fs.readFileSync(f,'utf8'),brands=JSON.parse(read('data/public-brands.json')),catalog=JSON.parse(read('data/catalog.json')),snapshot=JSON.parse(read('data/search-catalog.json'));
assert.equal(new Set(brands.map(b=>b.id)).size,brands.length);
assert.deepEqual(new Set(snapshot.brands.map(b=>b.id)),new Set(brands.filter(b=>b.published).map(b=>b.id)));
assert.deepEqual(new Set(snapshot.products.map(p=>p.id)),new Set(catalog.products.filter(p=>p.published).map(p=>p.id)));
assert.equal(new Set(catalog.products.map(p=>p.id)).size,catalog.products.length);
function scan(value){if(Array.isArray(value))value.forEach(scan);else if(value&&typeof value==='object')for(const[k,v]of Object.entries(value)){assert(!/^(?:.*price|cost|amount)$/i.test(k),'Public financial field: '+k);scan(v)}}
for(const name of fs.readdirSync('data').filter(f=>f.endsWith('.json')))scan(JSON.parse(read('data/'+name)));
for(const route of ['index.html','brands/index.html','catalog/index.html','supplies/index.html','assortment/index.html','products/13721375775/index.html']){const html=read(route);assert.equal((html.match(/data-shared-footer/g)||[]).length,1,route);assert(html.includes('제3자 자료의 권리'));assert(html.includes('승인 후 개별 견적서'));assert(html.includes('aria-label="주요 메뉴"'));assert(html.includes('/public-brands.js?v=20261128'));assert(!/기준판매가는 VAT/.test(html));}
assert.equal((read('index.html').match(/id="newsletter"/g)||[]).length,1);
assert.equal((read('index.html').match(/data-newsletter-form/g)||[]).length,1);
assert.equal(JSON.parse(read('notice/business.json')).enabled,false);
console.log('PASS: public price exclusion, unique product IDs, shared brand source, common footer and newsletter preservation.');
