/* Legacy entry point: keep one ordinary header link, without any flyout. */
(()=>{'use strict';
const nav=document.querySelector('header.site-header > nav[data-primary]');
if(!nav)return;
const old=nav.querySelector(':scope > a[href="/assortment/"]');
if(!old)return;
if(nav.querySelector(':scope > a[href="/brands/"]')){old.remove();return;}
old.href='/brands/';old.textContent='상품 브랜드';old.classList.add('primary-brands');
})();
