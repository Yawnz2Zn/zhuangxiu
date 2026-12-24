const $=id=>document.getElementById(id), scenes=tour.scenes;
let v,scene,ready=false,play=false,timer,epoch=0,quality=location.protocol==='file:'?2:0,script;
let deadline,objectURL,upgrade=0,gyroOn=false,gyroAllowed=false;
function release(){
 clearTimeout(deadline);
 if(objectURL)URL.revokeObjectURL(objectURL);
 objectURL=null;
}
const cache4=window.caches && location.protocol!=='file:' ? caches.open('home45-4k-day40-v1').catch(()=>null) : null;
let nightMode=false;
const pano=(i,q)=>(nightMode?'night/':'panos/')+i+q+'.jpg';
const plans=[...Array.from({length:6},(_,i)=>'plans/'+i+'.png'),...Array.from({length:5},(_,i)=>'plans/V45-plan'+(i+1)+'.svg')];
const files=['s','m',''].flatMap(q=>scenes.map(s=>pano(s.id,q))).concat(plans,'mobile.mp4','tour-open.mp4');
files.push(...files.filter(u=>u.startsWith('panos/')).map(u=>u.replace('panos/','night/')));
const sizes={"night/0.jpg": 4368737, "night/0m.jpg": 1141462, "night/0s.jpg": 90032, "night/1.jpg": 4518883, "night/10.jpg": 2625549, "night/10m.jpg": 651498, "night/10s.jpg": 63404, "night/11.jpg": 2176160, "night/11m.jpg": 525290, "night/11s.jpg": 53388, "night/12.jpg": 2400787, "night/12m.jpg": 610717, "night/12s.jpg": 62579, "night/13.jpg": 2310457, "night/13m.jpg": 579988, "night/13s.jpg": 59637, "night/14.jpg": 2434701, "night/14m.jpg": 634328, "night/14s.jpg": 66626, "night/15.jpg": 2430563, "night/15m.jpg": 629702, "night/15s.jpg": 65995, "night/16.jpg": 2391958, "night/16m.jpg": 603455, "night/16s.jpg": 61908, "night/17.jpg": 2264771, "night/17m.jpg": 624962, "night/17s.jpg": 68390, "night/18.jpg": 2114305, "night/18m.jpg": 509253, "night/18s.jpg": 50109, "night/19.jpg": 2192144, "night/19m.jpg": 524108, "night/19s.jpg": 48272, "night/1m.jpg": 1199593, "night/1s.jpg": 95236, "night/2.jpg": 3704346, "night/20.jpg": 2287018, "night/20m.jpg": 536601, "night/20s.jpg": 48403, "night/21.jpg": 1889276, "night/21m.jpg": 430803, "night/21s.jpg": 42133, "night/22.jpg": 2563450, "night/22m.jpg": 635300, "night/22s.jpg": 60627, "night/23.jpg": 2742929, "night/23m.jpg": 677445, "night/23s.jpg": 61178, "night/24.jpg": 2674691, "night/24m.jpg": 671080, "night/24s.jpg": 62735, "night/25.jpg": 2705008, "night/25m.jpg": 678504, "night/25s.jpg": 60476, "night/26.jpg": 2770622, "night/26m.jpg": 709605, "night/26s.jpg": 65522, "night/27.jpg": 1743472, "night/27m.jpg": 396230, "night/27s.jpg": 38546, "night/28.jpg": 2126209, "night/28m.jpg": 514404, "night/28s.jpg": 51151, "night/29.jpg": 1975723, "night/29m.jpg": 450505, "night/29s.jpg": 40434, "night/2m.jpg": 1000092, "night/2s.jpg": 92016, "night/3.jpg": 3820160, "night/30.jpg": 2061845, "night/30m.jpg": 477607, "night/30s.jpg": 42828, "night/31.jpg": 2256415, "night/31m.jpg": 555061, "night/31s.jpg": 53779, "night/32.jpg": 1812839, "night/32m.jpg": 422376, "night/32s.jpg": 41410, "night/33.jpg": 2370857, "night/33m.jpg": 619036, "night/33s.jpg": 63841, "night/34.jpg": 2656960, "night/34m.jpg": 711286, "night/34s.jpg": 70888, "night/35.jpg": 2478780, "night/35m.jpg": 657277, "night/35s.jpg": 67442, "night/36.jpg": 2806803, "night/36m.jpg": 697786, "night/36s.jpg": 60451, "night/37.jpg": 2840391, "night/37m.jpg": 718222, "night/37s.jpg": 63748, "night/38.jpg": 2488762, "night/38m.jpg": 619860, "night/38s.jpg": 57551, "night/39.jpg": 2764781, "night/39m.jpg": 720941, "night/39s.jpg": 64697, "night/3m.jpg": 1020746, "night/3s.jpg": 90424, "night/4.jpg": 2733302, "night/40.jpg": 2427747, "night/40m.jpg": 619164, "night/40s.jpg": 61506, "night/41.jpg": 2448312, "night/41m.jpg": 624850, "night/41s.jpg": 61991, "night/42.jpg": 2302263, "night/42m.jpg": 579814, "night/42s.jpg": 54431, "night/43.jpg": 2442461, "night/43m.jpg": 623654, "night/43s.jpg": 59466, "night/4m.jpg": 730782, "night/4s.jpg": 73922, "night/5.jpg": 2456387, "night/5m.jpg": 583635, "night/5s.jpg": 54384, "night/6.jpg": 2566981, "night/6m.jpg": 615718, "night/6s.jpg": 55627, "night/7.jpg": 2445443, "night/7m.jpg": 600631, "night/7s.jpg": 58684, "night/8.jpg": 3095043, "night/8m.jpg": 750119, "night/8s.jpg": 60461, "night/9.jpg": 2731760, "night/9m.jpg": 663182, "night/9s.jpg": 58476, "panos/0.jpg": 4031615, "panos/0m.jpg": 1021685, "panos/0s.jpg": 74847, "panos/1.jpg": 4080656, "panos/10.jpg": 2639685, "panos/10m.jpg": 660676, "panos/10s.jpg": 64967, "panos/11.jpg": 2179689, "panos/11m.jpg": 531185, "panos/11s.jpg": 56361, "panos/12.jpg": 2397006, "panos/12m.jpg": 608214, "panos/12s.jpg": 61983, "panos/13.jpg": 2325424, "panos/13m.jpg": 580256, "panos/13s.jpg": 58902, "panos/14.jpg": 2464422, "panos/14m.jpg": 638468, "panos/14s.jpg": 66615, "panos/15.jpg": 2461726, "panos/15m.jpg": 632899, "panos/15s.jpg": 65744, "panos/16.jpg": 2417718, "panos/16m.jpg": 602773, "panos/16s.jpg": 60536, "panos/17.jpg": 2080139, "panos/17m.jpg": 529324, "panos/17s.jpg": 55841, "panos/18.jpg": 2091769, "panos/18m.jpg": 494189, "panos/18s.jpg": 47457, "panos/19.jpg": 2220280, "panos/19m.jpg": 528864, "panos/19s.jpg": 48588, "panos/1m.jpg": 1030203, "panos/1s.jpg": 75944, "panos/2.jpg": 3332711, "panos/20.jpg": 2326205, "panos/20m.jpg": 550737, "panos/20s.jpg": 49805, "panos/21.jpg": 1888317, "panos/21m.jpg": 428507, "panos/21s.jpg": 41703, "panos/22.jpg": 2542227, "panos/22m.jpg": 626665, "panos/22s.jpg": 59835, "panos/23.jpg": 2722515, "panos/23m.jpg": 678383, "panos/23s.jpg": 62073, "panos/24.jpg": 2738599, "panos/24m.jpg": 695606, "panos/24s.jpg": 64708, "panos/25.jpg": 2708483, "panos/25m.jpg": 678028, "panos/25s.jpg": 60214, "panos/26.jpg": 2773088, "panos/26m.jpg": 707356, "panos/26s.jpg": 65222, "panos/27.jpg": 1740889, "panos/27m.jpg": 391467, "panos/27s.jpg": 37811, "panos/28.jpg": 2264238, "panos/28m.jpg": 560033, "panos/28s.jpg": 57264, "panos/29.jpg": 1997921, "panos/29m.jpg": 464265, "panos/29s.jpg": 42661, "panos/2m.jpg": 879748, "panos/2s.jpg": 79527, "panos/3.jpg": 3430049, "panos/30.jpg": 2130135, "panos/30m.jpg": 499772, "panos/30s.jpg": 46311, "panos/31.jpg": 2288056, "panos/31m.jpg": 561726, "panos/31s.jpg": 54029, "panos/32.jpg": 1856702, "panos/32m.jpg": 434705, "panos/32s.jpg": 42186, "panos/33.jpg": 2431410, "panos/33m.jpg": 636839, "panos/33s.jpg": 66243, "panos/34.jpg": 2770245, "panos/34m.jpg": 745962, "panos/34s.jpg": 75503, "panos/35.jpg": 2585301, "panos/35m.jpg": 682902, "panos/35s.jpg": 70533, "panos/36.jpg": 2756627, "panos/36m.jpg": 683605, "panos/36s.jpg": 59498, "panos/37.jpg": 2798305, "panos/37m.jpg": 707410, "panos/37s.jpg": 62754, "panos/38.jpg": 2422599, "panos/38m.jpg": 606461, "panos/38s.jpg": 57855, "panos/39.jpg": 2737152, "panos/39m.jpg": 721628, "panos/39s.jpg": 66838, "panos/3m.jpg": 897148, "panos/3s.jpg": 77496, "panos/4.jpg": 2502720, "panos/40.jpg": 2401338, "panos/40m.jpg": 598890, "panos/40s.jpg": 57254, "panos/41.jpg": 2460389, "panos/41m.jpg": 618333, "panos/41s.jpg": 59508, "panos/42.jpg": 2292565, "panos/42m.jpg": 576836, "panos/42s.jpg": 53986, "panos/43.jpg": 2422767, "panos/43m.jpg": 619898, "panos/43s.jpg": 59038, "panos/4m.jpg": 647683, "panos/4s.jpg": 63301, "panos/5.jpg": 2511037, "panos/5m.jpg": 605055, "panos/5s.jpg": 58318, "panos/6.jpg": 2629321, "panos/6m.jpg": 633507, "panos/6s.jpg": 57230, "panos/7.jpg": 2482455, "panos/7m.jpg": 616841, "panos/7s.jpg": 61398, "panos/8.jpg": 3058989, "panos/8m.jpg": 746028, "panos/8s.jpg": 63669, "panos/9.jpg": 2795952, "panos/9m.jpg": 692494, "panos/9s.jpg": 62695, "plans/0.png": 1166051, "plans/1.png": 1312311, "plans/2.png": 2116803, "plans/3.png": 1851061, "plans/4.png": 1601623, "plans/5.png": 1784459, "plans/V45-plan1.svg": 49516, "plans/V45-plan2.svg": 40382, "plans/V45-plan3.svg": 39023, "plans/V45-plan4.svg": 30506, "plans/V45-plan5.svg": 23208, "mobile.mp4": 26013436, "tour-open.mp4": 86963499};
const saved=new Set(),tries=new Map(),jobs=new Map(),partial=new Map();
let warming=false,blocked=false,offlineReady=false,entered=false,chosen='',bytes=0,queued=false,important='';
const initial=scenes[Number(location.hash.slice(1))]?.id??0;
scene=scenes[initial];
const total=files.reduce((n,u)=>n+sizes[u],0);
function mark(u){if(!saved.has(u)){saved.add(u);bytes+=sizes[u]}}
function report(){
 const count=q=>scenes.filter(s=>saved.has(pano(s.id,q))).length;
 const done=saved.size===files.length;
 const amount=Math.min(total,bytes+[...partial.values()].reduce((n,b)=>n+b,0));
 const percent=done?100:Math.min(99.9,Math.floor(amount/total*1000)/10);
 const summary=(nightMode?'夜景':'白天')+' · 流畅 '+count('s')+'/44 · 4K '+count('m')+'/44 · 全部 '+saved.size+'/'+files.length;
 const status=blocked?'本机存储不可用':done?(offlineReady?'可离线浏览':'素材已存好'):warming?'正在下载':'有文件未完成';
 $('saved').textContent=summary+' · '+status;
 $('bar').value=percent;
 $('meter').textContent=percent+'% · '+(amount/1e6).toFixed(1)+' / '+Math.round(total/1e6)+' MB';
 $('phase').textContent=status+' · '+summary;
 $('detail').textContent=blocked?'请检查浏览器存储权限和可用空间，可先在线浏览。':done?'已准备好，正在进入全景。':warming?'建议连接 Wi-Fi 并保持页面打开。再次进入只下载缺少的文件。':'网络可能较慢，已保存的文件会保留。';
 $('again').hidden=done||warming;
 $('skip').textContent=entered?'返回全景':warming?'先进入，继续下载':'先进入全景';
 if(done&&!$('boot').hidden)enter();
}
function progress(){
 if(queued)return;queued=true;setTimeout(()=>{queued=false;report()},180)
}
function enter(){
 $('boot').hidden=true;
 if(!entered){entered=true;show(initial)}
}
$('skip').onclick=enter;
$('again').onclick=()=>{tries.clear();warm()};
$('retry').onclick=()=>{$('menu').hidden=true;$('boot').hidden=false;tries.clear();warm();report()};
if('serviceWorker' in navigator&&location.protocol!=='file:'){
 navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).then(()=>navigator.serviceWorker.ready).then(()=>{
  offlineReady=true;report();
 }).catch(()=>{});
}
async function transfer(url,urgent){
 const ctrl=new AbortController();
 let timer;
 function arm(){clearTimeout(timer);timer=setTimeout(()=>ctrl.abort(),20000)}
 arm();
 try{
  const r=await fetch(url,{signal:ctrl.signal,priority:urgent?'high':'low'});
  if(!r.ok||r.status!==200)throw Error('status '+r.status);
  const type=r.headers.get('content-type')||'';
  if(!type.startsWith(url.endsWith('.mp4')?'video/':'image/'))throw Error('type');
  let blob;
  if(r.body?.getReader){
   const reader=r.body.getReader();let n=0;
   const stream=new ReadableStream({async pull(s){
    const {done,value}=await reader.read();
    if(done){s.close();return}
    arm();n+=value.length;partial.set(url,n);progress();s.enqueue(value)
   }});
   blob=await new Response(stream,{headers:{'Content-Type':type}}).blob();
  }else blob=await r.blob();
  clearTimeout(timer);
  if(!blob.size||(!url.endsWith('.svg')&&blob.size!==sizes[url]))throw Error('size');
  const store=await cache4;
  if(store&&!blocked){
   try{
    await store.put(url,new Response(blob,{headers:{'Content-Type':type,'Content-Length':String(blob.size)}}));
    mark(url)
   }catch{blocked=true}
  }
  return blob;
 }finally{clearTimeout(timer);partial.delete(url);progress()}
}
function fetchOnce(url,urgent){
 if(!jobs.has(url))jobs.set(url,transfer(url,urgent).finally(()=>jobs.delete(url)));
 return jobs.get(url)
}
async function readAsset(url){
 const store=await cache4;
 if(store){
  try{
   const hit=await store.match(url);
   if(hit){
    const blob=await hit.blob();
    if(blob.size===sizes[url]||url.endsWith('.svg')){mark(url);return blob}
   }
  }catch{}
  if(saved.delete(url))bytes-=sizes[url];
 }
 important=url;
 try{return await fetchOnce(url,true)}finally{if(important===url)important=''}
}
function nextFile(){
 const ids=[scene.id,...scene.links.map(l=>l.target).filter(i=>i>=0)];
 const order=[important,pano(scene.id,'s'),'plans/0.png',pano(scene.id,'m'),...plans.slice(6),...ids.map(i=>pano(i,'s')),...ids.map(i=>pano(i,'m')),...files.filter(u=>u.endsWith('s.jpg')),'mobile.mp4',...files.filter(u=>u.endsWith('m.jpg')),...plans,...files];
 return order.find(u=>u&&!saved.has(u)&&!jobs.has(u)&&!tries.get(u))||
 order.find(u=>u&&!saved.has(u)&&!jobs.has(u)&&tries.get(u)<3);
}
async function worker(index){
 while(!blocked&&!document.hidden){
  if(entered&&index>0||$('panel').open&&!$('movie').hidden)return;
  const u=nextFile();
  if(!u)return;
  try{await fetchOnce(u,false)}catch{tries.set(u,(tries.get(u)||0)+1)}
  if(entered)await new Promise(r=>setTimeout(r,80))
 }
}
async function warm(){
 if(warming||blocked)return;
 warming=true;report();
 try{await Promise.all([worker(0),worker(1),worker(2)])}
 finally{warming=false;report()}
}
async function start(){
 try{
  const store=await cache4;
  if(!store)throw Error();
  const paths=new Set((await store.keys()).map(r=>r.url));
  for(const u of files)if(paths.has(new URL(u,location.href).href))mark(u);
 }catch{blocked=true}
 report();
 if(!blocked)warm()
}
window.addEventListener('online',()=>{tries.clear();warm()});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)warm()});
function stop(){
 clearTimeout(timer);play=false;$('auto').textContent='自动';
 if(v&&ready)v.stopAutoRotate();
}
function advance(){show((scene.id+1)%scenes.length)}
function spin(){
 clearTimeout(timer);
 if(!play||!ready)return;
 v.startAutoRotate(-12);timer=setTimeout(advance,31000)
}
function rooms(){
 $('rooms').replaceChildren();
 scenes.filter(s=>s.floor===$('floor').value).forEach(s=>{
 const b=document.createElement('button'),im=new Image();
 im.loading='lazy';im.src=pano(s.id,'s');im.alt='';b.append(im,s.title);if(s===scene)b.className='active';
 b.onclick=()=>{stop();show(s.id)};$('rooms').append(b)
 })
}
function show(id,keep=false){
 if($('stairs').open)$('stairs').close();
 ++upgrade;
 const token=++epoch,s=scenes[id],pose=keep&&ready?{yaw:v.getYaw(),pitch:v.getPitch(),hfov:v.getHfov()}:{yaw:arrivalYaw(id,scene?.id),pitch:-6,hfov:matchMedia('(orientation:portrait)').matches?73:97};
 release();ready=false;clearTimeout(timer);if(v){v.stopOrientation();v.destroy();v=null}
 scene=s;window.updateNear?.();$('menu').hidden=true;$('floor').value=s.floor;
 $('title').textContent=s.floor+' · '+s.title;
 $('light').textContent=['流畅','4K','8K'][quality];$('light').title='切换清晰度';
 $('note').onclick=null;$('note').textContent='正在载入…';
 if(quality>0)document.body.style.backgroundImage='url('+pano(id,'s')+')';
 const key=id+['s','m',''][quality];
 
 function failed(){
 if(token!==epoch||ready)return;
 ++epoch;release();
 if(quality>0 && location.protocol!=='file:'){
  stop();if(v){v.stopOrientation();v.destroy();v=null}
  $('note').textContent='高清未能显示，点此用流畅模式打开';
  $('note').onclick=()=>{quality=0;show(id)};return
 }
 stop();if(v){v.stopOrientation();v.destroy();v=null}
 $('note').textContent='全景未载入，点此重试';
 $('note').onclick=()=>show(id);
 }
 function mount(src){
 if(token!==epoch)return;
 try{
 deadline=setTimeout(failed,20000);
 v=pannellum.viewer('view',{type:'equirectangular',panorama:src,autoLoad:true,showControls:false,...pose});
 v.on('load',()=>{if(token!==epoch)return;release();ready=true;$('note').textContent='';resumeGyro();spin();warm()});
 v.on('error',failed)
 }catch(e){console.error(e);failed()}
 }
 if(location.protocol==='file:'){
 if(script)script.remove();
 window.localPano=(k,url)=>{if(k===key)mount(url)};
 script=document.createElement('script');script.src='../local40/'+key+'.js';script.onerror=failed;document.head.append(script)
 }else{
 readAsset(pano(id,['s','m',''][quality]))
 .then(blob=>{if(token===epoch)mount(objectURL=URL.createObjectURL(blob))})
 .catch(failed)
 }
}
tour.floors.forEach(f=>$('floor').add(new Option(f,f)));
$('floor').onchange=rooms;
$('nav').onclick=()=>{stop();tries.clear();warm();report();rooms();$('menu').hidden=!$('menu').hidden};
$('next').onclick=()=>{stop();advance()};
$('light').onclick=async()=>{
 stop();
 if(!ready)return;
 const next=(quality+1)%3,ticket=++upgrade,url=pano(scene.id,['s','m',''][next]);
 if(!saved.has(url)){
  $('note').onclick=null;$('note').textContent='正在下载'+['流畅','4K','8K'][next]+'全景，可继续转动';
  try{await readAsset(url)}catch{
   if(ticket===upgrade){$('note').textContent='下载中断，点此重试';$('note').onclick=()=>$('light').click()}
   return;
  }
 }
 if(ticket===upgrade){quality=next;show(scene.id,true)}
};
$('auto').onclick=()=>{if(play)return stop();play=true;$('menu').hidden=true;$('auto').textContent='暂停';spin()};
$('view').addEventListener('pointerdown',()=>{stop();$('menu').hidden=true});
$('daynight').onclick=async()=>{
 if(!ready)return;
 stop();const token=++upgrade;
 const path=(nightMode?'panos/':'night/')+scene.id+['s','m',''][quality]+'.jpg';
 if(!saved.has(path)){
  $('note').textContent='正在准备'+(nightMode?'白天':'夜景')+'全景';
  try{await readAsset(path)}catch{if(token===upgrade)$('note').textContent='未能加载，请再点一次切换';return}
 }
 if(token!==upgrade)return;
 nightMode=!nightMode;
 $('daynight').textContent=nightMode?'白天':'夜景';
 report();show(scene.id,true);
};
$('gyro').hidden=!window.DeviceOrientationEvent||!matchMedia('(pointer:coarse)').matches;
function resumeGyro(){
 if(gyroOn&&ready&&v&&!v.isOrientationActive())v.startOrientation(gyroAllowed)
}
function setGyro(on){
 gyroOn=on;
 $('gyro').classList.toggle('on',on);
 $('gyro').setAttribute('aria-pressed',String(on));
 if(on)resumeGyro();else v?.stopOrientation()
}
$('gyro').onclick=async()=>{
 stop();
 if(gyroOn){setGyro(false);return}
 try{
  if(!gyroAllowed&&DeviceOrientationEvent.requestPermission&&await DeviceOrientationEvent.requestPermission()!=='granted')throw Error();
  gyroAllowed=true;setGyro(true)
 }catch{
  setGyro(false);
  $('note').textContent='请允许方向感应或用手指拖动';
  const token=epoch;setTimeout(()=>{if(epoch===token&&ready)$('note').textContent=''},3000)
 }
};
for(const type of ['pointerup','pointercancel','touchend','touchcancel']){
 $('view').addEventListener(type,()=>{const id=epoch;setTimeout(()=>{if(id===epoch)resumeGyro()},100)},true)
}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)resumeGyro()});
$('full').hidden=!document.fullscreenEnabled;
$('full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{$('note').textContent='当前浏览器不支持全屏'}};
window.addEventListener('resize',()=>v?.resize());
start();
