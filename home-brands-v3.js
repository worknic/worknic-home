const list=window.WORKNIC_PUBLIC_BRANDS.filter(b=>b.published===true).map(b=>({name:b.english||b.name,href:'/brands/'+encodeURIComponent(b.id)+'/',src:b.logo}));const track=document.querySelector('#brands'),rail=document.querySelector('.brand-window');
for(let i=0;i<3;i++){const set=document.createElement('div');set.className='brand-set';if(i!==1)set.setAttribute('aria-hidden','true');for(const {href,src,name}of list){const a=document.createElement('a');a.href=href;a.innerHTML=`<img draggable="false" src="${src}" alt="${name}">`;if(i!==1)a.tabIndex=-1;set.append(a)}track.append(set)}
// Subpixel transform animation avoids scrollLeft integer rounding on some browsers.
const motion=matchMedia('(prefers-reduced-motion:reduce)');
const speed=26; // px/second, up from 18 without making the brand names hard to read.
let paused=motion.matches,hover=false,focus=false,drag=null,cycle=0,last=0,restUntil=0,suppress=false,pos=0;
function render(){track.style.transform=`translate3d(${rail.scrollLeft-pos}px,0,0)`}
function normalize(){if(!cycle)return;while(pos<cycle)pos+=cycle;while(pos>=cycle*2)pos-=cycle}
function syncScroll(){pos=rail.scrollLeft;normalize();if(Math.abs(rail.scrollLeft-pos)>1)rail.scrollLeft=pos;pos=rail.scrollLeft;render()}
function flush(){normalize();rail.scrollLeft=pos;pos=rail.scrollLeft;render()}
function measure(){const previous=cycle;const phase=previous?((pos%previous)+previous)%previous/previous:0;cycle=track.firstElementChild.getBoundingClientRect().width;if(cycle){pos=cycle*(1+phase);flush()}}
function rest(){restUntil=performance.now()+3500}
function tick(now){const elapsed=last?Math.min(now-last,40):0;last=now;
 if(!drag&&cycle){if(!paused&&!hover&&!focus&&!document.hidden&&now>restUntil){pos+=elapsed*speed/1000;normalize();render()}else if(now<=restUntil){syncScroll()}}
 requestAnimationFrame(tick)}
rail.addEventListener('mouseenter',()=>{flush();hover=true});rail.addEventListener('mouseleave',()=>{hover=false;last=0});
rail.addEventListener('focusin',()=>{flush();focus=true});rail.addEventListener('focusout',()=>{focus=false;last=0});
rail.addEventListener('pointerdown',e=>{if(e.button!==0)return;flush();rest();if(e.pointerType==='mouse'){drag={id:e.pointerId,x:e.clientX,left:rail.scrollLeft,moved:false};rail.classList.add('dragging')}});
rail.addEventListener('pointermove',e=>{if(!drag||drag.id!==e.pointerId)return;const dx=e.clientX-drag.x;if(Math.abs(dx)>5&&!drag.moved){drag.moved=true;rail.setPointerCapture(e.pointerId)}if(drag.moved){e.preventDefault();rail.scrollLeft=drag.left-dx;pos=rail.scrollLeft;render()}});
function end(e){if(!drag||drag.id!==e.pointerId)return;suppress=drag.moved;drag=null;rail.classList.remove('dragging');syncScroll();rest();setTimeout(()=>suppress=false,0)}
rail.addEventListener('pointerup',end);rail.addEventListener('pointercancel',end);window.addEventListener('pointerup',end);
rail.addEventListener('click',e=>{if(suppress){e.preventDefault();e.stopPropagation()}},true);rail.addEventListener('dragstart',e=>e.preventDefault());
rail.addEventListener('touchstart',()=>{flush();rest()},{passive:true});rail.addEventListener('touchmove',rest,{passive:true});rail.addEventListener('touchend',rest,{passive:true});
rail.addEventListener('wheel',()=>{flush();rest()},{passive:true});
rail.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();flush();rail.scrollLeft+=e.key==='ArrowLeft'?-160:160;syncScroll();rest()}});
document.addEventListener('visibilitychange',()=>{last=0});
const toggle=document.querySelector('#motion');
function paintToggle(){const label=paused?'브랜드 자동 이동 재생':'브랜드 자동 이동 멈추기';toggle.innerHTML=paused?'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m8 5 11 7-11 7Z"/></svg>':'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14M16 5v14"/></svg>';toggle.setAttribute('aria-label',label);toggle.title=label;toggle.setAttribute('aria-controls','brands');toggle.setAttribute('aria-pressed',String(paused))}
toggle.onclick=()=>{flush();paused=!paused;paintToggle();last=0};
motion.addEventListener('change',e=>{flush();paused=e.matches;paintToggle();last=0});
new ResizeObserver(measure).observe(rail);measure();paintToggle();requestAnimationFrame(tick);
