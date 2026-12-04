{
const P={
 teethAm:{n:'تنظيف اللسان + Oradentex',img:'img/oradentex.jpg',how:'نظّف لسانك بالمكشطة من ورا لقدّام 3–4 مرات، وبعدين فرّش دقيقتين بمعجون Oradentex.',ben:'نفس أنظف، وفلورايد يحمي الأسنان.'},
 cerave:{n:'غسول CeraVe',img:'img/cerave.jpg',how:'كمية قد حبة الحمص على وجه مبلول، دلّك 30–60 ثانية، واشطف بماي فاتر. نشّف بالتربيت مو بالفرك.',ben:'ينظف بدون ما ينشّف. هذا غسولك الأساسي.'},
 panoxyl:{n:'PanOxyl 10%',img:'img/panoxyl.jpg',how:'كمية صغيرة على الوجه المبلول، ركّز على أماكن الحبوب، خلّه دقيقة إلى دقيقتين، واشطف زين. ينفع للظهر والصدر بنفس الطريقة.',ben:'يقتل بكتيريا الحبوب، والحبوب الملتهبة تقل خلال 4–6 أسابيع.',warn:'يبيّض المناشف والمخدات. استخدم منشفة بيضاء.'},
 photo:{n:'صورة اليوم',ph:'📷',how:'قبل لا تحط أي منتج: نفس المكان، نفس الإضاءة، وجه مستقيم. اضغط الزر وصوّر.',ben:'تشوف الفرق الحقيقي بعد 4 و8 أسابيع بدل ما تعتمد على إحساسك.',photo:1},
 niacin:{n:'نياسيناميد 10%',img:'img/niacin.jpg',how:'2–3 قطرات على وجه ناشف، وامسحها على كل الوجه. انتظر دقيقة لين تنشف.',ben:'لمعان أقل، والمسام تبان أصغر، والاحمرار يخف خلال 4–8 أسابيع.'},
 moist:{n:'مرطب الوجه',ph:'مرطبك',how:'كمية قد حبتين حمص على الوجه والرقبة.',ben:'يحمي حاجز البشرة ويخليك تتحمل الأحماض بدون تهيج.'},
 fawah:{n:'واقي فوّاح SPF50',img:'img/fawah.jpg',how:'كمية بطول إصبعين للوجه والرقبة، قبل ما تطلع بربع ساعة. إذا بتقعد برا جدده كل ساعتين.',ben:'يمنع آثار الحبوب إنها تغمق. بدونه تعب الأحماض يروح.'},
 boj:{n:'زيت Beauty of Joseon',img:'img/boj.jpg',how:'2–3 بمبات على وجه ناشف وإيدين ناشفة، دلّك دقيقة. بلّل إيدينك ودلّك لين يصير أبيض كالحليب، وبعدين اشطف.',ben:'يشيل الواقي والدهون، فتقل الرؤوس السودا والمسام المسدودة.'},
 cerave2:{n:'غسول CeraVe',img:'img/cerave.jpg',how:'بعد الزيت مباشرة: كمية قد حبة الحمص، دلّك 30–60 ثانية، واشطف.',ben:'يكمّل التنظيف ويشيل بقايا الزيت.'},
 glycolic:{n:'جلايكوليك 7%',img:'img/glycolic.jpg',how:'بلّل قطنة وامسحها على وجه ناشف. ابعد عن العيون والشفايف وزوايا الخشم. لا تشطفه، وانتظر 3–5 دقايق قبل المرطب.',ben:'نعومة، وتفتيح تدريجي لآثار الحبوب خلال 6–8 أسابيع.',warn:'وخز خفيف طبيعي. حرقان أو تقشر: وقّفه. والواقي بكرة إجباري.'},
 serum:{n:'سيروم Her Hyness',img:'img/serum.jpg',how:'2–3 قطرات على وجه ناشف بعد الغسول، وانتظر دقيقة.',ben:'يساعد على تنظيف المسام بشكل خفيف.'},
 teethPm:{n:'Marvis أو Colgate + خيط',img:'img/marvis.jpg',how:'فرّش دقيقتين بمعجون تبييض (بدّل بين Marvis وColgate). بعدها خيط الأسنان لما تشتريه.',ben:'تبييض تدريجي، والخيط ينظف اللي الفرشاة ما توصله.'},
 jam:{n:'صابون Jam للجسم',img:'img/jam.jpg',how:'رغّيه على ليفة أو إيدينك للجسم بس، مو للوجه.',ben:'تنظيف عادي للجسم.'},
 bar:{n:'صابونة Seven Green للشعر',img:'img/bar.jpg',how:'بلّل شعرك، مرّر الصابونة على فروة الراس 3–4 مرات، دلّك دقيقة إلى دقيقتين، واشطف زين لين ما يبقى أثر.',ben:'تنظيف فروة الراس. المكونات مكتوبة بالصيني، فأي حكة أو حرقان وقّفها.'},
 garnier:{n:'ليف-إن Garnier',img:'img/garnier.jpg',how:'كمية صغيرة على شعر مبلول نص نشفان، ركّز على الأطراف. لا تشطفه.',ben:'يرجّع الترطيب اللي تشيله الصابونة.'}
};
const DN=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const parse=s=>{const[a,b,c]=s.split('-').map(Number);return new Date(a,b-1,c)};
const TODAY=iso(new Date());
/* everything read from storage or a backup file is validated before use */
const DATE=/^\d{4}-\d{2}-\d{2}$/,IMG=/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/,CK=/^(am|pm|sh):[A-Za-z0-9]+$/;
function clean(r){
  const o={start:TODAY,moist:false,checks:{}};if(!r||typeof r!=='object')return o;
  if(typeof r.start==='string'&&DATE.test(r.start))o.start=r.start;
  o.moist=r.moist===true;
  if(r.checks&&typeof r.checks==='object')for(const[d,v]of Object.entries(r.checks)){
    if(!DATE.test(d)||!v||typeof v!=='object')continue;const day={};
    for(const k of Object.keys(v))if(CK.test(k)&&v[k])day[k]=1;
    if(Object.keys(day).length)o.checks[d]=day}
  return o}
let S=clean(null);
try{S=clean(JSON.parse(localStorage.getItem('sk_v1')))}catch(e){}
try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}
const save=()=>{try{localStorage.setItem('sk_v1',JSON.stringify(S))}catch(e){}};
let cur=TODAY,open=null;

