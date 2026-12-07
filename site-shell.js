/* Presentation only: preserve legacy content and destinations while sharing the main navigation. */
(()=>{'use strict';if(document.querySelector('.site-header')){document.body.classList.add('unified-site','has-site-header');return;}const original=document.querySelector('.masthead,.paper>header,body>header');if(!original)return;
const menuLinks=new Map();for(const a of document.querySelectorAll('.side-nav a,.mobile-menu a,.masthead a,.paper>header a,body>header nav a')){const href=a.getAttribute('href');if(href&&a.textContent.trim())menuLinks.set(href,a.textContent.trim());}
const header=document.createElement('header');header.className='site-header';header.innerHTML='<a class="site-home" href="/" aria-label="워크닉 홈"><img class="logo" src="/assets/logo.png" alt="WORKNIC" width="900" height="313"></a><nav data-primary aria-label="주요 메뉴"><a href="/brands/" class="primary-brands">상품 브랜드</a><a href="/supplies/">현장용품</a><a href="/space/">공간</a><a href="https://worknic.work/">도구기록실</a><a href="/membership/">멤버십</a><a href="/pickup/">픽업서비스</a><a href="/business/portal/">B2B</a></nav><details class="home-menu"><summary aria-label="전체 메뉴"><span class="menu-bars" aria-hidden="true"><span></span><span></span></span><span class="sr-only">전체 메뉴</span></summary><nav aria-label="전체 메뉴"></nav></details>';
const defaults=[['/about/','워크닉 소개'],['/catalog/','사진이 있는 브랜드 제품'],['/assortment/','전체 취급 품목'],['/contact/','문의하기'],['https://smartstore.naver.com/worknic_korea/','온라인 스토어'],['/#newsletter','뉴스레터 구독']];for(const[h,t]of defaults)if(!menuLinks.has(h))menuLinks.set(h,t);for(const[h,t]of menuLinks){const a=document.createElement('a');a.href=h;a.textContent=t;header.querySelector('.home-menu nav').append(a);}
const language=original.querySelector('.preview-language');if(language)header.append(language);original.dataset.legacyHeader='';document.body.prepend(header);document.body.classList.add('unified-site','has-site-header');
const menu=header.querySelector('.home-menu');document.addEventListener('click',e=>{if(!menu.contains(e.target)||e.target.closest('.home-menu nav a'))menu.open=false;});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.open){menu.open=false;menu.querySelector('summary').focus();}});
})();

// Compact mobile categories without changing the product classification or filters.
(()=>{const root=document.querySelector('#catalog-categories');if(root&&!root.closest('details')){const details=document.createElement('details'),summary=document.createElement('summary');details.className='catalog-category-disclosure';summary.textContent='제품 분류 보기';root.before(details);details.append(summary,root);const mq=matchMedia('(max-width:800px)');const sync=()=>details.open=!mq.matches;sync();mq.addEventListener('change',sync);}const menu=document.querySelector('.site-header .home-menu');if(menu){document.addEventListener('click',e=>{if(!menu.contains(e.target)||e.target.closest('nav a'))menu.open=false});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.open){menu.open=false;menu.querySelector('summary').focus()}})}})();

// Keep original link destinations and accessible descriptions; normalize only generic CTAs.
(()=>{'use strict';
 const ids='a,button,summary,span.product-more';
 const old=/^\s*(?:품목\s+)?더\s*보기\s*(\([^)]*\))?\s*$/;
 function apply(el){
  if(el.childElementCount)return;
  const text=el.textContent;
  const match=old.exec(text);
  if(match){el.textContent='VIEW MORE'+(match[1]?' '+match[1]:'');el.classList.add('wn-view-more');}
  else if(text.trim()==='VIEW MORE')el.classList.add('wn-view-more');
 }
 function scan(root){
  if(root.nodeType===3){if(root.parentElement?.matches(ids))apply(root.parentElement);return;}
  if(root.nodeType!==1)return;
  if(root.matches(ids))apply(root);
  root.querySelectorAll(ids).forEach(apply);
 }
 document.querySelectorAll('main').forEach(main=>{
  scan(main);
  new MutationObserver(changes=>changes.forEach(c=>{if(c.target.nodeType===1&&c.target.matches(ids))apply(c.target);c.addedNodes.forEach(scan);})).observe(main,{childList:true,subtree:true,characterData:true});
 });
})();
