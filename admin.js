const loginScreen=document.querySelector("#login-screen");
const adminShell=document.querySelector("#admin-shell");
const modal=document.querySelector("#admin-modal");
const form=document.querySelector("#admin-form");
let activeView="products", editingId=null, content={products:[],projects:[],inquiries:[],inquiryCounts:{new:0,contacted:0,quoted:0,done:0}}, searchTerm="", inquiryStatusFilter="";
let siteSettings={content:{en:{},ar:{}},contact:{}}, contentLang="en";
let toastTimer;
let sessionInfo={configured:false,needsSetup:true,authSource:null,username:null,user:null};
const isAdmin=()=>sessionInfo.user?.role==="admin";
const t=(k,v)=>window.AQIQ?window.AQIQ.t(k,v):k;
const catLabel=v=>window.AQIQ?window.AQIQ.catLabel(v):v;
const money=new Intl.NumberFormat("en-SA",{style:"currency",currency:"SAR",maximumFractionDigits:0});
const esc=v=>String(v??"").replace(/[&<>\"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const safeImg=v=>{const s=String(v||"");if(window.__aqiqImportedSrc){const r=window.__aqiqImportedSrc(s);if(r!==s)return r;}return /^(https?:\/\/|\/data\/uploads\/|data:image\/)/.test(s)?s:"";};
function notify(m,type="success"){const t=document.querySelector(".toast-message");t.textContent=m;t.classList.toggle("is-error",type==="error");t.classList.toggle("is-success",type!=="error");t.classList.add("is-visible");clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove("is-visible"),3400);}
const ADMIN_IMAGE_FALLBACK="data:image/svg+xml;charset=utf-8,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 700"><rect width="900" height="700" fill="#1d1913"/><text x="450" y="350" font-family="Georgia,serif" font-size="64" fill="#e6c98a" text-anchor="middle">A.QIQ</text></svg>');
document.addEventListener("error",e=>{const img=e.target;if(img?.tagName==="IMG"&&!img.dataset.fallbackApplied){img.dataset.fallbackApplied="1";img.alt=t("imageUnavailable");img.src=ADMIN_IMAGE_FALLBACK;}},true);
function sweepBrokenImages(){document.querySelectorAll("img").forEach(img=>{if(img.complete&&img.naturalWidth===0&&!img.dataset.fallbackApplied){img.dataset.fallbackApplied="1";img.src=ADMIN_IMAGE_FALLBACK;}});}
window.addEventListener("load",sweepBrokenImages); setTimeout(sweepBrokenImages,1200); setTimeout(sweepBrokenImages,4000);
async function api(url,options={}){
  const res=await fetch(String(url).replace(/^\//,""),options);
  if(!res.ok){ let msg=t("requestFailed"); try{msg=(await res.json()).error||msg;}catch{} throw new Error(window.AQIQ?window.AQIQ.translateText(msg):msg); }
  return res.json();
}
async function checkSession(){
  try{ const s=await api("/api/admin/session");
    if(!s||typeof s!=="object"||!("needsSetup" in s)) throw new Error("no-api");
    sessionInfo=s;
    document.querySelector("#setup-form").hidden=!s.needsSetup;
    document.querySelector("#login-form").hidden=Boolean(s.needsSetup);
    if(s.authenticated) showDashboard();
  }catch{
    // Static hosting (GitHub Pages): no API — explain instead of a broken login.
    document.querySelector("#static-notice").hidden=false;
    document.querySelector("#setup-form").hidden=true;
    document.querySelector("#login-form").hidden=true;
  }
}
function showDashboard(){
  loginScreen.hidden=true; adminShell.hidden=false;
  document.querySelectorAll("[data-admin-only]").forEach(el=>el.hidden=!isAdmin());
  if(sessionInfo.user) document.querySelector("#signed-in").dataset.role=sessionInfo.user.role;
  if(!isAdmin()) setTimeout(()=>document.querySelector('.admin-nav button[data-view="mail"]')?.click(),0);
  if(sessionInfo.user?.mustChangePassword){ notify("Please change your temporary password in Settings & help.","error"); setTimeout(()=>document.querySelector('.admin-nav button[data-view="settings"]')?.click(),50); }
  document.querySelector("#signed-in").textContent=sessionInfo.username?t("welcomeUser",{name:sessionInfo.username}):"";
  const envManaged=sessionInfo.authSource==="environment";
  document.querySelector("#env-password-note").hidden=!envManaged;
  document.querySelector("#change-password-form").hidden=envManaged;
  loadContent();
}
async function loadContent(){
  try{
    const i=await api("/api/admin/inquiries");
    content.inquiries=i.inquiries; content.inquiryCounts=i.counts;
    if(isAdmin()){
      const [p,j,st]=await Promise.all([api("/api/admin/products"),api("/api/admin/projects"),api("/api/admin/site-settings")]);
      content.products=p.products; content.projects=j.projects;
      siteSettings=st; renderSettingsForms(); renderAdminCategories(); loadEmployees();
    }
    renderAll(); loadMail();
  }catch(e){ notify(e.message,"error"); }
}
function renderQuickActions(){
  const el=document.querySelector("#quick-actions"); if(!el) return;
  const newCount=content.inquiryCounts?.new||0;
  if(!isAdmin()){ el.innerHTML=`<button type="button" class="quick-action" data-quick="mail">✎ Mail${window.__mailUnread?` <strong>(${window.__mailUnread})</strong>`:""}</button><button type="button" class="quick-action" data-quick="inquiries">${t("quickInquiries")}${newCount?` <strong>(${newCount})</strong>`:""}</button><a class="quick-action" href="./" target="_blank" rel="noopener">${t("quickViewSite")}</a>`; return; }
  el.innerHTML=`
    <button type="button" class="quick-action" data-quick="mail">✎ Mail${window.__mailUnread?` <strong>(${window.__mailUnread})</strong>`:""}</button>
    <button type="button" class="quick-action" data-quick="employees">Employees</button>
    <button type="button" class="quick-action" data-quick="add-product">${t("quickAddFurniture")}</button>
    <button type="button" class="quick-action" data-quick="add-design">${t("quickAddDesign")}</button>
    <button type="button" class="quick-action" data-quick="inquiries">${t("quickInquiries")}${newCount?` <strong>(${newCount})</strong>`:""}</button>
    <button type="button" class="quick-action" data-quick="content">${t("quickEditText")}</button>
    <button type="button" class="quick-action" data-quick="contact">${t("quickContact")}</button>
    <a class="quick-action" href="./" target="_blank" rel="noopener">${t("quickViewSite")}</a>`;
}
function renderAll(){ renderQuickActions(); renderStats(); renderProducts(); renderProjects(); renderInquiries(); }
function renderStats(){
  const pub=content.products.filter(p=>p.status==="active").length;
  const models=content.products.filter(p=>p.model_url).length+content.projects.filter(p=>p.model_url).length;
  document.querySelector("#stats").innerHTML=`
    <div class="stat"><strong data-count="${content.products.length}">0</strong><span>${t("statPieces")}</span></div>
    <div class="stat"><strong data-count="${pub}">0</strong><span>${t("statPublished")}</span></div>
    <div class="stat"><strong data-count="${content.projects.length}">0</strong><span>${t("statProjects")}</span></div>
    <div class="stat"><strong data-count="${content.projects.filter(p=>p.status==="active").length}">0</strong><span>${t("statDesignsPublished")}</span></div>
    <div class="stat"><strong data-count="${models}">0</strong><span>${t("statModels")}</span></div>
    <div class="stat"><strong data-count="${content.inquiryCounts?.new||0}">0</strong><span>${t("statNewInquiries")}</span></div>
    <div class="stat"><strong data-count="${content.inquiries.length}">0</strong><span>${t("statTotalInquiries")}</span></div>`;
  const badge=document.querySelector("#inquiries-badge");
  if(badge){ badge.textContent=content.inquiryCounts?.new||0; badge.hidden=!(content.inquiryCounts?.new>0); }
  animateStats();
}
function animateStats(){
  const reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.querySelectorAll("#stats [data-count]").forEach(el=>{
    const target=Number(el.dataset.count)||0;
    if(reduced||target===0){ el.textContent=target; return; }
    const started=performance.now(),duration=900;
    const tick=now=>{ const t=Math.min(1,(now-started)/duration);
      el.textContent=Math.round(target*(1-Math.pow(1-t,3)));
      if(t<1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  });
}
const matches=item=>JSON.stringify(item).toLowerCase().includes(searchTerm);
function statusBadge(item){ return item.status==="active"?`<span class="badge">${t("published")}</span>`:`<span class="badge hidden-badge">${t("hidden")}</span>`; }
function renderProducts(){
  const list=content.products.filter(matches);
  document.querySelector("#products-grid").innerHTML=list.length?list.map(p=>`
    <article class="admin-card">
      ${safeImg(p.image_url)?`<img src="${esc(safeImg(p.image_url))}" alt="" />`:""}
      <div class="admin-card-body"><h3>${esc(p.name)}</h3>
        <p>${esc(catLabel(p.category))} · ${money.format(Number(p.price)||0)}<br />${esc(p.detail||"")}</p>
        <div class="badges">${statusBadge(p)}${p.model_url?`<span class="badge">${t("modelBadge",{format:(p.model_format||"3D").toUpperCase()})}</span>`:""}${p.room_model_url?`<span class="badge">${t("roomBadge")}</span>`:""}</div>
        <div class="admin-card-actions">
          <button type="button" data-edit-product="${esc(p.id)}">${t("edit")}</button>
          <button type="button" data-toggle-product="${esc(p.id)}">${p.status==="active"?t("hide"):t("publish")}</button>
          <button type="button" class="delete-action" data-delete-product="${esc(p.id)}">${t("delete")}</button>
        </div></div></article>`).join(""):`<p class="empty-note">${t("noFurnitureMatch")}</p>`;
}
function designCover(p){ return safeImg(p.image_url)||safeImg((p.renders||[])[0]); }
function renderProjects(){
  const list=content.projects.filter(matches);
  document.querySelector("#projects-grid").innerHTML=list.length?list.map(p=>`
    <article class="admin-card">
      ${designCover(p)?`<img src="${esc(designCover(p))}" alt="" />`:""}
      <div class="admin-card-body"><h3>${esc(p.title)}</h3>
        <p>${esc(catLabel(p.type))}${p.location?" · "+esc(p.location):""}<br />${esc(p.summary||"")}</p>
        <div class="badges">${statusBadge(p)}<span class="badge">${t("rendersCount",{n:(p.renders||[]).length})}</span>${p.model_url?`<span class="badge">${t("modelBadge",{format:(p.model_format||"3D").toUpperCase()})}</span>`:""}</div>
        <div class="admin-card-actions">
          <button type="button" data-edit-project="${esc(p.id)}">${t("edit")}</button>
          <button type="button" data-toggle-project="${esc(p.id)}">${p.status==="active"?t("hide"):t("publish")}</button>
          <button type="button" class="delete-action" data-delete-project="${esc(p.id)}">${t("delete")}</button>
        </div></div></article>`).join(""):`<p class="empty-note">${t("noDesignsMatch")}</p>`;
}
function inquiryDate(v){
  try{ return new Intl.DateTimeFormat(window.AQIQ?.lang==="ar"?"ar-SA":"en-GB",{dateStyle:"medium",timeStyle:"short"}).format(new Date(v)); }
  catch{ return String(v||""); }
}
function whatsappLink(phone){
  let digits=String(phone||"").replace(/\D/g,"");
  if(digits.startsWith("00")) digits=digits.slice(2);
  return digits?`https://wa.me/${digits}`:"";
}
function captureInquiryEdits(){
  document.querySelectorAll("[data-inquiry-notes]").forEach(el=>{
    const item=content.inquiries.find(i=>i.id===el.dataset.inquiryNotes);
    if(item) item.notes=el.value;
  });
}
function renderInquiries(){
  const listEl=document.querySelector("#inquiries-list");
  if(!listEl) return;
  const list=content.inquiries.filter(i=>(!inquiryStatusFilter||i.status===inquiryStatusFilter)&&matches(i));
  const statusOptions=current=>["new","contacted","quoted","done"].map(st=>
    `<option value="${st}" ${st===current?"selected":""}>${t("inquiryStatus_"+st)}</option>`).join("");
  listEl.innerHTML=list.length?list.map(i=>`
    <article class="inquiry-card${i.status==="new"?" is-new":""}">
      <div class="inquiry-head">
        <div><h3>${esc(i.name)}</h3><span class="inquiry-date">${esc(inquiryDate(i.created_at))}</span></div>
        <span class="badge">${t("inquiryStatus_"+i.status)}</span>
      </div>
      <div class="inquiry-meta">
        <span class="badge">${esc(catLabel(i.service)||i.service)}</span>
        ${i.room_type?`<span class="badge">${esc(catLabel(i.room_type))}</span>`:""}
        ${i.budget?`<span class="badge">${esc(i.budget)}</span>`:""}
        ${i.city?`<span class="badge">📍 ${esc(i.city)}</span>`:""}
        ${i.room_size?`<span class="badge">${esc(i.room_size)}</span>`:""}
        ${i.contact_method?`<span class="badge">${t("preferredContact")}: ${esc(t("contact_"+i.contact_method))}</span>`:""}
      </div>
      <div class="inquiry-contact">
        <a href="tel:${esc(String(i.phone).replace(/[^+\d]/g,""))}">📞 ${esc(i.phone)}</a>
        ${whatsappLink(i.phone)?`<a href="${esc(whatsappLink(i.phone))}" target="_blank" rel="noopener">WhatsApp ↗</a>`:""}
        ${i.email?`<a href="mailto:${esc(i.email)}">✉ ${esc(i.email)}</a>`:""}
      </div>
      ${i.message?`<p class="inquiry-message">${esc(i.message)}</p>`:""}
      ${safeImg(i.photo_url)?`<a class="inquiry-photo" href="${esc(safeImg(i.photo_url))}" target="_blank" rel="noopener"><img src="${esc(safeImg(i.photo_url))}" alt="" /></a>`:""}
      <div class="inquiry-actions">
        <label>${t("inquiryStatusLabel")}<select data-inquiry-status="${esc(i.id)}">${statusOptions(i.status)}</select></label>
        <label>${t("internalNotes")}<textarea data-inquiry-notes="${esc(i.id)}" rows="2" maxlength="2000" placeholder="${esc(t("notesPlaceholder"))}">${esc(i.notes||"")}</textarea></label>
        <div>
          <button type="button" class="button button-gold" data-inquiry-save="${esc(i.id)}">${t("save")}</button>
          <button type="button" class="delete-action" data-inquiry-delete="${esc(i.id)}">${t("delete")}</button>
        </div>
      </div>
    </article>`).join(""):`<p class="empty-note">${t("noInquiries")}</p>`;
}

/* ---------- Categories manager (server) ---------- */
const slugCatAdmin=v=>String(v||"").trim().toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"")||"category";
function adminCats(){ if(!siteSettings.categories) siteSettings.categories={furniture:[{id:"living",en:"Living",ar:"المعيشة"},{id:"bedroom",en:"Bedroom",ar:"النوم"},{id:"dining",en:"Dining",ar:"الطعام"}],designs:[{id:"living",en:"Living",ar:"المعيشة"},{id:"bedroom",en:"Bedroom",ar:"النوم"},{id:"kitchen",en:"Kitchen",ar:"المطبخ"},{id:"office",en:"Office",ar:"المكتب"}]}; return siteSettings.categories; }
function catOptions(group,current){ const cur=slugCatAdmin(current); return adminCats()[group].map(c=>`<option value="${esc(c.id)}" ${c.id===cur?"selected":""}>${esc(c.en)} / ${esc(c.ar||c.en)}</option>`).join(""); }
function adminCatCount(group,id){ return group==="furniture" ? content.products.filter(p=>slugCatAdmin(p.category)===id).length : content.projects.filter(p=>slugCatAdmin(p.type)===id).length; }
function renderAdminCategories(){
  const box=document.querySelector("#admin-category-manager"); if(!box) return;
  const groupHtml=(group,title)=>`<h3 class="content-group-title">${title}</h3>
    <form data-admin-cat-add="${group}" style="display:grid;grid-template-columns:1fr 1fr auto;gap:12px;align-items:end;margin-bottom:14px">
      <label>Name (English)<input name="en" required placeholder="e.g. Office" /></label>
      <label>Name (Arabic)<input name="ar" dir="rtl" placeholder="المكتب" /></label>
      <button class="button button-gold" type="submit">Add category</button></form>`+
    adminCats()[group].map((c,i)=>{const n=adminCatCount(group,c.id);return `<div style="display:grid;grid-template-columns:1fr 1fr auto;gap:12px;align-items:end;padding:10px 0;border-top:1px solid var(--rule)">
      <label>English<input data-admin-cat-en="${group}:${c.id}" value="${esc(c.en)}" /></label>
      <label>Arabic<input data-admin-cat-ar="${group}:${c.id}" dir="rtl" value="${esc(c.ar||"")}" /></label>
      <div style="display:flex;gap:8px;flex-wrap:wrap"><button type="button" class="button button-outline" data-admin-cat-save="${group}:${c.id}">Save</button>
      <button type="button" class="button button-outline" data-admin-cat-up="${group}:${c.id}" ${i===0?"disabled":""}>↑</button>
      <button type="button" class="button button-outline" data-admin-cat-down="${group}:${c.id}" ${i===adminCats()[group].length-1?"disabled":""}>↓</button>
      ${n?`<span class="current-file">${n} item(s) — move them first to delete</span>`:`<button type="button" class="delete-action" data-admin-cat-delete="${group}:${c.id}">Delete</button>`}</div></div>`;}).join("");
  box.innerHTML=groupHtml("furniture","Furniture categories")+groupHtml("designs","Design categories");
}
async function persistAdminCategories(){ await saveSettings("#categories-error"); }
document.addEventListener("submit",async e=>{
  const form=e.target.closest?.("[data-admin-cat-add]"); if(!form) return; e.preventDefault();
  const group=form.dataset.adminCatAdd, en=form.elements.en.value.trim(), ar=form.elements.ar.value.trim();
  if(!en) return; let id=slugCatAdmin(en),base=id,n=2;
  while(adminCats()[group].some(c=>c.id===id)){id=base+"-"+n;n++;}
  adminCats()[group].push({id,en,ar:ar||en}); await persistAdminCategories();
});
document.addEventListener("click",async e=>{
  const btn=e.target.closest?.("[data-admin-cat-save],[data-admin-cat-up],[data-admin-cat-down],[data-admin-cat-delete]"); if(!btn) return;
  const attr=["data-admin-cat-save","data-admin-cat-up","data-admin-cat-down","data-admin-cat-delete"].find(a=>btn.hasAttribute(a));
  const [group,id]=btn.getAttribute(attr).split(":"); const list=adminCats()[group]; const idx=list.findIndex(c=>c.id===id); if(idx<0) return;
  if(attr.endsWith("save")){ const en=document.querySelector(`[data-admin-cat-en="${group}:${id}"]`).value.trim(); const ar=document.querySelector(`[data-admin-cat-ar="${group}:${id}"]`).value.trim(); if(!en) return; list[idx].en=en; list[idx].ar=ar||en; }
  else if(attr.endsWith("up")||attr.endsWith("down")){ const j=idx+(attr.endsWith("up")?-1:1); if(j<0||j>=list.length) return; [list[idx],list[j]]=[list[j],list[idx]]; }
  else { if(list.length<=1||adminCatCount(group,id)>0) return; siteSettings.categories[group]=list.filter(c=>c.id!==id); }
  await persistAdminCategories();
});


/* ---------- FAQ manager (server) ---------- */
let editingAdminFaqId=null;
function adminFaqs(){ if(!Array.isArray(siteSettings.faqs)) siteSettings.faqs=[]; return siteSettings.faqs; }
function renderAdminFaqs(){
  const box=document.querySelector("#admin-faq-manager"); if(!box) return;
  const list=adminFaqs();
  box.innerHTML=list.length?list.map((f,i)=>`<div style="display:grid;grid-template-columns:1fr auto;gap:12px;align-items:start;padding:12px 0;border-top:1px solid var(--rule)">
    <div><strong>${esc(f.q)}</strong><p class="current-file">${esc(f.status==="hidden"?"Hidden":"Published")}${f.sample?" · sample — edit or delete":""}</p><p>${esc(f.a)}</p></div>
    <div style="display:flex;gap:8px;flex-wrap:wrap">
      <button type="button" class="button button-outline" data-admin-faq-up="${esc(f.id)}" ${i===0?"disabled":""}>↑</button>
      <button type="button" class="button button-outline" data-admin-faq-down="${esc(f.id)}" ${i===list.length-1?"disabled":""}>↓</button>
      <button type="button" class="button button-outline" data-admin-faq-toggle="${esc(f.id)}">${f.status==="hidden"?"Publish":"Hide"}</button>
      <button type="button" class="button button-outline" data-admin-faq-edit="${esc(f.id)}">Edit</button>
      <button type="button" class="delete-action" data-admin-faq-delete="${esc(f.id)}">Delete</button>
    </div></div>`).join(""):'<p class="empty-note">No FAQ questions yet — add your first above.</p>';
}
async function persistAdminFaqs(){ await saveSettings("#faq-error"); }
document.addEventListener("submit",async e=>{
  const form=e.target.closest?.("#faq-admin-form"); if(!form) return; e.preventDefault();
  const q=form.elements.q.value.trim(), a=form.elements.a.value.trim();
  if(!q||!a) return;
  const data={q,qAr:form.elements.qAr.value.trim(),a,aAr:form.elements.aAr.value.trim(),
    status:form.elements.status.value==="hidden"?"hidden":"published"};
  if(editingAdminFaqId){ const f=adminFaqs().find(x=>x.id===editingAdminFaqId);
    if(f){Object.assign(f,data);delete f.sample;} }
  else adminFaqs().push({id:"faq-"+Date.now(),...data});
  editingAdminFaqId=null; form.reset();
  document.querySelector("#faq-admin-cancel").hidden=true;
  await persistAdminFaqs();
});
document.addEventListener("click",async e=>{
  const cancel=e.target.closest?.("#faq-admin-cancel");
  if(cancel){ editingAdminFaqId=null; document.querySelector("#faq-admin-form")?.reset(); cancel.hidden=true; return; }
  const btn=e.target.closest?.("[data-admin-faq-up],[data-admin-faq-down],[data-admin-faq-toggle],[data-admin-faq-edit],[data-admin-faq-delete]");
  if(!btn) return;
  const attr=["data-admin-faq-up","data-admin-faq-down","data-admin-faq-toggle","data-admin-faq-edit","data-admin-faq-delete"].find(a=>btn.hasAttribute(a));
  const id=btn.getAttribute(attr), list=adminFaqs(), idx=list.findIndex(f=>f.id===id); if(idx<0) return;
  if(attr.endsWith("edit")){
    editingAdminFaqId=id; const form=document.querySelector("#faq-admin-form"); if(!form) return;
    form.elements.q.value=list[idx].q; form.elements.qAr.value=list[idx].qAr||"";
    form.elements.a.value=list[idx].a; form.elements.aAr.value=list[idx].aAr||"";
    form.elements.status.value=list[idx].status==="hidden"?"hidden":"published";
    document.querySelector("#faq-admin-cancel").hidden=false;
    form.scrollIntoView({behavior:"smooth"}); return;
  }
  if(attr.endsWith("up")||attr.endsWith("down")){
    const j=idx+(attr.endsWith("up")?-1:1); if(j<0||j>=list.length) return;
    [list[idx],list[j]]=[list[j],list[idx]];
  } else if(attr.endsWith("toggle")){
    list[idx].status=list[idx].status==="hidden"?"published":"hidden";
  } else {
    siteSettings.faqs=list.filter(f=>f.id!==id);
  }
  await persistAdminFaqs();
});

/* ---------- Edit website text + contact settings ---------- */
const CONTENT_GROUPS=[
  ["Announcement & hero",[["announcement","Announcement bar"],["heroEyebrow","Hero eyebrow"],["heroHeadline","Hero headline",1],["heroDescription","Hero description",1],["heroCtaExplore","Hero button 1"],["heroCtaDesigns","Hero button 2"],["heroCtaPhoto","Hero link"]]],
  ["Slideshow captions",[["slideCaption1","Slide 1 caption"],["slideCaption2","Slide 2 caption"],["slideCaption3","Slide 3 caption"],["slideCaption4","Slide 4 caption"]]],
  ["Collection & pieces",[["collectionEyebrow","Collection eyebrow"],["collectionTitle","Collection heading",1],["piecesEyebrow","Pieces eyebrow"],["piecesTitle","Pieces heading",1]]],
  ["Services",[["servicesEyebrow","Services eyebrow"],["servicesTitle","Services heading",1],["servicesIntro","Services intro",1]]],
  ["Designs & 3D renders",[["designsEyebrow","Designs eyebrow"],["designsTitle","Designs heading",1],["designsIntro","Designs intro",1]]],
  ["Virtual studio & showroom",[["studioEyebrow","Studio eyebrow"],["studioTitle","Studio heading",1],["showroomEyebrow","Showroom eyebrow"],["showroomTitle","Showroom heading",1],["showroomText","Showroom text",1]]],
  ["Story, newsletter & footer",[["storyEyebrow","Story eyebrow"],["storyTitle","Story heading",1],["newsletterEyebrow","Newsletter eyebrow"],["newsletterTitle","Newsletter heading",1],["newsletterText","Newsletter text",1],["footerTagline","Footer tagline",1],["footerCopyright","Footer copyright"]]],
];
const CONTACT_FIELDS_UI=[
  ["businessName","Business name"],["phone","Phone"],["whatsapp","WhatsApp number"],
  ["email","Email"],["address","Address"],["city","City"],["workingHours","Working hours"],
  ["mapsUrl","Google Maps / directions URL"],["instagramUrl","Instagram URL"],
  ["tiktokUrl","TikTok URL"],["xUrl","X (Twitter) URL"],["facebookUrl","Facebook URL"],
];
function captureSettingsForms(){
  document.querySelectorAll("#content-form [data-content-field]").forEach(el=>{
    const [lang,field]=el.dataset.contentField.split(":");
    if(siteSettings.content[lang]) siteSettings.content[lang][field]=el.value;
  });
  document.querySelectorAll("#contact-form [data-contact-field]").forEach(el=>{
    siteSettings.contact[el.dataset.contactField]=el.value;
  });
}
function renderSettingsForms(){
  const cform=document.querySelector("#content-form");
  if(cform){
    cform.innerHTML=CONTENT_GROUPS.map(([group,fields])=>`
      <h3 class="content-group-title">${esc(t("group_"+group))}</h3>
      ${fields.map(([field,label,multiline])=>{
        const value=siteSettings.content[contentLang]?.[field]||"";
        const dir=contentLang==="ar"?' dir="rtl"':"";
        return multiline
          ? `<label>${esc(t("field_"+field))}<textarea data-content-field="${contentLang}:${field}" rows="2" maxlength="600"${dir}>${esc(value)}</textarea></label>`
          : `<label>${esc(t("field_"+field))}<input data-content-field="${contentLang}:${field}" value="${esc(value)}" maxlength="220"${dir} /></label>`;
      }).join("")}`).join("");
  }
  const contactForm=document.querySelector("#contact-form");
  if(contactForm){
    contactForm.innerHTML=CONTACT_FIELDS_UI.map(([field])=>`
      <label>${esc(t("contactField_"+field))}<input data-contact-field="${field}" value="${esc(siteSettings.contact[field]||"")}" maxlength="300" />${field==="whatsapp"?'<span class="current-file">Used by “Order via WhatsApp” buttons on products and in the bag. Include country code.</span>':""}</label>`).join("");
  }
  document.querySelectorAll("[data-content-lang]").forEach(btn=>{
    btn.classList.toggle("is-active",btn.dataset.contentLang===contentLang);
  });
}
async function saveSettings(errorSelector){
  captureSettingsForms();
  const err=document.querySelector(errorSelector); if(err) err.textContent="";
  try{
    siteSettings=await api("/api/admin/site-settings",{method:"PUT",headers:{"Content-Type":"application/json"},
      body:JSON.stringify({content:siteSettings.content,contact:siteSettings.contact,categories:siteSettings.categories,faqs:siteSettings.faqs})});
    renderSettingsForms(); renderAdminCategories(); renderAdminFaqs(); renderAll();
    notify(t("settingsSaved"));
  }catch(error){ if(err) err.textContent=error.message; else notify(error.message); }
}
async function resetSettings(errorSelector){
  if(!confirm(t("confirmResetSettings"))) return;
  const err=document.querySelector(errorSelector); if(err) err.textContent="";
  try{
    siteSettings=await api("/api/admin/site-settings/reset",{method:"POST"});
    renderSettingsForms();
    notify(t("settingsReset"));
  }catch(error){ if(err) err.textContent=error.message; else notify(error.message); }
}
document.querySelectorAll("[data-content-lang]").forEach(btn=>btn.addEventListener("click",()=>{
  captureSettingsForms();
  contentLang=btn.dataset.contentLang;
  renderSettingsForms();
}));
document.querySelector("#content-save")?.addEventListener("click",()=>saveSettings("#content-error"));
document.querySelector("#contact-save")?.addEventListener("click",()=>saveSettings("#contact-error"));
document.querySelector("#content-reset")?.addEventListener("click",()=>resetSettings("#content-error"));
document.querySelector("#contact-reset")?.addEventListener("click",()=>resetSettings("#contact-error"));
let focusedBeforeAdminModal=null;
function openModal(){ focusedBeforeAdminModal=document.activeElement; modal.classList.add("is-open"); modal.setAttribute("aria-hidden","false"); document.body.classList.add("is-locked"); modal.querySelector("input,select,textarea,button")?.focus(); }
function closeModal(){ disposeAdminViewer(); modal.classList.remove("is-open"); modal.setAttribute("aria-hidden","true"); document.body.classList.remove("is-locked"); editingId=null; focusedBeforeAdminModal?.focus(); }
const options=(list,current)=>list.map(o=>`<option value="${esc(o)}" ${o===current?"selected":""}>${esc(catLabel(o))}</option>`).join("");
const MODEL_ACCEPT=".glb,.gltf,.obj,.mtl,.stl,.ply,.fbx,.dae,.3ds,.usdz,.zip,.png,.jpg,.jpeg,.webp";
function fileField(label,name,accept,currentUrl,removeName,multiple=false){
  return `<label>${esc(label)}<input name="${name}" type="file" accept="${accept}" ${multiple?"multiple":""} />
    ${currentUrl?`<span class="current-file">${t("current")} <a href="${esc(currentUrl)}" target="_blank" rel="noopener">${esc(decodeURIComponent(currentUrl.split("/").pop()))}</a></span>
    <span class="check-line"><input type="checkbox" name="${removeName}" value="1" /> ${t("removeCurrentFile")}</span>`:""}</label>`;
}
function modelPreviewBox(item){
  return `<div class="model-preview-box" id="model-preview-box">
    <div class="model-preview-controls">
      <button type="button" class="button button-outline" id="preview-3d-button">${t("preview3d")}</button>
      <button type="button" class="mini-button" id="admin-model-autorotate" aria-pressed="false">${t("autoRotate")}</button>
      <button type="button" class="mini-button" id="admin-model-reset">${t("resetView")}</button>
      <button type="button" class="mini-button" id="admin-model-wireframe" aria-pressed="false">${t("wireframe")}</button>
      <button type="button" class="mini-button" id="admin-model-fullscreen">${t("fullscreen")}</button>
      <span class="current-file" id="model-files-note">${item?.model_url?t("modelReady",{format:(item.model_format||"3D").toUpperCase()}):t("chooseModelFirst")}</span>
    </div>
    <div class="model-preview-host" id="admin-model-host" hidden>
      <div class="viewer3d-overlay" id="admin-model-overlay" hidden>
        <div class="viewer3d-spinner" aria-hidden="true"></div>
        <p class="viewer3d-status" id="admin-model-status" role="status"></p>
        <div class="viewer3d-progress"><span id="admin-model-progress-bar"></span></div>
      </div>
    </div>
    <p class="model-format-help">${t("helpFormats")}</p>
  </div>`;
}
let adminViewer=null, adminViewerItem=null;
function setAdminOverlay(pct,errorText=""){
  const overlay=document.querySelector("#admin-model-overlay");
  if(!overlay) return;
  const status=document.querySelector("#admin-model-status");
  const bar=document.querySelector("#admin-model-progress-bar");
  if(pct===null&&!errorText){ overlay.hidden=true; overlay.classList.remove("is-error"); return; }
  overlay.hidden=false;
  overlay.classList.toggle("is-error",Boolean(errorText));
  if(status) status.textContent=errorText||(pct>0?t("loading3d",{n:pct}):t("loading3dPlain"));
  if(bar) bar.style.width=`${pct||0}%`;
}
function disposeAdminViewer(){
  if(adminViewer){ adminViewer.dispose(); adminViewer=null; }
  adminViewerItem=null;
}
async function previewAdminModel(){
  const input=form.querySelector('input[name="model"]');
  const files=input?.files?.length?[...input.files]:[];
  const host=document.querySelector("#admin-model-host");
  if(!host) return;
  if(!files.length&&!adminViewerItem?.model_url){ notify(t("chooseModelFirst")); return; }
  host.hidden=false;
  try{
    if(!adminViewer){
      const {createModelViewer}=await import("./viewer3d.js");
      adminViewer=createModelViewer(host,{
        room:"studio",
        onProgress:pct=>setAdminOverlay(pct),
        onError:()=>setAdminOverlay(null,t("modelFail")),
        onLoad:format=>{
          const note=document.querySelector("#model-files-note");
          if(note) note.textContent=t("modelReady",{format:format.toUpperCase()});
        },
      });
      if(!adminViewer){ setAdminOverlay(null,t("webglFail")); return; }
    }
    if(files.length) adminViewer.load({files});
    else adminViewer.load({url:adminViewerItem.model_url,format:adminViewerItem.model_format,assets:adminViewerItem.model_assets||[]});
    requestAnimationFrame(()=>adminViewer?.resize());
    host.scrollIntoView({behavior:"smooth",block:"nearest"});
  }catch(error){
    console.error(error);
    setAdminOverlay(null,t("modelFail"));
  }
}
function productForm(item=null){
  return `
    <label>${t("pieceName")}<input name="name" value="${esc(item?.name||"")}" required maxlength="120" /></label>
    <div class="form-row">
      <label>${t("category")}<select name="category">${catOptions("furniture",item?.category||"living")}</select></label>
      <label>${t("priceSar")}<input name="price" type="number" min="0" step="1" value="${Number(item?.price||0)}" required /></label>
    </div>
    <label>${t("shortDetail")}<input name="detail" value="${esc(item?.detail||"")}" maxlength="160" placeholder="${esc(t("detailPlaceholder"))}" /></label>
    <label>${t("description")}<textarea name="description" rows="3" maxlength="1200">${esc(item?.description||"")}</textarea></label>
    <label>${t("visibility")}<select name="status"><option value="active" ${item?.status!=="hidden"?"selected":""}>${t("publishedOnSite")}</option><option value="hidden" ${item?.status==="hidden"?"selected":""}>${t("hiddenDraft")}</option></select></label>
    ${fileField(t("productPhoto"),"image","image/jpeg,image/png,image/webp,image/gif,image/avif",item?.image_url?.startsWith("/data/")?item.image_url:null,"remove_image")}
    <label>${t("orPhotoUrl")}<input name="image_url" type="url" placeholder="https://…" value="${esc(item?.image_url&&!item.image_url.startsWith("/data/")?item.image_url:"")}" /></label>
    ${fileField(t("modelField"),"model",MODEL_ACCEPT,item?.model_url,"remove_model",true)}
    ${modelPreviewBox(item)}
    ${fileField(t("roomModelField"),"roomModel",MODEL_ACCEPT,item?.room_model_url,"remove_room_model",true)}
    <p class="form-error" id="admin-form-error" role="alert"></p>
    <button class="button button-gold" type="submit">${item?t("saveChanges"):t("addFurniture")} ↗</button>`;
}
let designRenders=[], designCoverUrl="";
function renderEditorHtml(){
  if(!designRenders.length) return `<p class="current-file">${t("noRendersYet")}</p>`;
  return `<div class="render-thumbs">${designRenders.map((url,i)=>`
    <div class="render-thumb${url===designCoverUrl?" is-cover":""}">
      <img src="${esc(safeImg(url))}" alt="" />
      ${url===designCoverUrl?`<span class="render-cover-tag">${t("coverImage")}</span>`:""}
      <div class="render-thumb-actions">
        <button type="button" data-render-move="${i}:-1" ${i===0?"disabled":""} aria-label="${t("moveRenderLeft")}">←</button>
        <button type="button" data-render-move="${i}:1" ${i===designRenders.length-1?"disabled":""} aria-label="${t("moveRenderRight")}">→</button>
        <button type="button" data-render-cover="${i}">${t("setAsCover")}</button>
        <button type="button" class="delete-action" data-render-remove="${i}">${t("remove")}</button>
      </div>
    </div>`).join("")}</div>`;
}
function refreshRenderEditor(){
  const wrap=document.querySelector("#render-editor-list");
  if(wrap) wrap.innerHTML=renderEditorHtml();
  const keep=document.querySelector("#existing-renders");
  if(keep) keep.value=JSON.stringify(designRenders);
  const cover=document.querySelector("#cover-url");
  if(cover) cover.value=designCoverUrl||"";
}
function projectForm(item=null){
  designRenders=[...(item?.renders||[])];
  designCoverUrl=item?.image_url||designRenders[0]||"";
  return `
    <label>${t("designTitle")}<input name="title" value="${esc(item?.title||"")}" required maxlength="140" /></label>
    <div class="form-row">
      <label>${t("roomType")}<select name="type">${catOptions("designs",item?.type||"living")}</select></label>
      <label>${t("location")}<input name="location" value="${esc(item?.location||"")}" maxlength="160" /></label>
    </div>
    <label>${t("summary")}<textarea name="summary" rows="3" maxlength="1200">${esc(item?.summary||"")}</textarea></label>
    <label>${t("visibility")}<select name="status"><option value="active" ${item?.status!=="hidden"?"selected":""}>${t("publishedOnSite")}</option><option value="hidden" ${item?.status==="hidden"?"selected":""}>${t("hiddenDraft")}</option></select></label>
    ${fileField(t("coverPhoto"),"image","image/jpeg,image/png,image/webp,image/gif,image/avif",item?.image_url?.startsWith("/data/")?item.image_url:null,"remove_image")}
    <label>${t("orCoverUrl")}<input name="image_url" type="url" placeholder="https://…" value="${esc(item?.image_url&&!item.image_url.startsWith("/data/")?item.image_url:"")}" /></label>
    <div class="render-editor">
      <span class="render-editor-title">${t("rendersEditorTitle")}</span>
      <div id="render-editor-list"></div>
      <label>${t("uploadRenders")}<input name="renders" type="file" accept="image/jpeg,image/png,image/webp,image/gif,image/avif" multiple /></label>
      <span class="current-file" id="renders-selected"></span>
      <input type="hidden" name="existing_renders" id="existing-renders" value="[]" />
      <input type="hidden" name="cover_url" id="cover-url" value="" />
    </div>
    ${fileField(t("designModelField"),"model",MODEL_ACCEPT,item?.model_url,"remove_model",true)}
    ${modelPreviewBox(item)}
    <p class="form-error" id="admin-form-error" role="alert"></p>
    <button class="button button-gold" type="submit">${item?t("saveChanges"):t("addDesign")} ↗</button>`;
}
function showProductForm(item=null){ disposeAdminViewer(); adminViewerItem=item; editingId=item?.id||null; document.querySelector("#admin-form-eyebrow").textContent=t("collection"); document.querySelector("#admin-form-title").textContent=item?t("editFurniture"):t("addFurniture"); form.innerHTML=productForm(item); openModal(); }
function showProjectForm(item=null){ disposeAdminViewer(); adminViewerItem=item; editingId=item?.id||null; document.querySelector("#admin-form-eyebrow").textContent=t("designsRenders"); document.querySelector("#admin-form-title").textContent=item?t("editDesign"):t("addDesign"); form.innerHTML=projectForm(item); refreshRenderEditor(); openModal(); }

document.querySelector("#login-form").addEventListener("submit",async e=>{
  e.preventDefault(); const d=new FormData(e.currentTarget);
  try{ const r=await api("/api/admin/login",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({username:d.get("username"),password:d.get("password")})});
    sessionInfo={...sessionInfo,authenticated:true,configured:true,needsSetup:false,username:r.username,authSource:r.authSource,user:r.user}; showDashboard(); }
  catch(err){ document.querySelector("#login-error").textContent=err.message; }
});
document.querySelector("#setup-form").addEventListener("submit",async e=>{
  e.preventDefault(); const d=new FormData(e.currentTarget);
  try{ const r=await api("/api/admin/setup",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({username:d.get("username"),password:d.get("password"),confirmPassword:d.get("confirmPassword")})});
    sessionInfo={authenticated:true,configured:true,needsSetup:false,username:r.username,authSource:r.authSource,user:r.user};
    showDashboard(); notify(t("accountCreated")); }
  catch(err){ document.querySelector("#setup-error").textContent=err.message; }
});
document.querySelector("#change-password-form").addEventListener("submit",async e=>{
  e.preventDefault(); const d=new FormData(e.currentTarget); const err=document.querySelector("#change-password-error"); err.textContent="";
  try{ await api("/api/admin/change-password",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({currentPassword:d.get("currentPassword"),newPassword:d.get("newPassword"),confirmPassword:d.get("confirmPassword")})});
    e.currentTarget.reset(); notify(t("passwordChanged")); }
  catch(error){ err.textContent=error.message; }
});
document.querySelector("#logout-button").addEventListener("click",async()=>{ await api("/api/admin/logout",{method:"POST"}).catch(()=>{}); adminShell.hidden=true; loginScreen.hidden=false; sessionInfo.authenticated=false; document.addEventListener("aqiq:langchange",()=>{
  if(!adminShell.hidden){
    captureInquiryEdits(); captureSettingsForms();
    renderAll(); renderSettingsForms();
    document.querySelector(`.admin-nav button[data-view="${activeView}"]`)?.click();
    document.querySelector("#signed-in").textContent=sessionInfo.username?t("welcomeUser",{name:sessionInfo.username}):"";
  }
});

checkSession(); });
document.querySelectorAll(".admin-nav button").forEach(btn=>btn.addEventListener("click",()=>{
  activeView=btn.dataset.view;
  document.querySelectorAll(".admin-nav button").forEach(b=>b.classList.toggle("is-active",b===btn));
  document.querySelectorAll(".admin-view").forEach(v=>v.classList.remove("is-active"));
  document.querySelector(`#${activeView}-view`)?.classList.add("is-active");
  const names={mail:["Company mail","Mail",""],employees:["Team","Employees",""],products:[t("collection"),t("furniture"),t("addFurnitureArrow")],projects:[t("portfolio"),t("designsRenders"),t("addDesignArrow")],inquiries:[t("clientRequests"),t("inquiries"),""],categories:["Website","Categories",""],faq:["Website","FAQ",""],content:[t("website"),t("editWebsiteText"),""],contact:[t("website"),t("contactLocation"),""],settings:[t("site"),t("settingsHelp"),""]};
  document.querySelector("#admin-eyebrow").textContent=names[activeView][0];
  document.querySelector("#admin-title").textContent=names[activeView][1];
  const add=document.querySelector("#add-button"); add.hidden=["settings","inquiries","content","contact","mail","employees","categories","faq"].includes(activeView); if(activeView==="categories")renderAdminCategories(); if(activeView==="faq")renderAdminFaqs(); add.textContent=names[activeView][2];
}));
document.querySelector("#add-button").addEventListener("click",()=>{ if(activeView==="products")showProductForm(); if(activeView==="projects")showProjectForm(); });
document.querySelector("#quick-actions")?.addEventListener("click",e=>{
  const action=e.target.closest("[data-quick]")?.dataset.quick; if(!action) return;
  if(action==="add-product") showProductForm();
  else if(action==="add-design") showProjectForm();
  else document.querySelector(`.admin-nav button[data-view="${action}"]`)?.click();
});
document.querySelector("#admin-search").addEventListener("input",e=>{ searchTerm=e.target.value.trim().toLowerCase(); captureInquiryEdits(); renderProducts(); renderProjects(); renderInquiries(); });
document.querySelector("#inquiry-status-filter")?.addEventListener("change",e=>{ inquiryStatusFilter=e.target.value; captureInquiryEdits(); renderInquiries(); });
document.querySelector("#admin-close").addEventListener("click",closeModal);
modal.addEventListener("click",e=>{ if(e.target===modal) closeModal(); });
document.addEventListener("keydown",e=>{
  if(!modal.classList.contains("is-open")) return;
  if(e.key==="Escape") closeModal();
  if(e.key==="Tab"){
    const focusable=[...modal.querySelectorAll('a[href],button:not([disabled]),input,select,textarea,[tabindex]:not([tabindex="-1"])')].filter(el=>el.offsetParent!==null);
    if(focusable.length){ const first=focusable[0],last=focusable[focusable.length-1];
      if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}
      else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();} }
  }
});
form.addEventListener("submit",async e=>{
  e.preventDefault(); const err=document.querySelector("#admin-form-error"); err.textContent="";
  const submit=form.querySelector("[type=submit]"); submit.disabled=true;
  try{
    const endpoint=activeView==="projects"?(editingId?`/api/admin/projects/${encodeURIComponent(editingId)}`:"/api/admin/projects"):(editingId?`/api/admin/products/${encodeURIComponent(editingId)}`:"/api/admin/products");
    await api(endpoint,{method:editingId?"PUT":"POST",body:new FormData(form)});
    closeModal(); await loadContent(); notify(t("savedUpdated"));
  }catch(error){ err.textContent=error.message; }
  finally{ submit.disabled=false; }
});
async function toggleStatus(kind,item){
  const fd=new FormData();
  if(kind==="products"){ fd.set("name",item.name); fd.set("category",item.category); fd.set("price",item.price); fd.set("detail",item.detail||""); fd.set("description",item.description||""); }
  else { fd.set("title",item.title); fd.set("type",item.type); fd.set("location",item.location||""); fd.set("summary",item.summary||""); fd.set("existing_renders",JSON.stringify(item.renders||[])); fd.set("cover_url",item.image_url||""); }
  fd.set("status",item.status==="active"?"hidden":"active");
  await api(`/api/admin/${kind}/${encodeURIComponent(item.id)}`,{method:"PUT",body:fd});
  await loadContent(); notify(item.status==="active"?t("hiddenFromSite"):t("publishedOnWebsite"));
}
form.addEventListener("click",e=>{
  if(e.target.closest("#preview-3d-button")) previewAdminModel();
  const autoBtn=e.target.closest("#admin-model-autorotate");
  if(autoBtn){ const on=autoBtn.getAttribute("aria-pressed")!=="true"; autoBtn.setAttribute("aria-pressed",String(on)); adminViewer?.setAutoRotate(on); }
  if(e.target.closest("#admin-model-reset")) adminViewer?.resetView();
  const wireBtn=e.target.closest("#admin-model-wireframe");
  if(wireBtn){ const on=wireBtn.getAttribute("aria-pressed")!=="true"; wireBtn.setAttribute("aria-pressed",String(on)); adminViewer?.setWireframe(on); }
  if(e.target.closest("#admin-model-fullscreen")) adminViewer?.fullscreen();
  const move=e.target.closest("[data-render-move]"), cover=e.target.closest("[data-render-cover]"), remove=e.target.closest("[data-render-remove]");
  if(move){ const [i,step]=move.dataset.renderMove.split(":").map(Number); const j=i+step;
    if(j>=0&&j<designRenders.length){ [designRenders[i],designRenders[j]]=[designRenders[j],designRenders[i]]; refreshRenderEditor(); } }
  if(cover){ designCoverUrl=designRenders[Number(cover.dataset.renderCover)]||designCoverUrl; refreshRenderEditor(); }
  if(remove){ const [gone]=designRenders.splice(Number(remove.dataset.renderRemove),1);
    if(gone===designCoverUrl) designCoverUrl=designRenders[0]||""; refreshRenderEditor(); }
});
form.addEventListener("change",e=>{
  if(e.target.name==="model"){
    const n=e.target.files?.length||0;
    const note=document.querySelector("#model-files-note");
    if(note) note.textContent=n?t("modelFilesSelected",{n}):t("chooseModelFirst");
  }
  if(e.target.name==="renders"){
    const n=e.target.files?.length||0;
    const label=document.querySelector("#renders-selected");
    if(label) label.textContent=n?t("rendersSelected",{n}):"";
  }
});
document.addEventListener("click",async e=>{
  const ep=e.target.closest("[data-edit-product]"), dp=e.target.closest("[data-delete-product]"), tp=e.target.closest("[data-toggle-product]");
  const ej=e.target.closest("[data-edit-project]"), dj=e.target.closest("[data-delete-project]"), tj=e.target.closest("[data-toggle-project]");
  try{
    if(ep) showProductForm(content.products.find(i=>i.id===ep.dataset.editProduct));
    if(ej) showProjectForm(content.projects.find(i=>i.id===ej.dataset.editProject));
    if(tp) await toggleStatus("products",content.products.find(i=>i.id===tp.dataset.toggleProduct));
    if(tj) await toggleStatus("projects",content.projects.find(i=>i.id===tj.dataset.toggleProject));
    const saveInquiry=e.target.closest("[data-inquiry-save]"), deleteInquiry=e.target.closest("[data-inquiry-delete]");
    if(saveInquiry){
      const id=saveInquiry.dataset.inquirySave;
      const status=document.querySelector(`[data-inquiry-status="${CSS.escape(id)}"]`)?.value;
      const notes=document.querySelector(`[data-inquiry-notes="${CSS.escape(id)}"]`)?.value||"";
      await api(`/api/admin/inquiries/${encodeURIComponent(id)}`,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({status,notes})});
      await loadContent(); notify(t("inquiryUpdated"));
    }
    if(deleteInquiry&&confirm(t("confirmDeleteInquiry"))){
      await api(`/api/admin/inquiries/${encodeURIComponent(deleteInquiry.dataset.inquiryDelete)}`,{method:"DELETE"});
      await loadContent(); notify(t("inquiryDeleted"));
    }
    if(dp&&confirm(t("confirmDeleteFurniture"))){ await api(`/api/admin/products/${encodeURIComponent(dp.dataset.deleteProduct)}`,{method:"DELETE"}); await loadContent(); notify(t("furnitureDeleted")); }
    if(dj&&confirm(t("confirmDeleteDesign"))){ await api(`/api/admin/projects/${encodeURIComponent(dj.dataset.deleteProject)}`,{method:"DELETE"}); await loadContent(); notify(t("designDeleted")); }
  }catch(error){ notify(error.message,"error"); }
});
document.addEventListener("aqiq:langchange",()=>{
  if(!adminShell.hidden){
    captureInquiryEdits(); captureSettingsForms();
    renderAll(); renderSettingsForms();
    document.querySelector(`.admin-nav button[data-view="${activeView}"]`)?.click();
    document.querySelector("#signed-in").textContent=sessionInfo.username?t("welcomeUser",{name:sessionInfo.username}):"";
  }
});
// ---------- Internal mail + employees ----------
let mailFolder="inbox", mailMessages=[], mailCurrent=null, directory=[];
const mailDate=v=>{try{return new Date(v).toLocaleString([], {day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"});}catch{return v||"";}};
function updateMailBadge(counts){
  window.__mailUnread=counts?.unread||0;
  const b=document.querySelector("#mail-badge");
  if(b){ b.textContent=window.__mailUnread; b.hidden=!window.__mailUnread; }
  const c=document.querySelector("#mail-inbox-count");
  if(c) c.textContent=counts?.unread?`(${counts.unread} new)`:"";
}
async function loadMail(){
  try{
    const q=document.querySelector("#mail-search")?.value.trim()||"";
    const r=await api(`/api/admin/mail?folder=${mailFolder}${q?`&q=${encodeURIComponent(q)}`:""}`);
    mailMessages=r.messages; updateMailBadge(r.counts);
    const note=document.querySelector("#mail-note");
    if(note) note.innerHTML=r.smtpConfigured
      ? `Internal company mail for <strong>@${esc(r.companyDomain)}</strong> accounts. External sending is on (SMTP configured). Receiving outside email still needs a mail provider — see FREE-GO-LIVE.md.`
      : `Free internal company mail between employee accounts (<strong>@${esc(r.companyDomain)}</strong>). It works now with no provider. To also send to outside addresses, add free SMTP settings on the server — see FREE-GO-LIVE.md.`;
    renderMailList();
  }catch(e){ /* mail loads after login */ }
}
function renderMailList(){
  const el=document.querySelector("#mail-list"); if(!el) return;
  el.innerHTML=mailMessages.length?mailMessages.map(m=>`
    <button type="button" class="mail-item ${m.isRead?"":"is-unread"}" data-mail-open="${esc(m.id)}">
      <span class="mail-from"><span>${m.starred?"★ ":""}${esc(mailFolder==="sent"?("To: "+([...m.recipients.map(r=>r.name),...m.externalTo].join(", ")||"—")):m.senderName)}</span><span>${esc(mailDate(m.createdAt))}</span></span>
      <div class="mail-subject">${esc(m.subject)}</div>
      <div class="mail-preview">${esc(m.body.slice(0,90))}${m.attachments.length?" 📎":""}</div>
    </button>`).join(""):`<p class="empty-note">No messages here yet. Tap Compose to write to your team.</p>`;
}
async function openMail(id){
  try{
    const r=await api(`/api/admin/mail/${encodeURIComponent(id)}`);
    mailCurrent=r.message; updateMailBadge(r.counts);
    const m=r.message;
    document.querySelector("#mail-reading").innerHTML=`
      <h2>${esc(m.subject)}</h2>
      <div class="mail-meta"><strong style="color:var(--ink)">${esc(m.senderName)}</strong> &lt;${esc(m.senderEmail)}&gt;<br>
      To: ${esc([...m.recipients.map(x=>`${x.name} <${x.email}>`),...m.externalTo].join(", ")||"—")}<br>${esc(mailDate(m.createdAt))}</div>
      <div class="mail-body">${esc(m.body)}</div>
      ${m.attachments.map(a=>`<a class="mail-attach" href="api/admin/mail/attachments/${encodeURIComponent(a.id)}">📎 ${esc(a.filename)} (${Math.max(1,Math.round(a.size/1024))} KB)</a>`).join("")}
      <div class="mail-actions">
        <button type="button" data-mail-reply>↩ Reply</button>
        <button type="button" data-mail-forward>Forward</button>
        <button type="button" data-mail-star>${m.starred?"★ Starred":"☆ Star"}</button>
        <button type="button" data-mail-archive>${m.archived?"Unarchive":"Archive"}</button>
        <button type="button" data-mail-unread>Mark unread</button>
        <button type="button" data-mail-delete>Delete</button>
      </div>`;
    loadMail();
  }catch(e){ notify(e.message,"error"); }
}
async function mailPatch(body){
  if(!mailCurrent) return;
  const r=await api(`/api/admin/mail/${encodeURIComponent(mailCurrent.id)}`,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)});
  updateMailBadge(r.counts); await loadMail();
}
async function openCompose(prefill={}){
  try{ const r=await api("/api/admin/directory"); directory=r.users; }catch{ directory=[]; }
  const sel=document.querySelector("#compose-to");
  sel.innerHTML=`<option value="all">👥 All employees</option>`+directory.filter(u=>u.id!==sessionInfo.user?.id)
    .map(u=>`<option value="${esc(u.email)}">${esc(u.name)} &lt;${esc(u.email)}&gt;${u.role==="admin"?" (admin)":""}</option>`).join("");
  if(prefill.to) [...sel.options].forEach(o=>o.selected=prefill.to.includes(o.value));
  document.querySelector("#compose-external").value=prefill.external||"";
  document.querySelector("#compose-subject").value=prefill.subject||"";
  document.querySelector("#compose-body").value=prefill.body||"";
  document.querySelector("#compose-error").textContent="";
  document.querySelector("#compose-form").dataset.replyTo=prefill.replyToId||"";
  const modalEl=document.querySelector("#compose-modal");
  modalEl.classList.add("is-open"); modalEl.setAttribute("aria-hidden","false");
  document.querySelector("#compose-subject").focus();
}
function closeCompose(){ const m=document.querySelector("#compose-modal"); m.classList.remove("is-open"); m.setAttribute("aria-hidden","true"); }
document.querySelector("#mail-compose")?.addEventListener("click",()=>openCompose());
document.querySelector("#compose-close")?.addEventListener("click",closeCompose);
document.querySelector("#compose-modal")?.addEventListener("click",e=>{ if(e.target.id==="compose-modal") closeCompose(); });
document.querySelectorAll("[data-mail-folder]").forEach(b=>b.addEventListener("click",()=>{
  mailFolder=b.dataset.mailFolder;
  document.querySelectorAll("[data-mail-folder]").forEach(x=>x.classList.toggle("is-active",x===b));
  loadMail();
}));
let mailSearchTimer;
document.querySelector("#mail-search")?.addEventListener("input",()=>{ clearTimeout(mailSearchTimer); mailSearchTimer=setTimeout(loadMail,300); });
document.querySelector("#compose-form")?.addEventListener("submit",async e=>{
  e.preventDefault();
  const err=document.querySelector("#compose-error"); err.textContent="";
  const to=[...document.querySelector("#compose-to").selectedOptions].map(o=>o.value);
  const external=document.querySelector("#compose-external").value.trim();
  if(external) to.push(external);
  const fd=new FormData();
  fd.set("to",JSON.stringify(to));
  fd.set("subject",document.querySelector("#compose-subject").value);
  fd.set("body",document.querySelector("#compose-body").value);
  fd.set("replyToId",e.currentTarget.dataset.replyTo||"");
  for(const f of document.querySelector("#compose-attachments").files) fd.append("attachments",f);
  try{
    const r=await api("/api/admin/mail",{method:"POST",body:fd});
    closeCompose(); e.currentTarget.reset(); updateMailBadge(r.counts);
    notify(r.warning||"Mail sent ✓", r.warning?"error":"success");
    mailFolder="sent";
    document.querySelectorAll("[data-mail-folder]").forEach(x=>x.classList.toggle("is-active",x.dataset.mailFolder==="sent"));
    loadMail();
  }catch(error){ err.textContent=error.message; }
});
document.addEventListener("click",async e=>{
  const open=e.target.closest("[data-mail-open]");
  if(open){ openMail(open.dataset.mailOpen); return; }
  try{
    if(e.target.closest("[data-mail-reply]")&&mailCurrent)
      openCompose({to:[mailCurrent.senderEmail],subject:mailCurrent.subject.startsWith("Re:")?mailCurrent.subject:"Re: "+mailCurrent.subject,
        body:`\n\n— On ${mailDate(mailCurrent.createdAt)}, ${mailCurrent.senderName} wrote:\n${mailCurrent.body.split("\n").map(l=>"> "+l).join("\n")}`,replyToId:mailCurrent.id});
    else if(e.target.closest("[data-mail-forward]")&&mailCurrent)
      openCompose({subject:"Fwd: "+mailCurrent.subject,body:`Forwarded message from ${mailCurrent.senderName} <${mailCurrent.senderEmail}>:\n\n${mailCurrent.body}`});
    else if(e.target.closest("[data-mail-star]")){ await mailPatch({starred:!mailCurrent.starred}); openMail(mailCurrent.id); }
    else if(e.target.closest("[data-mail-archive]")){ await mailPatch({archived:!mailCurrent.archived}); notify(mailCurrent.archived?"Moved to Inbox":"Archived"); }
    else if(e.target.closest("[data-mail-unread]")){ await mailPatch({read:false}); notify("Marked unread"); }
    else if(e.target.closest("[data-mail-delete]")&&confirm("Delete this message from your mailbox?")){
      await mailPatch({deleted:true}); mailCurrent=null;
      document.querySelector("#mail-reading").innerHTML=`<p class="empty-note">Message deleted.</p>`; notify("Deleted");
    }
  }catch(error){ notify(error.message,"error"); }
});
async function loadEmployees(){
  if(!isAdmin()) return;
  try{
    const r=await api("/api/admin/employees");
    const el=document.querySelector("#employee-list"); if(!el) return;
    el.innerHTML=r.employees.map(u=>`
      <div class="employee-row">
        <div><strong>${esc(u.name)}</strong> ${u.isOwner?'<span class="badge">Owner</span>':""} <span class="badge ${u.active?"":"hidden-badge"}">${u.active?esc(u.role):"Deactivated"}</span>
        <small>${esc(u.email)} · username: ${esc(u.username)}${u.mustChangePassword?" · must change password":""}</small></div>
        ${u.isOwner?"":`<div class="admin-card-actions">
          <button type="button" data-emp-role="${esc(u.id)}" data-role="${u.role==="admin"?"employee":"admin"}">Make ${u.role==="admin"?"employee":"admin"}</button>
          <button type="button" data-emp-active="${esc(u.id)}" data-active="${u.active?"0":"1"}">${u.active?"Deactivate":"Reactivate"}</button>
          <button type="button" data-emp-reset="${esc(u.id)}">Reset password</button>
          <button type="button" class="delete-action" data-emp-delete="${esc(u.id)}">Delete</button>
        </div>`}
      </div>`).join("");
  }catch(e){ notify(e.message,"error"); }
}
document.querySelector("#employee-form")?.addEventListener("submit",async e=>{
  e.preventDefault(); const err=document.querySelector("#employee-error"); err.textContent="";
  const d=new FormData(e.currentTarget);
  try{
    const r=await api("/api/admin/employees",{method:"POST",headers:{"Content-Type":"application/json"},
      body:JSON.stringify({name:d.get("name"),username:d.get("username"),role:d.get("role"),password:d.get("password")})});
    e.currentTarget.reset(); loadEmployees();
    notify(`Employee added: ${r.employee.email} — share their username + temporary password with them.`);
  }catch(error){ err.textContent=error.message; }
});
document.addEventListener("click",async e=>{
  const role=e.target.closest("[data-emp-role]"), act=e.target.closest("[data-emp-active]"),
        reset=e.target.closest("[data-emp-reset]"), del=e.target.closest("[data-emp-delete]");
  try{
    if(role){ await api(`/api/admin/employees/${encodeURIComponent(role.dataset.empRole)}`,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({role:role.dataset.role})}); loadEmployees(); notify("Role updated"); }
    else if(act){ await api(`/api/admin/employees/${encodeURIComponent(act.dataset.empActive)}`,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({active:act.dataset.active==="1"})}); loadEmployees(); notify(act.dataset.active==="1"?"Employee reactivated":"Employee deactivated — they can no longer sign in"); }
    else if(reset){ const pw=prompt("New temporary password (at least 8 characters). They must change it after sign-in:"); if(!pw) return;
      await api(`/api/admin/employees/${encodeURIComponent(reset.dataset.empReset)}`,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({password:pw})}); loadEmployees(); notify("Password reset — share it with the employee"); }
    else if(del&&confirm("Delete this employee account? Their mailbox access ends immediately.")){
      await api(`/api/admin/employees/${encodeURIComponent(del.dataset.empDelete)}`,{method:"DELETE"}); loadEmployees(); notify("Employee deleted"); }
  }catch(error){ notify(error.message,"error"); }
});

checkSession();
