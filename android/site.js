const lights={"Morning":["#fec6ae","#fdc6b7","#3b1018","#0f5c63"],"Noon":["#a9e6db","#b8e1d8","#0a2f33","#b93a2b"],"Sunset":["#ffb873","#fdb38f","#35090f","#5a1f4b"],"Night":["#3c36a4","#8689c7","#f3f1ff","#141a44"],"Dawn":["#e4c5f4","#dcc3e9","#2b1240","#7a2e4f"],"Courtyard":["#e2e0a3","#dfdbb1","#22300c","#1f5f3a"],"Rain":["#a7cdee","#b5d0ea","#10202e","#29435c"],"Lantern":["#a21a38","#c67b75","#ffeade","#2c0d24"],"Snow":["#bdd8ef","#bed4e9","#12233a","#a83246"],"Canyon":["#df8a70","#d99f92","#2e0d08","#1d4a5a"],"Lagoon":["#76deeb","#99dbe5","#06293a","#0e3f66"],"Storm":["#596f8f","#8e9eb5","#f1f4f8","#20262e"],"Orchard":["#f4c4d3","#eec8d1","#331020","#4a6b2a"],"Midnight":["#1a3179","#7f90c1","#eaf0ff","#0b1226"],"Harbor":["#d3e3e9","#d2dee4","#14242c","#a8402c"],"Desert":["#f9d697","#f4d5aa","#3a220a","#7b3b1c"],"Frost":["#bad2fe","#bdcff8","#101c4a","#3a3f9a"],"Ember":["#711717","#bf7e66","#ffe6d4","#1c0a0e"],"Meadow":["#c5de94","#cadaa8","#17300f","#6b2f5c"],"Aurora":["#1b797c","#6fadab","#e6fff8","#10282c"]};
const $=q=>document.querySelector(q),room=$("#room"),source=$(".hero source"),root=document.body.style,calm=matchMedia("(prefers-reduced-motion: reduce)");
let turn=0;
const show=async b=>{
  const n=b.dataset.n,k=n.toLowerCase(),c=lights[n],mine=++turn,next=new Image(),tall=matchMedia("(max-aspect-ratio: 1/1)").matches;
  document.querySelectorAll(".pick button").forEach(x=>x.setAttribute("aria-pressed",x===b));
  next.src=`${tall?"tall":"wide"}_${k}.webp`; try{await next.decode()}catch{return} if(mine!==turn)return;
  const old=calm.matches?null:room.cloneNode(); if(old){old.removeAttribute("id");old.src=room.currentSrc;old.className="old";old.alt="";room.closest(".hero").append(old);}
  source.srcset=`tall_${k}.webp`;room.src=`wide_${k}.webp`;
  ["--wall","--shelf","--ink","--dado"].forEach((v,i)=>root.setProperty(v,c[i]));
  document.querySelector("meta[name=theme-color]").content=c[0];$("#which").textContent=n+". One of 20 kinds of light in the game.";
  if(old){old.getBoundingClientRect();old.style.opacity=0;setTimeout(()=>old.remove(),650);}
};
document.querySelectorAll(".pick button").forEach(b=>b.addEventListener("click",()=>show(b)));
const film=$("#pours"),sound=$("#sound");
if(calm.matches)film.controls=true;else new IntersectionObserver(e=>e.forEach(x=>x.isIntersecting?film.play().catch(()=>{}):film.pause()),{threshold:.35}).observe(film);
sound.addEventListener("click",()=>{film.muted=!film.muted;sound.setAttribute("aria-pressed",!film.muted);sound.textContent=film.muted?"Sound on":"Sound off";if(!film.muted){film.currentTime=0;film.play().catch(()=>{});}});
