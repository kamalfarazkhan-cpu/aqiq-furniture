/* AQIQ Publish to GitHub (v20270102-3)
   Dashboard edits -> one shared file in the repo (assets/aqiq-shared-data.js)
   -> every browser/phone loads the shared data first. Large media (video,
   3D, big photos) is uploaded into the repo itself
   (assets/published-media/) through api.github.com, which browsers are
   allowed to call. The old route used GitHub Release assets on
   uploads.github.com, which sends no CORS headers, so every browser
   upload failed with a network error before it started. Files up to
   48 MB publish as one repo file (streams on the site like any video);
   bigger files are split into 8 MB parts in one commit and the site
   reassembles them. Uploads retry automatically on network hiccups and
   the status line names the step, part and percent. Small media stays
   inline as before; if a repo upload fails, small files fall back to
   inline.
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
function setRaw(k,v){var s=ls();try{if(s){s.setItem(k,v);return true;}}catch(e){}return false;}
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
 var failed=[];
 KEYS.forEach(function(k){
   if(Object.prototype.hasOwnProperty.call(shared.data,k)&&shared.data[k]!=null){
     if(!setRaw(k,shared.data[k]))failed.push(k);
   }else delRaw(k);
 });
 if(failed.length){/* quota: free disposable caches, retry the failed keys once */
   delRaw("aqiq-translate-cache-v1");delRaw("aqiq-catalog-favs-v1");
   failed=failed.filter(function(k){return !setRaw(k,shared.data[k]);});
 }
 applying=false;
 if(failed.length)return true; /* data readable now; no applied marker, next load retries */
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
var INLINE_MAX=256*1024,INLINE_TOTAL=1024*1024,
    MEDIA_DIR="assets/published-media/",
    LIMITS={singleMax:48*1024*1024,partSize:8*1024*1024,retries:3};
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
/* ---- large media into the repo via api.github.com (CORS-safe) ---- */
function blobToBase64(blob){
 return blob.arrayBuffer().then(function(buf){
   var bytes=new Uint8Array(buf),bin="",CH=32768;
   for(var i=0;i<bytes.length;i+=CH)bin+=String.fromCharCode.apply(null,bytes.subarray(i,i+CH));
   return btoa(bin);
 });
}
function mb(n){return Math.max(1,Math.round(n/1048576))+" MB";}
function makeUploader(doFetch,token,useXhr){
 function api(path,opts){
   opts=opts||{};opts.headers=Object.assign({},ghHeaders(token),opts.headers||{});
   return doFetch("https://api.github.com/repos/"+OWNER+"/"+REPO+path,opts);
 }
 function ghError(r,step){
   if(r.status===401||r.status===403)return Promise.resolve(new Error("TOKEN_REJECTED"));
   return r.text().then(function(t){
     var msg="";try{msg=JSON.parse(t).message||"";}catch(e){}
     return new Error(step+" failed: GitHub error "+r.status+(msg?" ("+msg+")":""));
   }).catch(function(){return new Error(step+" failed: GitHub error "+r.status);});
 }
 /* one API call with automatic retry on network errors / 5xx.
    label is shown in the status line so a failure says exactly where. */
 function apiRetry(step,label,makeReq){
   var attempt=0;
   function go(){
     attempt++;
     return makeReq().then(function(r){
       if(r.status>=500&&attempt<LIMITS.retries){
         setStatus("GitHub hiccup ("+r.status+") "+label+" — retrying, attempt "+(attempt+1)+" of "+LIMITS.retries+"… keep this tab open");
         return delay(attempt*2000).then(go);
       }
       return r;
     }).catch(function(err){
       if(err&&err.message==="TOKEN_REJECTED")throw err;
       if(attempt<LIMITS.retries){
         setStatus("Network hiccup "+label+" — retrying automatically, attempt "+(attempt+1)+" of "+LIMITS.retries+"… keep this tab open");
         return delay(attempt*2000).then(go);
       }
       throw new Error(step+" failed after "+LIMITS.retries+" attempts: network error ("+
         ((err&&err.message)||err)+"). Check your internet, then tap Publish now again — finished parts are not re-uploaded.");
     });
   }
   return go();
 }
 function delay(ms){return new Promise(function(res){setTimeout(res,ms);});}
 function exists(path){
   return apiRetry("Checking GitHub for an already-published copy","checking "+path,function(){
     return api("/contents/"+path+"?ref="+BRANCH,{cache:"no-store"});
   }).then(function(r){
     if(r.ok)return true;
     if(r.status===404)return false;
     return ghError(r,"Checking GitHub").then(function(e){throw e;});
   });
 }
 /* upload one blob (whole file or one part); XHR gives real % progress */
 function uploadBlob(blob,label){
   return blobToBase64(blob).then(function(b64){
     var payload=JSON.stringify({content:b64,encoding:"base64"});
     function parse(r){
       if(!r.ok)return ghError(r,"Uploading "+label).then(function(e){throw e;});
       return r.json().then(function(j){
         if(!j||!j.sha)throw new Error("Uploading "+label+" failed: GitHub returned no file id");
         return j.sha;
       });
     }
     return apiRetry("Uploading "+label,"uploading "+label,function(){
       if(useXhr&&typeof XMLHttpRequest!=="undefined"){
         return new Promise(function(resolve,reject){
           var xhr=new XMLHttpRequest();
           xhr.open("POST","https://api.github.com/repos/"+OWNER+"/"+REPO+"/git/blobs");
           xhr.setRequestHeader("Authorization","Bearer "+token);
           xhr.setRequestHeader("Accept","application/vnd.github+json");
           xhr.setRequestHeader("X-GitHub-Api-Version","2022-11-28");
           xhr.setRequestHeader("Content-Type","application/json");
           xhr.upload.onprogress=function(e){
             if(e.lengthComputable)setStatus("Uploading "+label+" — "+Math.round(e.loaded/e.total*100)+
               "%… keep this tab open");
           };
           xhr.onload=function(){resolve({status:xhr.status,ok:xhr.status>=200&&xhr.status<300,
             text:function(){return Promise.resolve(xhr.responseText);},
             json:function(){return Promise.resolve(JSON.parse(xhr.responseText));}});};
           xhr.onerror=function(){reject(new Error("network error"));};
           xhr.ontimeout=function(){reject(new Error("upload timed out"));};
           xhr.send(payload);
         });
       }
       return api("/git/blobs",{method:"POST",headers:{"Content-Type":"application/json"},body:payload});
     }).then(parse);
   });
 }
 /* commit new media files in one commit on top of current main */
 function commitFiles(files,message,label){
   if(!files.length)return Promise.resolve(null);
   var tries=0;
   function go(){
     tries++;
     setStatus("Saving "+label+" to GitHub (step: reading current website version)…");
     return apiRetry("Reading current website version","saving "+label,function(){
       return api("/git/ref/heads/"+BRANCH,{cache:"no-store"});
     }).then(function(r){
       if(!r.ok)return ghError(r,"Reading current website version").then(function(e){throw e;});
       return r.json();
     }).then(function(ref){
       var headSha=ref.object.sha;
       return apiRetry("Reading current website files","saving "+label,function(){
         return api("/git/commits/"+headSha,{cache:"no-store"});
       }).then(function(r){
         if(!r.ok)return ghError(r,"Reading current website files").then(function(e){throw e;});
         return r.json();
       }).then(function(commit){
         setStatus("Saving "+label+" to GitHub (step: adding file to website)…");
         return apiRetry("Adding file to website","saving "+label,function(){
           return api("/git/trees",{method:"POST",headers:{"Content-Type":"application/json"},
             body:JSON.stringify({base_tree:commit.tree.sha,
               tree:files.map(function(f){return {path:f.path,mode:"100644",type:"blob",sha:f.sha};})})});
         });
       }).then(function(r){
         if(!r.ok)return ghError(r,"Adding file to website").then(function(e){throw e;});
         return r.json();
       }).then(function(tree){
         return apiRetry("Saving website update","saving "+label,function(){
           return api("/git/commits",{method:"POST",headers:{"Content-Type":"application/json"},
             body:JSON.stringify({message:message,tree:tree.sha,parents:[headSha]})});
         });
       }).then(function(r){
         if(!r.ok)return ghError(r,"Saving website update").then(function(e){throw e;});
         return r.json();
       }).then(function(newCommit){
         return apiRetry("Publishing website update","saving "+label,function(){
           return api("/git/refs/heads/"+BRANCH,{method:"PATCH",headers:{"Content-Type":"application/json"},
             body:JSON.stringify({sha:newCommit.sha,force:false})});
         }).then(function(r){
           if(r.ok)return newCommit.sha;
           if((r.status===422||r.status===409)&&tries<3){
             setStatus("Website changed while saving "+label+" — re-applying on the newest version…");
             return delay(1500).then(go);
           }
           return ghError(r,"Publishing website update").then(function(e){throw e;});
         });
       });
     });
   }
   return go();
 }
 /* returns {url} for one repo file, or {parts:[paths]} above singleMax */
 function uploadMedia(blob,name){
   var label=name||"media";
   return hashBlob(blob).then(function(hash){
     var base=hash+"-"+safeName(name);
     if(blob.size<=LIMITS.singleMax){
       var path=MEDIA_DIR+base;
       return exists(path).then(function(found){
         if(found){setStatus(label+" already published ✓ reusing it");return {url:path};}
         setStatus("Uploading "+label+" ("+mb(blob.size)+") to GitHub… keep this tab open");
         return uploadBlob(blob,label+" ("+mb(blob.size)+")").then(function(sha){
           return commitFiles([{path:path,sha:sha}],"AQIQ publish media "+label,label);
         }).then(function(){setStatus(label+" uploaded ✓");return {url:path};});
       });
     }
     var count=Math.ceil(blob.size/LIMITS.partSize),paths=[],i;
     for(i=0;i<count;i++)paths.push(MEDIA_DIR+base+".part"+("00"+(i+1)).slice(-3));
     var newFiles=[],chain=Promise.resolve();
     paths.forEach(function(path,idx){
       chain=chain.then(function(){
         return exists(path).then(function(found){
           if(found){setStatus(label+" part "+(idx+1)+" of "+count+" already published ✓");return;}
           var part=blob.slice(idx*LIMITS.partSize,Math.min(blob.size,(idx+1)*LIMITS.partSize));
           var plabel=label+" part "+(idx+1)+" of "+count+" ("+mb(part.size)+")";
           setStatus("Uploading "+plabel+"… keep this tab open");
           return uploadBlob(part,plabel).then(function(sha){newFiles.push({path:path,sha:sha});});
         });
       });
     });
     return chain.then(function(){
       return commitFiles(newFiles,"AQIQ publish media "+label+" ("+count+" parts)",label);
     }).then(function(){setStatus(label+" uploaded ✓ ("+count+" parts)");return {parts:paths};});
   });
 }
 return {uploadMedia:uploadMedia};
}
function collect(doFetch,token,useXhr){
 var skipped=[],uploaded=[],inlineTotal=0,mediaBytes=0,jobs=[];
 function walk(node,parent,key){
   if(typeof node==="string"){
     if(node.length>60000&&/^data:[^;,]+;base64,/.test(node))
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
 var uploader=(doFetch&&token)?makeUploader(doFetch,token,useXhr):null;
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
     uploaded.push((name||"media")+" ("+mb(blob.size)+")");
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
   return {data:out,skipped:skipped,uploaded:uploaded,mediaBytes:mediaBytes};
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
 return collect(doFetch,token,!fetchImpl).then(function(col){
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
     if(col.uploaded&&col.uploaded.length)msg+=" Large media published: "+col.uploaded.join(", ")+".";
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
    "After editing in the dashboard, tap Publish — the same data, photos, videos and 3D then show on your phone and every browser. Large files publish too: videos and 3D upload in parts with % progress shown here — keep this tab open until it says Published ✓. If the network hiccups it retries automatically, and finished parts are never re-uploaded. Your token stays in this browser only and is sent only to GitHub. Accounts, mail, inquiries and invoices are never published.")+"</p>"+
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
window.__AQIQ_PUBLISH__={KEYS:KEYS,collect:collect,publish:publish,applyShared:applyShared,parseShared:parseShared,makeUploader:makeUploader,hashBlob:hashBlob,LIMITS:LIMITS};
})();
