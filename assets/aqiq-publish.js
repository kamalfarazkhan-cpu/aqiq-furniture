/* AQIQ Publish to GitHub (v20270101-1)
   Dashboard edits -> one shared file in the repo (assets/aqiq-shared-data.js)
   -> every browser/phone loads the shared data first. Large media (video,
   3D, big photos) is uploaded as GitHub Release assets (tag aqiq-media,
   up to 2 GB per file, chunked into parts above that) and the shared data
   points at the public download URL, so no practical file size is skipped.
   Small media stays inline as before; if a release upload fails, small
   files fall back to inline.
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
var INLINE_MAX=6*1024*1024,INLINE_TOTAL=14*1024*1024,
    RELEASE_TAG="aqiq-media",ASSET_MAX=Math.floor(1.9*1024*1024*1024),
    PART_SIZE=512*1024*1024;
function mimeOf(blob,name){
 var ext=((name||"").split(".").pop()||"").toLowerCase();
 return blob.type||MIME[ext]||"application/octet-stream";
}
function hashBlob(blob){
 function fallback(buf){
   var h1=0xdeadbeef,h2=0x41c6ce57,view=new Uint8Array(buf),step=Math.max(1,Math.floor(view.length/1048576));
   for(var i=0;i<view.length;i+=step){var ch=view[i];h1=Math.imul(h1^ch,2654435761);h2=Math.imul(h2^ch,1597334677);}
   h1=Math.imul(h1^(h1>>>16),2246822507)^Math.imul(h2^(h2>>>13),3266489909);
   h2=Math.imul(h2^(h2>>>16),2246822507)^Math.imul(h1^(h1>>>13),3266489909);
   return "h"+(h2>>>0).toString(16)+(h1>>>0).toString(16)+"-"+blob.size;
 }
 if(window.crypto&&crypto.subtle&&crypto.subtle.digest){
   return blob.arrayBuffer().then(function(buf){
     return crypto.subtle.digest("SHA-256",buf).then(function(d){
       return Array.prototype.map.call(new Uint8Array(d),function(b){return ("0"+b.toString(16)).slice(-2);}).join("").slice(0,32);
     }).catch(function(){return fallback(buf);});
   });
 }
 return blob.arrayBuffer().then(fallback);
}
function safeName(name){
 var n=String(name||"media").replace(/[^A-Za-z0-9._-]+/g,"-").replace(/^-+|-+$/g,"");
 return n||"media";
}
/* ---- GitHub Release assets for large media (same Contents token) ---- */
function makeUploader(doFetch,token){
 var releasePromise=null,assetsPromise=null;
 function api(path,opts){
   opts=opts||{};opts.headers=Object.assign({},ghHeaders(token),opts.headers||{});
   return doFetch("https://api.github.com/repos/"+OWNER+"/"+REPO+path,opts);
 }
 function ensureRelease(){
   if(releasePromise)return releasePromise;
   releasePromise=api("/releases/tags/"+RELEASE_TAG,{cache:"no-store"}).then(function(r){
     if(r.ok)return r.json();
     if(r.status===401||r.status===403)throw new Error("TOKEN_REJECTED");
     if(r.status!==404)throw new Error("GitHub error "+r.status);
     return api("/releases",{method:"POST",headers:{"Content-Type":"application/json"},
       body:JSON.stringify({tag_name:RELEASE_TAG,target_commitish:BRANCH,
         name:"AQIQ website media",prerelease:true,
         body:"Media published from the AQIQ dashboard (videos, 3D models, large photos). The website loads these files directly. Do not delete: published pages link here."})})
     .then(function(r2){
       if(r2.status===401||r2.status===403)throw new Error("TOKEN_REJECTED");
       if(!r2.ok)return r2.text().then(function(t){throw new Error("GitHub error "+r2.status+" "+String(t).slice(0,160));});
       return r2.json();
     });
   });
   return releasePromise;
 }
 function listAssets(releaseId){
   if(assetsPromise)return assetsPromise;
   var all=[];
   function page(n){
     return api("/releases/"+releaseId+"/assets?per_page=100&page="+n,{cache:"no-store"})
     .then(function(r){return r.ok?r.json():[];})
     .then(function(list){
       all=all.concat(list||[]);
       return (list&&list.length===100)?page(n+1):all;
     });
   }
   assetsPromise=page(1);
   return assetsPromise;
 }
 function uploadOne(release,assetName,blob,label){
   return listAssets(release.id).then(function(assets){
     var existing=null;
     assets.forEach(function(a){if(a.name===assetName&&a.state==="uploaded")existing=a;});
     if(existing)return existing.browser_download_url;
     var url="https://uploads.github.com/repos/"+OWNER+"/"+REPO+"/releases/"+release.id+
             "/assets?name="+encodeURIComponent(assetName);
     setStatus("Uploading "+label+" ("+Math.max(1,Math.round(blob.size/1048576))+" MB) to GitHub… keep this tab open");
     function done(r){
       if(r.status===401||r.status===403)throw new Error("TOKEN_REJECTED");
       if(r.status===422){ /* name taken by a partial/duplicate: reuse listed asset */
         assetsPromise=null;
         return listAssets(release.id).then(function(list){
           var found=null;list.forEach(function(a){if(a.name===assetName)found=a;});
           if(found)return found.browser_download_url;
           throw new Error("GitHub error 422 uploading "+label);
         });
       }
       if(!r.ok)return r.text().then(function(t){throw new Error("GitHub error "+r.status+" "+String(t).slice(0,160));});
       return r.json().then(function(a){return a.browser_download_url;});
     }
     /* XHR for real upload progress on large files (fetch has none) */
     if(doFetch===window.fetch&&typeof XMLHttpRequest!=="undefined"){
       return new Promise(function(resolve,reject){
         var xhr=new XMLHttpRequest();
         xhr.open("POST",url);
         xhr.setRequestHeader("Authorization","Bearer "+token);
         xhr.setRequestHeader("Accept","application/vnd.github+json");
         xhr.setRequestHeader("X-GitHub-Api-Version","2022-11-28");
         xhr.setRequestHeader("Content-Type",mimeOf(blob,assetName));
         xhr.upload.onprogress=function(e){
           if(e.lengthComputable)setStatus("Uploading "+label+" — "+Math.round(e.loaded/e.total*100)+"% of "+
             Math.max(1,Math.round(blob.size/1048576))+" MB… keep this tab open");
         };
         xhr.onload=function(){
           var fake={status:xhr.status,ok:xhr.status>=200&&xhr.status<300,
             text:function(){return Promise.resolve(xhr.responseText);},
             json:function(){return Promise.resolve(JSON.parse(xhr.responseText));}};
           done(fake).then(resolve,reject);
         };
         xhr.onerror=function(){reject(new Error("network error uploading "+label));};
         xhr.send(blob);
       });
     }
     return doFetch(url,{method:"POST",
       headers:Object.assign({"Content-Type":mimeOf(blob,assetName)},ghHeaders(token)),
       body:blob}).then(done);
   });
 }
 /* returns {url} or {parts:[urls]} for files above the 2 GB asset limit */
 function uploadMedia(blob,name){
   return hashBlob(blob).then(function(hash){
     var base=hash+"-"+safeName(name);
     return ensureRelease().then(function(release){
       if(blob.size<=ASSET_MAX)
         return uploadOne(release,base,blob,name||"media").then(function(url){return {url:url};});
       var parts=[],chain=Promise.resolve(),count=Math.ceil(blob.size/PART_SIZE);
       for(var i=0;i<count;i++)(function(i){
         chain=chain.then(function(){
           var part=blob.slice(i*PART_SIZE,Math.min(blob.size,(i+1)*PART_SIZE));
           return uploadOne(release,base+".part"+("00"+(i+1)).slice(-3),part,
             (name||"media")+" part "+(i+1)+" of "+count)
             .then(function(url){parts.push(url);});
         });
       })(i);
       return chain.then(function(){return {parts:parts};});
     });
   });
 }
 return {uploadMedia:uploadMedia,ensureRelease:ensureRelease};
}
function collect(doFetch,token){
 var skipped=[],inlineTotal=0,mediaBytes=0,jobs=[];
 function walk(node,parent,key){
   if(typeof node==="string"){
     if(node.length>300000&&/^data:[^;,]+;base64,/.test(node))
       jobs.push({kind:"dataurl",parent:parent,key:key,value:node});
     return;
   }
   if(!node||typeof node!=="object")return;
   if(Array.isArray(node)){node.forEach(function(v,i){walk(v,node,i);});return;}
   if(typeof node.key==="string"&&node.key&&(node.type||node.format||node.name)&&!node.url&&!node.src&&!node.parts){
     jobs.push({kind:"node",node:node});
   }
   Object.keys(node).forEach(function(k){if(k!=="key")walk(node[k],node,k);});
 }
 var data={};
 KEYS.forEach(function(k){
   var raw=get(k);
   if(raw==null)return;
   try{var parsed=JSON.parse(raw);walk(parsed,null,null);data[k]={parsed:parsed};}
   catch(e){data[k]={raw:raw};}
 });
 var uploader=(doFetch&&token)?makeUploader(doFetch,token):null;
 function place(job,blob,name){
   mediaBytes+=blob.size;
   var ext=((name||"").split(".").pop()||"").toLowerCase();
   var isImg=(job.node&&job.node.type==="image")||/^(jpg|jpeg|png|webp|gif|avif)$/.test(ext)||
             /^image\//.test(blob.type||"");
   function setUrl(url){if(job.kind==="dataurl")job.parent[job.key]=url;
     else if(isImg)job.node.src=url;else job.node.url=url;}
   function inline(){
     return blobToDataUrl(blob,name).then(function(url){inlineTotal+=blob.size;setUrl(url);});
   }
   var wantRelease=blob.size>INLINE_MAX||inlineTotal+blob.size>INLINE_TOTAL||job.kind==="dataurl";
   if(!wantRelease||!uploader)return inline();
   return uploader.uploadMedia(blob,name).then(function(res){
     if(res.parts){
       if(job.kind==="dataurl")throw new Error("file too large to inline");
       job.node.parts=res.parts;delete job.node.url;delete job.node.src;
     }else setUrl(res.url);
   }).catch(function(err){
     if(err&&err.message==="TOKEN_REJECTED")throw err;
     if(job.kind==="dataurl")return; /* keep original embedded copy: still published */
     if(blob.size<=INLINE_MAX&&inlineTotal+blob.size<=INLINE_TOTAL)return inline();
     throw err;
   });
 }
 var chain=Promise.resolve();
 jobs.forEach(function(job){
   chain=chain.then(function(){
     if(job.kind==="dataurl"){
       return fetch(job.value).then(function(r){return r.blob();}).then(function(blob){
         var ext=((blob.type||"").split("/")[1]||"bin").replace("jpeg","jpg");
         return place(job,blob,"media."+ext);
       }).catch(function(err){
         if(err&&err.message==="TOKEN_REJECTED")throw err;
         skipped.push("large embedded media ("+(err&&err.message||err)+")");
       });
     }
     var node=job.node;
     return idbGet(node.key).then(function(blob){
       if(!blob){skipped.push((node.name||node.key)+" (not saved in this browser)");return;}
       return place(job,blob,node.name).then(function(){
         delete node.key;delete node.sessionOnly;
       });
     }).catch(function(err){
       if(err&&err.message==="TOKEN_REJECTED")throw err;
       skipped.push((node.name||node.key)+" ("+(err&&err.message||err)+")");
     });
   });
 });
 return chain.then(function(){
   var out={};
   Object.keys(data).forEach(function(k){
     out[k]=data[k].raw!=null?data[k].raw:JSON.stringify(data[k].parsed);
   });
   return {data:out,skipped:skipped,mediaBytes:mediaBytes};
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
 return collect(doFetch,token).then(function(col){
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
    "After editing in the dashboard, tap Publish — the same data, photos, videos and 3D then show on your phone and every browser. Large files publish too (up to 2 GB each; bigger files are split into parts automatically). Your token stays in this browser only and is sent only to GitHub. Accounts, mail, inquiries and invoices are never published.")+"</p>"+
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
window.__AQIQ_PUBLISH__={KEYS:KEYS,collect:collect,publish:publish,applyShared:applyShared,parseShared:parseShared,makeUploader:makeUploader,hashBlob:hashBlob};
})();