function plan(ds){
  const d=parse(ds),w=d.getDay(),ramp=(d-parse(S.start))/864e5<14;
  const pan=S.moist&&(ramp?[0,4]:[0,2,4]).includes(w);
  const gly=S.moist&&(ramp?[6]:[3,6]).includes(w);
  const ser=S.moist&&!gly&&[1,4].includes(w);
  const am=['teethAm',pan?'panoxyl':'cerave','photo','niacin'];if(S.moist)am.push('moist');am.push('fawah');
  const pm=['boj','cerave2'];if(gly)pm.push('glycolic');if(ser)pm.push('serum');if(S.moist)pm.push('moist');pm.push('teethPm');
  const sh=['jam'];if([0,2,4].includes(w))sh.push('bar','garnier');
  return{am,pm,sh,label:{am:pan?'PanOxyl':'CeraVe',pm:gly?'جلايكوليك':ser?'سيروم':'راحة',hair:[0,2,4].includes(w)?'صابونة الشعر':'—'}};
}
const key=(sec,id)=>sec+':'+id;
function stats(ds){const p=plan(ds),c=S.checks[ds]||{};let t=0,d=0;for(const s of['am','pm','sh'])for(const id of p[s]){t++;if(c[key(s,id)])d++}return{t,d}}

function renderHead(){
  const{t,d}=stats(cur),p=t?Math.round(d/t*100):0;
  document.getElementById('arc').setAttribute('stroke-dasharray',p+' 100');
  document.getElementById('pct').textContent=p+'%';
  const dd=parse(cur);
  document.getElementById('dayTitle').textContent=(cur===TODAY?'اليوم، ':'')+DN[dd.getDay()];
  document.getElementById('daySub').textContent=dd.toLocaleDateString('ar-OM',{day:'numeric',month:'long'})+' · '+d+' من '+t+' خطوة';
}
function renderStrip(){
  const t=parse(TODAY),s=new Date(t);s.setDate(t.getDate()-t.getDay());
  let h='';for(let i=0;i<7;i++){const x=new Date(s);x.setDate(s.getDate()+i);const k=iso(x),st=stats(k),p=st.t?st.d/st.t:0;
    h+=`<button data-d="${k}" aria-current="${k===cur}"><span>${DN[i].replace('ال','')}</span><span class="mute">${x.getDate()}</span><i style="background:${p?`color-mix(in srgb,var(--ok) ${Math.round(p*100)}%,var(--line))`:''}"></i></button>`}
  document.getElementById('strip').innerHTML=h;
}
function card(sec,id,i,arr,nextKey){
  const s=P[id],c=(S.checks[cur]||{})[key(sec,id)],nx=arr[i+1]?P[arr[i+1]].n:null,k=key(sec,id),isOpen=open===k||(!c&&nextKey===k&&open===null);
  const pic=s.img?`<img src="${s.img}" alt="${s.n}" loading="lazy">`:`<div class="ph">${s.ph}</div>`;
  const tag=s.photo&&!c?'label for="shot"':'div';
  return `<${tag} class="step ${c?'done':''} ${nextKey===k?'next':''}" data-c="${k}" role="button" aria-pressed="${!!c}">
   ${pic}<div><span class="n">${i+1}${nextKey===k?'<span class="tag warn">الحين</span>':''}</span><h3>${s.n}</h3>
   <div class="n">${nx?'بعده: '+nx:'آخر خطوة'}</div></div>
   <span class="chk" aria-hidden="true">${c?'✓':s.photo?'📷':''}</span>
   ${isOpen?`<div class="more"><p><b>كيف:</b> ${s.how}</p><p><b>الأثر:</b> ${s.ben}</p>${s.warn?`<p style="color:var(--acc)"><b>انتبه:</b> ${s.warn}</p>`:''}<p class="mute">${s.photo?'اضغط البطاقة عشان تصوّر':'اضغط البطاقة لما تخلص'}</p></div>`:`<button class="info" data-k="${k}" aria-label="طريقة الاستخدام">؟</button>`}
  </${tag==='div'?'div':'label'}>`;
}
function renderList(){
  const p=plan(cur),c=S.checks[cur]||{},h=new Date().getHours();
  const order=cur===TODAY&&h>=15?['pm','am','sh']:['am','pm','sh'];
  const names={am:'☀️ الصبح',pm:'🌙 الليل',sh:'🚿 الشاور'};
  let out='';
  for(const s of order){
    const arr=p[s],nk=arr.map(id=>key(s,id)).find(k=>!c[k]);
    const dn=arr.filter(id=>c[key(s,id)]).length;
    const show=nk?shown[s]!==false:!!shown[s];
    out+=`<div class="sec"><h2>${names[s]} <span class="mute" style="font-size:15px">${dn}/${arr.length}</span></h2>${nk?`<button data-all="${s}">تم الكل</button>`:`<button data-sec="${s}">${show?'إخفاء':'عرض'}</button>`}</div>`;
    if(!nk&&!show){out+='<div class="fin">خلصت ✓</div>';continue}
    out+=arr.map((id,i)=>card(s,id,i,arr,nk)).join('');
  }
  document.getElementById('list').innerHTML=out;
  document.getElementById('banner').innerHTML=S.moist?'':`<div class="banner"><b>الأحماض موقفة لين تشتري مرطب.</b><div>PanOxyl والجلايكوليك والسيروم بدون مرطب بيهيجون بشرتك. لين ذاك الوقت: غسول ونياسيناميد وواقي.</div><button id="gotM">اشتريت المرطب</button></div>`;
}
function render(){renderHead();renderStrip();renderList()}

