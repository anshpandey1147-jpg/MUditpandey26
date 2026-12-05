const treeData={
 values:["Roots · My values","Integrity, respect, family, patience and curiosity are the roots I want to stay grounded in while I chase bigger goals."],
 core:["Trunk · My identity","I am Mudit Pandey: a commerce student, a learner and a work in progress. My identity grows through choices, effort and experience—not just titles."],
 learning:["Branch · Learning","Class 12 commerce is my current chapter. I want to strengthen accounting and economics, explore the CA pathway, and keep building practical finance knowledge."],
 ambition:["Branch · Ambition","I dream of a successful career, financial independence and eventually creating something useful of my own. Big goals need honest work and a long-term mindset."],
 mindset:["Branch · Mindset","Discipline, curiosity and resilience help me move forward. I can make mistakes, learn from them, adjust and continue."],
 support:["Branch · Support","Family, teachers, mentors and trusted friends can offer encouragement and perspective. I value support while staying responsible for my own decisions."],
 impact:["Fruit · Impact","The outcome I hope for: becoming capable, dependable and able to create opportunities for others—not only achieving things for myself."]
};
const detail=document.getElementById("treeDetail");
document.querySelectorAll("[data-node]").forEach(btn=>btn.addEventListener("click",()=>{
 document.querySelectorAll("[data-node]").forEach(n=>n.classList.remove("active"));btn.classList.add("active");
 const [title,text]=treeData[btn.dataset.node];detail.innerHTML=`<p class="eyebrow">TREE · ${btn.dataset.node.toUpperCase()}</p><h3>${title}</h3><p>${text}</p>`;
}));
const tasks=[...document.querySelectorAll("[data-task]")];
const progressText=document.getElementById("progressText"),progressBar=document.getElementById("progressBar");
function updateProgress(){let done=tasks.filter(t=>t.checked).length;progressText.textContent=`${done} / ${tasks.length} completed`;progressBar.style.width=`${done/tasks.length*100}%`;tasks.forEach(t=>localStorage.setItem("mudit-task-"+t.dataset.task,t.checked?"1":"0"));}
tasks.forEach(t=>{t.checked=localStorage.getItem("mudit-task-"+t.dataset.task)==="1";t.addEventListener("change",updateProgress)});updateProgress();
document.getElementById("resetTasks").addEventListener("click",()=>{tasks.forEach(t=>t.checked=false);updateProgress()});
document.getElementById("year").textContent=new Date().getFullYear();
const menu=document.querySelector(".menu"),nav=document.querySelector("nav");menu.addEventListener("click",()=>nav.classList.toggle("open"));nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("visible");observer.unobserve(e.target)}}),{threshold:.12});document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));
document.getElementById("photoInput").addEventListener("change",e=>{const f=e.target.files[0];if(f){document.getElementById("profilePhoto").src=URL.createObjectURL(f);document.querySelector(".photo-note").textContent="PHOTO PREVIEW · REPLACE PLACEHOLDER BEFORE PUBLISHING";}});
