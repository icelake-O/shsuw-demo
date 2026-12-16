const $ = id => document.getElementById(id);
const paths = {
home:'<path d="m3 10 9-7 9 7v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M12 17s-4-2.2-4-4.5a2 2 0 0 1 4-.6 2 2 0 0 1 4 .6c0 2.3-4 4.5-4 4.5Z"/>',
pin:'<path d="M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8h.01"/>',
filter:'<path d="M4 6h16M7 12h10m-7 6h4"/><circle cx="8" cy="6" r="2" fill="white"/><circle cx="15" cy="12" r="2" fill="white"/>',
search:'<circle cx="10.5" cy="10.5" r="6"/><path d="m15 15 4 4"/>',
layers:'<path d="m12 3 9 5-9 5-9-5zm-9 9 9 5 9-5M3 16l9 5 9-5"/>',
target:'<circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3"/>',
lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
phone:'<path d="m6 3 4 4-2.5 3a13 13 0 0 0 6.5 6.5l3-2.5 4 4-2 3C10 21 3 14 3 5z"/>'
};
const icon = name => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+paths[name]+'</svg>';
const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const names = ['巩义市','荥阳市','上街区','惠济区','金水区','中牟县','登封市','新密市','中原区','二七区','管城回族区','新郑市'];
const types = {public:'公立养老院',private:'民办养老院',community:'社区养老院',unknown:'类型待核验'};
const levels = ['待核验','一级','二级','三级','四级','五级'];
document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));
$('district').innerHTML='<option value="">全部区县</option>'+names.map(n=>'<option>'+n+'</option>').join('');
$('types').innerHTML=Object.entries(types).map(([k,n])=>'<label class="check"><input type="checkbox" value="'+k+'" checked><b class="'+k+'"></b>'+n+'</label>').join('');
$('ratings').innerHTML=[5,4,3,2,1,0].map(n=>'<button type="button" aria-pressed="false" data-level="'+n+'">'+levels[n]+'</button>').join('');

