'use strict';
(() => {
 const data=window.LETSGO;
 const root=document.body.dataset.root||'./';
 const wa='https://wa.me/6281277842635?text=';
 const rupiah=n=>n?new Intl.NumberFormat('id-ID',{style:'currency',currency:'IDR',maximumFractionDigits:0}).format(n).replace(/\s/g,''):'Sesuai kebutuhan';
 const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const showWA=message=>{window.location.href=wa+encodeURIComponent(message)};
 const group=key=>data.groups.find(g=>g.key===key);
 const menu=document.querySelector('.menu-toggle'), nav=document.querySelector('#nav-links');
 function closeMenu(){if(nav&&menu){nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}}
 if(menu&&nav){menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeMenu();menu.focus()}});window.addEventListener('resize',()=>{if(innerWidth>1050)closeMenu()})}
 const year=document.getElementById('year');if(year)year.textContent=new Date().getFullYear();
 if(!data)return;
 const catalogGrid=document.querySelector('#catalog-grid');
 if(catalogGrid){
  const all=catalogGrid.dataset.scope==='services'?data.catalog.filter(i=>i.group!=='products'):data.catalog;
  const initial=catalogGrid.dataset.group||'all';
  let filter=initial;
  const search=document.querySelector('#catalog-search'), count=document.querySelector('#result-count');
  const buttons=Array.from(document.querySelectorAll('#catalog-filters .filter'));
  // The service search excludes product categories; products have a dedicated page.
  if(catalogGrid.dataset.scope==='services')buttons.filter(b=>b.dataset.filter==='products').forEach(b=>b.remove());
  const liveButtons=buttons.filter(b=>b.isConnected);
  const render=()=>{
   const q=(search?.value||'').trim().toLowerCase();
   const items=all.filter(i=>(filter==='all'||i.group===filter)&&(!q||[i.code,i.name,i.desc,group(i.group).title].join(' ').toLowerCase().includes(q)));
   catalogGrid.innerHTML=items.length?items.map(i=>{const g=group(i.group);return '<a class="catalog-card" href="'+root+esc(i.path)+'"><div class="catalog-top"><span class="solution-icon icon-'+g.key+'" aria-hidden="true">'+esc(g.icon)+'</span><span class="catalog-code">'+esc(i.code)+' · '+esc(g.short)+'</span></div><h3>'+esc(i.name)+'</h3><p>'+esc(i.desc)+'</p><div class="catalog-bottom"><div><small>'+(i.group==='products'?'Rencana harga':'Mulai dari')+'</small><b>'+rupiah(i.price)+'</b><small>'+esc(i.unit)+'</small></div><span aria-hidden="true">↗</span></div></a>'}).join(''):'<p class="catalog-empty">Tidak ada layanan yang cocok. Coba kata kunci lain atau pilih kategori berbeda.</p>';
   if(count)count.textContent=items.length+' layanan ditemukan';
  };
  liveButtons.forEach(b=>{b.setAttribute('aria-pressed',String(b.dataset.filter===filter));b.addEventListener('click',()=>{filter=b.dataset.filter;liveButtons.forEach(x=>{x.classList.toggle('active',x===b);x.setAttribute('aria-pressed',String(x===b))});render()})});
  search?.addEventListener('input',render);render();
 }
 const portfolioFilters=document.querySelectorAll('#portfolio-filters .filter');
 if(portfolioFilters.length){
  const cards=Array.from(document.querySelectorAll('#portfolio-grid .project-card')), count=document.querySelector('#portfolio-count');
  portfolioFilters.forEach(b=>{b.setAttribute('aria-pressed',String(b.dataset.filter==='all'));b.addEventListener('click',()=>{portfolioFilters.forEach(x=>{x.classList.toggle('active',x===b);x.setAttribute('aria-pressed',String(x===b))});cards.forEach(c=>c.hidden=b.dataset.filter!=='all'&&c.dataset.category!==b.dataset.filter);count.textContent=cards.filter(c=>!c.hidden).length+' proyek dalam roadmap'})});
 }
 const packages=[
  {name:'Starter',price:'Rp1,5 juta',desc:'Landing page untuk bisnis yang mulai go digital.',features:['1 halaman · maksimal 8 section','Responsive design','Integrasi WhatsApp','Basic on-page SEO','Garansi bug 30 hari']},
  {name:'Business',price:'Rp3,5 juta',desc:'Company profile untuk identitas profesional.',features:['Maksimal 7 halaman','Custom desain sesuai branding','Formulir kontak sesuai lingkup','Basic on-page SEO','Garansi bug 30 hari'],featured:true},
  {name:'Commerce',price:'Rp10 juta',desc:'Website toko online dan pengelolaan pesanan.',features:['Katalog, pencarian dan keranjang','Checkout dan admin dashboard','Manajemen pesanan dan stok','Integrasi sesuai kesepakatan']},
  {name:'Enterprise',price:'Custom',desc:'Aplikasi dan sistem bisnis sesuai kebutuhan.',features:['Analisis kebutuhan dan ruang lingkup','Custom application / business system','AI & automation','Integrasi API sesuai kontrak']}
 ];
 const pricingGrid=document.querySelector('#home-pricing');if(pricingGrid)pricingGrid.innerHTML=packages.map(p=>'<article class="price-card'+(p.featured?' featured':'')+'"><h3>'+p.name+'</h3><p class="package-desc">'+p.desc+'</p><div><span class="from">'+(p.price==='Custom'?'Sesuai kebutuhan':'Mulai dari')+'</span><div class="price">'+p.price+'</div></div><ul>'+p.features.map(f=>'<li>'+f+'</li>').join('')+'</ul><a class="btn '+(p.featured?'primary':'secondary')+'" target="_blank" rel="noopener noreferrer" href="'+wa+encodeURIComponent('Halo LetsGo, saya ingin berkonsultasi mengenai paket '+p.name+'.')+'">Konsultasi via WhatsApp ↗</a></article>').join('');
 const fillSelect=(el,options,placeholder)=>{
  if(!el)return;
  el.innerHTML=(placeholder?'<option value="">'+placeholder+'</option>':'')+data.groups.filter(g=>options.some(i=>i.group===g.key)).map(g=>'<optgroup label="'+esc(g.title)+'">'+options.filter(i=>i.group===g.key).map(i=>'<option value="'+esc(i.code)+'">'+esc(i.name)+(el.id==='estimate-service'?' — '+rupiah(i.price):'')+'</option>').join('')+'</optgroup>').join('');
 };
 const estimator=document.querySelector('#estimator');
 if(estimator){
  const select=document.querySelector('#estimate-service'), cms=document.querySelector('#addon-cms'),seo=document.querySelector('#addon-seo'),maint=document.querySelector('#addon-maint');
  fillSelect(select,data.catalog.filter(i=>['website','application','business','automation'].includes(i.group)&&i.price),false);select.value='LG-01.02';
  function update(){
   const i=data.catalog.find(i=>i.code===select.value);if(!i)return null;
   const website=i.group==='website', cmsIncluded=['LG-01.04','LG-01.06','LG-01.07','LG-01.12'].includes(i.code);
   cms.disabled=!website||cmsIncluded;seo.disabled=!website;maint.disabled=!website;
   for(const el of [cms,seo,maint])if(el.disabled)el.checked=false;
   const extras=[cms,seo].filter(el=>el.checked&&!el.disabled);
   const total=i.price+extras.reduce((a,el)=>a+Number(el.value),0);
   document.querySelector('#estimate-total').textContent=rupiah(total);
   document.querySelector('#estimate-recurring').textContent=maint.checked?'+ Rp250.000/bulan untuk maintenance':'';
   document.querySelector('#estimate-note').textContent=website?(cmsIncluded?'CMS dasar sudah termasuk sesuai lingkup. Tambahan lain hanya jika belum tercakup.':'Tambahan hanya berlaku jika belum termasuk paket.'):'Fitur, biaya integrasi, dan jadwal aplikasi/sistem perlu dianalisis terlebih dahulu.';
   return {i,total,extras};
  }
  estimator.addEventListener('change',update);
  estimator.addEventListener('submit',e=>{e.preventDefault();const v=update();if(!v)return;showWA('Halo LetsGo, saya ingin berkonsultasi mengenai '+v.i.name+' ('+v.i.code+'). Estimasi awal: '+rupiah(v.total)+'.'+(v.extras.length?' Tambahan: '+v.extras.map(x=>x.dataset.addon).join(', ')+'.':'')+(maint.checked?' Maintenance website dasar Rp250.000/bulan.':'')+' Mohon informasi penawaran final.');});update();
 }
 const contact=document.querySelector('#contact-form');
 if(contact){
  const select=document.querySelector('#contact-service');fillSelect(select,data.catalog,'Pilih layanan');
  const requested=new URLSearchParams(location.search).get('service');if(data.catalog.some(i=>i.code===requested))select.value=requested;
  contact.addEventListener('submit',e=>{e.preventDefault();if(!contact.reportValidity())return;const f=new FormData(contact),i=data.catalog.find(i=>i.code===f.get('service'));if(!i)return;showWA(['Halo LetsGo, saya ingin berkonsultasi mengenai proyek digital.','','Nama: '+f.get('name'),'Perusahaan: '+(f.get('company')||'-'),'WhatsApp: '+f.get('phone'),'Email: '+(f.get('email')||'-'),'Layanan: '+i.name+' ('+i.code+')','Anggaran: '+f.get('budget'),'Target waktu: '+(f.get('deadline')||'-'),'','Kebutuhan: '+f.get('brief')].join('\n'))});
 }
})();

