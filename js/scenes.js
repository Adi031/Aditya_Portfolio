/* live scenes (canvas) */
(function(){
  const cv=document.createElement("canvas");cv.id="fx";cv.setAttribute("aria-hidden","true");document.body.prepend(cv);
  const x=cv.getContext("2d"),root=document.documentElement,rm=matchMedia("(prefers-reduced-motion: reduce)").matches;
  let W,H,D,mode="off",raf=0,C={},P=[],B=[],mx=.5,my=.4,px=.5,py=.4,last=0,moved=0;
  const R=(a,b)=>a+Math.random()*(b-a);
  const hx=(h,a)=>{const n=parseInt(h.trim().slice(1),16);return `rgba(${n>>16&255},${n>>8&255},${n&255},${a})`};
  const cols=()=>{const s=getComputedStyle(root),g=v=>s.getPropertyValue(v).trim()||"#888888";C={a:g("--amber"),w:g("--warm"),o:g("--obsidian"),b:g("--blob2")};};
  const init=()=>{
    P=[];B=[];
    if(mode==="rain")for(let i=0;i<Math.round(W/D/9);i++)P.push({x:R(0,W),y:R(0,H),l:R(10,26)*D,v:R(500,900)*D,a:R(.05,.16)});
    if(mode==="dust")for(let i=0;i<34;i++)P.push({u:R(0,1),v:R(0,1),du:R(.004,.012),dv:R(-.01,.01),r:(i<6?R(3,6):R(.6,1.8))*D,p:R(0,6),n:i<6});
    if(mode==="city")for(let k=0;k<3;k++){const L=[];let cx=-20;while(cx<W+60){const w=R(40,100+k*30)*D,h=R(.12,.3+k*.1)*H,win=[];if(k>0)for(let wx=cx+8*D;wx<cx+w-10*D;wx+=14*D)for(let wy=H-h+12*D;wy<H-10*D;wy+=18*D)if(Math.random()<.16)win.push([wx,wy,Math.random()]);L.push({x:cx,w,h,win});cx+=w+R(0,12)*D;}B.push(L);}
  };
  const draw=t=>{
    x.clearRect(0,0,W,H);
    const dt=Math.min((t-last)/1000,.05);
    if(mode==="rain"){x.lineWidth=D;x.lineCap="round";for(const d of P){d.y+=d.v*dt;d.x-=d.v*dt*.15;if(d.y>H){d.y=-30;d.x=R(0,W*1.1);}x.strokeStyle=hx(C.w,d.a);x.beginPath();x.moveTo(d.x,d.y);x.lineTo(d.x+d.l*.15,d.y-d.l);x.stroke();}}
    else if(mode==="dust"){const f=.85+.15*Math.sin(t/900),g=x.createLinearGradient(W*.85,0,W*.35,H);g.addColorStop(0,hx(C.a,.26*f));g.addColorStop(1,hx(C.a,0));x.fillStyle=g;x.beginPath();x.moveTo(W*.72,-10);x.lineTo(W*.98,-10);x.lineTo(W*.55,H);x.lineTo(W*.05,H);x.closePath();x.fill();
      x.fillStyle=hx(C.a,.07*f);x.beginPath();x.moveTo(W*.8,-10);x.lineTo(W*.92,-10);x.lineTo(W*.42,H);x.lineTo(W*.22,H);x.closePath();x.fill();
      for(const d of P){d.u+=d.du*dt;d.v+=d.dv*dt;if(d.u>1){d.u=0;d.v=R(0,1);}d.v=Math.min(1,Math.max(0,d.v));const L=W*(.72-.67*d.u),Rr=W*(.98-.43*d.u),qx=L+(Rr-L)*d.v,qy=H*d.u,a=(.15+.5*Math.abs(Math.sin(t/1700+d.p)))*(1-.55*d.u);
        if(d.n){const g2=x.createRadialGradient(qx,qy,0,qx,qy,d.r*2);g2.addColorStop(0,hx(C.w,a*.35));g2.addColorStop(1,hx(C.w,0));x.fillStyle=g2;x.fillRect(qx-d.r*2,qy-d.r*2,d.r*4,d.r*4);}else{x.fillStyle=hx(C.w,a);x.beginPath();x.arc(qx,qy,d.r,0,6.283);x.fill();}}}
    else if(mode==="city"){B.forEach((L,k)=>{const off=-scrollY*(.02+k*.04)*D;x.fillStyle=[hx(C.b,.16),hx(C.b,.26),hx(C.o,.92)][k];L.forEach(b=>{x.fillRect(b.x,H-b.h+off,b.w,b.h+Math.abs(off)+4);b.win.forEach(w=>{x.fillStyle=hx(C.a,.6*(Math.sin(t/2500+w[2]*40)>.15?1:.1));x.fillRect(w[0],w[1]+off,3*D,5*D);});x.fillStyle=[hx(C.b,.16),hx(C.b,.26),hx(C.o,.92)][k];});});
      const g=x.createLinearGradient(0,H*.6,0,H);g.addColorStop(0,"rgba(0,0,0,0)");g.addColorStop(1,hx(C.w,.09));x.fillStyle=g;x.fillRect(0,H*.6,W,H*.4);}
    else if(mode==="flashlight"){if(!moved){mx=.5+.3*Math.sin(t/3000);my=.4+.2*Math.cos(t/2300);}px+=(mx-px)*.07;py+=(my-py)*.07;
      const cx=px*W,cy=py*H,r=Math.max(W,H)*.28,s=56*D;x.strokeStyle=hx(C.w,.5);x.lineWidth=D;x.beginPath();for(let i=0;i<W;i+=s){x.moveTo(i,0);x.lineTo(i,H);}for(let j=0;j<H;j+=s){x.moveTo(0,j);x.lineTo(W,j);}x.stroke();
      [.32,.2,.1].forEach(q=>{x.beginPath();x.arc(W*.5,H*.5,H*q,0,6.283);x.stroke();});
      x.globalCompositeOperation="destination-in";let g=x.createRadialGradient(cx,cy,0,cx,cy,r);g.addColorStop(0,"rgba(0,0,0,1)");g.addColorStop(1,"rgba(0,0,0,0)");x.fillStyle=g;x.fillRect(0,0,W,H);
      x.globalCompositeOperation="source-over";g=x.createRadialGradient(cx,cy,0,cx,cy,r*1.2);g.addColorStop(0,hx(C.a,.14));g.addColorStop(1,hx(C.a,0));x.fillStyle=g;x.fillRect(0,0,W,H);}
    else if(mode==="corridor"){const vx=W*.5,vy=H*.42,N=14,ph=(t/9000)%1;x.lineWidth=D;
      for(let k=0;k<N;k++){const s=Math.pow((k+ph)/N,2.4),w=s*W*.95,h=s*H*.95;x.strokeStyle=hx(C.w,.03+.2*s);x.strokeRect(vx-w/2,vy-h/2,w,h);}
      x.strokeStyle=hx(C.w,.07);x.beginPath();[[0,0],[W,0],[0,H],[W,H]].forEach(([a,b])=>{x.moveTo(vx,vy);x.lineTo(a,b);});x.stroke();
      const g=x.createRadialGradient(vx,vy,0,vx,vy,H*.35);g.addColorStop(0,hx(C.a,.22));g.addColorStop(1,hx(C.a,0));x.fillStyle=g;x.fillRect(0,0,W,H);}
  };
  const loop=t=>{draw(t);last=t;raf=requestAnimationFrame(loop);};
  const run=()=>{cancelAnimationFrame(raf);raf=0;x.clearRect(0,0,W,H);if(mode==="off")return;if(rm||document.hidden){draw(performance.now());return;}last=performance.now();raf=requestAnimationFrame(loop);};
  const rs=()=>{D=Math.min(devicePixelRatio||1,1.5);W=cv.width=Math.round(innerWidth*D);H=cv.height=Math.round(innerHeight*D);init();run();};
  addEventListener("resize",rs);
  addEventListener("pointermove",e=>{moved=1;mx=e.clientX/innerWidth;my=e.clientY/innerHeight;},{passive:true});
  document.addEventListener("visibilitychange",run);
  rs();
  window.__fx={set(m){mode=m;cols();init();run();}};
})();

