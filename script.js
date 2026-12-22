/* LetsGo homepage. Business contact settings. */
"use strict";
const WHATSAPP_NUMBER = "6281277842635";
const CONTACT_EMAIL = "support@letsgo.co.id";
const icons = {
  bolt:'<path d="m13 2-9 12h7l-1 8 10-12h-7l1-8Z"/>',
  shield:'<path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-5"/>',
  layers:'<path d="m12 2 10 5-10 5L2 7zM2 12l10 5 10-5M2 17l10 5 10-5"/>',
  headphones:'<path d="M3 14v-2a9 9 0 0 1 18 0v2M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM21 14h-3a2 2 0 0 0-2 2v3a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2z"/>',
  chart:'<path d="M3 21h18M5 17v-5m5 5V9m5 8V6m5 11V3"/>',
  store:'<path d="M3 9 5 3h14l2 6M3 9v2a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0V9M5 14v7h14v-7M10 21v-5h4v5"/>',
  monitor:'<rect x="3" y="3" width="18" height="14" rx="2"/><path d="M8 21h8m-4-4v4"/>',
  code:'<rect x="2" y="3" width="20" height="18" rx="2"/><path d="m9 8-4 4 4 4m6-8 4 4-4 4m-2-9-2 10"/>',
  chip:'<rect x="5" y="5" width="14" height="14" rx="2"/><path d="M9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3M9 15l3-6 3 6m-5-2h4"/>',
  cube:'<path d="m12 2 9 5v10l-9 5-9-5V7zM3 7l9 5 9-5M12 12v10"/>',
  mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  chat:'<path d="M21 11.5a9 9 0 0 1-13.5 7.8L3 21l1.7-4.5A9 9 0 1 1 21 11.5Z"/><path d="M9 8c.5 3 3 5 6 6l1-2-2-1-1 1c-1.2-.6-2.5-1.9-3-3l1-1-1-2-2 1z"/>'
};
document.querySelectorAll("[data-icon]").forEach(el=>{
  const shape=icons[el.dataset.icon];
  if(shape) el.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+shape+'</svg>';
});
// Photo slots fail gracefully until you upload the matching files.
document.querySelectorAll(".hero-photo, .project-image img").forEach(img=>{
  const hide=()=>{img.hidden=true};
  img.addEventListener("error",hide);
  if(img.complete && img.naturalWidth===0) hide();
});
const nav=document.getElementById("navigation");
const menu=document.querySelector(".menu-toggle");
function closeMenu(){
  nav.classList.remove("open");
  menu.setAttribute("aria-expanded","false");
  menu.setAttribute("aria-label","Open menu");
}
menu.addEventListener("click",()=>{
  const open=nav.classList.toggle("open");
  menu.setAttribute("aria-expanded",String(open));
  menu.setAttribute("aria-label",open?"Close menu":"Open menu");
});
nav.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{
  nav.querySelectorAll("a").forEach(a=>a.classList.remove("active"));
  link.classList.add("active");
  closeMenu();
}));
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeMenu()});
document.addEventListener("click",e=>{if(!nav.contains(e.target)&&!menu.contains(e.target))closeMenu()});

const dialog=document.getElementById("inquiry-dialog");
const form=document.getElementById("inquiry-form");
const title=document.getElementById("dialog-title");
const description=document.getElementById("dialog-description");
let lastTrigger=null;
const waLink=msg=>"https://wa.me/"+WHATSAPP_NUMBER+"?text="+encodeURIComponent(msg);
document.querySelectorAll('a[href^="https://wa.me/"]').forEach(el=>{
  const message=el.hasAttribute("data-umkm")
    ?"Hi LetsGo, I would like to join the UMKM landing page program starting from IDR 220,000 / USD 12."
    :"Hi LetsGo, I would like to discuss a digital project.";
  el.href=waLink(message);
});
function showInquiry(event, service, umkm=false){
  if(typeof dialog.showModal!=="function") {
    if(event.currentTarget.tagName==="BUTTON") location.href=waLink("Hi LetsGo, I am interested in "+service+".");
    return;
  }
  event.preventDefault();
  lastTrigger=event.currentTarget;
  form.reset();
  form.elements.service.value=service;
  title.textContent=umkm?"Join the UMKM Program":"Let's discuss your project";
  description.textContent=umkm
    ?"For the first 1,000 Indonesian UMKM. Landing pages starting from IDR 220,000 / USD 12. Tell us about your business and choose WhatsApp or email."
    :"Tell us about your project and choose WhatsApp or email to contact our team.";
  dialog.showModal();
}
document.querySelectorAll("[data-consultation]").forEach(el=>el.addEventListener("click",e=>showInquiry(e,"Other / Not sure yet")));
document.querySelectorAll("[data-umkm]").forEach(el=>el.addEventListener("click",e=>showInquiry(e,"UMKM Landing Page Program",true)));
document.querySelectorAll("[data-service]").forEach(el=>el.addEventListener("click",e=>showInquiry(e,el.dataset.service)));
document.querySelector(".close-dialog").addEventListener("click",()=>dialog.close());
dialog.addEventListener("click",e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});
dialog.addEventListener("close",()=>lastTrigger?.focus());
form.addEventListener("submit",e=>{
  e.preventDefault();
  const data=new FormData(form);
  const name=String(data.get("name")||"").trim();
  const service=String(data.get("service")||"");
  const details=String(data.get("message")||"").trim();
  const email=String(data.get("email")||"").trim();
  const channel=e.submitter?.value||"whatsapp";
  if(!name){form.elements.name.focus();return}
  const text=["Hi LetsGo!","My name: "+name,email?"My email: "+email:"","I'm interested in: "+service,service==="UMKM Landing Page Program"?"Program: Starting from IDR 220,000 / USD 12":"",details?"Project/business details: "+details:"","I'd like to know more about the next steps. Thank you!"].filter(Boolean).join("\n");
  if(channel==="email"){
    const subject=service==="UMKM Landing Page Program"?"UMKM Program Inquiry — LetsGo":"Project Inquiry — "+service;
    location.href="mailto:"+CONTACT_EMAIL+"?subject="+encodeURIComponent(subject)+"&body="+encodeURIComponent(text);
  }else{
    location.href=waLink(text);
  }
});
document.getElementById("year").textContent=new Date().getFullYear();
