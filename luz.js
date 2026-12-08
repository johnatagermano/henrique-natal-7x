const poster=document.querySelector('.poster');
const mouse=matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)');
let frame=0,x=0,y=0;
poster.addEventListener('pointermove',event=>{
  if(!mouse.matches||event.pointerType!=='mouse')return;
  x=event.clientX;y=event.clientY;
  if(!frame)frame=requestAnimationFrame(()=>{
    frame=0;
    const rect=poster.getBoundingClientRect();
    poster.style.setProperty('--mx',(x-rect.left)+'px');
    poster.style.setProperty('--my',(y-rect.top)+'px');
    poster.classList.add('lit');
  });
},{passive:true});
poster.addEventListener('pointerleave',()=>{cancelAnimationFrame(frame);frame=0;poster.classList.remove('lit')});
