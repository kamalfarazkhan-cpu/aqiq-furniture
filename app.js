// The 3D viewer (Three.js from CDN) loads lazily so the storefront itself
// keeps working even if the CDN is unreachable.
const formatFromName=(name="")=>{ const ext=String(name).split("?")[0].split(".").pop().toLowerCase();
  return ["glb","gltf","obj","stl","ply","fbx","dae","3ds","usdz","zip"].includes(ext)?ext:""; };
let viewerModulePromise=null;
const loadViewerModule=()=>viewerModulePromise??=import("./viewer3d.js");

const FALLBACK_PRODUCTS = [
  { id:"sunday-sofa",name:"The Sunday Sofa",category:"Living",detail:"A favorite place to land",description:"Deep, generous cushions in a soft, easy-to-love silhouette. Built for long afternoons, good company, and the occasional nap.",price:7088,image_url:"https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=900&q=80" },
  { id:"stillwater-chair",name:"Stillwater Lounge Chair",category:"Living",detail:"A little space of your own",description:"A sculptural place to pause, with welcoming curves and the kind of comfort that makes one more chapter inevitable.",price:3150,image_url:"https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=900&q=80" },
  { id:"slow-morning-bed",name:"Slow Morning Bed",category:"Bedroom",detail:"Wake up a little slower",description:"A warm, grounded frame with a thoughtful profile. Made to turn your bedroom into your favorite reason to stay in.",price:8025,image_url:"https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80" },
  { id:"gather-table",name:"Gather Dining Table",category:"Dining",detail:"Room for one more",description:"Honest wood, gentle curves, and space for the people you keep meaning to have over. There is always room at the table.",price:5850,image_url:"https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80" },
  { id:"by-the-window",name:"By The Window Chair",category:"Living",detail:"For sunlit afternoons",description:"Settle into a considered silhouette made for little everyday rituals: coffee before everyone wakes and the last of the afternoon sun.",price:2588,image_url:"https://images.unsplash.com/photo-1598300056393-4aac492f4344?auto=format&fit=crop&w=900&q=80" },
  { id:"rest-easy-nightstand",name:"Rest Easy Nightstand",category:"Bedroom",detail:"A place for your little things",description:"A simple bedside companion with space for the book you are reading, a glass of water, and everything you like within reach.",price:1425,image_url:"https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=900&q=80" },
  { id:"long-lunch-chair",name:"Long Lunch Chair",category:"Dining",detail:"Stay for another story",description:"Comfortable enough to linger, considered enough to love for years. These are the chairs that keep good conversations going.",price:1575,image_url:"https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=900&q=80" },
  { id:"quiet-moments-dresser",name:"Quiet Moments Dresser",category:"Bedroom",detail:"Make morning yours",description:"A thoughtful home for the little things that start and end your day, in a shape that feels right at home anywhere.",price:4200,image_url:"https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=900&q=80" },
];
const FALLBACK_PROJECTS = [
  { id:"project-living",title:"The Golden Hour Living Room",type:"Living Room",location:"",summary:"Warm neutrals, sculptural seating and brass details for slow evenings at home.",image_url:"https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=80",renders:["https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1600&q=82","https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1600&q=82","https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=82"] },
  { id:"project-bedroom",title:"A Calm Bedroom Retreat",type:"Bedroom",location:"",summary:"Soft linen, natural wood and quiet light — a room made for rest.",image_url:"https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=80",renders:["https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1600&q=82","https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1600&q=82","https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=1600&q=82"] },
  { id:"project-kitchen",title:"The Gather Kitchen",type:"Kitchen",location:"",summary:"A generous island, honest materials and room for everyone to help.",image_url:"https://images.unsplash.com/photo-1556912167-f556f1f39fdf?auto=format&fit=crop&w=1200&q=80",renders:["https://images.unsplash.com/photo-1556912167-f556f1f39fdf?auto=format&fit=crop&w=1600&q=82","https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=82","https://images.unsplash.com/photo-1600210491369-e753d80a41f3?auto=format&fit=crop&w=1600&q=82"] },
  { id:"project-office",title:"The Focus Office",type:"Office",location:"",summary:"A considered desk, deep chair and calm backdrop for deep work.",image_url:"https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",renders:["https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=82","https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1600&q=82","https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1600&q=82"] },
];
const ROOMS = {
  living:{ label:"A LIVING ROOM · MAKE YOURSELF AT HOME", image:"https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1600&q=82", wall:0x2a241b, floor:0x4a3a28, accent:0xc9a35c },
  bedroom:{ label:"A QUIET BEDROOM · ROOM TO REST", image:"https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1600&q=82", wall:0x272219, floor:0x453626, accent:0xd8c49a },
  kitchen:{ label:"A WARM KITCHEN · GATHER HERE", image:"https://images.unsplash.com/photo-1556912167-f556f1f39fdf?auto=format&fit=crop&w=1600&q=82", wall:0x232620, floor:0x3d3527, accent:0xc9a35c },
  office:{ label:"A CALM OFFICE · SPACE TO FOCUS", image:"https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=82", wall:0x20242a, floor:0x3a3126, accent:0xb08d4f },
};
// All prices are in Saudi Riyal (SAR), shown as e.g. "SAR 7,088".
const money = new Intl.NumberFormat("en-SA",{style:"currency",currency:"SAR",maximumFractionDigits:0});
let products = [...FALLBACK_PRODUCTS];
let siteContent = null, contactInfo = null;
let projects = [...FALLBACK_PROJECTS];
let selectedProduct = null;
let currentFilter = "All", currentSearch = "";
let activeRoom = "living", previewMode = "photo";
let cart = loadCart();
let toastTimer, sceneManager = null, designSceneManager = null, focusedBeforeModal = null;
const previewModal = document.querySelector("#preview-modal");
const cartBackdrop = document.querySelector("#cart-backdrop");
const pieceState = { x:50, y:58, scale:62, rotate:0, tilt:0, flip:1, customUrl:null };

