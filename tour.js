const $=id=>document.getElementById(id), scenes=tour.scenes;
let v,scene,ready=false,play=false,timer,epoch=0,quality=matchMedia('(any-pointer:coarse),(max-width:1024px)').matches && location.protocol!=='file:' ? 0 : 2,script;
let deadline,request,objectURL;
function release(){
 clearTimeout(deadline);request?.abort();request=null;
 if(objectURL)URL.revokeObjectURL(objectURL);
 objectURL=null;
}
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
 const token=++epoch,s=scenes[id],pose=keep&&ready?{yaw:v.getYaw(),pitch:v.getPitch(),hfov:v.getHfov()}:{yaw:s.yaw,pitch:-6,hfov:matchMedia('(orientation:portrait)').matches?73:97};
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
 const hotSpots=s.links.map(l=>({yaw:l.yaw,pitch:l.pitch,cssClass:'pin',createTooltipFunc(el){
 el.textContent='↗ '+l.label;el.tabIndex=0;el.setAttribute('role','button');
 el.onkeydown=e=>{if(e.key==='Enter')el.click()};
 },clickHandlerFunc(){stop();show(l.target)}}));
 try{
 v=pannellum.viewer('view',{type:'equirectangular',panorama:src,autoLoad:true,showControls:false,hotSpots,...pose});
 v.on('load',()=>{if(token!==epoch)return;release();ready=true;$('note').textContent='';spin()});
 v.on('error',failed)
 }catch(e){console.error(e);failed()}
 }
 if(location.protocol==='file:'){
 if(script)script.remove();
 window.localPano=(k,url)=>{if(k===key)mount(url)};
 script=document.createElement('script');script.src='../local40/'+key+'.js';script.onerror=failed;document.head.append(script)
 }else{
 request=new AbortController();
 fetch('panos/'+key+'.jpg',{signal:request.signal})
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
