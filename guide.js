const chapters=[["院门", 0, 0.0], ["前院", 0, 16.041666666666668], ["前院", 1, 21.333333333333332], ["入户", 0, 27.833333333333332], ["客厅入口", 0, 36.125], ["客厅", 0, 45.208333333333336], ["客厅", 1, 51.291666666666664], ["一楼客卫", 0, 58.583333333333336], ["客厅走道", 0, 68.33333333333333], ["餐厨全景", 0, 76.91666666666667], ["餐厨全景", 1, 82.29166666666667], ["厨房", 0, 88.875], ["后院", 0, 103.58333333333333], ["上楼", 0, 132.58333333333334], ["二楼客房", 0, 144.91666666666666], ["二楼客卫", 0, 151.75], ["二楼走廊", 0, 156.04166666666666], ["二楼主卧", 0, 157.625], ["二楼主卧全景", 0, 166.0], ["二楼主卧全景", 1, 171.29166666666666], ["二楼衣帽间", 0, 181.0], ["二楼卫浴", 0, 194.95833333333334], ["通往三楼", 0, 203.75], ["阳光房", 0, 216.08333333333334], ["阳光房全景", 0, 221.5], ["阳光房全景", 1, 226.5], ["三楼主卧", 0, 242.58333333333334], ["三楼主卧全景", 0, 250.95833333333334], ["三楼主卧全景", 1, 256.25], ["三楼衣帽间", 0, 265.9583333333333], ["三楼卫浴", 0, 279.9166666666667], ["钢琴夹层", 0, 288.7083333333333], ["俯瞰地下室", 0, 297.2916666666667], ["俯瞰地下室", 1, 302.5833333333333], ["地下茶室", 0, 309.0833333333333], ["地下休闲区", 0, 316.375], ["影音室", 0, 328.2916666666667]];
// Regions are in V45 drawing units. Original overhead renders use their own image registration.
const levels=['前庭与后院','一楼','二楼','三楼','地下室','钢琴夹层'];
const regions=[
[[0,5,33,13,57],[3,5,57,44,86],[4,44,60,56,86],[2,5,15,56,60],[17,66,15,86,86]],
[[4,-135,440,0,697],[11,430,0,590,285],[10,380,100,430,285],[7,165,0,380,175],[9,0,0,165,285],[18,590,0,1085,194],[16,725,194,1085,382],[12,725,382,1085,697],[5,0,485,195,697],[8,185,285,455,410],[6,0,285,725,697],[7,165,175,380,285],[18,590,194,725,285]],
[[20,0,0,374,285],[21,374,0,575,285],[22,575,0,725,285],[19,725,0,1087,194],[27,725,194,1087,382],[25,725,382,1087,680],[24,0,285,185,680],[23,185,285,725,680]],
[[34,0,0,190,285],[33,190,0,565,285],[28,565,0,725,285],[28,725,0,1087,194],[32,725,194,1087,382],[31,725,382,1087,680],[30,0,285,190,680],[29,190,285,725,680]],
[[39,195,40,520,180],[38,0,0,792,280],[40,0,280,792,712],[43,900,250,1180,410],[42,792,0,1291,712]],
[[38,0,0,265,335],[40,0,335,265,545],[37,265,330,500,545],[36,265,0,850,545]]
];
const svgbox=[[0,0,100,100],[-142,-110,1292.5,897.5],[-90,-110,1292.5,897.5],[-90,-110,1292.5,897.5],[-90,-110,1497,930],[-17,-17,884,579]];
const topbox=[null,[112,22,156,99,1085,697],[16,13,288,191,1087,680],[15,12,290,183,1087,680],[16,12,289,162,1291,712],[18,19,283,157,1291,712]];
levels.forEach((n,i)=>{
 const b=document.createElement('button');b.textContent=n;
 b.onclick=()=>{$('level').value=i;plan()};$('level').append(b)
});
let planToken=0,planURL;
async function drawPlan(path){
 const token=++planToken, im=$('mapimg');
 im.style.visibility='hidden';
 try{
  const blob=await readAsset(path);
  if(token!==planToken)return;
  if(planURL)URL.revokeObjectURL(planURL);
  im.src=planURL=URL.createObjectURL(blob)
 }catch{if(token===planToken)im.src=path}
}
let overhead=false,zoomed=false;
function fitPlan(){
 const im=$('mapimg'),a=$('atlas');
 if(!im.naturalWidth||!a.clientWidth)return;
 $('paper').style.width=(zoomed?Math.max(a.clientWidth*1.6,1050):Math.min(a.clientWidth,(innerHeight*.91-126)*im.naturalWidth/im.naturalHeight))+'px'
}
$('mapimg').onload=()=>{$('mapimg').style.visibility='visible';fitPlan()};window.addEventListener('resize',fitPlan);
function plan(){
 const k=+$('level').value, top=overhead&&k>0;
 $('top').hidden=!k;$('layout').textContent=k?'家具布置':'庭院平面';
 $('layout').classList.toggle('on',!top);$('top').classList.toggle('on',!!top);
  Array.from($('level').children).forEach((b,i)=>b.classList.toggle('on',i===k));
 $('level').children[k].scrollIntoView({block:'nearest',inline:'nearest'});
 drawPlan('plans/'+(top||!k?k+'.png':'V45-plan'+k+'.svg'));
 $('paper').querySelectorAll('button').forEach(b=>b.remove());$('areas').replaceChildren();
 zoomed=false;$('zoom').textContent='放大';
 let rows=regions[k].slice();
 if(top&&k===5)rows=[[38,5,8,55,45],[40,5,45,55,90],[37,55,70,94,90],[36,55,8,94,70]];
 else if(top){
 const [x,y,w,h,W,H]=topbox[k],height=[0,695,1060,1030,905][k]*320/1560;
 rows=rows.filter(r=>r[1]>=0).map(([id,l,t,r,b])=>[id,(x+l*w/W)/3.2,(y+t*h/H)*100/height,(x+r*w/W)/3.2,(y+b*h/H)*100/height]);
 if(k===1)rows.push([0,4,27,10,50],[3,4,50,25,84],[4,25,63,35,84],[2,4,14,35,84],[17,84,14,97,84])
 }
 const [x,y,w,h]=top?svgbox[0]:svgbox[k],seen=new Set();
 rows.forEach(([id,l,t,r,b],j)=>{
 const btn=document.createElement('button'),name=scenes[id].title;
 btn.className='zone';btn.title='进入'+name;btn.setAttribute('aria-label',btn.title);
 Object.assign(btn.style,{left:(l-x)*100/w+'%',top:(t-y)*100/h+'%',width:(r-l)*100/w+'%',height:(b-t)*100/h+'%',zIndex:50-j});
 btn.onclick=()=>{$('panel').close();show(id)};$('paper').append(btn);
 if(!seen.has(id)){const chip=document.createElement('button');chip.textContent=name;chip.onclick=btn.onclick;$('areas').append(chip);seen.add(id)}
 });fitPlan();$('atlas').scrollTo(0,0);$('areas').scrollLeft=0
}
function panel(video){
 stop();$('menu').hidden=true;
 for(const id of ['atlas','areas','zoom','level','layout','top'])$(id).hidden=video;
 for(const id of ['movie','chapter','vname','resolution'])$(id).hidden=!video;
 if(!video)overhead=false;
 $('panel').showModal();
 if(video){$('movie').play().catch(()=>{})}
 else{$('level').value=[0,1,2,3,5,4][tour.floors.indexOf(scene.floor)];plan()}
}
$('mapbtn').onclick=()=>panel(false);$('film').onclick=()=>panel(true);
$('panel').onclose=()=>{$('movie').pause();warm()};
$('watch').onclick=()=>{enter();panel(true)};
$('resolution').onclick=()=>{
 const m=$('movie'),t=m.currentTime,hd=m.src.endsWith('mobile.mp4');
 m.src=hd?'tour-open.mp4':'mobile.mp4';
 $('resolution').textContent=hd?'切轻量版':'切1080p';
 m.currentTime=t;m.play().catch(()=>{})
};$('exit').onclick=()=>$('panel').close();
$('level').onchange=plan;$('layout').onclick=()=>{overhead=false;plan()};$('top').onclick=()=>{overhead=true;plan()};
$('zoom').onclick=()=>{zoomed=!zoomed;$('zoom').textContent=zoomed?'复原':'放大';fitPlan()};
chapters.forEach(([name,night,t])=>$('chapter').add(new Option(name+(night?' · 夜 ':' · 昼 ')+String(Math.floor(t/60)).padStart(2,'0')+':'+String(Math.floor(t%60)).padStart(2,'0'),t)));
$('chapter').onchange=()=>{$('movie').currentTime=+$('chapter').value;$('movie').play()};
$('movie').ontimeupdate=()=>{if(document.activeElement!==$('chapter'))$('chapter').selectedIndex=chapters.findLastIndex(a=>a[2]<=$('movie').currentTime)};
window.updateNear=()=>{
 $('near').replaceChildren();
 scene.links.forEach(l=>{const b=document.createElement('button');b.textContent=l.label;b.onclick=()=>navigate(l.target);$('near').append(b)});
 $('near').scrollLeft=0
};updateNear();
let touch;
const view=$('view');
view.addEventListener('pointerdown',e=>{touch=e.isPrimary&&!e.target.closest('.pin')?[e.clientX,e.clientY,epoch,performance.now()]:null},true);
view.addEventListener('pointermove',e=>{if(touch&&Math.hypot(e.clientX-touch[0],e.clientY-touch[1])>8)touch=null},true);
view.addEventListener('pointercancel',()=>touch=null);
view.addEventListener('pointerup',e=>{
 const t=touch;touch=null;
 if(!t||!ready||epoch!==t[2]||performance.now()-t[3]>500||e.target.closest('.pin'))return;
 const [pitch,yaw]=v.mouseEventToCoords(e);
 const target=destination(scene.id,yaw,pitch);
 if(target!=null)setTimeout(()=>{if(epoch===t[2])navigate(target)},40)
},true);
