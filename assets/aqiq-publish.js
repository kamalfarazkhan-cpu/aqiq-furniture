/* AQIQ Publish to GitHub (v20261231-8)
   Dashboard edits -> one shared file in the repo (assets/aqiq-shared-data.js)
   -> every browser/phone loads the shared data first.
   The GitHub token is entered in the dashboard only and kept in this
   browser's localStorage. It is never published, never sent anywhere
   except api.github.com. Private data (accounts, mail, inquiries,
   invoices) is NOT published. */
(function(){
"use strict";
var OWNER="kamalfarazkhan-cpu",REPO="aqiq-furniture",BRANCH="main",
    PATH="assets/aqiq-shared-data.js",
    API="https://api.github.com/repos/"+OWNER+"/"+REPO+"/contents/"+PATH;
var KEYS=["aqiq-products-v1","aqiq-designs-v1","aqiq-categories-v1","aqiq-offers-v1",
 "aqiq-reviews-v1","aqiq-faq-v1","aqiq-site-text-v1","aqiq-contact-v1",
 "aqiq-portfolio-v1","aqiq-about-v1","aqiq-tour-v1","aqiq-catalog-v1",
 "aqiq-catalog-download-v1","aqiq-services-v1","aqiq-home-images-v1",
 "aqiq-home-media-multi-v1","aqiq-intro-v1"];
var TOKEN_KEY="aqiq-gh-token",APPLIED_KEY="aqiq-shared-applied-at",
    DIRTY_KEY="aqiq-local-dirty-at",AUTO_KEY="aqiq-publish-auto";
var applying=false,publishing=false,autoTimer=null;
function ls(){try{return window.localStorage;}catch(e){return null;}}
function get(k){var s=ls();try{return s?s.getItem(k):null;}catch(e){return null;}}
function setRaw(k,v){var s=ls();try{if(s)s.setItem(k,v);}catch(e){}}
function delRaw(k){var s=ls();try{if(s)s.removeItem(k);}catch(e){}}
function num(k){var n=parseInt(get(k)||"0",10);return isNaN(n)?0:n;}
function isDash(){return /dashboard\.html|admin\.html/.test(location.pathname);}

/* ---- apply shared data first (before app reads localStorage) ---- */
function applyShared(shared,opts){
 opts=opts||{};
 if(!shared||typeof shared!=="object"||!shared.data||!shared.updatedAt)return false;
 var applied=num(APPLIED_KEY),dirty=num(DIRTY_KEY);
 if(shared.updatedAt<=applied)return false;
 /* dashboard with unpublished local edits newer than shared: keep local */
 if(isDash()&&dirty>shared.updatedAt&&dirty>applied&&!opts.force)return false;
 applying=true;
 KEYS.forEach(function(k){
   if(Object.prototype.hasOwnProperty.call(shared.data,k)&&shared.data[k]!=null)setRaw(k,shared.data[k]);
   else delRaw(k);
 });
 applying=false;
 setRaw(APPLIED_KEY,String(shared.updatedAt));
 if(dirty<=shared.updatedAt)delRaw(DIRTY_KEY);
 window.__AQIQ_SHARED_APPLIED=shared.updatedAt;
 return true;
}
try{applyShared(window.__AQIQ_SHARED);}catch(e){}

/* fresh copy past Pages cache: if newer, apply + reload once */
function parseShared(text){
 var m=/\/\*AQIQ_SHARED_JSON\*\/([\s\S]*?)\/\*END_AQIQ_SHARED_JSON\*\//.exec(text||"");
 if(!m)return null;
 try{return JSON.parse(m[1]);}catch(e){return null;}
}
function checkFresh(){
 if(typeof fetch!=="function")return;
 var base=location.pathname.replace(/[^/]*$/,"");
 fetch(base+PATH+"?t="+Date.now(),{cache:"no-store"}).then(function(r){
   return r.ok?r.text():null;
 }).then(function(text){
   var shared=parseShared(text);
   if(!shared)return;
   var before=num(APPLIED_KEY);
   if(applyShared(shared)&&shared.updatedAt>before){
     var guard="aqiq-shared-reloaded-"+shared.updatedAt;
     try{
       if(!sessionStorage.getItem(guard)){sessionStorage.setItem(guard,"1");location.reload();}
     }catch(e){}
   }
 }).catch(function(){});
}
if(typeof document!=="undefined"&&document.addEventListener){
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",checkFresh);
 else checkFresh();
}

/* ---- track dashboard edits (dirty) + optional auto-publish ---- */
try{
 var proto=window.Storage&&window.Storage.prototype;
 if(proto&&proto.setItem&&!proto.__aqiqPublishWrapped){
   var origSet=proto.setItem;
   proto.setItem=function(k,v){
     var r=origSet.call(this,k,v);
     if(!applying&&isDash()&&KEYS.indexOf(k)>-1){
       try{origSet.call(this,DIRTY_KEY,String(Date.now()));}catch(e){}
       scheduleAuto();
     }
     return r;
   };
   proto.__aqiqPublishWrapped=true;
 }
}catch(e){}
function scheduleAuto(){
 if(!isDash()||publishing)return;
 if(get(AUTO_KEY)==="0")return;
 if(!get(TOKEN_KEY))return;
 clearTimeout(autoTimer);
 autoTimer=setTimeout(function(){publish().catch(function(){});},8000);
}

/* ---- collect local data + inline IndexedDB media as data URLs ---- */
function idbGet(key){
 return new Promise(function(resolve){
   if(!window.indexedDB)return resolve(null);
   var req;
   try{req=indexedDB.open("aqiq-3d-models",2);}catch(e){return resolve(null);}
   req.onupgradeneeded=function(){if(!req.result.objectStoreNames.contains("models"))req.result.createObjectStore("models");};
   req.onsuccess=function(){
     try{
       var tx=req.result.transaction("models","readonly");
       var g=tx.objectStore("models").get(key);
       g.onsuccess=function(){resolve(g.result||null);};
       g.onerror=function(){resolve(null);};
     }catch(e){resolve(null);}
   };
   req.onerror=function(){resolve(null);};
 });
}
var MIME={jpg:"image/jpeg",jpeg:"image/jpeg",png:"image/png",webp:"image/webp",gif:"image/gif",
 avif:"image/avif",mp4:"video/mp4",webm:"video/webm",mov:"video/quicktime",m4v:"video/mp4",
 ogv:"video/ogg",glb:"model/gltf-binary",gltf:"model/gltf+json",obj:"text/plain",stl:"model/stl",
 ply:"text/plain",fbx:"application/octet-stream",dae:"model/vnd.collada+xml",usdz:"model/vnd.usdz+zip"};
function blobToDataUrl(blob,name){
 return new Promise(function(resolve,reject){
   var ext=((name||"").split(".").pop()||"").toLowerCase();
   var type=blob.type||MIME[ext]||"application/octet-stream";
   var typed=(blob.type===type)?blob:new Blob([blob],{type:type});
   var fr=new FileReader();
   fr.onload=function(){resolve(String(fr.result));};
   fr.onerror=function(){reject(new Error("read failed"));};
   fr.readAsDataURL(typed);
 });
}
var MAX_BLOB=8*1024*1024,MAX_TOTAL=22*1024*1024;
function collect(){
 var skipped=[],total=0,jobs=[];
 function walk(node){
   if(!node||typeof node!=="object")return;
   if(Array.isArray(node)){node.forEach(walk);return;}
   if(typeof node.key==="string"&&node.key&&(node.type||node.format||node.name)&&!node.url&&!node.src){
     jobs.push(node);
   }
   Object.keys(node).forEach(function(k){if(k!=="key")walk(node[k]);});
 }
 var data={};
 KEYS.forEach(function(k){
   var raw=get(k);
   if(raw==null)return;
   try{var parsed=JSON.parse(raw);walk(parsed);data[k]={parsed:parsed};}
   catch(e){data[k]={raw:raw};}
 });
 var chain=Promise.resolve();
 jobs.forEach(function(node){
   chain=chain.then(function(){
     return idbGet(node.key).then(function(blob){
       if(!blob){skipped.push((node.name||node.key)+" (not saved in this browser)");return;}
       if(blob.size>MAX_BLOB){skipped.push((node.name||node.key)+" ("+Math.round(blob.size/1048576)+" MB, too large to publish — use a smaller/compressed file)");return;}
       if(total+blob.size>MAX_TOTAL){skipped.push((node.name||node.key)+" (publish size limit reached)");return;}
       return blobToDataUrl(blob,node.name).then(function(url){
         total+=blob.size;
         var ext=((node.name||"").split(".").pop()||node.format||"").toLowerCase();
         var isImg=node.type==="image"||/^(jpg|jpeg|png|webp|gif|avif)$/.test(ext);
         if(isImg)node.src=url;else node.url=url;
         delete node.key;delete node.sessionOnly;
       });
     }).catch(function(){skipped.push(node.name||node.key);});
   });
 });
 return chain.then(function(){
   var out={};
   Object.keys(data).forEach(function(k){
     out[k]=data[k].raw!=null?data[k].raw:JSON.stringify(data[k].parsed);
   });
   return {data:out,skipped:skipped,mediaBytes:total};
 });
}

/* ---- publish to GitHub Contents API ---- */
function b64encode(str){
 var bytes=new TextEncoder().encode(str),bin="",CH=32768;
 for(var i=0;i<bytes.length;i+=CH)bin+=String.fromCharCode.apply(null,bytes.subarray(i,i+CH));
 return btoa(bin);
}
function ghHeaders(token){
 return {"Authorization":"Bearer "+token,"Accept":"application/vnd.github+json",
         "X-GitHub-Api-Version":"2022-11-28"};
}
function publish(fetchImpl){
 var doFetch=fetchImpl||window.fetch;
 var token=(get(TOKEN_KEY)||"").trim();
 if(!token)return Promise.reject(new Error("NO_TOKEN"));
 if(publishing)return Promise.reject(new Error("BUSY"));
 publishing=true;
 setStatus("Publishing… collecting data and media");
 return collect().then(function(col){
   var shared={updatedAt:Date.now(),version:window.__AQIQ_VERSION||"",data:col.data};
   var content="window.__AQIQ_SHARED=/*AQIQ_SHARED_JSON*/"+JSON.stringify(shared)+"/*END_AQIQ_SHARED_JSON*/;\n";
   function attempt(retried){
     return doFetch(API+"?ref="+BRANCH,{headers:ghHeaders(token),cache:"no-store"})
     .then(function(r){
       if(r.status===404)return {sha:null};
       if(r.status===401||r.status===403)throw new Error("TOKEN_REJECTED");
       if(!r.ok)throw new Error("GitHub error "+r.status);
       return r.json();
     }).then(function(cur){
       var body={message:"AQIQ dashboard publish "+new Date(shared.updatedAt).toISOString(),
                 content:b64encode(content),branch:BRANCH};
       if(cur&&cur.sha)body.sha=cur.sha;
       return doFetch(API,{method:"PUT",headers:Object.assign({"Content-Type":"application/json"},ghHeaders(token)),
                           body:JSON.stringify(body)});
     }).then(function(r){
       if((r.status===409||r.status===422)&&!retried)return attempt(true);
       if(r.status===401||r.status===403)throw new Error("TOKEN_REJECTED");
       if(!r.ok)return r.text().then(function(t){throw new Error("GitHub error "+r.status+" "+String(t).slice(0,160));});
       return r.json();
     });
   }
   return attempt(false).then(function(res){
     publishing=false;
     setRaw(APPLIED_KEY,String(shared.updatedAt));
     delRaw(DIRTY_KEY);
     window.__AQIQ_SHARED=shared;
     var msg="Published ✓ Everyone now sees this data (give GitHub Pages up to ~1 minute).";
     if(col.skipped.length)msg+=" Not published: "+col.skipped.join("; ");
     setStatus(msg);
     return {ok:true,updatedAt:shared.updatedAt,skipped:col.skipped,
             commit:res&&res.commit&&res.commit.sha};
   });
 }).catch(function(err){
   publishing=false;
   var m=err&&err.message||String(err);
   if(m==="TOKEN_REJECTED")m="GitHub rejected the token. Check it has Contents: Read and write for repository aqiq-furniture only.";
   else if(m==="NO_TOKEN")m="Paste your GitHub token first (guide below).";
   else if(m==="BUSY")m="Publish already running…";
   setStatus("Publish failed: "+m);
   throw err;
 });
}

/* ---- dashboard panel ---- */
function ar(){return get("aqiq-lang")==="ar";}
function setStatus(msg){
 if(typeof document==="undefined")return;
 var el=document.getElementById("aqiqPublishStatus");
 if(el)el.textContent=msg;
}
function buildPanel(){
 if(!isDash()||document.getElementById("aqiqPublishCard"))return;
 var home=document.getElementById("dashHome");
 if(!home)return;
 var isAr=ar();
 var card=document.createElement("section");
 card.id="aqiqPublishCard";card.setAttribute("data-admin-only","");
 card.style.cssText="margin:18px 0;padding:20px;border:1px solid rgba(201,162,75,.55);border-radius:18px;background:linear-gradient(150deg,rgba(201,162,75,.14),rgba(201,162,75,.03))";
 var applied=num(APPLIED_KEY),dirty=num(DIRTY_KEY);
 card.innerHTML=
  "<h3 style='margin:0 0 6px'>"+(isAr?"النشر إلى GitHub — نفس البيانات في كل مكان":"Publish to GitHub — same data everywhere")+"</h3>"+
  "<p style='margin:0 0 12px;opacity:.85'>"+(isAr?
    "بعد أي تعديل في لوحة التحكم اضغط نشر، فتظهر نفس البيانات والصور على الهاتف وكل المتصفحات. الرمز يُحفظ في هذا المتصفح فقط ولا يُرسل إلا إلى GitHub. الحسابات والبريد والطلبات والفواتير لا تُنشر أبداً.":
    "After editing in the dashboard, tap Publish — the same data and photos then show on your phone and every browser. Your token stays in this browser only and is sent only to GitHub. Accounts, mail, inquiries and invoices are never published.")+"</p>"+
  "<label style='display:block;margin:0 0 10px'>GitHub token<br>"+
  "<input id='aqiqGhToken' type='password' autocomplete='off' placeholder='github_pat_…' style='width:100%;max-width:520px;padding:11px;border-radius:10px;border:1px solid rgba(128,128,128,.5);margin-top:6px'></label>"+
  "<div style='display:flex;gap:10px;flex-wrap:wrap;align-items:center'>"+
  "<button type='button' id='aqiqPublishBtn' style='padding:12px 22px;border-radius:999px;border:0;background:#c9a24b;color:#171207;font-weight:700;cursor:pointer'>"+(isAr?"نشر الآن":"Publish now")+"</button>"+
  "<button type='button' id='aqiqTokenForget' style='padding:12px 16px;border-radius:999px;cursor:pointer'>"+(isAr?"حذف الرمز":"Forget token")+"</button>"+
  "<label style='display:flex;gap:7px;align-items:center'><input type='checkbox' id='aqiqPublishAuto'> "+(isAr?"نشر تلقائي بعد التعديل":"Auto-publish after changes")+"</label>"+
  "</div>"+
  "<p id='aqiqPublishStatus' role='status' style='margin:12px 0 0;font-weight:600'>"+
    (applied?("Last published/applied: "+new Date(applied).toLocaleString()):"Not published yet.")+
    (dirty>applied?" You have unpublished changes.":"")+"</p>"+
  "<details style='margin-top:12px'><summary style='cursor:pointer;font-weight:700'>"+(isAr?"كيف أنشئ الرمز؟ (مرة واحدة)":"How to create the token (one time)")+"</summary>"+
  "<ol style='line-height:1.9;margin:10px 0 0;padding-inline-start:22px'>"+
  "<li>Open <a href='https://github.com/settings/personal-access-tokens/new' target='_blank' rel='noopener'>github.com/settings/personal-access-tokens/new</a> (sign in as kamalfarazkhan-cpu).</li>"+
  "<li>Token name: <b>AQIQ publish</b>. Expiration: choose 1 year (or No expiration).</li>"+
  "<li>Repository access: <b>Only select repositories</b> → choose <b>aqiq-furniture</b> only.</li>"+
  "<li>Permissions → Repository permissions → <b>Contents: Read and write</b>. Nothing else.</li>"+
  "<li>Generate token, copy it, paste it above. <b>Never send the token in chat.</b></li>"+
  "</ol></details>";
 home.insertBefore(card,home.firstChild);
 var input=document.getElementById("aqiqGhToken");
 if(get(TOKEN_KEY))input.placeholder="Token saved in this browser ✓ (paste to replace)";
 input.addEventListener("change",function(){
   var v=input.value.trim();
   if(v){setRaw(TOKEN_KEY,v);input.value="";input.placeholder="Token saved in this browser ✓ (paste to replace)";setStatus("Token saved in this browser only ✓ Now tap Publish now.");}
 });
 document.getElementById("aqiqTokenForget").addEventListener("click",function(){
   delRaw(TOKEN_KEY);input.placeholder="github_pat_…";setStatus("Token removed from this browser.");
 });
 var auto=document.getElementById("aqiqPublishAuto");
 auto.checked=get(AUTO_KEY)!=="0";
 auto.addEventListener("change",function(){setRaw(AUTO_KEY,auto.checked?"1":"0");});
 document.getElementById("aqiqPublishBtn").addEventListener("click",function(){
   var v=input.value.trim();
   if(v){setRaw(TOKEN_KEY,v);input.value="";}
   publish().catch(function(){});
 });
}
if(typeof document!=="undefined"&&document.addEventListener){
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",buildPanel);
 else buildPanel();
}
window.__AQIQ_PUBLISH__={KEYS:KEYS,collect:collect,publish:publish,applyShared:applyShared,parseShared:parseShared};
})();
