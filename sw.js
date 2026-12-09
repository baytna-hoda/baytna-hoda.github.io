const C="hoda-v140";
try{importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js","https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js");
firebase.initializeApp({apiKey:"AIzaSyAmdXhBAXsVJHf4wV2UYXRQNcU5R4AC8FE",authDomain:"hoda-baytuna.firebaseapp.com",projectId:"hoda-baytuna",storageBucket:"hoda-baytuna.firebasestorage.app",messagingSenderId:"332147594290",appId:"1:332147594290:web:0621fe69e28c7529d8182b"});
firebase.messaging().onBackgroundMessage(p=>{const n=(p&&p.notification)||{};self.registration.showNotification(n.title||"بيتنا",{body:n.body||"",icon:"1-baytuna-192.png",dir:"rtl",lang:"ar",data:{url:"./"}})})}catch(e){}
const PRE=["./","index.html","evidence.html","manifest.webmanifest","adhkar.js?v=44","4-icon-192.png","5-icon-512.png","6-icon-maskable-512.png","1-baytuna-192.png","2-baytuna-512.png","3-baytuna-maskable-512.png","icon.svg","fonts/AmiriQuran.ttf"];
const OFFHTML='<!doctype html><html lang="ar" dir="rtl"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>بيتنا</title><body style="font-family:sans-serif;background:#fdf8f5;color:#7a2338;text-align:center;padding:40px 20px"><h2>لا يوجد اتصال بالإنترنت</h2><p>افتح التطبيق مرة واحدة مع الإنترنت ليحفظ نفسه، وبعدها يعمل بدونه.</p><p><a href="./" style="color:#7a2338">إعادة المحاولة</a></p></body></html>';
function offResp(){return new Response(OFFHTML,{status:200,headers:{"Content-Type":"text/html; charset=utf-8"}})}
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>Promise.all(PRE.map(u=>fetch(new Request(u,{cache:"reload"})).then(x=>{if(x&&x.ok)return c.put(u,x)}).catch(()=>{})))))});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>/^hoda-v\d+(-staging)?$/.test(x)&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
const AC="hoda-audio-v3",AMAX=120;
function trimA(c){c.keys().then(ks=>{const ex=ks.length-AMAX;for(let i=0;i<ex;i++)c.delete(ks[i])}).catch(()=>{})}
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;const u=new URL(r.url);
if(/\.mp3(\?.*)?$/.test(u.pathname)||/\/audio\//.test(u.pathname)){
e.respondWith(caches.open(AC).then(c=>c.match(r,{ignoreSearch:true}).then(m=>{if(m)return m;
const fr=r.headers.has("range")?new Request(u.href):r;
return fetch(fr).then(x=>{if(x&&(x.status===200||x.type==="opaque")){const y=x.clone();c.put(u.href,y).then(()=>trimA(c)).catch(()=>{})}return x})})));return}
if(u.origin!==location.origin){
if(u.hostname==="api.aladhan.com"){e.respondWith(fetch(r).then(x=>{if(x&&x.ok){const y=x.clone();caches.open(C).then(cc=>cc.put(r,y)).catch(()=>{})}return x}).catch(()=>caches.match(r)))}
return}
e.respondWith(caches.open(C).then(c=>c.match(r,{ignoreSearch:true}).then(m=>{
const net=fetch(r).then(x=>{if(x&&x.ok&&x.type==="basic"){c.put(r,x.clone()).catch(()=>{})}return x});
if(m){net.catch(()=>{});return m}
return net.catch(()=>{if(r.mode==="navigate")return c.match("index.html").then(i=>i||offResp());return new Response("",{status:504,statusText:"offline"})})})))});
self.addEventListener("notificationclick",e=>{e.notification.close();e.waitUntil(clients.openWindow("./"))});