const t=(k,v)=>window.AQIQ?window.AQIQ.t(k,v):k;
const catLabel=v=>window.AQIQ?window.AQIQ.catLabel(v):v;
const esc = (v) => String(v ?? "").replace(/[&<>\"']/g, (c) => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function safeImageUrl(v){ const s=String(v||""); return /^(https?:\/\/|\/data\/uploads\/|data:image\/)/.test(s) ? s : ""; }
function notify(msg,type="success"){ const t=document.querySelector(".toast-message"); t.textContent=msg; t.classList.toggle("is-error",type==="error"); t.classList.toggle("is-success",type!=="error"); t.classList.add("is-visible"); clearTimeout(toastTimer); toastTimer=setTimeout(()=>t.classList.remove("is-visible"),3400); }
const IMAGE_FALLBACK="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 700"><rect width="900" height="700" fill="#1d1913"/><text x="450" y="330" font-family="Georgia,serif" font-size="64" fill="#e6c98a" text-anchor="middle">A.QIQ</text><text x="450" y="385" font-family="Arial" font-size="24" letter-spacing="6" fill="#b8ab93" text-anchor="middle">FURNITURE & DESIGNS</text></svg>`);
document.addEventListener("error",e=>{ const img=e.target; if(img?.tagName==="IMG"&&!img.dataset.fallbackApplied){ img.dataset.fallbackApplied="1"; img.src=IMAGE_FALLBACK; img.alt=img.alt||t("imageUnavailable"); } },true);

function sweepBrokenImages(){document.querySelectorAll("img").forEach(img=>{if(img.complete&&img.naturalWidth===0&&!img.dataset.fallbackApplied){img.dataset.fallbackApplied="1";img.src=typeof IMAGE_FALLBACK!=="undefined"?IMAGE_FALLBACK:img.src;}});}
window.addEventListener("load",sweepBrokenImages); setTimeout(sweepBrokenImages,1200); setTimeout(sweepBrokenImages,4000);
function loadCart(){ try{ const s=JSON.parse(localStorage.getItem("aqiq-cart")||"[]"); return Array.isArray(s)?s.filter(l=>l&&typeof l.id==="string"&&Number.isInteger(l.quantity)&&l.quantity>0):[]; }catch{ return []; } }
function saveCart(){ try{ localStorage.setItem("aqiq-cart",JSON.stringify(cart)); }catch{ notify(t("bagNotSaved")); } }

/* ---------- Editable website text + contact settings ---------- */
function richText(el, text){
  // Plain text only: escape, then *word* -> gold italic, newline -> break.
  el.innerHTML = esc(text).replace(/\*([^*]+)\*/g, "<em>$1</em>").replace(/\n/g, "<br />");
}
const FALLBACK_HERO_CONTENT = {
  en: { announcement:"Furniture made for the feeling of home", heroEyebrow:"AQIQ · Furniture & Designs",
    heroHeadline:"Make room\nfor *living.*",
    heroDescription:"Sculptural pieces in deep tones and brushed gold — furniture composed like jewellery for the home, made to be lived in beautifully, every day.",
    heroCtaExplore:"Explore the collection", heroCtaDesigns:"View designs & 3D renders", heroCtaPhoto:"Try your photo →" },
  ar: { announcement:"أثاث صُنع ليشعرك بدفء البيت", heroEyebrow:"عقيق · أثاث وتصاميم",
    heroHeadline:"اصنع مساحة\nمن أجل *الحياة.*",
    heroDescription:"قطع نحتية بدرجات عميقة وذهب مصقول — أثاث يُركَّب كالمجوهرات للمنزل، صُنع ليُعاش بجمال كل يوم.",
    heroCtaExplore:"استكشف المجموعة", heroCtaDesigns:"شاهد التصاميم والرندرات ثلاثية الأبعاد", heroCtaPhoto:"جرّب صورتك ←" }
};
function applySiteContent(){
  const lang = window.AQIQ?.lang === "ar" ? "ar" : "en";
  // Static hosting (GitHub Pages) has no /api/content: use built-in hero copy
  // so Arabic still translates; server content overrides when available.
  const dict = siteContent ? (siteContent[lang] || siteContent.en || {}) : FALLBACK_HERO_CONTENT[lang];
  document.querySelectorAll("[data-content]").forEach(el=>{
    const value = dict[el.dataset.content];
    if(typeof value === "string" && value.trim()) richText(el, value);
  });
  if(heroSlideRefresh) heroSlideRefresh();
}
function digitsOnly(v){ return String(v||"").replace(/\D/g,""); }
function applyContact(){
  const c = contactInfo || {};
  const setText=(sel,value)=>{ const el=document.querySelector(sel); if(el){ el.textContent=value||""; el.hidden=!value; } };
  setText("#contact-business", c.businessName || "AQIQ Furniture & Designs");
  const addressLine=[c.address,c.city].filter(Boolean).join(", ");
  setText("#contact-address", addressLine ? `📍 ${addressLine}` : "");
  setText("#contact-hours", c.workingHours ? `🕙 ${c.workingHours}` : "");
  const directions=document.querySelector("#contact-directions");
  const destination=[c.businessName,c.address,c.city].filter(Boolean).join(", ");
  const mapsUrl=c.mapsUrl || (destination && (c.address||c.city)
    ? `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destination)}` : "");
  if(directions){ directions.hidden=!mapsUrl; if(mapsUrl) directions.href=mapsUrl; }
  const call=document.querySelector("#contact-call");
  if(call){ call.hidden=!c.phone; if(c.phone){ call.href=`tel:${String(c.phone).replace(/[^+\d]/g,"")}`; call.textContent=`${t("callUs")} · ${c.phone}`; } }
  const wa=document.querySelector("#contact-whatsapp");
  const waDigits=digitsOnly(c.whatsapp||c.phone).replace(/^00/,"");
  if(wa){ wa.hidden=!waDigits; if(waDigits) wa.href=`https://wa.me/${waDigits}`; }
  const email=document.querySelector("#contact-email");
  if(email){ email.hidden=!c.email; if(c.email){ email.href=`mailto:${c.email}`; email.textContent=c.email; } }
  const socials=[["Instagram",c.instagramUrl],["TikTok",c.tiktokUrl],["X",c.xUrl],["Facebook",c.facebookUrl]]
    .filter(([,url])=>url && /^https?:\/\//.test(url));
  document.querySelector("#contact-socials").innerHTML=socials.map(([name,url])=>
    `<a class="text-link" href="${esc(url)}" target="_blank" rel="noopener">${name} ↗</a>`).join("");
  const footer=document.querySelector("#footer-contact");
  if(footer){
    const bits=[addressLine,c.phone,c.email].filter(Boolean);
    footer.textContent=bits.join(" · ");
    footer.hidden=!bits.length;
  }
  const footerSocials=document.querySelector("#footer-socials");
  if(footerSocials) footerSocials.innerHTML=socials.map(([name,url])=>`<a class="text-link" href="${esc(url)}" target="_blank" rel="noopener">${name} ↗</a>`).join("");
  const footerDetail=document.querySelector("#footer-contact-detail");
  if(footerDetail){
    const detail=[addressLine,c.workingHours,c.phone,c.email].filter(Boolean).join("\n");
    footerDetail.textContent=detail||"Add your phone, address and hours in Dashboard → Contact & Location.";
    if(window.AQIQ?.lang==="ar"&&!detail) footerDetail.textContent=window.AQIQ.translateText(footerDetail.textContent);
  }
  const footerDirections=document.querySelector("#footer-directions");
  if(footerDirections){ footerDirections.hidden=!mapsUrl; if(mapsUrl) footerDirections.href=mapsUrl; }
  const ld=document.querySelector("#aqiq-jsonld");
  if(ld){
    try{
      const data=JSON.parse(ld.textContent);
      data.name=c.businessName||data.name;
      if(c.phone) data.telephone=c.phone; else delete data.telephone;
      if(c.email) data.email=c.email; else delete data.email;
      if(c.address||c.city) data.address={"@type":"PostalAddress",streetAddress:c.address||undefined,addressLocality:c.city||undefined,addressCountry:"SA"};
      if(c.workingHours) data.openingHours=c.workingHours;
      if(socials.length) data.sameAs=socials.map(([,url])=>url);
      if(mapsUrl) data.hasMap=mapsUrl;
      ld.textContent=JSON.stringify(data);
    }catch{}
  }
  const inquiryLine=document.querySelector("#inquiry-contact-line");
  if(inquiryLine){
    const bits=[c.phone?`${t("callUs")}: ${c.phone}`:"",c.email||""].filter(Boolean);
    inquiryLine.textContent=bits.join(" · ");
    inquiryLine.hidden=!bits.length;
  }
}
function renderProducts(){
  const filtered = products.filter(p => (currentFilter==="All"||p.category===currentFilter) &&
    `${p.name} ${p.category} ${p.detail||""} ${p.description||""}`.toLowerCase().includes(currentSearch));
  document.querySelector(".product-grid").innerHTML = filtered.length ? filtered.map(p=>`
    <article class="product-card">
      <button class="product-image" type="button" data-preview="${esc(p.id)}" aria-label="${esc(t("previewInRoom",{name:p.name}))}">
        <img src="${esc(safeImageUrl(p.image_url)||IMAGE_FALLBACK)}" alt="${esc(p.name)}" width="900" height="700" loading="lazy" decoding="async" />
        ${p.model_url?`<span class="product-360-badge">3D ${esc((p.model_format||formatFromName(p.model_url)).toUpperCase())}</span>`:""}
        <span class="product-preview-tag">${t("viewInRoom")}</span>
      </button>
      <div class="product-card-info"><div><h3>${esc(p.name)}</h3><p>${esc(p.detail||p.category)}</p></div><span class="product-price">${money.format(Number(p.price)||0)}</span></div>
      <div class="product-actions${p.model_url?" has-3d":""}">
        <button type="button" data-preview="${esc(p.id)}">${t("roomPreview")}</button>
        ${p.model_url?`<button type="button" class="view-3d-button" data-view-3d="${esc(p.id)}">${t("viewIn3d")}</button>`:""}
        <button type="button" data-add="${esc(p.id)}">${t("addToBag")}</button>
      </div>
    </article>`).join("") : `<div class="empty-state"><strong>AQIQ</strong>${t("noPieces")}</div>`;
  document.querySelector(".product-grid").setAttribute("aria-busy","false");
  document.querySelector(".search-feedback").textContent = currentSearch && !filtered.length ? t("noPiecesSearch") : "";
  observeReveals(document.querySelectorAll(".product-grid .product-card"));
}
function designRenders(project){
  const list = Array.isArray(project?.renders) ? project.renders.map(safeImageUrl).filter(Boolean) : [];
  if(list.length) return [...new Set(list)];
  const cover = safeImageUrl(project?.image_url);
  return cover ? [cover] : [];
}
function renderProjects(){
  const grid = document.querySelector(".project-grid");
  grid.innerHTML = projects.length ? projects.map(p=>{
    const renders = designRenders(p);
    const cover = renders[0] || "";
    return `
    <article class="project-card">
      <button class="project-open" type="button" data-design="${esc(p.id)}" aria-label="${esc(t("previewDesign",{name:p.title}))}">
        ${cover?`<img src="${esc(cover)}" alt="${esc(p.title)}" width="1200" height="900" loading="lazy" decoding="async" />`:`<span class="project-no-image">${t("noRenderYet")}</span>`}
        <span class="project-render-badge">${t("rendersCount",{n:renders.length})}</span>
        ${p.model_url?`<span class="product-360-badge">3D ${esc((p.model_format||formatFromName(p.model_url)).toUpperCase())}</span>`:""}
        <span class="product-preview-tag">${t("viewRenders")}</span>
      </button>
      <div class="project-card-body"><span class="project-type">${esc(catLabel(p.type))}</span><h3>${esc(p.title)}</h3><p>${esc(p.summary||"")}</p>${p.location?`<p class="project-location">📍 ${esc(p.location)}</p>`:""}
        <div class="project-card-actions">
          <button type="button" data-design="${esc(p.id)}">${t("viewRenders")}</button>
          ${p.model_url?`<button type="button" data-design-3d="${esc(p.id)}">${t("viewIn3dArrow")}</button>`:""}
        </div></div>
    </article>`;}).join("") : `<div class="empty-state"><strong>AQIQ</strong>${t("designsSoon")}</div>`;
  grid.setAttribute("aria-busy","false");
  observeReveals(document.querySelectorAll(".project-grid .project-card"));
}

