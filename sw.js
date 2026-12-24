const shell='home45-shell-v8',media='home45-4k-day40-v1';
const base=new URL('./',self.location.href);
const core=['index.html','vendor/pannellum.js?v=7','vendor/pannellum.css','scenes.js?v=3','routes.js?v=4','tour.js?v=8','guide.js?v=8'];
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const store=await caches.open(shell);
 await store.addAll(core.map(name=>new Request(new URL(name,base),{cache:'reload'})));
 await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
async function serve(req,path){
 if(!path||path==='index.html'||path==='start.html'||path==='home.html'||path==='visit.html'){
  const stored=await (await caches.open(shell)).match(new URL('index.html',base));
  if(stored&&!new URL(req.url).searchParams.has('refresh'))return stored;
  return fetch(req).catch(()=>stored);
 }
 if(core.includes(path+new URL(req.url).search)){
  return (await (await caches.open(shell)).match(req))||fetch(req);
 }
 const hit=await (await caches.open(media)).match(req.url);
 if(!hit)return fetch(req);
 const range=req.headers.get('range');
 if(!path.endsWith('.mp4')||!range)return hit;
 const m=/^bytes=(\d+)-(\d*)$/.exec(range);
 if(!m)return fetch(req);
 const blob=await hit.blob(),n=blob.size,a=Number(m[1]),b=m[2]?Math.min(n-1,Number(m[2])):n-1;
 if(a>b)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+n}});
 return new Response(blob.slice(a,b+1),{status:206,headers:{'Content-Type':'video/mp4','Accept-Ranges':'bytes','Content-Length':String(b-a+1),'Content-Range':'bytes '+a+'-'+b+'/'+n}});
}
self.addEventListener('fetch',e=>{
 const req=e.request;
 if(req.method!=='GET'||!req.url.startsWith(base.href))return;
 const path=new URL(req.url).pathname.slice(base.pathname.length);
 if(path===''||path==='index.html'||path==='start.html'||path==='home.html'||path==='visit.html'||core.includes(path+new URL(req.url).search)||/^(panos\/|plans\/|night\/|mobile\.mp4$|tour-open\.mp4$)/.test(path))
  e.respondWith(serve(req,path).catch(()=>fetch(req)));
});
