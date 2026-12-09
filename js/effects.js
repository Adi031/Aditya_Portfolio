/* page-wide dial: fades in after the hero, swings across the page as you scroll */
(function(){
  const c=document.getElementById("clock"),hero=document.querySelector(".hero"),rm=matchMedia("(prefers-reduced-motion: reduce)").matches;
  if(!c)return;let mx=0,my=0,tx=0,ty=0;
  addEventListener("pointermove",e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5;},{passive:true});
  const frame=t=>{
    const h=document.documentElement.scrollHeight-innerHeight,p=h>0?scrollY/h:0,hh=hero.offsetHeight;
    const f=Math.min(1,Math.max(0,(scrollY-hh*.35)/(hh*.5)));
    tx+=(mx-tx)*.05;ty+=(my-ty)*.05;
    const x=tx*-30,y=ty*-20,r=p*300+(rm?0:t/1000*2);
    c.style.opacity=f.toFixed(3);
    c.style.transform=`translate3d(${x}px,${y}px,0) rotate(${r}deg)`;
    if(!rm)requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);if(rm)addEventListener("scroll",()=>frame(0),{passive:true});
})();

/* glass gloss: a soft highlight follows the pointer across glass surfaces */
document.addEventListener("pointermove",e=>{const t=e.target.closest&&e.target.closest("nav,.panel,.groups>div,.cbox,.card");if(t){const r=t.getBoundingClientRect();t.style.setProperty("--mx",(e.clientX-r.left)+"px");t.style.setProperty("--my",(e.clientY-r.top)+"px");}},{passive:true});