/* ---------- Designs & 3D renders lightbox ---------- */
const designModal = document.querySelector("#design-modal");
let selectedDesign = null, designIndex = 0, designZoomed = false;
function renderDesignLightbox(){
  if(!selectedDesign) return;
  const renders = designRenders(selectedDesign);
  designIndex = renders.length ? Math.min(Math.max(designIndex,0),renders.length-1) : 0;
  const img = document.querySelector("#design-image");
  img.src = renders[designIndex] || "";
  img.alt = selectedDesign.title;
  img.classList.toggle("is-zoomed", designZoomed);
  document.querySelector("#design-zoom").setAttribute("aria-pressed", String(designZoomed));
  document.querySelector("#design-count").textContent =
    `${String(renders.length?designIndex+1:0).padStart(2,"0")} / ${String(renders.length).padStart(2,"0")}`;
  document.querySelector("#design-type").textContent = catLabel(selectedDesign.type);
  document.querySelector("#design-title").textContent = selectedDesign.title;
  document.querySelector("#design-summary").textContent = selectedDesign.summary || "";
  const loc = document.querySelector("#design-location");
  loc.textContent = selectedDesign.location ? `📍 ${selectedDesign.location}` : "";
  loc.hidden = !selectedDesign.location;
  const view3d = document.querySelector("#design-view-3d");
  if(view3d){ view3d.hidden = !selectedDesign.model_url; view3d.textContent = t("viewIn3dArrow"); }
  document.querySelector("#design-prev").disabled = renders.length < 2;
  document.querySelector("#design-next").disabled = renders.length < 2;
  document.querySelector("#design-thumbs").innerHTML = renders.map((url,i)=>`
    <button type="button" class="design-thumb${i===designIndex?" is-selected":""}" data-design-thumb="${i}" aria-label="${esc(t("renderNumber",{n:i+1}))}" aria-current="${i===designIndex}">
      <img src="${esc(url)}" alt="" width="240" height="180" loading="lazy" decoding="async" />
    </button>`).join("");
}
function openDesign(project){
  if(!project) return;
  selectedDesign = project;
  const coverIndex = designRenders(project).indexOf(safeImageUrl(project.image_url));
  designIndex = coverIndex >= 0 ? coverIndex : 0;
  designZoomed = false;
  renderDesignLightbox();
  openDialog(designModal);
}
function closeDesign(){ closeDialog(designModal); selectedDesign = null; designZoomed = false; }
function stepDesign(step){
  const renders = designRenders(selectedDesign);
  if(renders.length < 2) return;
  designIndex = (designIndex + step + renders.length) % renders.length;
  designZoomed = false;
  renderDesignLightbox();
}
function renderCart(){
  const lines = cart.map(l=>({...l,product:products.find(p=>p.id===l.id)})).filter(l=>l.product);
  const count = lines.reduce((t,l)=>t+l.quantity,0);
  document.querySelector(".bag-count").textContent = count;
  document.querySelector(".cart-title-count").textContent = `(${count})`;
  document.querySelector(".cart-subtotal strong").textContent = money.format(lines.reduce((t,l)=>t+(Number(l.product.price)||0)*l.quantity,0));
  document.querySelector(".cart-items").innerHTML = lines.map(({product,quantity})=>`
    <div class="cart-row"><img src="${esc(safeImageUrl(product.image_url))}" alt="" />
      <div><h3>${esc(product.name)}</h3><p>${esc(catLabel(product.category))} · ${money.format(Number(product.price)||0)}</p>
      <div class="cart-quantity"><button type="button" data-quantity="${esc(product.id)}" data-change="-1" aria-label="${t("removeOne")}">−</button><span>${quantity}</span><button type="button" data-quantity="${esc(product.id)}" data-change="1" aria-label="${t("addOne")}">+</button></div></div>
      <span class="cart-row-total">${money.format((Number(product.price)||0)*quantity)}</span></div>`).join("");
  document.querySelector(".cart-empty").classList.toggle("is-visible",count===0);
  document.querySelector(".cart-footer").classList.toggle("is-empty",count===0);
}
function addToCart(id){
  const p = products.find(x=>x.id===id); if(!p) return notify(t("pieceGone"));
  const line = cart.find(x=>x.id===id); if(line) line.quantity++; else cart.push({id,quantity:1});
  saveCart(); renderCart();
  const badge=document.querySelector(".bag-count"); badge.classList.remove("is-popping"); void badge.offsetWidth; badge.classList.add("is-popping");
  notify(t("addedToBag",{name:p.name}));
}
function openDialog(d){ focusedBeforeModal=document.activeElement; d.classList.add("is-open"); d.setAttribute("aria-hidden","false"); document.body.classList.add("is-locked"); d.querySelector(".close-button")?.focus(); }
const modelModal = document.querySelector("#model-modal");
function closeDialog(d){ d.classList.remove("is-open"); d.setAttribute("aria-hidden","true"); if(!previewModal.classList.contains("is-open")&&!cartBackdrop.classList.contains("is-open")&&!designModal.classList.contains("is-open")&&!modelModal.classList.contains("is-open")){ document.body.classList.remove("is-locked"); focusedBeforeModal?.focus(); } }

