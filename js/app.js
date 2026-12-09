/* Navigation, content rendering, reveal-on-scroll and hero parallax */
/* Fill in text from content.js */
document.querySelectorAll("[data-bind]").forEach(n=>{n.textContent=DATA.profile[n.dataset.bind];});
document.title=`${DATA.profile.name} – ${DATA.profile.role}`;
/* aboutNote is optional: the soft closing line only appears when you write one */
$("about-text").innerHTML=DATA.profile.about.map(t=>`<p>${esc(t)}</p>`).join("")+(DATA.profile.aboutNote?`<p class="muted">${esc(DATA.profile.aboutNote)}</p>`:"");

const SECS=[["Home","home"],["About","about"],["Technical arsenal","arsenal"],["Projects","projects"],["Contact","contact"]];
SECS.slice(1).forEach(([l,id]) => $("navlinks").append(el("li","",`<a href="#${id}">${l}</a>`)));
SECS.forEach(([l,id],i) => {const a=el("a","",`<span>${l}</span>`);a.href="#"+id;a.setAttribute("aria-label",l);$("rail").append(a);});
const burger=$("burger"),menu=$("navlinks");
const closeMenu=()=>{menu.classList.remove("open");burger.setAttribute("aria-expanded","false");document.body.style.overflow="";};
burger.onclick=()=>{const o=menu.classList.toggle("open");burger.setAttribute("aria-expanded",String(o));document.body.style.overflow=o?"hidden":"";};
menu.addEventListener("click",e=>{if(e.target.tagName==="A")closeMenu();});
addEventListener("keydown",e=>{if(e.key==="Escape")closeMenu();});
const mark=id=>document.querySelectorAll("#navlinks a,#rail a").forEach(a=>a.classList.toggle("on",a.getAttribute("href")==="#"+id));
const spy=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)mark(e.target.id);}),{rootMargin:"-45% 0px -50% 0px"});
SECS.forEach(([,id])=>spy.observe($(id)));
const bar=$("progress");
addEventListener("scroll",()=>{const h=document.documentElement.scrollHeight-innerHeight;bar.style.transform=`scaleX(${h>0?scrollY/h:0})`;document.querySelector("nav").classList.toggle("s",scrollY>40);},{passive:true});

DATA.skills.forEach(g => {
  const d = el("div","",`<h3>${esc(g.group)}</h3>`), ul = el("div","tiles");
  g.items.forEach(([n,strong]) => {const b=techBadge(n);ul.append(el("div","tile"+(strong?"":" learn"),`<span class="tb" style="background:${b[0]};color:${b[1]}">${b[2]}</span><small>${esc(n)}</small>`));});
  d.append(ul); $("skills").append(d);
});

DATA.projects.forEach(p => {
  const c = el("article","card");
  c.innerHTML = `<div class="pv">${p.image?`<img src="${esc(p.image)}" alt="${esc(p.title)} screenshot">`:`<div class="win"><i></i><i></i><i></i></div><div class="sk"><s></s><s style="width:82%"></s><s style="width:56%"></s><s style="width:68%"></s></div>`}${p.image&&!p.status?"":`<span class="st">${esc(p.status||"Placeholder")}</span>`}</div><div class="pb"><h3>${esc(p.title)}</h3><p>${esc(p.desc)}</p><ul class="hl">${(p.points||[]).map(x=>`<li>${esc(x)}</li>`).join("")}</ul>
    <div class="links">${p.github?`<a href="${esc(p.github)}" target="_blank" rel="noopener noreferrer">${ICONS.gh} Code</a>`:""}${p.demo?`<a href="${esc(p.demo)}" target="_blank" rel="noopener noreferrer">Live demo</a>`:""}</div></div>`;
  $("projectgrid").append(c);
});

/* Fit the description to the space left in each fixed-height card */
const projectDescriptions = document.querySelectorAll("#projectgrid .pb>p");
const setDescriptionLines = p => {
  const lineHeight = parseFloat(getComputedStyle(p).lineHeight);
  const lines = Math.floor(p.clientHeight / lineHeight);
  if (Number.isFinite(lines) && lines > 0) p.style.setProperty("--description-lines", lines);
};
if ("ResizeObserver" in window) {
  const descriptionObserver = new ResizeObserver(entries => entries.forEach(e => setDescriptionLines(e.target)));
  projectDescriptions.forEach(p => descriptionObserver.observe(p));
} else {
  const updateDescriptions = () => projectDescriptions.forEach(setDescriptionLines);
  addEventListener("resize", updateDescriptions, {passive:true});
  updateDescriptions();
}

/* Contact: web links open in a new tab; the mailto and resume links behave as before */
DATA.contact.forEach(c => {
  const a = el("a","crow",`<small>${esc(c.label)}</small><span>${esc(c.value)}</span><span class="arr" aria-hidden="true">↗</span>`);
  a.href = c.href;
  const s = el("a","soc",ICONS[c.icon]);
  s.href = c.href;
  s.setAttribute("aria-label", c.label);
  if (/^https?:/.test(c.href)) [a, s].forEach(x => { x.target = "_blank"; x.rel = "noopener noreferrer"; });
  $("cbox").append(a);
  $("socials").append(s);
});

$("yr").textContent = new Date().getFullYear();

/* reveals */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("on"); io.unobserve(e.target); } }), { threshold: .15 });
document.querySelectorAll(".rv").forEach(n => io.observe(n));

/* hero parallax (hero only, skipped for reduced motion) */
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const layers = [...document.querySelectorAll(".hero .layer")];
  let tick = false;
  addEventListener("scroll", () => {
    if (tick) return; tick = true;
    requestAnimationFrame(() => {
      const y = Math.min(scrollY, innerHeight * 1.2);
      layers.forEach(l => l.style.transform = `translate3d(0,${y * l.dataset.speed}px,0)`);
      tick = false;
    });
  }, { passive: true });
}