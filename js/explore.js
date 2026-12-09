/* theme and background explorer (remove this block once you've chosen) */
(function(){
  const T=[["noir","Noir"],["midnight","Midnight"],["forest","Forest"],["oxblood","Oxblood"],["dusk","Dusk"],["teal","Teal"],["mono","Mono"],["copper","Copper"]],B=[["glow","Glow"],["aurora","Aurora"],["grid","Grid"],["spotlight","Spotlight"],["concrete","Concrete"],["blinds","Blinds"],["streak","Streak"],["fog","Fog"],["topo","Topography"],["mesh","Mesh"]],F=[["combo","Hero city → beam"],["off","None"],["rain","Rain"],["dust","Projector beam"],["city","City at night"],["flashlight","Flashlight"],["corridor","Corridor"],["lighthouse","Lighthouse fog"],["fold","Folding city"],["loops","Time loops"],["gotham","Searchlight city"],["schematic","Schematic"],["windowlight","Window light"],["lamp","Swinging lamp"],["filmreel","Film reel"]],D2=[["full","Clock + glass"],["clock","Clock only"],["none","Off"]];
  const root=document.documentElement;let st={theme:"noir",bg:"glow",fx:"combo",depth:"full"};
  if(location.hash==="#explore"){root.classList.add("explore");try{Object.assign(st,JSON.parse(localStorage.getItem("looks")||"{}"));}catch(e){}}
  const fxEl=document.getElementById("fx"),fx2El=document.getElementById("fx2"),heroEl=document.querySelector(".hero");
  let cityOn=null,beamOn=null;
  const blend=()=>{if(st.fx!=="combo")return;const hh=heroEl.offsetHeight,f=Math.min(1,Math.max(0,(scrollY-hh*.25)/(hh*.55))),wc=f<.98,wb=f>=.02;
    if(wc!==cityOn){cityOn=wc;window.__fx2.set(wc?"gotham":"off");}
    if(wb!==beamOn){beamOn=wb;window.__fx.set(wb?"dust":"off");}
    fx2El.style.opacity=1-f;fxEl.style.opacity=f;};
  addEventListener("scroll",blend,{passive:true});
  const apply=()=>{root.dataset.theme=st.theme;root.dataset.depth=st.depth;root.dataset.bg=st.bg;if(st.fx==="combo"){cityOn=beamOn=null;blend();}else{fxEl.style.opacity=fx2El.style.opacity="";window.__fx&&window.__fx.set(st.fx);window.__fx2&&window.__fx2.set(st.fx);}document.querySelectorAll(".chip").forEach(c=>c.setAttribute("aria-pressed",String(st[c.dataset.k]===c.dataset.v)));try{localStorage.setItem("looks",JSON.stringify(st));}catch(e){}};
  const row=(title,k,list)=>`<h4>${title}</h4><div class="chips">${list.map(([v,l])=>`<button class="chip" data-k="${k}" data-v="${v}" aria-pressed="false">${l}</button>`).join("")}</div>`;
  const d=document.createElement("div");d.className="dock";
  d.innerHTML=`<button class="dock-btn" id="dockbtn" aria-expanded="false" aria-controls="dockpanel">Explore looks</button><div class="dock-panel" id="dockpanel" hidden>${row("Colour theme","theme",T)}${row("Background","bg",B)}${row("Live scene","fx",F)}</div>`;
  document.body.append(d);
  const btn=d.querySelector("#dockbtn"),pn=d.querySelector("#dockpanel");
  btn.onclick=()=>{pn.hidden=!pn.hidden;btn.setAttribute("aria-expanded",String(!pn.hidden));};
  d.addEventListener("click",e=>{const c=e.target.closest(".chip");if(c){st[c.dataset.k]=c.dataset.v;apply();}});
  addEventListener("keydown",e=>{if(e.key==="Escape"&&!pn.hidden){pn.hidden=true;btn.setAttribute("aria-expanded","false");}});
  apply();
})();