document.addEventListener('click',e=>{
  const t=e.target.closest('button,[data-c],[data-all],[data-sec]');if(!t)return;
  if(t.tagName==='LABEL')return;
  if(t.dataset.k){open=open===t.dataset.k?'':t.dataset.k;renderList();return}
  if(t.dataset.all){const p=plan(cur)[t.dataset.all];S.checks[cur]=S.checks[cur]||{};for(const id of p)S.checks[cur][key(t.dataset.all,id)]=1;save();render();return}
  if(t.dataset.sec){shown[t.dataset.sec]=!shown[t.dataset.sec];renderList();return}
  if(t.dataset.c){const k=t.dataset.c;S.checks[cur]=S.checks[cur]||{};S.checks[cur][k]=!S.checks[cur][k];if(!S.checks[cur][k])delete S.checks[cur][k];open=null;save();render();return}
  if(t.dataset.d){cur=t.dataset.d;open=null;render();return}
  if(t.dataset.go){tab(t.dataset.go);return}
  if(t.id==='gotM'){S.moist=true;save();document.getElementById('moist').checked=true;render();renderWeek();return}
  if(t.dataset.t){tab(t.dataset.t);return}
});
const shown={};
function tab(n){for(const b of document.querySelectorAll('.tabs button'))b.setAttribute('aria-selected',b.dataset.t===n);for(const m of['today','photos','week'])document.getElementById(m).hidden=m!==n;if(n==='photos')loadPhotos();if(n==='week')renderWeek();scrollTo(0,0)}

