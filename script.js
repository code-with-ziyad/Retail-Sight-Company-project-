/* ==========================================================
   RetailSight Solutions - Script
   1) CONTENT: edit the data objects below to change copy.
   2) BEHAVIOR: nav, reveal animations, dashboard, form validation.
   No backend: the form only validates and shows a confirmation.
   ========================================================== */

/* ---------- 1) EDITABLE CONTENT ---------- */
/* Group 1: CCTV Surveillance Quality Assurance */
const CCTV_SERVICES = [
  {i:"video",   t:"Recorded CCTV Footage Review",     d:"Review of client-authorized recorded footage against your procedures, with timestamped findings. Not live monitoring."},
  {i:"users",   t:"Customer Activity Tracking",       d:"Structured logging of customer traffic and service activity from recorded footage to show how stores operate."},
  {i:"receipt", t:"Transaction & Invoice Verification",d:"Comparison of recorded activity with transaction and invoice records to surface mismatches for your review."},
  {i:"chart",   t:"Daily & Monthly Reporting",        d:"Clear, consistent reports delivered on a schedule you set, from daily summaries to monthly overviews."},
  {i:"check",   t:"Retail Quality Assurance",         d:"Checks of store procedures and service standards, with documented observations and suggested follow-ups."}
];
/* Group 2: Accounts, Data Entry & Finance (EDIT: adjust to what you actually offer) */
const FINANCE_SERVICES = [
  {i:"db",    t:"Data Entry & Records Management", d:"Accurate entry and organization of sales, inventory, and store records into the formats and systems you use."},
  {i:"file",  t:"Invoice & Expense Processing",    d:"Sorting, entering, and tracking vendor invoices and expense records so your books stay current."},
  {i:"scale", t:"Reconciliation & Finance Reporting Support", d:"Matching records across sources and preparing clear summaries for you or your accountant to review."}
];
const STEPS = [
  {t:"Consultation",    d:"We learn your stores, policies, and what you need visibility into."},
  {t:"Scope & access",  d:"We agree on scope and how you securely share authorized footage and records."},
  {t:"Review",          d:"Our team reviews the recorded material against your agreed criteria."},
  {t:"Report & follow-up",d:"You receive documented findings and can discuss next steps with us."}
];
const INDUSTRIES = ["Wireless dealers","Mobile retail stores","Multi-location retailers","Electronics retail","Convenience & specialty retail","Other retail businesses"];
const WHY = [
  {t:"Structured and consistent",d:"The same criteria and report format across every location, so results are comparable."},
  {t:"Documented findings",      d:"Observations are recorded with timestamps and context, ready for your own review."},
  {t:"Scoped to your needs",     d:"Services are tailored to your stores and policies, not a one-size-fits-all package."},
  {t:"Clear boundaries",         d:"We work only from client-authorized recorded footage and agreed records."}
];
const SECURITY = [
  "Work is based only on footage and records you authorize us to review.",
  "No live monitoring: reviews are of recorded footage only.",
  "Access is limited to what is needed for the agreed scope.",
  "Confidentiality terms can be agreed before any material is shared.",
  "Security practices and data-handling details are available to discuss during consultation." // EDIT: add confirmed specifics only
];
/* DUMMY DATA for the sample dashboard. Not real results. */
const DASH = {
  kpis:[["1,240","Transactions reviewed"],["18","Items flagged"],["96.4%","Records matched"],["12","Reports issued"]],
  weeks:[["W1",290],["W2",310],["W3",325],["W4",315]],
  cats:[["Invoice mismatch",40],["Process deviation",30],["Missing documentation",20],["Other",10]]
};
const HERO_LOG = [
  ["Footage review completed: Sample Store A",""],
  ["Invoice check: 2 items need follow-up","warn"],
  ["Daily report prepared",""],
  ["Quality checklist logged",""]
];

/* ---------- 2) HELPERS ---------- */
const $ = id => document.getElementById(id);
const icon = n => `<svg class="ico"><use href="#i-${n}"/></svg>`;

/* ---------- RENDER CONTENT ---------- */
const svcCard = s=>`<article class="card reveal">${icon(s.i)}<h3>${s.t}</h3><p>${s.d}</p></article>`;
$("cctvGrid").innerHTML = CCTV_SERVICES.map(svcCard).join("");
$("financeGrid").innerHTML = FINANCE_SERVICES.map(svcCard).join("");
$("stepList").innerHTML = STEPS.map(s=>`<li class="reveal"><h3>${s.t}</h3><p>${s.d}</p></li>`).join("");
$("industryList").innerHTML = INDUSTRIES.map(x=>`<span>${x}</span>`).join("");
$("whyGrid").innerHTML = WHY.map(w=>`<article class="card reveal"><h3>${w.t}</h3><p>${w.d}</p></article>`).join("");
$("secList").innerHTML = SECURITY.map(t=>`<li class="reveal">${icon("lock")}<span>${t}</span></li>`).join("");
$("heroLog").innerHTML = HERO_LOG.map((l,n)=>`<li style="animation-delay:${.3+n*.35}s"><i class="${l[1]}"></i>${l[0]}</li>`).join("");
$("kpis").innerHTML = DASH.kpis.map(k=>`<div class="kpi"><b>${k[0]}</b><span>${k[1]}</span></div>`).join("");
const max = Math.max(...DASH.weeks.map(w=>w[1]));
$("bars").innerHTML = DASH.weeks.map(w=>`<div class="bar" data-h="${w[1]/max*100}"><span>${w[1]}</span></div>`).join("")
  + "";