/* ---------- Photo room preview ---------- */
function applyPieceTransform(){
  const el = document.querySelector("#photo-stage-piece");
  el.style.left = pieceState.x+"%"; el.style.top = pieceState.y+"%"; el.style.width = pieceState.scale+"%";
  el.style.transform = `translate(-50%,-50%) perspective(900px) rotateX(${pieceState.tilt}deg) rotate(${pieceState.rotate}deg) scaleX(${pieceState.flip})`;
}
function resetPiece(){ Object.assign(pieceState,{x:50,y:58,scale:62,rotate:0,tilt:0,flip:1});
  document.querySelector("#piece-scale").value=62; document.querySelector("#piece-rotate").value=0; document.querySelector("#piece-tilt").value=0; applyPieceTransform(); }
function setRoom(room){
  activeRoom = room;
  document.querySelectorAll(".room-button").forEach(b=>{ const s=b.dataset.room===room; b.classList.toggle("is-selected",s); b.setAttribute("aria-pressed",String(s)); });
  document.querySelector(".room-caption").textContent = t("roomCaption_"+room);
  document.querySelector("#photo-stage-bg").src = ROOMS[room].image;
  if(sceneManager && previewMode==="3d") sceneManager.setRoom(room);
}
function setPreviewMode(mode){
  previewMode = mode;
  document.querySelectorAll(".preview-tab").forEach(t=>{ const s=t.dataset.previewMode===mode; t.classList.toggle("is-selected",s); t.setAttribute("aria-selected",String(s)); });
  document.querySelector("#photo-stage").hidden = mode!=="photo";
  document.querySelector("#photo-controls").hidden = mode!=="photo";
  document.querySelector("#room-canvas").hidden = mode!=="3d";
  document.querySelector("#model-controls").hidden = mode!=="3d";
  document.querySelector("#stage-hint").textContent = mode==="photo" ? t("dragPiece") : t("dragRotate");
  document.querySelector("#stage-instruction").textContent = mode==="photo" ? t("dragPlace") : t("orbitZoom");
  if(mode==="3d") initializeScene(selectedProduct);
}
function openPreview(product, mode="photo"){
  if(!product) return;
  selectedProduct = product;
  document.querySelector("#preview-title").textContent = product.name;
  document.querySelector(".preview-category").textContent = `${catLabel(product.category)}${product.detail?" · "+product.detail:""}`;
  document.querySelector(".preview-description").textContent = product.description||"";
  document.querySelector(".preview-price").textContent = money.format(Number(product.price)||0);
  document.querySelector(".preview-add").dataset.add = product.id;
  const i = products.findIndex(p=>p.id===product.id);
  document.querySelector(".preview-count").textContent = `${String(i+1).padStart(2,"0")} / ${String(products.length).padStart(2,"0")}`;
  const piece = document.querySelector("#photo-stage-piece");
  const img = safeImageUrl(product.image_url);
  piece.src = img; piece.hidden = !img;
  document.querySelector("#photo-stage-empty").hidden = Boolean(img);
  document.querySelector("#model-note").textContent = product.model_url
    ? t("modelReady",{format:(product.model_format||formatFromName(product.model_url)).toUpperCase()})
    : t("noModel");
  resetPiece();
  setRoom(product.category==="Bedroom"?"bedroom":product.category==="Kitchen"?"kitchen":product.category==="Office"?"office":"living");
  openDialog(previewModal);
  setPreviewMode(mode);
}
function closePreview(){
  closeDialog(previewModal);
  if(sceneManager){ sceneManager.dispose(); sceneManager=null; }
  setModelOverlay("model", null);
  if(pieceState.customUrl){ URL.revokeObjectURL(pieceState.customUrl); pieceState.customUrl=null; }
}
// Drag piece
(() => {
  const stage = document.querySelector("#photo-stage"), piece = document.querySelector("#photo-stage-piece");
  let drag = null;
  piece.addEventListener("pointerdown", e=>{ drag={id:e.pointerId}; piece.setPointerCapture(e.pointerId); e.preventDefault(); });
  piece.addEventListener("pointermove", e=>{ if(!drag||e.pointerId!==drag.id) return; const r=stage.getBoundingClientRect();
    pieceState.x = Math.min(92,Math.max(8,(e.clientX-r.left)/r.width*100));
    pieceState.y = Math.min(92,Math.max(12,(e.clientY-r.top)/r.height*100)); applyPieceTransform(); });
  const end = e=>{ if(drag&&e.pointerId===drag.id) drag=null; };
  piece.addEventListener("pointerup",end); piece.addEventListener("pointercancel",end);
  document.querySelector("#piece-scale").addEventListener("input",e=>{pieceState.scale=Number(e.target.value);applyPieceTransform();});
  document.querySelector("#piece-rotate").addEventListener("input",e=>{pieceState.rotate=Number(e.target.value);applyPieceTransform();});
  document.querySelector("#piece-tilt").addEventListener("input",e=>{pieceState.tilt=Number(e.target.value);applyPieceTransform();});
  document.querySelector("#piece-flip").addEventListener("click",()=>{pieceState.flip*=-1;applyPieceTransform();});
  document.querySelector("#piece-reset").addEventListener("click",resetPiece);
  document.querySelector("#piece-photo-input").addEventListener("change",e=>{
    const file=e.target.files?.[0]; if(!file) return;
    if(!file.type.startsWith("image/")) return notify(t("chooseImage"));
    if(file.size>10*1024*1024) return notify(t("photoTooBig"));
    if(pieceState.customUrl) URL.revokeObjectURL(pieceState.customUrl);
    pieceState.customUrl = URL.createObjectURL(file);
    piece.src = pieceState.customUrl; piece.hidden=false;
    document.querySelector("#photo-stage-empty").hidden=true;
    resetPiece(); notify(t("photoInRoom"));
    e.target.value="";
  });
})();

