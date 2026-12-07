// Reapply after the product/search generators. Does not touch OS/admin code or data.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const header=`<header class="site-header"><a class="site-home" href="/" aria-label="워크닉 홈"><img class="logo" src="/assets/logo.png" alt="WORKNIC" width="900" height="313"></a><nav data-primary aria-label="주요 메뉴"><a href="/about/">브랜드 소개</a><a href="/brands/" class="primary-brands">상품 브랜드</a><a href="/letters/">구독 신청</a><a href="/library/">워크닉 서재</a><a href="/business/">사업자 거래</a></nav><details class="home-menu"><summary aria-label="전체 메뉴">메뉴</summary><nav aria-label="전체 메뉴"><a href="/brands/">브랜드</a><a href="/catalog/">도구</a><a href="/supplies/">현장용품</a><a href="/assortment/">전체 품목 검색</a><a href="/about/">워크닉 소개</a><a href="/space/">매장 안내</a><a href="/pickup/">픽업서비스</a><a href="/membership/">쉼표 멤버십</a><a href="/journal/">도구기록실</a><a href="/business/">사업자회원 가입 안내</a><a href="/business/portal/">사업자 거래</a><a href="/letters/">뉴스레터 구독</a><a href="/library/">워크닉 서재</a><a href="/contact/">문의하기</a></nav></details></header>`;
const footer=`<footer class="worknic-footer wn-foot footer-reference-content" data-shared-footer><nav class="foot-terms" aria-label="약관 및 고지"><a href="/terms/">이용약관</a><a href="/privacy/">개인정보처리방침</a><a href="/shipping/">배송·교환·환불 안내</a></nav>
<div class="imprint">
<p class="footer-name">워크닉 주식회사</p>
<p><span>대표자:</span> 남채원 · 조영우</p>
<p><span>사업장 주소:</span> 경기도 포천시 화현면 화동로348번길 5-1</p>
<p class="footer-muted"><span>사업자등록번호:</span> 363-86-03519</p>
<p class="footer-muted"><span>통신판매업신고:</span> 2024-경기포천-0676</p>
<p class="footer-contact"><span>불편접수:</span> <a href="mailto:help@worknickorea.com">help@worknickorea.com</a></p>
<p><span>대표자 이메일:</span> <a href="mailto:worknic@worknickorea.com">worknic@worknickorea.com</a></p>
<details class="footer-business-notice"><summary>거래·저작권 안내</summary><p>가격·공급 조건은 사업자 확인과 워크닉 승인 후 개별 견적서로 안내합니다. 상품 소개와 취급 목록은 실시간 재고를 뜻하지 않으며, 판매 단위·포함품·옵션·납기는 견적 시 확인해 주세요.</p><p>WORKNIC의 명칭·로고·쉼표 심볼 등 브랜드 표지는 관련 법령에 따라 보호됩니다. 워크닉이 권리를 보유한 글·사진·디자인은 법령상 허용되는 경우를 제외하고 사전 동의 없이 복제·배포하거나 상업적으로 이용할 수 없습니다. 취급 브랜드의 상표와 제조사 사진 등 제3자 자료의 권리는 각 권리자에게 있으며, 개별 출처와 이용 조건을 따릅니다. 자료 이용이나 정보 정정은 <a href="/contact/">문의하기</a>로 연락해 주세요.</p></details>
<p class="copyright">© 2026 WORKNIC Inc.</p>
</div></footer>`;
let count=0;
function visit(dir){for(const entry of fs.readdirSync(dir,{withFileTypes:true})){if(entry.name.startsWith('.')||['assets','node_modules','server','brand-manager','scripts','docs'].includes(entry.name))continue;const file=path.join(dir,entry.name);if(entry.isDirectory())visit(file);else if(entry.name.endsWith('.html')){let s=fs.readFileSync(file,'utf8');if(!s.includes('/site-shell.js')&&file!==path.join(root,'index.html'))continue;
 if(file===path.join(root,'index.html')&&!s.includes('id="newsletter"'))s=s.replace('<footer',fs.readFileSync(path.join(root,'components/newsletter.html'),'utf8')+'<footer');
 s=s.replace(/<header\b[^>]*>[\s\S]*?<\/header>/,header).replace(/<footer\b[^>]*>[\s\S]*?<\/footer>/,footer);
 s=s.replace(/<script src="\/public-brands.js[^>]*><\/script>/g,'').replace(/<link rel="stylesheet" href="\/site-consistency.css[^>]*>/g,'');
 s=s.replace(/<link rel="stylesheet" href="\/worknic-review.css[^>]*>/g,'');
 s=s.replace('</head>','<script src="/public-brands.js?v=20261128"></script><link rel="stylesheet" href="/site-consistency.css?v=20261128"><link rel="stylesheet" href="/worknic-review.css?v=1"></head>');
 if(!s.includes('/site-shell.js'))s=s.replace('</body>','<script src="/site-shell.js?v=20261128" defer></script></body>');
 s=s.replace(/(\/catalog.js|\/products\/guide.js|\/assortment\/app.js|\/site-shell.js|\/home-brands-v3.js)(?:\?[^"']*)?/g,'$1?v=20261128');
 s=s.replaceAll('워크닉이 고른 도구','도구와 작업용품');
 fs.writeFileSync(file,s);count++;
 }} }
visit(root);console.log(`Synchronized ${count} public pages.`);
