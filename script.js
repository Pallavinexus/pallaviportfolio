const menuButton=document.querySelector(".menu-toggle");
const nav=document.querySelector("#nav");
menuButton.addEventListener("click",()=>nav.classList.toggle("open"));
nav.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>nav.classList.remove("open")));
const observer=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
},{threshold:0.12});
document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));
const glow=document.querySelector(".cursor-glow");
window.addEventListener("pointermove",e=>{
  if(window.innerWidth>900){
    glow.style.left=e.clientX+"px";
    glow.style.top=e.clientY+"px";
  }
});