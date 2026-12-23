const USER = "zakaryoyormatov2-creator";
// Featured GitHub projects; live data is pulled from the GitHub API.
const projects = [
  {repo:"Minibank", title:"MiniBank", lang:"Python", img:"assets/img/minibank.png", private:true,
   desc:"Mobile wallet REST API: customer profiles, wallets and bank cards, top-up, transfers and withdrawals with balance checks in atomic transactions, service payments, favourites and notifications. Documented with Swagger / ReDoc.",
   stack:["Django","DRF","django-filter","drf-spectacular","Swagger"]},
  {repo:"Najot_Zamona", title:"Najot Zamona", lang:"Python", img:"assets/img/najot-zamona.png", private:true, demo:"https://t.me/najot_zamona_bot", demoLabel:"Open in Telegram →",
   desc:"Telegram shop bot: product catalogue, ordering flow with delivery details, messages to admin, admin commands for products and orders, and an AI assistant powered by Groq. Runs 24/7 on Render.",
   stack:["aiogram 3","SQLAlchemy","PostgreSQL","Groq AI","Render"]},
  {repo:"INNOMA.VC", title:"INNOMA.VC", lang:"HTML", img:"assets/img/innoma.png", demo:"projects/innoma/",
   desc:"Responsive landing page for an IT business accelerator, built with Tailwind CSS.",
   stack:["HTML","Tailwind CSS","Responsive"]},
];
const colors = {Python:"#3572A5",HTML:"#e34c26",CSS:"#563d7c",JavaScript:"#f1e05a"};
const arrow = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 17L17 7M7 7h10v10"/></svg>';

function render(){
  document.getElementById("grid").innerHTML = projects.map(p=>{
    const url = `https://github.com/${USER}/${p.repo}`;
    const main = p.demo || (p.private ? "" : url);
    const wrap = inner => main ? `<a href="${main}" target="_blank" rel="noopener">${inner}</a>` : inner;
    const links = [
      p.private ? `<span class="private">🔒 Private repository</span>` : `<a href="${url}" target="_blank" rel="noopener">Code</a>`,
      p.demo ? `<a href="${p.demo}" target="_blank" rel="noopener">${p.demoLabel||"Demo"}</a>` : ""
    ].join("");
    return `<div class="card">
      <div class="shot">${wrap(`<img src="${p.img}" alt="${p.title} preview" loading="lazy">`)}</div>
      <h3>${wrap(p.title)}${main?arrow:""}</h3>
      <p>${p.desc}</p>
      <div class="stack">${p.stack.map(t=>`<span>${t}</span>`).join("")}</div>
      <div class="meta"><span><i class="dot" style="background:${colors[p.lang]||'#888'}"></i>${p.lang}</span></div>
      <div class="links">${links}</div>
    </div>`;
  }).join("");
}
render();
document.getElementById("y").textContent = new Date().getFullYear();
const io = new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add("in")),{threshold:.12});
document.querySelectorAll(".fade").forEach(el=>io.observe(el));

// Profile photo: LinkedIn photo saved locally, GitHub avatar as fallback
const av = document.querySelector(".avatar");
av.addEventListener("error", () => { av.src = "https://avatars.githubusercontent.com/u/240069606?v=4"; }, { once: true });
