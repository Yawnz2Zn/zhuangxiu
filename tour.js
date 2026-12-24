const $=id=>document.getElementById(id), scenes=tour.scenes;
let v,scene,ready=false,play=false,timer,epoch=0,quality=location.protocol==='file:'?2:0,script;
let deadline,request,objectURL;
function release(){
 clearTimeout(deadline);request?.abort();request=null;
 if(objectURL)URL.revokeObjectURL(objectURL);
 objectURL=null;
}
const cache4=window.caches && location.protocol!=='file:' ? caches.open('home45-4k-day40-v1').catch(()=>null) : null;
const warmed=new Set(),tries=new Map();
let warming=false;
async function picture(url,signal,background=false){
 const cache=url.endsWith('m.jpg')?await cache4:null;
 const hit=await cache?.match(url).catch(()=>null);
 if(hit)return hit;
 const r=await fetch(url,{signal,priority:background?'low':'high'});
 if(!r.ok||!r.headers.get('content-type')?.startsWith('image/'))throw Error(r.status);
 if(cache){
  const save=cache.put(url,r.clone()).catch(()=>{});
  if(background)await save;
 }
 return r;
}
async function warm(){
 if(warming||location.protocol==='file:')return;
 warming=true;
 try{
 while(ready&&!document.hidden){
  const id=[scene.id,...scene.links.map(l=>l.target),...scenes.map(s=>s.id)].find(i=>i>=0&&!warmed.has(i)&&!(tries.get(i)>=2));
  if(id===undefined)break;
  const c=new AbortController(),timeout=setTimeout(()=>c.abort(),30000);
  try{
   await (await picture('panos/'+id+'m.jpg',c.signal,true)).blob();
   warmed.add(id);
  }catch{tries.set(id,(tries.get(id)||0)+1)}
  finally{clearTimeout(timeout)}
  await new Promise(resolve=>setTimeout(resolve,150));
 }
 }finally{warming=false}
}
document.addEventListener('visibilitychange',warm);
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
 im.loading='lazy';im.src='panos/'+s.id+'s.jpg';im.alt='';b.append(im,s.title);if(s===scene)b.className='active';
 b.onclick=()=>{stop();show(s.id)};$('rooms').append(b)
 })
}
function show(id,keep=false){
 if($('stairs').open)$('stairs').close();
 const token=++epoch,s=scenes[id],pose=keep&&ready?{yaw:v.getYaw(),pitch:v.getPitch(),hfov:v.getHfov()}:{yaw:arrivalYaw(id,scene?.id),pitch:-6,hfov:matchMedia('(orientation:portrait)').matches?73:97};
 release();ready=false;clearTimeout(timer);if(v){v.destroy();v=null}
 scene=s;window.updateNear?.();$('menu').hidden=true;$('floor').value=s.floor;
 $('title').textContent=s.floor+' · '+s.title;
 $('light').textContent=['流畅','4K','8K'][quality];$('light').title='切换清晰度';
 $('gyro').classList.remove('on');$('note').onclick=null;$('note').textContent='正在载入…';
 if(quality>0)document.body.style.backgroundImage='url(panos/'+id+'s.jpg)';
 const key=id+['s','m',''][quality];
 deadline=setTimeout(failed,[10000,14000,22000][quality]);
 function failed(){
 if(token!==epoch||ready)return;
 ++epoch;release();
 if(quality>0 && location.protocol!=='file:'){quality=0;show(id);return}
 stop();if(v){v.destroy();v=null}
 $('note').textContent='全景未载入，点此重试';
 $('note').onclick=()=>show(id);
 }
 function mount(src){
 if(token!==epoch)return;
 const hotSpots=s.links.filter(l=>!l.hidden).map(l=>({yaw:l.yaw,pitch:l.pitch,cssClass:'pin',createTooltipFunc(el){
 el.textContent='↗ '+l.label;el.tabIndex=0;el.setAttribute('role','button');
 el.onkeydown=e=>{if(e.key==='Enter')el.click()};
 },clickHandlerFunc(){navigate(l.target)}}));
 try{
 v=pannellum.viewer('view',{type:'equirectangular',panorama:src,autoLoad:true,showControls:false,hotSpots,...pose});
 v.on('load',()=>{if(token!==epoch)return;release();ready=true;$('note').textContent='';spin();warm()});
 v.on('error',failed)
 }catch(e){console.error(e);failed()}
 }
 if(location.protocol==='file:'){
 if(script)script.remove();
 window.localPano=(k,url)=>{if(k===key)mount(url)};
 script=document.createElement('script');script.src='../local40/'+key+'.js';script.onerror=failed;document.head.append(script)
 }else{
 request=new AbortController();
 picture('panos/'+key+'.jpg',request.signal)
 .then(r=>{if(!r.ok)throw Error(r.status);return r.blob()})
 .then(blob=>{if(token===epoch)mount(objectURL=URL.createObjectURL(blob))})
 .catch(failed)
 }
}
tour.floors.forEach(f=>$('floor').add(new Option(f,f)));
$('floor').onchange=rooms;
$('nav').onclick=()=>{stop();rooms();$('menu').hidden=!$('menu').hidden};
$('next').onclick=()=>{stop();advance()};
$('light').onclick=()=>{stop();quality=location.protocol==='file:'?(quality===2?1:2):(quality+1)%3;show(scene.id,true)};
$('auto').onclick=()=>{if(play)return stop();play=true;$('menu').hidden=true;$('auto').textContent='暂停';spin()};
$('view').addEventListener('pointerdown',()=>{stop();$('menu').hidden=true});
$('gyro').hidden=!window.DeviceOrientationEvent||!matchMedia('(pointer:coarse)').matches;
$('gyro').onclick=async()=>{
 if(!ready)return;stop();
 try{
 if(v.isOrientationActive()){v.stopOrientation();$('gyro').classList.remove('on');return}
 if(DeviceOrientationEvent.requestPermission&&await DeviceOrientationEvent.requestPermission()!=='granted')throw Error();
 v.startOrientation();$('gyro').classList.add('on');
 }catch{$('note').textContent='请允许方向感应或用手指拖动';setTimeout(()=>$('note').textContent='',3000)}
};
$('full').hidden=!document.fullscreenEnabled;
$('full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{$('note').textContent='当前浏览器不支持全屏'}};
window.addEventListener('resize',()=>v?.resize());
show(scenes[Number(location.hash.slice(1))]?.id??0);