/* Homepage: accessible service-preview tabs and progressive scroll motion. */
(() => {
 const preview=document.getElementById('solution-preview');
 if(!preview)return;
 const tabs=Array.from(preview.querySelectorAll('[role="tab"]'));
 const panels=Array.from(preview.querySelectorAll('[role="tabpanel"]'));
 const caption=document.getElementById('preview-caption-text');
 const detail=document.getElementById('preview-detail-link');
 const captions={
  website:['Website profesional untuk memperkuat identitas bisnis.','./services-website.html'],
  application:['Aplikasi web atau mobile yang sesuai kebutuhan pengguna.','./services-application.html'],
  business:['Sistem terintegrasi untuk mengelola operasional bisnis.','./services-business.html'],
  automation:['Ilustrasi otomasi dan integrasi AI untuk workflow bisnis.','./services-automation.html'],
  products:['Produk software dalam roadmap pengembangan LetsGo.','./products.html']
 };
 function activate(tab,focus=false){
  const key=tab.dataset.preview;
  if(!captions[key])return;
  tabs.forEach(t=>{
   const selected=t===tab;
   t.setAttribute('aria-selected',String(selected));
   t.tabIndex=selected?0:-1;
   t.classList.toggle('is-active',selected);
  });
  panels.forEach(panel=>{
   const active=panel.id===tab.getAttribute('aria-controls');
   panel.hidden=!active;
   panel.classList.remove('preview-enter');
   if(active)panel.classList.add('preview-enter');
  });
  caption.textContent=captions[key][0];
  detail.setAttribute('href',captions[key][1]);
  if(focus)tab.focus();
 }
 tabs.forEach((tab,i)=>{
  tab.addEventListener('click',()=>activate(tab));
  tab.addEventListener('keydown',event=>{
   let next;
   if(event.key==='ArrowRight')next=(i+1)%tabs.length;
   else if(event.key==='ArrowLeft')next=(i+tabs.length-1)%tabs.length;
   else if(event.key==='Home')next=0;
   else if(event.key==='End')next=tabs.length-1;
   else return;
   event.preventDefault();
   activate(tabs[next],true);
  });
 });
 const reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 if(!reduce&&'IntersectionObserver' in window){
  document.documentElement.classList.add('motion-ready');
  const elements=Array.from(document.querySelectorAll('[data-motion]'));
  const observer=new IntersectionObserver(entries=>{
   entries.forEach(entry=>{
    if(entry.isIntersecting){
     entry.target.classList.remove('motion-pending');
     entry.target.classList.add('motion-visible');
     observer.unobserve(entry.target);
    }
   });
  },{threshold:.10,rootMargin:'0px 0px -28px 0px'});
  elements.forEach(el=>{
   if(el.getBoundingClientRect().top>window.innerHeight-35){
    el.classList.add('motion-pending');
    observer.observe(el);
   }
  });
  // If focus enters an offscreen card, reveal immediately for keyboard users.
  document.addEventListener('focusin',e=>{
   const el=e.target.closest&&e.target.closest('[data-motion].motion-pending');
   if(el){el.classList.remove('motion-pending');observer.unobserve(el);}
  });
 }
})();
