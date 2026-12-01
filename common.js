const C=window.CFG;document.querySelectorAll("[data-name]").forEach(e=>e.textContent=C.name);
document.querySelectorAll("[data-by]").forEach(e=>e.textContent=C.by);document.title=(document.title+" · "+C.name).replace(/^ · /,"");
const $=s=>document.querySelector(s);
const store={get:(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},set:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const esc=s=>s.replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const hms=s=>{s=Math.round(s);return[s/3600|0,s/60%60|0,s%60].map(n=>String(n).padStart(2,"0")).join(":")};