$("bars").insertAdjacentHTML("afterend",`<div class="bar-lbl">${DASH.weeks.map(w=>`<span>${w[0]}</span>`).join("")}</div>`);
$("cats").innerHTML = DASH.cats.map(c=>`<div class="cat">${c[0]} (${c[1]}%)<div><i data-w="${c[1]*2}"></i></div></div>`).join("");
$("yr").textContent = new Date().getFullYear();

/* ---------- MOBILE NAV ---------- */
const burger = $("burger"), menu = $("menu");
function setMenu(open){ menu.classList.toggle("open",open); burger.setAttribute("aria-expanded",open); }
burger.addEventListener("click",()=>setMenu(!menu.classList.contains("open")));
menu.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>setMenu(false)));
document.addEventListener("keydown",e=>{ if(e.key==="Escape") setMenu(false); });

/* ---------- SCROLL REVEAL + DASHBOARD ANIMATION + ACTIVE LINK ---------- */
const io = new IntersectionObserver(es=>es.forEach(e=>{
  if(!e.isIntersecting) return;
  e.target.classList.add("show"); io.unobserve(e.target);
}),{threshold:.15});
document.querySelectorAll(".reveal").forEach(el=>io.observe(el));

const dashIO = new IntersectionObserver(es=>es.forEach(e=>{
  if(!e.isIntersecting) return;
  e.target.querySelectorAll(".bar").forEach(b=>b.style.height=b.dataset.h+"%");
  e.target.querySelectorAll(".cat i").forEach(b=>b.style.width=b.dataset.w+"%");
  dashIO.disconnect();
}),{threshold:.3});
dashIO.observe(document.querySelector(".dash"));

const links = [...menu.querySelectorAll("a:not(.btn)")];
const spy = new IntersectionObserver(es=>es.forEach(e=>{
  if(e.isIntersecting) links.forEach(l=>l.classList.toggle("active",l.getAttribute("href")==="#"+e.target.id));
}),{rootMargin:"-45% 0px -50% 0px"});
document.querySelectorAll("main section[id]").forEach(s=>spy.observe(s));

/* ---------- FORM VALIDATION (frontend only) ---------- */
const form = $("form");
function check(f){
  let msg = "";
  const v = f.value.trim();
  if(!v) msg = "This field is required.";
  else if(f.type==="email" && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) msg = "Enter a valid email address.";
  else if(f.name==="message" && v.length<10) msg = "Please add at least 10 characters.";
  f.classList.toggle("invalid",!!msg);
  f.parentElement.querySelector(".err").textContent = msg;
  return !msg;
}
form.querySelectorAll("input,select,textarea").forEach(f=>f.addEventListener("blur",()=>check(f)));
form.addEventListener("submit",e=>{
  e.preventDefault();
  const ok = [...form.elements].filter(f=>f.name).map(check).every(Boolean);
  const out = $("formOk");
  if(!ok){ out.hidden = true; form.querySelector(".invalid")?.focus(); return; }
  /* TODO (future): send form data to your backend or form service here. */
  out.textContent = "Thank you. Your request is valid, but this demo form does not send data yet.";
  out.hidden = false; form.reset();
});


/* ---------- 3) ANIMATIONS ---------- */
/* Headline: animate word by word */
const h1 = document.querySelector("h1");
h1.innerHTML = h1.textContent.split(" ").map((w,i)=>`<span class="w" style="animation-delay:${.15+i*.09}s">${w}</span>`).join(" ");

/* Stagger reveal delays among siblings */
document.querySelectorAll(".reveal").forEach(el=>{
  const i = [...el.parentElement.children].indexOf(el);
  el.style.transitionDelay = (i*0.1)+"s";
});
document.querySelectorAll(".chips span").forEach((c,i)=>{ c.classList.add("reveal"); c.style.transitionDelay=(i*0.08)+"s"; io.observe(c); });

/* Scroll progress bar + nav shrink */
const nav = document.querySelector(".nav"), prog = $("progress");
function onScroll(){
  const max = document.documentElement.scrollHeight - innerHeight;
  prog.style.transform = `scaleX(${max>0 ? scrollY/max : 0})`;
  nav.classList.toggle("scrolled", scrollY>20);
}
addEventListener("scroll",onScroll,{passive:true}); onScroll();

/* Card spotlight follows the cursor */
document.addEventListener("mousemove",e=>{
  const c = e.target.closest && e.target.closest(".card");
  if(!c) return;
  const r = c.getBoundingClientRect();
  c.style.setProperty("--mx",(e.clientX-r.left)+"px"); c.style.setProperty("--my",(e.clientY-r.top)+"px");
});

/* Count-up for dummy KPI numbers when dashboard scrolls into view */
const kpiIO = new IntersectionObserver(es=>es.forEach(e=>{
  if(!e.isIntersecting) return; kpiIO.disconnect();
  document.querySelectorAll(".kpi b").forEach(b=>{
    const m = b.textContent.match(/^([\d,.]+)(.*)$/); if(!m) return;
    const end = parseFloat(m[1].replace(/,/g,"")), dec = (m[1].split(".")[1]||"").length, t0 = performance.now();
    (function tick(t){
      const p = Math.min((t-t0)/1400,1), v = end*(1-Math.pow(1-p,3));
      b.textContent = v.toLocaleString("en-US",{minimumFractionDigits:dec,maximumFractionDigits:dec})+m[2];
      if(p<1) requestAnimationFrame(tick);
    })(t0);
  });
}),{threshold:.4});
kpiIO.observe($("kpis"));