/* ---------- True 3D viewer (multi-format, shared module) ---------- */
function setModelOverlay(prefix, pct, errorText=""){
  const overlay=document.querySelector(`#${prefix}-overlay`);
  if(!overlay) return;
  const status=document.querySelector(`#${prefix}-status`);
  const bar=document.querySelector(`#${prefix}-progress-bar`);
  if(pct===null && !errorText){ overlay.hidden=true; overlay.classList.remove("is-error"); return; }
  overlay.hidden=false;
  overlay.classList.toggle("is-error", Boolean(errorText));
  if(status) status.textContent = errorText || (pct>0 ? t("loading3d",{n:pct}) : t("loading3dPlain"));
  if(bar) bar.style.width = `${pct||0}%`;
}
function modelSource(item){
  return { url:item.model_url, format:item.model_format||formatFromName(item.model_url), assets:item.model_assets||[] };
}
async function initializeScene(product){
  const host=document.querySelector("#room-canvas");
  if(!sceneManager){
    setModelOverlay("model",0);
    let createModelViewer;
    try{ ({createModelViewer}=await loadViewerModule()); }
    catch{ setModelOverlay("model",null,t("modelFail")); return; }
    if(previewMode!=="3d") return;
    sceneManager=createModelViewer(host,{
      room:activeRoom,
      onProgress:pct=>setModelOverlay("model",pct),
      onError:()=>setModelOverlay("model",null,t("modelFail")),
      onLoad:format=>{
        document.querySelector("#model-note").textContent=t("modelReady",{format:format.toUpperCase()});
      },
    });
    if(!sceneManager){ setModelOverlay("model",null,t("webglFail")); return; }
  }
  sceneManager.setRoom(activeRoom);
  if(product?.room_model_url){
    sceneManager.loadRoom({url:product.room_model_url,format:formatFromName(product.room_model_url),assets:[]});
  }
  if(product?.model_url){
    sceneManager.load(modelSource(product));
  } else {
    setModelOverlay("model",null,t("noModel"));
  }
  requestAnimationFrame(()=>sceneManager?.resize());
}
document.querySelector("#model-autorotate").addEventListener("click",e=>{
  const on=e.currentTarget.getAttribute("aria-pressed")!=="true";
  e.currentTarget.setAttribute("aria-pressed",String(on));
  sceneManager?.setAutoRotate(on);
});
document.querySelector("#model-reset-view").addEventListener("click",()=>sceneManager?.resetView());
document.querySelector("#model-wireframe").addEventListener("click",e=>{
  const on=e.currentTarget.getAttribute("aria-pressed")!=="true";
  e.currentTarget.setAttribute("aria-pressed",String(on));
  sceneManager?.setWireframe(on);
});
document.querySelector("#model-fullscreen").addEventListener("click",()=>sceneManager?.fullscreen());

/* ---------- Design 3D preview modal ---------- */
let designModelRoom="living";
async function openDesign3d(project){
  if(!project?.model_url) return;
  document.querySelector("#model-title").textContent=project.title;
  document.querySelector("#model-type").textContent=catLabel(project.type);
  document.querySelector("#model-summary").textContent=project.summary||"";
  document.querySelector("#design-model-note").textContent=
    t("modelReady",{format:(project.model_format||formatFromName(project.model_url)).toUpperCase()});
  designModelRoom=project.type==="Bedroom"?"bedroom":project.type==="Kitchen"?"kitchen":project.type==="Office"?"office":"living";
  document.querySelectorAll(".model-room-button").forEach(b=>{
    const selected=b.dataset.modelRoom===designModelRoom;
    b.classList.toggle("is-selected",selected);
    b.setAttribute("aria-pressed",String(selected));
  });
  openDialog(modelModal);
  const host=document.querySelector("#design-model-canvas");
  if(!designSceneManager){
    setModelOverlay("design-model",0);
    let createModelViewer;
    try{ ({createModelViewer}=await loadViewerModule()); }
    catch{ setModelOverlay("design-model",null,t("modelFail")); return; }
    if(!modelModal.classList.contains("is-open")) return;
    designSceneManager=createModelViewer(host,{
      room:designModelRoom,
      onProgress:pct=>setModelOverlay("design-model",pct),
      onError:()=>setModelOverlay("design-model",null,t("modelFail")),
      onLoad:format=>{
        document.querySelector("#design-model-note").textContent=t("modelReady",{format:format.toUpperCase()});
      },
    });
    if(!designSceneManager){ setModelOverlay("design-model",null,t("webglFail")); return; }
  }
  designSceneManager.setRoom(designModelRoom);
  designSceneManager.load(modelSource(project));
  requestAnimationFrame(()=>designSceneManager?.resize());
}
function closeDesign3d(){
  closeDialog(modelModal);
  if(designSceneManager){ designSceneManager.dispose(); designSceneManager=null; }
  setModelOverlay("design-model",null);
}
document.querySelector("#design-view-3d")?.addEventListener("click",()=>{
  const project=selectedDesign;
  closeDesign();
  openDesign3d(project);
});
document.querySelectorAll(".model-room-button").forEach(btn=>btn.addEventListener("click",()=>{
  designModelRoom=btn.dataset.modelRoom;
  document.querySelectorAll(".model-room-button").forEach(b=>{
    const selected=b===btn;
    b.classList.toggle("is-selected",selected);
    b.setAttribute("aria-pressed",String(selected));
  });
  designSceneManager?.setRoom(designModelRoom);
}));
document.querySelector("#design-model-autorotate").addEventListener("click",e=>{
  const on=e.currentTarget.getAttribute("aria-pressed")!=="true";
  e.currentTarget.setAttribute("aria-pressed",String(on));
  designSceneManager?.setAutoRotate(on);
});
document.querySelector("#design-model-reset").addEventListener("click",()=>designSceneManager?.resetView());
document.querySelector("#design-model-wireframe").addEventListener("click",e=>{
  const on=e.currentTarget.getAttribute("aria-pressed")!=="true";
  e.currentTarget.setAttribute("aria-pressed",String(on));
  designSceneManager?.setWireframe(on);
});
document.querySelector("#design-model-fullscreen").addEventListener("click",()=>designSceneManager?.fullscreen());