function renderWeek(){
  const base=new Date(parse(TODAY));base.setDate(base.getDate()-base.getDay());
  let h='';for(let i=0;i<7;i++){const x=new Date(base);x.setDate(base.getDate()+i);const L=plan(iso(x)).label;h+=`<tr><td>${DN[i]}</td><td>${L.am}</td><td>${L.pm}</td><td>${L.hair}</td></tr>`}
  document.getElementById('wk').innerHTML=h;
  const t=parse(TODAY);let hm='';const s=new Date(t);s.setDate(t.getDate()-27-((t.getDay()+1)%7?0:0));
  for(let i=0;i<28;i++){const x=new Date(t);x.setDate(t.getDate()-27+i);const st=stats(iso(x)),p=st.t?st.d/st.t:0;hm+=`<div title="${iso(x)}" style="${p?`background:color-mix(in srgb,var(--ok) ${Math.round(p*100)}%,var(--line));color:#fff`:''}">${x.getDate()}</div>`}
  document.getElementById('heat').innerHTML=hm;
  let st=0;const y=new Date(t);if(stats(TODAY).d<stats(TODAY).t)y.setDate(y.getDate()-1);
  while(true){const q=stats(iso(y));if(q.t&&q.d===q.t){st++;y.setDate(y.getDate()-1)}else break}
  document.getElementById('streak').textContent=st?'سلسلة '+st+' يوم كامل':'';
  document.getElementById('moist').checked=S.moist;document.getElementById('start').value=S.start;
}
document.getElementById('moist').onchange=e=>{S.moist=e.target.checked;save();render();renderWeek()};
document.getElementById('start').onchange=e=>{if(e.target.value){S.start=e.target.value;save();render();renderWeek()}};

/* photos: IndexedDB on this device */
let db=null;
const dbp=new Promise(r=>{try{const q=indexedDB.open('sk_photos',1);q.onupgradeneeded=()=>q.result.createObjectStore('p');q.onsuccess=()=>{db=q.result;r(db)};q.onerror=()=>r(null)}catch(e){r(null)}});
const tx=(m,f)=>dbp.then(d=>d?new Promise((res,rej)=>{const t=d.transaction('p',m),s=t.objectStore('p'),q=f(s);t.oncomplete=()=>res(q&&q.result);t.onerror=()=>rej(t.error)}):Promise.reject('no db'));
const allPhotos=()=>dbp.then(d=>d?new Promise(res=>{const out={},c=d.transaction('p').objectStore('p').openCursor();c.onsuccess=()=>{const k=c.result;if(k){if(typeof k.key==='string'&&DATE.test(k.key)&&typeof k.value==='string'&&IMG.test(k.value))out[k.key]=k.value;k.continue()}else res(out)}}):{});
function shrink(file){return new Promise((res,rej)=>{const u=URL.createObjectURL(file),im=new Image();im.onload=()=>{const m=900,r=Math.min(1,m/Math.max(im.width,im.height)),cv=document.createElement('canvas');cv.width=im.width*r;cv.height=im.height*r;cv.getContext('2d').drawImage(im,0,0,cv.width,cv.height);URL.revokeObjectURL(u);res(cv.toDataURL('image/jpeg',.82))};im.onerror=rej;im.src=u})}
document.getElementById('shot').onchange=async e=>{
  const f=e.target.files[0],m=document.getElementById('shotMsg');if(!f)return;
  try{const d=await shrink(f);await tx('readwrite',s=>s.put(d,cur));
    S.checks[cur]=S.checks[cur]||{};S.checks[cur][key('am','photo')]=1;save();
    m.textContent='انحفظت صورة '+cur+' ✓';render();loadPhotos()}catch(err){m.textContent='ما قدرت أحفظ الصورة في هذا المتصفح.'}
  e.target.value='';
};
let PH={};
async function loadPhotos(){
  PH=await allPhotos().catch(()=>({}));const ks=Object.keys(PH).sort();
  document.getElementById('pcount').textContent=ks.length+' صورة';
  const opt=ks.map(k=>`<option value="${k}">${parse(k).toLocaleDateString('ar-OM',{day:'numeric',month:'short'})} · ${DN[parse(k).getDay()]}</option>`).join('');
  const a=document.getElementById('sa'),b=document.getElementById('sb'),va=a.value,vb=b.value;
  a.innerHTML=opt;b.innerHTML=opt;a.value=va&&PH[va]?va:(ks[0]||'');b.value=vb&&PH[vb]?vb:(ks[ks.length-1]||'');showCmp();
  document.getElementById('gal').innerHTML=ks.length?ks.slice().reverse().map(k=>`<figure><img src="${PH[k]}" alt="${k}"><figcaption>${k}</figcaption><button data-del="${k}">حذف</button></figure>`).join(''):'<p class="mute">ما في صور بعد. أول صورة اليوم هي نقطة البداية.</p>';
}
function showCmp(){const a=document.getElementById('sa').value,b=document.getElementById('sb').value;document.getElementById('cmp').hidden=!a;document.getElementById('ia').src=PH[a]||'';document.getElementById('ib').src=PH[b]||''}
document.getElementById('sa').onchange=showCmp;document.getElementById('sb').onchange=showCmp;
document.getElementById('cut').oninput=e=>document.getElementById('cmp').style.setProperty('--cut',(100-e.target.value)+'%');
document.getElementById('gal').addEventListener('click',async e=>{const k=e.target.dataset&&e.target.dataset.del;if(!k)return;if(e.target.textContent!=='متأكد؟'){e.target.textContent='متأكد؟';return}await tx('readwrite',s=>s.delete(k));loadPhotos()});

/* backup */
document.getElementById('exp').onclick=async()=>{
  const m=document.getElementById('bkMsg');
  const data=JSON.stringify({v:1,state:S,photos:await allPhotos().catch(()=>({}))});
  const name='skincare-backup-'+TODAY+'.json',file=new File([data],name,{type:'application/json'});
  try{
    if(navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file],title:name});m.textContent='اختر "حفظ في الملفات" ✓';return}
    const a=document.createElement('a');a.href=URL.createObjectURL(file);a.download=name;document.body.appendChild(a);a.click();a.remove();m.textContent='تم ✓'
  }catch(e){m.textContent='ما تم الحفظ.'}
};
const standalone=matchMedia('(display-mode: standalone)').matches||navigator.standalone;
if(!standalone&&/iPhone|iPad/.test(navigator.userAgent))document.getElementById('install').style.display='block';
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
document.getElementById('imp').onchange=async e=>{
  const f=e.target.files[0],m=document.getElementById('bkMsg');if(!f)return;
  try{if(f.size>200e6)throw 0;const o=JSON.parse(await f.text());if(!o||o.v!==1)throw 0;
    const st=clean(o.state);st.checks=Object.assign({},S.checks,st.checks);S=st;save();
    let n=0;const ph=o.photos&&typeof o.photos==='object'?o.photos:{};
    for(const[k,v]of Object.entries(ph))if(DATE.test(k)&&typeof v==='string'&&IMG.test(v)){await tx('readwrite',s=>s.put(v,k));n++}
    m.textContent='رجعت النسخة ✓ ('+n+' صورة)';render();renderWeek()}catch(err){m.textContent='الملف مو صالح، وما تغيّر شي.'}
  e.target.value='';
};
render();
}