/* cinematic live scenes: original, film-inspired atmospheres */
(function(){
  const cv=document.createElement("canvas");cv.id="fx2";cv.setAttribute("aria-hidden","true");cv.style.cssText="position:fixed;inset:0;width:100%;height:100%;z-index:-1;pointer-events:none";document.body.prepend(cv);
  const x=cv.getContext("2d"),root=document.documentElement,rm=matchMedia("(prefers-reduced-motion: reduce)").matches,TAU=Math.PI*2;
  const NEW=["lighthouse","fold","loops","gotham","schematic","windowlight","lamp","filmreel"];
  let W,H,D,mode="off",raf=0,C={},S={},last=0;
  const R=(a,b)=>a+Math.random()*(b-a);
  const hx=(h,a)=>{const n=parseInt(h.trim().slice(1),16);return `rgba(${n>>16&255},${n>>8&255},${n&255},${a})`};
  const cols=()=>{const s=getComputedStyle(root),g=v=>s.getPropertyValue(v).trim()||"#888888";C={a:g("--amber"),w:g("--warm"),o:g("--obsidian"),b:g("--blob2")};};
  const sky=(n,mh,lim)=>{const A=[];for(let k=0;k<n;k++){const L=[];let cx=-20;while(cx<(lim||W)+60){const w=R(40,100+k*30)*D,h=R(.1,mh+k*.08)*H,win=[];for(let wx=8*D;wx<w-10*D;wx+=14*D)for(let wy=12*D;wy<h-10*D;wy+=18*D)if(Math.random()<.12)win.push([wx,wy,Math.random()]);L.push({x:cx,w,h,win});cx+=w+R(0,12)*D;}A.push(L);}return A;};
  const drawSky=(A,t,al)=>A.forEach((L,k)=>L.forEach(b=>{x.fillStyle=[hx(C.b,.16*al),hx(C.b,.26*al),hx(C.o,.92*al)][k];x.fillRect(b.x,H-b.h,b.w,b.h+4);if(k>0)b.win.forEach(w=>{x.fillStyle=hx(C.a,.6*al*(Math.sin(t/2500+w[2]*40)>.15?1:.1));x.fillRect(b.x+w[0],H-b.h+w[1],3*D,5*D);});}));
  const rain=(dt,n)=>{for(const d of S.rain){d.y+=d.v*dt;d.x-=d.v*dt*.12;if(d.y>H){d.y=-30;d.x=R(0,W*1.1);}x.strokeStyle=hx(C.w,d.a);x.beginPath();x.moveTo(d.x,d.y);x.lineTo(d.x+d.l*.12,d.y-d.l);x.stroke();}};
  const init=()=>{S={};if(mode==="gotham"){S.sky=sky(3,.24,W*.34);S.rain=Array.from({length:Math.round(W/D/12)},()=>({x:R(0,W),y:R(0,H),l:R(10,24)*D,v:R(500,850)*D,a:R(.04,.12)}));}if(mode==="fold")S.sky=sky(3,.4);};
  const glow=(cx,cy,r,a)=>{const g=x.createRadialGradient(cx,cy,0,cx,cy,r);g.addColorStop(0,hx(C.a,a));g.addColorStop(1,hx(C.a,0));x.fillStyle=g;x.fillRect(cx-r,cy-r,r*2,r*2);};
  const draw=t=>{
    x.clearRect(0,0,W,H);const T=t/1000,dt=Math.min((t-last)/1000,.05);x.lineCap="round";x.lineWidth=D;
    if(mode==="lighthouse"){/* Shutter Island: fog and a sweeping lighthouse beam */
      const ox=W*.1,oy=H*.74,a=-.15+Math.sin(T*.5)*.35,L=W*1.5;
      for(let i=0;i<4;i++){const px=(((T/(30+i*8))+i*.27)%1)*W*1.6-W*.3,py=H*(.55+i*.1);x.save();x.translate(px,py);x.scale(1,.22);const g=x.createRadialGradient(0,0,0,0,0,W*.5);g.addColorStop(0,hx(C.w,.08));g.addColorStop(1,hx(C.w,0));x.fillStyle=g;x.fillRect(-W,-W,W*2,W*2);x.restore();}
      const g=x.createLinearGradient(ox,oy,ox+Math.cos(a)*L,oy+Math.sin(a)*L);g.addColorStop(0,hx(C.a,.34));g.addColorStop(1,hx(C.a,0));x.fillStyle=g;x.beginPath();x.moveTo(ox,oy);x.lineTo(ox+Math.cos(a-.07)*L,oy+Math.sin(a-.07)*L);x.lineTo(ox+Math.cos(a+.07)*L,oy+Math.sin(a+.07)*L);x.closePath();x.fill();
      glow(ox,oy,80*D,.6);x.fillStyle=hx(C.o,.95);x.fillRect(ox-9*D,oy,18*D,H-oy);x.beginPath();x.moveTo(0,H);x.lineTo(0,oy+40*D);x.quadraticCurveTo(W*.12,oy+10*D,W*.26,oy+60*D);x.lineTo(W*.34,H);x.fill();}
    else if(mode==="fold"){/* Inception: a city that folds over itself */
      x.save();x.translate(W/2,H/2);x.rotate(Math.sin(T/7)*.05);x.scale(1.15,1.15);x.translate(-W/2,-H/2);drawSky(S.sky,t,1);x.translate(0,H);x.scale(1,-1);drawSky(S.sky,t,.7);x.restore();
      const g=x.createLinearGradient(0,H*.4,0,H*.6);g.addColorStop(0,hx(C.a,0));g.addColorStop(.5,hx(C.a,.14));g.addColorStop(1,hx(C.a,0));x.fillStyle=g;x.fillRect(0,H*.4,W,H*.2);}
    else if(mode==="loops"){/* Dark: time rippling outward in loops */
      const cx=W*.5,cy=H*.45;
      for(let i=0;i<4;i++){const ph=((T/6)+i/4)%1,r=ph*Math.max(W,H)*.75;x.strokeStyle=hx(C.a,.35*(1-ph));x.lineWidth=D*1.2;x.beginPath();x.arc(cx,cy,r,0,TAU);x.stroke();
        x.save();x.translate(cx,cy);x.rotate((i%2?-1:1)*T*.05*(i+1));x.setLineDash([2*D,10*D]);x.strokeStyle=hx(C.w,.2*(1-ph));x.beginPath();x.arc(0,0,r*.92,0,TAU);x.stroke();x.restore();}
      x.setLineDash([]);x.strokeStyle=hx(C.a,.5);x.beginPath();x.arc(cx,cy,14*D,0,TAU);x.stroke();glow(cx,cy,120*D,.2);}
    else if(mode==="gotham"){/* Batman: night city, searchlight and rain */
      const ox=W*.2,oy=H,a=-1.57+Math.sin(T*.35)*.45,L=H*1.15,tx=ox+Math.cos(a)*L,ty=oy+Math.sin(a)*L,g=x.createLinearGradient(ox,oy,tx,ty);
      g.addColorStop(0,hx(C.w,0));g.addColorStop(.5,hx(C.w,.1));g.addColorStop(1,hx(C.w,.14));x.fillStyle=g;x.beginPath();x.moveTo(ox-14*D,oy);x.lineTo(ox+14*D,oy);x.lineTo(tx+90*D,ty);x.lineTo(tx-90*D,ty);x.closePath();x.fill();
      const g2=x.createRadialGradient(tx,ty,0,tx,ty,170*D);g2.addColorStop(0,hx(C.w,.18));g2.addColorStop(1,hx(C.w,0));x.fillStyle=g2;x.fillRect(tx-170*D,ty-170*D,340*D,340*D);drawSky(S.sky,t,1);rain(dt);}
    else if(mode==="schematic"){/* Iron Man: workshop blueprint, gears drawing themselves */
      const cx=W*.7,cy=H*.5,R1=Math.min(W,H)*.2,R2=R1*.55,sp=T*.12;
      const gear=(gx,gy,r,n,ph)=>{x.beginPath();for(let i=0;i<n*4;i++){const a=ph+i*TAU/(n*4),rr=r+((i%4<2)?10*D:0),px=gx+Math.cos(a)*rr,py=gy+Math.sin(a)*rr;i?x.lineTo(px,py):x.moveTo(px,py);}x.closePath();x.strokeStyle=hx(C.a,.45);x.stroke();};
      gear(cx,cy,R1,18,sp);const d=R1+R2+8*D;gear(cx+Math.cos(-.5)*d,cy+Math.sin(-.5)*d,R2,10,-sp*1.8+.2);
      x.strokeStyle=hx(C.w,.2);[R1*.6,R1*1.35].forEach((r,i)=>{x.setLineDash([r*(.4+.6*(.5+.5*Math.sin(T/3+i))),r*8]);x.beginPath();x.arc(cx,cy,r,0,TAU);x.stroke();});x.setLineDash([]);
      x.beginPath();x.moveTo(cx-R1*1.7,cy);x.lineTo(cx+R1*1.7,cy);x.moveTo(cx,cy-R1*1.7);x.lineTo(cx,cy+R1*1.7);x.stroke();
      x.beginPath();for(let i=-8;i<=8;i++){const k=i*R1*.2;x.moveTo(cx+k,cy-5*D);x.lineTo(cx+k,cy+5*D);x.moveTo(cx-5*D,cy+k);x.lineTo(cx+5*D,cy+k);}x.stroke();glow(cx,cy,R1*1.3,.07);}
    else if(mode==="windowlight"){/* Shawshank: sunlight through a barred window */
      const ox=W*.5+Math.sin(T/40)*W*.06,f=.9+.1*Math.sin(T/3);
      for(let i=0;i<2;i++)for(let j=0;j<3;j++){const px=ox-W*.28+i*W*.28,py=H*.12+j*H*.3,w=W*.22,h=H*.24,sk=.45,g=x.createLinearGradient(px,py,px+h*sk,py+h);g.addColorStop(0,hx(C.a,.2*f));g.addColorStop(1,hx(C.a,.04*f));x.fillStyle=g;x.beginPath();x.moveTo(px,py);x.lineTo(px+w,py);x.lineTo(px+w+h*sk,py+h);x.lineTo(px+h*sk,py+h);x.closePath();x.fill();}}
    else if(mode==="lamp"){/* Se7en: a bare bulb swinging in a dark room */
      const pv=W*.55,a=Math.sin(T*.8)*.2,L=H*.32,lx=pv+Math.sin(a)*L,ly=Math.cos(a)*L,fl=Math.random()<.015?.45:1;
      x.strokeStyle=hx(C.w,.3);x.beginPath();x.moveTo(pv,0);x.lineTo(lx,ly-14*D);x.stroke();
      const g=x.createLinearGradient(lx,ly,lx,H);g.addColorStop(0,hx(C.a,.3*fl));g.addColorStop(1,hx(C.a,0));x.fillStyle=g;x.beginPath();x.moveTo(lx-16*D,ly);x.lineTo(lx+16*D,ly);x.lineTo(lx+W*.22,H);x.lineTo(lx-W*.22,H);x.closePath();x.fill();
      x.fillStyle=hx(C.o,.95);x.beginPath();x.moveTo(lx-18*D,ly);x.lineTo(lx+18*D,ly);x.lineTo(lx+9*D,ly-16*D);x.lineTo(lx-9*D,ly-16*D);x.closePath();x.fill();glow(lx,ly,90*D,.5*fl);}
    else if(mode==="filmreel"){/* Fight Club: flicker, scratches and reel-change marks */
      x.fillStyle=hx(C.w,.02*Math.random());x.fillRect(0,0,W,H);
      if(!S.sc||Math.random()<.04)S.sc=[0,1,2].map(()=>({x:R(0,W),a:R(.05,.2),w:D*R(.5,1.5)}));
      S.sc.forEach(s=>{x.fillStyle=hx(C.w,s.a);x.fillRect(s.x,0,s.w,H);});
      const m=T%9;if(m<.25){x.strokeStyle=hx(C.w,.5);x.lineWidth=D*2;x.beginPath();x.arc(W-60*D,60*D,18*D,0,TAU);x.stroke();}
      if(T%13<.12){x.fillStyle=hx(C.w,.06);[.2,.55,.8].forEach(q=>x.fillRect(0,H*q,W,H*.02));}}
  };
  const loop=t=>{draw(t);last=t;raf=requestAnimationFrame(loop);};
  const run=()=>{cancelAnimationFrame(raf);raf=0;x.clearRect(0,0,W,H);if(mode==="off")return;if(rm||document.hidden){draw(performance.now());return;}last=performance.now();raf=requestAnimationFrame(loop);};
  const rs=()=>{D=Math.min(devicePixelRatio||1,1.5);W=cv.width=Math.round(innerWidth*D);H=cv.height=Math.round(innerHeight*D);init();run();};
  addEventListener("resize",rs);document.addEventListener("visibilitychange",run);rs();
  window.__fx2={set(m){mode=NEW.includes(m)?m:"off";cols();init();run();}};
})();