/* ---------- Events ---------- */
document.addEventListener("click",e=>{
  const view3d=e.target.closest("[data-view-3d]"); if(view3d) openPreview(products.find(p=>p.id===view3d.getAttribute("data-view-3d")),"3d");
  const design3d=e.target.closest("[data-design-3d]"); if(design3d) openDesign3d(projects.find(p=>p.id===design3d.getAttribute("data-design-3d")));
  if(e.target.closest(".model-close")||e.target===modelModal) closeDesign3d();
  const preview=e.target.closest("[data-preview]"); if(preview) openPreview(products.find(p=>p.id===preview.dataset.preview));
  const add=e.target.closest("[data-add]"); if(add) addToCart(add.dataset.add);
  const qty=e.target.closest("[data-quantity]"); if(qty){ const l=cart.find(x=>x.id===qty.dataset.quantity); if(l){l.quantity+=Number(qty.dataset.change); cart=cart.filter(x=>x.quantity>0); saveCart(); renderCart();} }
  const filter=e.target.closest("[data-filter]"); if(filter){ currentFilter=filter.dataset.filter; document.querySelectorAll(".filter-button").forEach(b=>b.classList.toggle("is-active",b===filter)); renderProducts(); }
  const cat=e.target.closest("[data-category-link]"); if(cat){ currentFilter=cat.dataset.categoryLink; document.querySelectorAll(".filter-button").forEach(b=>b.classList.toggle("is-active",b.dataset.filter===currentFilter)); renderProducts(); }
  const room=e.target.closest("[data-room]"); if(room) setRoom(room.dataset.room);
  const tab=e.target.closest("[data-preview-mode]"); if(tab) setPreviewMode(tab.dataset.previewMode);
  if(e.target.closest(".bag-button")){ renderCart(); openDialog(cartBackdrop); }
  if(e.target.closest(".showroom-cta")) openPreview(products[0]);
  if(e.target.closest("#open-photo-studio")||e.target.closest("#hero-upload-photo")){ openPreview(products[0],"photo"); setTimeout(()=>document.querySelector("#piece-photo-input").click(),350); }
  const designBtn=e.target.closest("[data-design]"); if(designBtn) openDesign(projects.find(p=>p.id===designBtn.dataset.design));
  const thumb=e.target.closest("[data-design-thumb]"); if(thumb){ designIndex=Number(thumb.dataset.designThumb)||0; designZoomed=false; renderDesignLightbox(); }
  if(e.target.closest("#design-prev")) stepDesign(-1);
  if(e.target.closest("#design-next")) stepDesign(1);
  if(e.target.closest("#design-zoom")||e.target.id==="design-image"){ designZoomed=!designZoomed; renderDesignLightbox(); }
  if(e.target.closest(".design-close")||e.target===designModal) closeDesign();
  if(e.target.closest("#design-shop-link")) closeDesign();
  if(e.target.closest(".preview-close")||e.target===previewModal) closePreview();
  if(e.target.closest(".cart-close")||e.target===cartBackdrop) closeDialog(cartBackdrop);
  if(e.target.closest(".continue-shopping")) closeDialog(cartBackdrop);
  if(e.target.closest(".checkout-button")) notify(t("checkoutSoon"));
  if(e.target.closest(".search-button")){ const p=document.querySelector(".search-panel"); p.classList.toggle("is-open"); if(p.classList.contains("is-open")) p.querySelector("input").focus(); }
  if(e.target.closest(".menu-button")){ const b=e.target.closest(".menu-button"),n=document.querySelector(".main-nav"); n.classList.toggle("is-open"); b.setAttribute("aria-expanded",String(n.classList.contains("is-open"))); }
});
document.querySelector(".search-panel").addEventListener("submit",e=>{ e.preventDefault(); currentSearch=document.querySelector("#site-search").value.trim().toLowerCase(); currentFilter="All"; document.querySelectorAll(".filter-button").forEach(b=>b.classList.toggle("is-active",b.dataset.filter==="All")); renderProducts(); document.querySelector("#pieces").scrollIntoView({behavior:"smooth"}); document.querySelector(".search-panel").classList.remove("is-open"); });
document.querySelector(".newsletter-form").addEventListener("submit",e=>{ e.preventDefault(); const input=e.currentTarget.querySelector('input[type="email"]');
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim())){ input.setAttribute("aria-invalid","true"); input.focus(); document.querySelector(".newsletter-status").textContent=t("inquiryEmailInvalid"); return; }
  input.removeAttribute("aria-invalid"); document.querySelector(".newsletter-status").textContent=t("newsletterSoon"); notify(t("newsletterSoon")); e.currentTarget.reset(); });

