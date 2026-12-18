const USER = "zakaryoyormatov2-creator";
// Featured GitHub projects; live data is pulled from the GitHub API.
const projects = [
  {repo:"Street-Play-first-version", title:"Street Play", lang:"Python",
   desc:"Sports field booking platform: fields, bookings, teams, matches, ratings, payments and notifications.",
   stack:["Django","DRF","JWT","Channels","Celery","Redis","PostgreSQL"]},
  {repo:"Mini-Library", title:"Mini Library", lang:"Python",
   desc:"Online bookstore with books, authors, categories and reviews, user registration with email verification, password reset and filtering.",
   stack:["Django","PostgreSQL","Django Templates"]},
];
const shots = {
  "Street-Play-first-version":"assets/img/Street-Play-first-version.png",
  "Mini-Library":"assets/img/Mini-Library.png",
};
const homepages = {};
const colors = {Python:"#3572A5",HTML:"#e34c26",CSS:"#563d7c",JavaScript:"#f1e05a"};
const arrow = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 17L17 7M7 7h10v10"/></svg>';

function render(live = {}){
  document.getElementById("grid").innerHTML = projects.map(p=>{
    const r = live[p.repo] || {};
    const lang = r.language || p.lang;
    const home = r.homepage || homepages[p.repo];
    const desc = p.desc;
    const url = `https://github.com/${USER}/${p.repo}`;
    return `<div class="card">
      <a class="shot" href="${home||url}" target="_blank" rel="noopener"><img src="${shots[p.repo]}" alt="${p.repo} homepage screenshot" loading="lazy"></a>
      <h3><a href="${url}" target="_blank" rel="noopener">${p.title}</a>${arrow}</h3>
      <p>${desc}</p>
      <div class="stack">${p.stack.map(t=>`<span>${t}</span>`).join("")}</div>
      <div class="meta"><span><i class="dot" style="background:${colors[lang]||'#888'}"></i>${lang}</span>${r.stargazers_count?`<span>★ ${r.stargazers_count}</span>`:""}</div>
      <div class="links"><a href="${url}" target="_blank" rel="noopener">Code</a>${home?`<a href="${home}" target="_blank" rel="noopener">Demo</a>`:""}</div>
    </div>`;
  }).join("");
}
render();
fetch(`https://api.github.com/users/${USER}/repos?per_page=100`)
  .then(r=>r.ok?r.json():[])
  .then(list=>{const m={};list.forEach(r=>m[r.name]=r);render(m);})
  .catch(()=>{});

document.getElementById("y").textContent = new Date().getFullYear();
const io = new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add("in")),{threshold:.12});
document.querySelectorAll(".fade").forEach(el=>io.observe(el));

// Profile photo: LinkedIn photo saved locally, GitHub avatar as fallback
const av = document.querySelector(".avatar");
av.addEventListener("error", () => { av.src = "https://avatars.githubusercontent.com/u/240069606?v=4"; }, { once: true });