const districts = [
 ['巩义市','#4a5a39',[105,237],[[33,190],[76,149],[121,158],[147,130],[207,155],[218,220],[189,242],[201,279],[160,329],[74,317],[42,270]]],
 ['荥阳市','#355745',[293,221],[[207,155],[248,120],[308,139],[341,116],[395,146],[414,184],[388,203],[394,249],[355,275],[332,309],[274,295],[201,279],[189,242],[242,231],[249,198],[218,220]]],
 ['上街区','#627453',[222,221],[[218,220],[249,198],[242,231],[189,242]]],
 ['惠济区','#37644e',[433,149],[[395,146],[451,107],[488,124],[505,153],[489,183],[457,191],[414,184]]],
 ['金水区','#356653',[487,213],[[457,191],[489,183],[505,153],[549,159],[563,209],[535,231],[535,253],[495,254],[476,228],[452,222]]],
 ['中牟县','#555739',[638,280],[[549,159],[606,126],[655,149],[680,132],[727,171],[749,214],[783,240],[774,294],[744,308],[756,352],[703,390],[663,372],[631,411],[582,383],[574,325],[605,292],[591,256],[535,253],[535,231],[563,209]]],
 ['登封市','#505a3c',[157,411],[[74,317],[160,329],[201,279],[232,324],[212,365],[250,393],[243,431],[197,451],[195,496],[148,507],[104,483],[55,470],[70,423],[46,382]]],
 ['新密市','#385747',[298,401],[[201,279],[274,295],[332,309],[355,275],[380,312],[394,357],[376,380],[392,418],[358,468],[312,475],[266,455],[243,431],[250,393],[212,365],[232,324]]],
 ['中原区','#41664f',[400,251],[[388,203],[414,184],[457,191],[452,222],[435,245],[446,273],[423,296],[380,312],[355,275],[394,249]]],
 ['二七区','#4e664d',[437,326],[[435,245],[476,228],[495,254],[471,278],[477,313],[459,360],[423,379],[394,357],[380,312],[423,296],[446,273]]],
 ['管城回族区','#4d6450',[522,291],[[495,254],[535,253],[591,256],[605,292],[574,325],[529,342],[507,330],[477,313],[471,278]]],
 ['新郑市','#3a5e50',[504,418],[[394,357],[423,379],[459,360],[477,313],[507,330],[529,342],[574,325],[582,383],[631,411],[604,451],[569,474],[550,520],[490,525],[459,502],[414,508],[358,468],[392,418],[376,380]]]
];
const project = (lon,lat) => [(lon-112.65)*475,(35.08-lat)*570+17];
let geography;
const seedNames = ['松庭颐养中心','和安养老服务中心','康宁社区养老中心','颐和长者照护中心','瑞宁颐养中心','东苑养老服务中心','嵩山颐养中心','青松长者之家','西苑养老服务中心','安泰护理院','春晖颐养中心','乐龄养老服务中心'];
const examples = districts.flatMap(([district,,[x,y]],i)=>[0,1].map(j=>({
 id:'sample-'+i+'-'+j, name:(j===0?seedNames[i]:district+'长者照护站')+'（演示）',district,type:j?'community':['public','private','community'][i%3],rating:j?2: i===4?5:3+i%2,
 low:i===4?3200:1800+i*100,high:i===4?6800:3600+i*130,built:i===4?'2018 年':'',phone:'',address:'郑州市'+district+' · 示意点位',demo:true,x:x+(j?22:-15),y:y+(j?18:15),photos:i===4?['garden.jpg']:[],
 description:i===4?'这是一条演示机构资料，用于展示长者日常照护、膳食服务与康养活动等信息。':'这是一条演示机构资料，用于体验地图定位与养老服务筛选。'
})));
let providerMap=null, providerLoading=false;
let records=examples, visible=[], selected=examples[8].id, opened=false, photo=0, adminPassword='', zoom=1, panX=0,panY=0;
const filterLevels = new Set();
const panel=$('details'), canvas=$('mapArt'), map=document.querySelector('.map'), ctx=canvas.getContext('2d');
function fit(){
 const w=map.clientWidth,h=map.clientHeight,k=Math.min(w/790,h/570)*zoom;
 return {w,h,k,ox:(w-790*k)/2+panX,oy:(h-550*k)/2+panY};
}
function draw(){
 if(providerMap)return;
 const {w,h,k,ox,oy}=fit(), d=devicePixelRatio||1;
 canvas.width=w*d;canvas.height=h*d;ctx.scale(d,d);
 const bg=ctx.createRadialGradient(w*.58,h*.48,5,w*.54,h*.5,Math.max(w,h)*.75);
 bg.addColorStop(0,'#233d34');bg.addColorStop(1,'#122620');ctx.fillStyle=bg;ctx.fillRect(0,0,w,h);
 ctx.strokeStyle='#78908020';ctx.lineWidth=1;ctx.beginPath();
 for(let x=(ox%34);x<w;x+=34){ctx.moveTo(x,0);ctx.lineTo(x,h)}
 for(let y=(oy%34);y<h;y+=34){ctx.moveTo(0,y);ctx.lineTo(w,y)}ctx.stroke();
 ctx.translate(ox,oy);ctx.scale(k,k);
 const line=(points,color,width,close=false)=>{ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));if(close)ctx.closePath();ctx.strokeStyle=color;ctx.lineWidth=width;ctx.lineJoin='round';ctx.stroke()};
 const shapes=geography||districts.map(([name,color,center,pts])=>[name,color,center,[pts]]);
 shapes.forEach(([,color,,rings])=>rings.forEach(pts=>{line(pts,'#91a380',1.15,true);ctx.fillStyle=color;ctx.fill()}));
 shapes.forEach(([,color,,rings],index)=>{
   ctx.save();ctx.beginPath();rings.forEach(pts=>{pts.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath()});ctx.clip();
   for(let i=0;i<37;i++){const x=(i*47+index*53)%840,y=(i*83+index*111)%540;line([[x-90,y-60],[x-43,y-21],[x,y],[x+43,y-16],[x+93,y+29]],'#b5bb8018',.9)}
   for(let i=0;i<74;i++){const x=(i*47+index*62)%810,y=(i*91+index*19)%530;ctx.fillStyle='#d8da9b22';ctx.fillRect(x,y,1.7,1.7)}
   ctx.restore();
 });
 const river=[[0,118],[51,108],[94,123],[126,111],[153,122],[176,107],[204,109],[227,94],[261,102],[288,91],[321,106],[348,96],[378,111],[403,94],[433,94],[459,109],[483,104],[513,123],[549,119],[580,98],[616,102],[647,89],[672,95],[698,82],[725,100],[750,96],[794,112],[823,93]];
 if(!geography){line(river,'#477f8790',12);line(river,'#73a5a9',2.2)}
 const routes=[[[13,248],[93,242],[137,251],[197,252],[255,240],[304,232],[350,250],[409,235],[471,247],[527,242],[575,253],[655,268],[727,258],[796,277]],[[170,521],[194,473],[238,409],[284,391],[337,377],[390,352],[434,318],[464,274],[476,227],[474,166],[459,107]],[[394,535],[435,492],[468,445],[488,389],[508,343],[521,294],[519,241],[543,194],[550,141]],[[68,432],[137,423],[214,376],[268,335],[316,318],[373,299],[430,277],[510,273],[600,305],[674,326],[769,330]],[[226,99],[245,155],[269,205],[285,257],[323,301],[335,364],[356,420],[405,469],[480,493],[535,493],[596,466]],[[628,100],[613,160],[600,208],[621,265],[645,320],[654,381],[691,436]]];
 if(!geography)routes.forEach((pts,i)=>{line(pts,'#1c3028a0',5);line(pts,i<3?'#d5b97882':'#adba9073',i<3?1.4:1)});
 ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='bold 15px system-ui';ctx.fillStyle='#dbe3c2';
 shapes.forEach(([n,,[x,y]])=>{ctx.strokeStyle='#243a2d';ctx.lineWidth=3;ctx.strokeText(n,x,y);ctx.fillText(n,x,y)});
 ctx.font='bold 16px system-ui';ctx.fillStyle='#a1c6c6';ctx.fillText('黄  河',332,76);
 ctx.font='12px system-ui';ctx.fillStyle='#a7ab87';ctx.fillText('嵩 山',105,463);ctx.fillText('郑 州',447,205);
}
function point(r){
 if(Number.isFinite(r.x)&&Number.isFinite(r.y)){
  if(geography){const shape=geography.find(row=>row[0]===r.district),old=districts.find(row=>row[0]===r.district);if(shape&&old)return [shape[2][0]+(r.x-old[2][0])*.65,shape[2][1]+(r.y-old[2][1])*.7]}
  return [r.x,r.y];
 }
 const lon=Number(r.lon),lat=Number(r.lat);
 if(!r.lon||!r.lat||!Number.isFinite(lon)||!Number.isFinite(lat))return null;
 return project(lon,lat);
}
function renderPins(){
 const {w,h,k,ox,oy}=fit(); const fragment=document.createDocumentFragment();
 for(const r of visible){
   const pos=point(r); if(!pos)continue;
   if(providerMap&&(!Number.isFinite(Number(r.lon))||!Number.isFinite(Number(r.lat))||!Number(r.lon)||!Number(r.lat)))continue;
   const px=providerMap?providerMap.lngLatToContainer([r.lon,r.lat]):null;
   const x=px?px.getX():ox+pos[0]*k,y=px?px.getY():oy+pos[1]*k;
   if(x<0||x>w||y<0||y>h)continue;
   const button=document.createElement('button');button.className='pin '+(r.type in types?r.type:'unknown')+(r.id===selected?' selected':'');button.style.left=x+'px';button.style.top=y+'px';
   button.setAttribute('aria-label',r.name);button.title=r.name;
   button.innerHTML=icon('home')+(r.id===selected?'<span>'+esc(r.name.replace('（演示）',''))+'</span>':'');
   button.onclick=()=>show(r.id,true);fragment.append(button);
 }
 $('markers').replaceChildren(fragment);
}
function show(id,mobile=false){
 selected=id;opened=mobile;photo=0;renderPins();renderDetail();
}
function secureUrl(url){
 try{const value=new URL(url,location.href);return ['http:','https:'].includes(value.protocol)?value.href:''}catch{return ''}
}
function detailProfile(row){
 const notes=(row.description||'').replace(/\[查看(?:原始)?资料来源\]\(https?:\/\/[^\s)]+\)|https?:\/\/[^\s<>"，。；、）]+/g,'');
 const paragraphs=notes.split(/\n\s*\n/).map(part=>part.trim()).filter(Boolean);
 const publishedAddress=notes.match(/(?:公布地址为|备案地址[：:])\s*([^。；\n]+)/)?.[1];
 const ratingNote=paragraphs
  .map(part=>part.match(/(\d{4})年官方等级资料记载「[^」]+」为([一二三四五]级)/))
  .filter(Boolean).sort((a,b)=>Number(b[1])-Number(a[1]))[0];
 const pastRating=ratingNote&&ratingNote[2];
 const grade=row.rating?levels[row.rating]:pastRating||levels[0];
 const expired=pastRating&&paragraphs.some(part=>part.includes(ratingNote[0])&&/已届满|已到期/.test(part));
 const gradeStatus=!row.rating&&pastRating?(expired?'（已到期）':'（'+ratingNote[1]+'年公示，有效状态待核验）'):'';
 const count=(pattern)=>{
  const matches=paragraphs.filter(part=>!/拟在|拟增|计划新增|设计床位/.test(part))
   .sort((a,b)=>Number(/机构资料核对：/.test(b))-Number(/机构资料核对：/.test(a))||
    Number(/民政局|备案|运营方官网/.test(b))-Number(/民政局|备案|运营方官网/.test(a)))
   .map(part=>part.match(pattern)).filter(Boolean);
  return matches[0]?.[1].replace(/\s/g,'');
 };
 const beds=count(/(?:备案床位|养老床位|(?<!医疗)(?<!护理型)床位(?:数量|数)?(?:为)?)[\s：:]*(\d[\d,]*\s*(?:余|多)?)[\s]*(?:张|床)/);
 const rooms=count(/(?:(?:房间|客房)(?:数量|数)?(?:为|有)?[\s：:]*(\d[\d,]*\s*(?:余|多)?)\s*间)/)||count(/(?:设有|共有|共计)\s*(\d[\d,]*\s*(?:余|多)?)\s*间(?:房间|客房)/);
 const sentences=paragraphs.flatMap(part=>part.split(/[。！？]/)).map(s=>s.trim()).filter(Boolean);
 const established=notes.match(/(?:成立年份[：:]|(?:成立|创办|创立)于)\s*((?:18|19|20)\d{2})\s*年/)?.[1]
  ||notes.match(/((?:18|19|20)\d{2})\s*年(?:\s*\d{1,2}\s*月(?:\s*\d{1,2}\s*日)?)?\s*(?:获批|批准)?(?:成立|创办|创立)/)?.[1];
 const mixed=notes.match(/公建民营|公办民营/)?.[0];
 const ownership=notes.match(/机构性质[：:]\s*(公立|私立|公建民营|公办民营|民办公助)/)?.[1]||mixed||
  (row.type==='public'||/(?:是一家|为|属)(?:一所|一家)?(?:公立|公办)养老机构/.test(notes)?'公立':
   row.type==='private'||/(?:是一家|为|属)(?:一所|一家)?(?:私立|民办)养老机构|登记性质为民办非企业/.test(notes)?'私立':'');
 const land=count(/占地(?:面积)?(?:为)?[\s：:]*((?:约|逾)?\s*\d[\d,]*(?:\.\d+)?\s*(?:万)?\s*(?:余|多)?)[\s]*(?:平方米|㎡)/);
 const opening=[
  established?'建立于'+established+'年':'',
  ownership?'是一所'+ownership+'养老机构':'',
  land?'占地面积'+land+'平方米':''
 ].filter(Boolean).join('，');
 const narrative=sentences
  .map(s=>s.replace(/^.*?(?:服务范围(?:为|[：:])|提供|开展|设有|接收)/,match=>{
   if(/服务范围(?:为|[：:])$/.test(match))return '提供';
   return match.match(/(?:提供|开展|设有|接收)$/)?.[0]||match;
  }))
  .filter(s=>/^(?:提供|开展|设有|接收|主要服务|主要面向|面向|服务对象|院内|中心内)/.test(s)&&!/待核验|待咨询|待确认|报价|资料来源|附图|实景|拟建|拟扩建/.test(s));
 const extra=narrative.find(s=>s.length>=8&&s.length<=100);
 const filed=/官方备案资料记载为|备案公(?:告|开)资料|列入.*备案(?:表|资料)/.test(notes);
 const introduction=(opening?row.name+opening+'。':'')+
  (extra?extra+'。':filed?'这是一家位于郑州市'+row.district+'的备案养老机构。':'');
 return {introduction,address:publishedAddress||row.address||'待核验',grade,gradeStatus,beds,rooms};
}
function phoneContacts(value){
 const seen=new Set();
 const phones=[];
 for(const text of (value||'').split(/[\n\r,，;；、/|]+/)){
  const shown=text.trim();
  const dial=shown.replace(/[^\d+]/g,'');
  if(!shown||!/^\+?\d{7,15}$/.test(dial))continue;
  const number=dial.replace(/^\+86(?=1[3-9]\d{9}$)/,'');
  if(seen.has(number))continue;
  seen.add(number);
  phones.push({shown,dial,mobile:/^1[3-9]\d{9}$/.test(number)});
 }
 return phones;
}
function renderDetail(){
 const r=visible.find(row=>row.id===selected);
 panel.classList.toggle('mobile-open',Boolean(r&&opened));
 if(!r){panel.innerHTML='<div class="detail-top">机构详情</div><div class="empty">'+(visible.length?'选择地图上的机构，或从下方列表查看。':'暂无符合条件的机构。')+'<div id="facilityList"></div></div>';visible.forEach(row=>{const b=document.createElement('button');b.textContent=row.name;b.onclick=()=>show(row.id,true);$('facilityList').append(b)});return}
 const photos=(r.photos||[]).map(secureUrl).filter(Boolean);
 const profile=detailProfile(r);
 const phones=phoneContacts(r.phone);
 const phoneRows=mobile=>phones.filter(p=>p.mobile===mobile).map(p=>'<a href="tel:'+esc(p.dial)+'">'+esc(p.shown)+'</a>').join('<br>');
 const mobile=phoneRows(true),landline=phoneRows(false);
 const fact=(label,value)=>'<div><dt>'+label+'：</dt><dd>'+value+'</dd></div>';
 panel.innerHTML='<div class="detail-top"><span>机构详情</span><button class="detail-close" aria-label="关闭机构详情">×</button></div>'+
 (photos.length?'<div class="photo"><img src="'+esc(photos[photo])+'" alt="'+(r.demo?'机构环境示意图':'机构环境照片')+'">'+(r.demo?'<span class="sample-photo">环境示意图</span>':'')+(photos.length>1?'<nav><button data-step="-1" aria-label="上一张">‹</button><button data-step="1" aria-label="下一张">›</button></nav>':'')+'</div>':'<p class="photo-missing">机构实景照片待核验</p>')+
 '<div class="detail-content"><h2>'+esc(r.name)+'</h2>'+
 (profile.introduction?'<h3>机构介绍</h3><p class="description">'+esc(profile.introduction)+'</p>':'')+
 '<dl class="profile-facts">'+
 fact('机构等级',esc(profile.grade)+(profile.gradeStatus?'<small>'+esc(profile.gradeStatus)+'</small>':''))+
 fact('地址',esc(profile.address))+
 (profile.beds?fact('床位数',esc(profile.beds)+'床'):'')+
 (profile.rooms?fact('房间数',esc(profile.rooms)+'间'):'')+
 (mobile?fact('手机号',mobile):'')+
 (landline?fact('联系电话',landline):'')+
 (r.wechat?fact(/公众号|官方微信/.test(r.wechat)?'微信':'微信号',esc(r.wechat)):'')+
 '</dl></div>';
 panel.querySelector('.detail-close').onclick=()=>show(null);
 panel.querySelectorAll('[data-step]').forEach(b=>b.onclick=()=>{photo=(photo+Number(b.dataset.step)+photos.length)%photos.length;renderDetail()});
}
function refresh(){
 const query=$('q').value.trim().toLowerCase(),district=$('district').value;
 const wanted=new Set([...$('types').querySelectorAll('input:checked')].map(i=>i.value));
 const low=$('low').value===''?null:Number($('low').value),high=$('high').value===''?null:Number($('high').value);
 const max=Math.max(15000,low||0,high||0);
 for(const id of ['lowRange','highRange'])$(id).max=max;
 $('lowRange').value=low??0;$('highRange').value=high??max;
 $('budget').style.setProperty('--lo',(low||0)*100/max+'%');$('budget').style.setProperty('--hi',(high??max)*100/max+'%');
 visible=records.filter(r=>
 (!query||(r.name+' '+(r.address||'')).toLowerCase().includes(query))&&(!district||district===r.district)&&wanted.has(r.type)&&(!filterLevels.size||filterLevels.has(r.rating||0))&&
 !(low!==null&&high!==null&&low>high)&&
 ((low===null&&high===null)||((r.low!=null||r.high!=null)&&(low===null||(r.high??r.low)>=low)&&(high===null||(r.low??r.high)<=high))));
 if(!visible.some(r=>r.id===selected)){selected=null;opened=false;photo=0}
 $('count').textContent=visible.length;$('total').textContent=records.length;
 $('dataset').textContent=records.every(r=>r.demo)?'演示数据':records.some(r=>r.demo)?'演示及备案资料':'机构目录 · 来源见详情';
 renderPins();renderDetail();
}
for(const id of ['q','district','types','low','high'])$(id).addEventListener('input',refresh);
$('ratings').onclick=e=>{const b=e.target.closest('button');if(!b)return;const n=Number(b.dataset.level);if(filterLevels.has(n))filterLevels.delete(n);else filterLevels.add(n);b.classList.toggle('active',filterLevels.has(n));b.setAttribute('aria-pressed',filterLevels.has(n));refresh()};
for(const [id,field,other] of [['lowRange','low','high'],['highRange','high','low']]){
 $(id).oninput=()=>{const v=Number($(id).value),limit=$(other).value;$(field).value=id==='lowRange'?(v===0?'':limit!==''?Math.min(v,Number(limit)):v):(v===Number($(id).max)?'':limit!==''?Math.max(v,Number(limit)):v);refresh()};
}
$('reset').onclick=()=>{for(const id of ['q','district','low','high'])$(id).value='';$('types').querySelectorAll('input').forEach(i=>i.checked=true);filterLevels.clear();$('ratings').querySelectorAll('button').forEach(b=>{b.classList.remove('active');b.setAttribute('aria-pressed','false')});refresh()};
function redraw(){draw();renderPins()}
function magnify(mult){zoom=Math.max(.7,Math.min(4,zoom*mult));redraw()}
$('plus').onclick=()=>providerMap?providerMap.zoomIn():magnify(1.25);$('minus').onclick=()=>providerMap?providerMap.zoomOut():magnify(.8);$('center').onclick=()=>{if(providerMap){providerMap.setZoomAndCenter(9,[113.53,34.67]);return}zoom=1;panX=panY=0;redraw()};
let drag;
map.onpointerdown=e=>{if(providerMap||e.target.closest('button'))return;drag=[e.clientX,e.clientY,panX,panY];map.setPointerCapture(e.pointerId)};
map.onpointermove=e=>{if(!drag)return;panX=drag[2]+e.clientX-drag[0];panY=drag[3]+e.clientY-drag[1];redraw()};
map.onpointerup=map.onpointercancel=()=>{drag=null};
new ResizeObserver(redraw).observe(map);
$('about').onclick=()=>$('info').showModal();
$('admin').onclick=()=>$('editor').showModal();
for(const id of ['info','editor','listDialog'])$(id).querySelector('.close').onclick=()=>$(id).close();
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&opened&&!document.querySelector('dialog[open]'))show(null)});
async function api(path,options={}){
 const r=await fetch('/api/'+path,{...options,headers:{'Content-Type':'application/json',...(adminPassword?{'Authorization':'Bearer '+adminPassword}:{})}});
 const payload=await r.json();
 if(!r.ok)throw new Error(payload.error||'请求未成功');return payload;
}
$('listButton').onclick=()=>{
 $('allFacilities').replaceChildren();
 if(!visible.length)$('allFacilities').textContent='暂无符合条件的机构。';
 visible.forEach(row=>{const b=document.createElement('button');b.textContent=row.name+' · '+row.district;b.onclick=()=>{$('listDialog').close();show(row.id,true)};$('allFacilities').append(b)});
 $('listDialog').showModal();
};
function initMap(key,security){
 if(!key||providerLoading)return;
 providerLoading=true;
 if(security)window._AMapSecurityConfig={securityJsCode:security};
 const sdk=document.createElement('script');
 sdk.src='https://webapi.amap.com/maps?v=2.0&key='+encodeURIComponent(key);
 sdk.onload=()=>{
  if(!window.AMap)return;
  try{
   const amap=new window.AMap.Map('providerMap',{zoom:9,center:[113.53,34.67],mapStyle:'amap://styles/darkblue'});
   amap.on('complete',()=>{
    providerMap?.destroy?.();
    providerMap=amap;
    canvas.hidden=true;
    document.querySelector('.map-tag small').textContent='高德底图';
    document.querySelector('.map-source').hidden=true;
    records=records.filter(r=>!r.demo);
    refresh();
   });
   for(const e of ['mapmove','zoomchange','resize'])amap.on(e,()=>{if(providerMap===amap)renderPins()});
  }catch{}
 };
 document.head.append(sdk);
}
async function load(){
 try{
  const data=globalThis.embeddedDirectory||await api('facilities');
  records=providerMap||data.records.some(r=>r.lon)?data.records:[...examples,...data.records];
  initMap(data.mapKey,data.mapSecurityCode);
 }catch{}
 refresh();
}
const editFields=[
 ['name','机构名称'],['district','所在区县','district'],['type','机构类型','type'],['rating','国标等级','rating'],['low','月费下限','number'],['high','月费上限','number'],['built','建成时间'],['phone','联系电话／手机号（多个用分号分隔）'],['wechat','微信号或官方公众号'],['lon','经度','number'],['lat','纬度','number'],['address','地址'],['source','资料来源'],['description','机构介绍','textarea'],['photos','图片地址，每行一张','textarea']
];
function editChoices(id){
 $('editPick').innerHTML='<option value="">新增机构</option>'+records.filter(r=>!r.demo).map(r=>'<option value="'+esc(r.id)+'">'+esc(r.name)+'</option>').join('');
 $('editPick').value=id||'';editRecord();
}
function editRecord(){
 const row=records.find(r=>r.id===$('editPick').value)||{};
 $('editForm').innerHTML=editFields.map(([key,label,kind])=>{
 const val=row[key]??(key==='type'?'unknown':key==='rating'?0:'');
 const opts=kind==='district'?Object.fromEntries(names.map(n=>[n,n])):kind==='type'?types:kind==='rating'?levels:null;
 const control=opts?'<select name="'+key+'">'+Object.entries(opts).map(([k,n])=>'<option value="'+esc(k)+'" '+(String(val)===k?'selected':'')+'>'+esc(n)+'</option>').join('')+'</select>':kind==='textarea'?'<textarea name="'+key+'" rows="3">'+esc(Array.isArray(val)?val.join('\n'):val)+'</textarea>':'<input name="'+key+'" type="'+(kind||'text')+'" value="'+esc(val)+'" '+(kind==='number'?'step="any"':'')+(key==='name'?' required':'')+'>';
 return '<label class="'+(kind==='textarea'?'wide':'')+'">'+label+control+'</label>';
 }).join('')+'<button class="primary wide">保存机构资料</button>';
}
$('editPick').onchange=editRecord;
$('login').onsubmit=async e=>{e.preventDefault();adminPassword=$('password').value;$('editorStatus').textContent='';try{await api('admin');$('password').value='';$('login').hidden=true;$('manage').hidden=false;editChoices()}catch(err){adminPassword='';$('editorStatus').textContent=err.message}};
$('editForm').onsubmit=async e=>{
 e.preventDefault();const data=Object.fromEntries(new FormData(e.target));data.id=$('editPick').value;data.photos=data.photos.split(/\r?\n/).map(s=>s.trim()).filter(Boolean);
 try{const {id}=await api('facility',{method:'PUT',body:JSON.stringify(data)});await load();editChoices(id);$('editorStatus').textContent='已保存'}catch(err){$('editorStatus').textContent=err.message}
};
$('sync').onclick=async()=>{const b=$('sync');b.disabled=true;$('editorStatus').textContent='正在按区县查询地图服务…';try{let added=0;const messages=[];for(const [index,district] of names.entries()){$('editorStatus').textContent='正在查询 '+district+'（'+(index+1)+' / '+names.length+'）…';try{const r=await api('sync',{method:'POST',body:JSON.stringify({district})});added+=r.added;messages.push(...r.messages)}catch(err){if(!index&&err.message.includes('配置'))throw err;messages.push(district+' · '+err.message)}}await load();editChoices();$('editorStatus').textContent='新增 '+added+' 条。'+messages.join(' ')}catch(err){$('editorStatus').textContent=err.message}finally{b.disabled=false}};
async function loadGeography(){
 try{
  const data=globalThis.embeddedGeography||await fetch('zhengzhou.json').then(r=>r.json());
  geography=data.features.map(({properties,geometry})=>[
    properties.name,districts.find(d=>d[0]===properties.name)?.[1]||'#42624e',
    project(...(properties.centroid||properties.center)),
    (geometry.type==='Polygon'?[geometry.coordinates]:geometry.coordinates).map(([ring])=>ring.map(([lon,lat])=>project(lon,lat)))
  ]);
  if(!providerMap)document.querySelector('.map-source').textContent='区县边界 · DataV';
  redraw();
 }catch{}
}
if(window.L&&location.protocol!=='file:'){
  $('streetMap').hidden=false;
  providerMap=startStreetMap();
  canvas.hidden=true;
}
refresh();loadGeography();load();