/* ---------- Interior design inquiry ---------- */
document.addEventListener("click",e=>{
  const link=e.target.closest("[data-service]");
  if(link){
    const select=document.querySelector("#inquiry-service");
    if(select) select.value=link.dataset.service;
  }
});
document.querySelector("#inquiry-form")?.addEventListener("submit",async e=>{
  e.preventDefault();
  const form=e.currentTarget;
  const status=document.querySelector("#inquiry-status");
  const submit=form.querySelector("[type=submit]");
  const data=new FormData(form);
  const name=String(data.get("name")||"").trim();
  const phone=String(data.get("phone")||"").trim();
  const email=String(data.get("email")||"").trim();
  const service=String(data.get("service")||"");
  const photo=form.querySelector('input[name="photo"]')?.files?.[0];
  form.querySelectorAll("[aria-invalid]").forEach(el=>el.removeAttribute("aria-invalid"));
  const fail=(msg,field)=>{ status.textContent=msg; status.classList.add("is-error"); status.classList.remove("is-success"); notify(msg,"error");
    const el=field?form.querySelector(`[name="${field}"]`):null; if(el){ el.setAttribute("aria-invalid","true"); el.focus(); } };
  status.classList.remove("is-error","is-success");
  if(name.length<2) return fail(t("inquiryNameRequired"),"name");
  if(!/^[+()\-\s\d]{7,30}$/.test(phone)||phone.replace(/\D/g,"").length<7) return fail(t("inquiryPhoneRequired"),"phone");
  if(email&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return fail(t("inquiryEmailInvalid"),"email");
  if(!service) return fail(t("inquiryServiceRequired"),"service");
  if(photo&&!photo.type.startsWith("image/")) return fail(t("chooseImage"),"photo");
  if(photo&&photo.size>8*1024*1024) return fail(t("inquiryPhotoTooBig"),"photo");
  submit.disabled=true; status.textContent=t("inquirySending");
  // Static hosting (e.g. GitHub Pages) has no /api: never fake success —
  // offer WhatsApp/email/call deep links with the inquiry prefilled instead.
  const showStaticFallback=()=>{
    const c=contactInfo||{};
    const lines=[name,phone,email,service,data.get("room_type"),data.get("city"),data.get("budget"),data.get("room_size"),data.get("message")]
      .map(v=>String(v||"").trim()).filter(Boolean);
    const text=lines.join("\n");
    const waDigits=digitsOnly(c.whatsapp||c.phone).replace(/^00/,"");
    const links=[];
    if(waDigits) links.push(`<a class="text-link" href="https://wa.me/${waDigits}?text=${encodeURIComponent(text)}" target="_blank" rel="noopener">${esc(t("inquiryStaticWhatsApp"))} ↗</a>`);
    if(c.email) links.push(`<a class="text-link" href="mailto:${esc(c.email)}?subject=${encodeURIComponent(t("inquiryStaticSubject"))}&body=${encodeURIComponent(text)}">${esc(t("inquiryStaticEmail"))} ↗</a>`);
    if(c.phone) links.push(`<a class="text-link" href="tel:${esc(String(c.phone).replace(/[^+\d]/g,""))}">${esc(t("inquiryStaticCall"))} · ${esc(c.phone)}</a>`);
    status.innerHTML=esc(t("inquiryStaticUnavailable"))+(links.length?` ${links.join(" · ")}`:"");
    status.classList.add("is-error"); status.classList.remove("is-success");
    notify(t("inquiryStaticUnavailable"),"error");
  };
  try{
    let res;
    try{ res=await fetch("api/inquiries",{method:"POST",body:data}); }
    catch{ showStaticFallback(); return; }
    if([404,405,501].includes(res.status)){ showStaticFallback(); return; }
    const body=await res.json().catch(()=>({}));
    if(!res.ok) throw new Error(body.error||t("requestFailed"));
    form.reset();
    status.textContent=t("inquirySuccess");
    status.classList.add("is-success");
    notify(t("inquirySuccess"));
  }catch(error){
    fail(window.AQIQ?window.AQIQ.translateText(error.message):error.message);
  }finally{ submit.disabled=false; }
});
document.querySelector(".preview-add").addEventListener("click",e=>{ addToCart(e.currentTarget.dataset.add); closePreview(); renderCart(); openDialog(cartBackdrop); });
document.addEventListener("keydown",e=>{
  const openModal=[previewModal,designModal,modelModal,cartBackdrop].find(d=>d.classList.contains("is-open"));
  if(openModal&&e.key==="Tab"){
    const focusable=[...openModal.querySelectorAll('a[href],button:not([disabled]),input,select,textarea,[tabindex]:not([tabindex="-1"])')]
      .filter(el=>el.offsetParent!==null||el===document.activeElement);
    if(focusable.length){
      const first=focusable[0],last=focusable[focusable.length-1];
      if(e.shiftKey&&document.activeElement===first){ e.preventDefault(); last.focus(); }
      else if(!e.shiftKey&&document.activeElement===last){ e.preventDefault(); first.focus(); }
    }
  }
  if(openModal&&(previewModal.classList.contains("is-open")||modelModal.classList.contains("is-open"))){
    const manager=modelModal.classList.contains("is-open")?designSceneManager:sceneManager;
    if(e.key.toLowerCase()==="r"){ manager?.resetView(); }
    if(e.key.toLowerCase()==="f"){ manager?.fullscreen(); }
  }
  if(designModal.classList.contains("is-open")){
    if(e.key==="Escape") closeDesign();
    else if(e.key==="ArrowLeft") stepDesign(document.documentElement.dir==="rtl"?1:-1);
    else if(e.key==="ArrowRight") stepDesign(document.documentElement.dir==="rtl"?-1:1);
    return;
  }
  if(e.key!=="Escape") return;
  if(modelModal.classList.contains("is-open")) closeDesign3d();
  else if(previewModal.classList.contains("is-open")) closePreview();
  else if(cartBackdrop.classList.contains("is-open")) closeDialog(cartBackdrop);
});

/* ---------- Modern animation: reveals, parallax, counters ---------- */
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let revealObserver = null;
function observeReveals(elements){
  if(prefersReducedMotion || !("IntersectionObserver" in window)) return;
  if(!revealObserver){
    revealObserver = new IntersectionObserver(entries=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting){ entry.target.classList.add("is-revealed"); revealObserver.unobserve(entry.target); }
      });
    },{threshold:.12,rootMargin:"0px 0px -6% 0px"});
  }
  elements.forEach((el,i)=>{
    if(el.classList.contains("is-revealed")) return;
    el.classList.add("reveal");
    el.style.setProperty("--reveal-delay", `${(i%4)*90}ms`);
    revealObserver.observe(el);
  });
}
function initCounters(){
  const counters=document.querySelectorAll("[data-count]"); if(!counters.length) return;
  const run=el=>{
    const target=Number(el.dataset.count)||0, suffix=el.dataset.suffix||"", pad=Number(el.dataset.pad)||0;
    const fmt=v=>String(v).padStart(pad,"0")+suffix;
    if(prefersReducedMotion){ el.textContent=fmt(target); return; }
    const started=performance.now(), duration=1500;
    const tick=now=>{
      const t=Math.min(1,(now-started)/duration), eased=1-Math.pow(1-t,3);
      el.textContent=fmt(Math.round(target*eased));
      if(t<1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  if(!("IntersectionObserver" in window)){ counters.forEach(run); return; }
  const io=new IntersectionObserver(entries=>entries.forEach(e=>{
    if(e.isIntersecting){ run(e.target); io.unobserve(e.target); }
  }),{threshold:.5});
  counters.forEach(el=>io.observe(el));
}

/* ---------- Hero slideshow: crossfade + Ken Burns ---------- */
const SLIDE_MS = 5500;
let heroSlideRefresh = null;
function initHeroSlideshow(){
  const root=document.querySelector("#hero-slideshow"); if(!root) return;
  const slides=[...root.querySelectorAll(".hero-slide")]; if(slides.length<2) return;
  const dotsWrap=root.querySelector("#hero-slide-dots");
  const countEl=root.querySelector("#hero-slide-count");
  const captionEl=root.querySelector("#hero-slide-caption");
  const subEl=root.querySelector("#hero-slide-sub");
  const titleEl=root.querySelector("#hero-slide-title");
  const pauseBtn=root.querySelector("#hero-slide-pause");
  root.style.setProperty("--slide-duration", SLIDE_MS+"ms");
  let index=0, timer=null, startedAt=0, remaining=SLIDE_MS;
  let userPaused=prefersReducedMotion, hoverPaused=false, focusPaused=false, touchPaused=false;
  const isPaused=()=>userPaused||hoverPaused||focusPaused||touchPaused||document.hidden;
  const dots=slides.map((_,i)=>{
    const b=document.createElement("button");
    b.type="button"; b.className="hero-slide-dot";
    b.innerHTML='<span class="hero-slide-fill"></span>';
    b.addEventListener("click",()=>goTo(i,true));
    dotsWrap.appendChild(b); return b;
  });
  function render(){
    slides.forEach((slide,i)=>{
      const active=i===index;
      slide.classList.toggle("is-active",active);
      slide.setAttribute("aria-hidden",String(!active));
      const img=slide.querySelector("img");
      if(active&&img&&img.loading==="lazy") img.loading="eager";
    });
    dots.forEach((dot,i)=>{
      dot.classList.toggle("is-active",i===index);
      dot.setAttribute("aria-label",t("slideGoTo",{n:i+1}));
      dot.setAttribute("aria-current",i===index?"true":"false");
      // restart the progress fill for the newly active dot
      const fill=dot.querySelector(".hero-slide-fill");
      if(i===index){ fill.style.animation="none"; void fill.offsetWidth; fill.style.animation=""; }
    });
    countEl.textContent=`${String(index+1).padStart(2,"0")} / ${String(slides.length).padStart(2,"0")}`;
    const lang=window.AQIQ?.lang==="ar"?"ar":"en";
    captionEl.textContent=(siteContent?.[lang]?.[slides[index].dataset.captionKey])||t(slides[index].dataset.captionKey||"heroCaption");
    if(subEl) subEl.textContent=t(slides[index].dataset.subKey||"slideSub1");
    if(titleEl) titleEl.textContent=t(slides[index].dataset.titleKey||"slideTitle1");
    root.classList.toggle("is-paused",isPaused());
    pauseBtn.innerHTML=userPaused?'<span aria-hidden="true">▶</span>':'<span aria-hidden="true">❚❚</span>';
    pauseBtn.setAttribute("aria-label",userPaused?t("slidePlay"):t("slidePause"));
    pauseBtn.setAttribute("aria-pressed",String(userPaused));
    root.querySelector("#hero-slide-prev").setAttribute("aria-label",t("slidePrev"));
    root.querySelector("#hero-slide-next").setAttribute("aria-label",t("slideNext"));
    root.setAttribute("aria-label",t("heroSlideshow"));
    dotsWrap.setAttribute("aria-label",t("heroSlideshow"));
  }
  function schedule(){
    clearTimeout(timer); timer=null;
    root.classList.toggle("is-paused",isPaused());
    if(isPaused()) return;
    startedAt=performance.now();
    timer=setTimeout(()=>goTo(index+1),remaining);
  }
  function pauseTimer(){
    if(timer){ remaining=Math.max(250,remaining-(performance.now()-startedAt)); clearTimeout(timer); timer=null; }
    root.classList.add("is-paused");
  }
  function resumeTimer(){ if(!isPaused()) schedule(); else root.classList.add("is-paused"); }
  function goTo(next,manual=false){
    index=((next%slides.length)+slides.length)%slides.length;
    remaining=SLIDE_MS;
    render(); schedule();
  }
  root.querySelector("#hero-slide-prev").addEventListener("click",()=>goTo(index-1,true));
  root.querySelector("#hero-slide-next").addEventListener("click",()=>goTo(index+1,true));
  pauseBtn.addEventListener("click",()=>{
    userPaused=!userPaused;
    if(userPaused) pauseTimer();
    else { focusPaused=false; resumeTimer(); } // explicit Play overrides focus-pause
    render(); if(!userPaused) schedule();
  });
  root.addEventListener("mouseenter",()=>{ hoverPaused=true; pauseTimer(); });
  root.addEventListener("mouseleave",()=>{ hoverPaused=false; resumeTimer(); render(); });
  root.addEventListener("focusin",()=>{ focusPaused=true; pauseTimer(); });
  root.addEventListener("focusout",e=>{ if(!root.contains(e.relatedTarget)){ focusPaused=false; resumeTimer(); render(); } });
  document.addEventListener("visibilitychange",()=>{ if(document.hidden) pauseTimer(); else { resumeTimer(); render(); } });
  // Swipe (touch / pointer drag); direction flips in RTL
  let startX=null,startY=null;
  root.addEventListener("pointerdown",e=>{
    if(e.target.closest("button")) return;
    startX=e.clientX; startY=e.clientY; touchPaused=true; pauseTimer();
  });
  root.addEventListener("pointerup",e=>{
    if(startX===null) return;
    const dx=e.clientX-startX, dy=e.clientY-startY;
    startX=startY=null; touchPaused=false;
    if(Math.abs(dx)>42&&Math.abs(dx)>Math.abs(dy)){
      const rtl=document.documentElement.dir==="rtl";
      goTo(index+((dx<0)!==rtl?1:-1),true);
    } else { resumeTimer(); render(); }
  });
  root.addEventListener("pointercancel",()=>{ startX=startY=null; touchPaused=false; resumeTimer(); render(); });
  root.addEventListener("keydown",e=>{
    if(e.key!=="ArrowLeft"&&e.key!=="ArrowRight") return;
    const rtl=document.documentElement.dir==="rtl";
    const forward=(e.key==="ArrowRight")!==rtl;
    goTo(index+(forward?1:-1),true);
  });
  heroSlideRefresh=render;
  render(); schedule();
}

function initAnimations(){
  if(!prefersReducedMotion) document.documentElement.classList.add("js-anim");
  initHeroSlideshow();
  initCounters();
  observeReveals(document.querySelectorAll(
    ".section-heading,.category-card,.studio-card,.service-card,.services-cta,.inquiry-copy,.inquiry-form,.showroom-image,.showroom-copy,.story-copy,.story-image-wrap,.newsletter-section"
  ));
  const header=document.querySelector(".site-header");
  const parallax=[...document.querySelectorAll(".showroom-image img,.story-image-wrap img")];
  let ticking=false;
  const onScroll=()=>{
    if(ticking) return; ticking=true;
    requestAnimationFrame(()=>{
      ticking=false;
      header?.classList.toggle("is-scrolled",window.scrollY>36);
      if(prefersReducedMotion) return;
      parallax.forEach(img=>{
        const r=img.parentElement.getBoundingClientRect();
        if(r.bottom<0||r.top>innerHeight) return;
        const progress=(r.top+r.height/2-innerHeight/2)/innerHeight; // -0.5..0.5-ish
        img.style.setProperty("--parallax-y",`${Math.max(-26,Math.min(26,-progress*44))}px`);
      });
    });
  };
  window.addEventListener("scroll",onScroll,{passive:true});
  window.addEventListener("resize",onScroll,{passive:true});
  onScroll();
}

document.addEventListener("aqiq:langchange",()=>{
  applySiteContent(); applyContact();
  renderProducts(); renderProjects(); renderCart();
  if(selectedDesign) renderDesignLightbox();
  setRoom(activeRoom); setPreviewMode(previewMode);
  if(selectedProduct){
    document.querySelector(".preview-category").textContent=`${catLabel(selectedProduct.category)}${selectedProduct.detail?" · "+selectedProduct.detail:""}`;
    document.querySelector("#model-note").textContent=selectedProduct.model_url?t("modelReady",{format:(selectedProduct.model_format||formatFromName(selectedProduct.model_url)).toUpperCase()}):t("noModel");
    sceneManager?.refreshTheme(); designSceneManager?.refreshTheme();
  }
});
async function start(){
  initAnimations();
  renderProducts(); renderProjects(); renderCart();
  try{
    const res=await fetch("api/content"); if(!res.ok) throw new Error("content");
    const data=await res.json();
    if(Array.isArray(data.products)&&data.products.length) products=data.products;
    if(Array.isArray(data.projects)) projects=data.projects;
    if(data.content) siteContent=data.content;
    if(data.contact) contactInfo=data.contact;
  }catch{ /* graceful fallback to built-in catalogue */ }
  applySiteContent(); applyContact();
  renderProducts(); renderProjects(); renderCart();
}
start();
