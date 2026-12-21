/* eslint-disable */
// @ts-nocheck
// Art, map and postcard pieces used by both the landing page and the dashboard demo.
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const NS='http://www.w3.org/2000/svg',D=864e5,cols=['#b3342b','#6b5a8c','#2f6b6a','#8a6d2f','#a35a7a'];
const LOGO="<svg width='34' height='34' viewBox='0 0 34 34' aria-hidden='true'><circle cx='13' cy='10' r='7.5' fill='#b3342b'/><circle cx='10.6' cy='7.6' r='2.2' fill='#ff9a8c'/><path d='M13 17.5v5' stroke='#2a2622' stroke-width='2' stroke-linecap='round'/><path d='M13 23C10 31 2 27 7 24S22 32 31 24' fill='none' stroke='#b3342b' stroke-width='2' stroke-dasharray='3 2.5' stroke-linecap='round'/></svg>";
/* Photo memories from Unsplash, with the original vector scenes retained as fallback art. */
const PAL=[['#f7c978','#e8836b','#fff1c9','#2f5d6b','#7a3b3b'],['#b9d6ee','#6d8fc4','#fdfdfd','#3d5a80','#24344f'],['#d8e8b8','#8fb36f','#fff3c4','#4f7d4e','#2f5d3a']];
const TY=[
 (a,b,c,d,e)=>`<circle cx='150' cy='132' r='44' fill='${c}'/><rect y='150' width='300' height='90' fill='${d}'/><path d='M60 165h180M90 185h120M110 205h80' stroke='${c}' stroke-width='4' opacity='.6'/>`,
 (a,b,c,d,e)=>`<path d='M0 200L80 90l50 70 45-55 125 110z' fill='${d}'/><path d='M0 215L60 150l60 55 70-60 110 70v25H0z' fill='${e}'/><path d='M80 90l-20 28 12-6 8 10 12-9zM175 105l-16 22 10-5 8 8z' fill='${c}'/>`,
 (a,b,c,d,e)=>`<circle cx='240' cy='52' r='24' fill='${c}'/><path d='M0 170C60 110 120 120 170 150S260 120 300 140V240H0z' fill='${d}'/><path d='M0 210C80 170 160 200 300 180V240H0z' fill='${e}'/><path d='M70 150l14-40 14 40zM100 160l12-34 12 34z' fill='${e}'/>`,
 (a,b,c,d,e)=>`<circle cx='60' cy='50' r='20' fill='${c}'/><rect y='172' width='300' height='68' fill='${d}'/>`+[20,62,108,148,192,234].map((x,i)=>{const y=[110,92,120,100,115,88][i];return `<rect x='${x}' y='${y}' width='${[40,44,38,42,40,46][i]}' height='${172-y}' fill='${[c,e,c,b,e,c][i]}'/><rect x='${x+10}' y='${y+10}' width='8' height='10' fill='${a}'/>`}).join(''),
 (a,b,c,d,e)=>`<circle cx='80' cy='70' r='30' fill='${c}'/><path d='M0 160C70 110 130 150 200 120S280 130 300 140V240H0z' fill='${d}'/><path d='M0 200C90 150 170 210 300 170V240H0z' fill='${e}'/>`,
 (a,b,c,d,e)=>`<circle cx='230' cy='60' r='26' fill='${c}'/><rect y='140' width='300' height='50' fill='${d}'/><path d='M0 185C80 170 200 200 300 180V240H0z' fill='${c}'/><path d='M80 205C85 150 90 120 100 90M100 90q-40-10-50 10M100 90q-30-25-60-10M100 90q30-25 60-10M100 90q40-10 50 10' stroke='${e}' stroke-width='6' fill='none' stroke-linecap='round'/>`,
 (a,b,c,d,e)=>`<rect width='300' height='240' fill='${e}' opacity='.6'/><g fill='${c}'><circle cx='40' cy='40' r='2'/><circle cx='90' cy='70' r='1.5'/><circle cx='140' cy='30' r='2'/><circle cx='180' cy='90' r='1.5'/><circle cx='260' cy='120' r='2'/></g><circle cx='220' cy='60' r='26' fill='${c}'/><path d='M0 180C70 130 150 170 300 140V240H0z' fill='${e}'/>`,
 (a,b,c,d,e)=>`<path d='M0 130L70 70l50 50 40-40 140 60v70H0z' fill='${e}'/><rect y='130' width='300' height='110' fill='${d}'/><path d='M120 190h50l-8 12h-34z' fill='${c}'/><path d='M145 190v-30l22 28z' fill='${b}'/>`,
 (a,b,c,d,e)=>`<circle cx='230' cy='50' r='22' fill='${c}'/><rect y='180' width='300' height='60' fill='${e}'/>`+[20,70,120,170,220,265].map((x,i)=>{const k=70+i%3*14;return `<path d='M${x} 190l18 ${-k} 18 ${k}z' fill='${i%2?d:e}'/>`}).join(''),
 (a,b,c,d,e)=>`<rect y='170' width='300' height='70' fill='${c}'/><rect x='100' y='120' width='90' height='60' fill='${e}'/><path d='M92 122l53-40 53 40z' fill='${d}'/><rect x='134' y='142' width='22' height='22' fill='#ffd27a'/><path d='M40 175l16-50 16 50zM240 175l16-50 16 50z' fill='${d}'/>`
];
const PHOTO_SCENES=[
 {url:'https://images.unsplash.com/photo-1529699074188-d1fb8244c4ca?auto=format&fit=crop&w=1200&q=82',alt:'A yellow tram travelling through Lisbon on a cobblestone street'},
 {url:'https://images.unsplash.com/photo-1585988675248-4c75ca55cd26?auto=format&fit=crop&w=1200&q=82',alt:'A lantern-lit Kyoto alley at night'},
 {url:'https://images.unsplash.com/photo-1515095834026-2284fea9b76f?auto=format&fit=crop&w=1200&q=82',alt:'A snow-covered cabin beside a mountain lake in Banff'},
 {url:'https://images.unsplash.com/photo-1741991109902-98bf764fb35d?auto=format&fit=crop&w=1200&q=82',alt:'The Nairobi skyline lit up at night'},
 {url:'https://images.unsplash.com/photo-1761839258568-fd466a93f68b?auto=format&fit=crop&w=1200&q=82',alt:'A family cooking together in a bright kitchen'},
 {url:'https://images.unsplash.com/photo-1588410670460-cdab54625253?auto=format&fit=crop&w=1200&q=82',alt:'A smiling baby in a natural-light portrait'},
 {url:'https://images.unsplash.com/photo-1758274532962-6a268e7cec40?auto=format&fit=crop&w=1200&q=82',alt:'Friends enjoying a picnic together in a park'}
];
const PHOTO_MAP=[0,2,4,0,6,3,1,3,4,6,0,2,4,5,6,5,3,2,1,2,4,1,4,6,0,1,4,1,3,2];
const sc={};
function vectorScene(i){const p=PAL[(i/10|0)%3];return `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 240' preserveAspectRatio='xMidYMid slice'><defs><linearGradient id='g' x2='0' y2='1'><stop offset='0' stop-color='${p[0]}'/><stop offset='1' stop-color='${p[1]}'/></linearGradient></defs><rect width='300' height='240' fill='url(#g)'/>${TY[i%10](...p)}</svg>`).replace(/'/g,'%27')}") center/cover`}
function scene(i){if(typeof i==='string'&&i.startsWith('data:'))return `url("${i}") center/cover`;i=Number(i)||0;if(!sc[i]){const photo=PHOTO_SCENES[PHOTO_MAP[((i%PHOTO_MAP.length)+PHOTO_MAP.length)%PHOTO_MAP.length]],fallback=vectorScene(i);sc[i]=`url("${photo.url}") center/cover, ${fallback}`}return sc[i]}
function paint(r=document){$$('[data-sc]',r).forEach(e=>{e.style.background=scene(e.dataset.sc);const p=PHOTO_SCENES[PHOTO_MAP[(Number(e.dataset.sc)||0)%PHOTO_MAP.length]];if(e.tagName!=='BUTTON'){e.setAttribute('role','img');e.setAttribute('aria-label',p.alt)}});$$('[data-i]',r).forEach(e=>{if(e.dataset.i!==''){e.style.background=scene(e.dataset.i);const p=PHOTO_SCENES[PHOTO_MAP[(Number(e.dataset.i)||0)%PHOTO_MAP.length]];if(e.tagName!=='BUTTON'){e.setAttribute('role','img');e.setAttribute('aria-label',p.alt)}}})}
const SAMPLES=[0,11,22,3,14,25,6,17,28,9,19,5];
const PLACES={Lisbon:[90,150],Porto:[120,100],Sintra:[140,215],Paris:[215,125],Nairobi:[475,245],Mombasa:[505,275],Naivasha:[450,255],Kisumu:[430,245],Kyoto:[620,170],Seoul:[545,135],Banff:[470,350]};
const dt=(y,m,d)=>Date.UTC(y,m-1,d);
const demoMems=()=>[
{id:1,title:'Last tram',text:'We missed the last tram and found the best dinner of the year.',date:dt(2023,3,14),place:'Lisbon',img:0,boards:[1]},
{id:2,title:'Sintra hike',text:'Fog, castles and way too many stairs.',date:dt(2023,3,16),place:'Sintra',img:22,boards:[1]},
{id:3,title:'Port wine',text:'A rooftop in Porto at golden hour.',date:dt(2023,3,19),place:'Porto',img:3,boards:[1]},
{id:4,title:'Midnight ramen',text:'Kyoto, 1am, the only place still open.',date:dt(2023,11,2),place:'Kyoto',img:6,boards:[1]},
{id:5,title:'Snowed in',text:'The road closed and we stayed an extra night.',date:dt(2024,12,20),place:'Banff',img:19,boards:[3]},
{id:6,title:'Cabin dinner',text:'Soup, cards and a very loud fire.',date:dt(2024,12,21),place:'Banff',img:29,boards:[3]},
{id:7,title:"Grandma's recipe",text:'Two spoons of paprika, never one. She was firm about it.',date:dt(2022,8,5),place:null,img:null,boards:[2]},
{id:8,title:'First smile',text:'She smiled at the ceiling fan, and then at us.',date:dt(2025,6,9),place:null,img:15,boards:[4]},
{id:9,title:'Rainy Tuesday thought',text:'Some days the plan is to have no plan.',date:dt(2025,10,14),place:null,img:null,boards:[]},
{id:10,title:'Seoul at dusk',text:'Neon, street food and a long walk home.',date:dt(2025,10,3),place:'Seoul',img:16,boards:[7]}];
const fmt=t=>new Date(t).toLocaleDateString(undefined,{day:'numeric',month:'short',year:'numeric'});
/* map */
const LAND=`<path d="M30 120C70 60 150 50 210 90C250 120 270 180 240 240C210 300 120 320 70 270C20 230 10 160 30 120Z" fill="var(--land)" stroke="#8c7f66"/><path d="M330 150C380 100 470 90 540 130C600 170 650 150 700 110C760 80 790 150 760 210C730 280 640 300 560 270C480 250 440 300 380 280C320 250 300 190 330 150Z" fill="var(--land)" stroke="#8c7f66"/><path d="M420 320C470 310 520 340 500 375C470 395 410 380 420 320Z" fill="var(--land)" stroke="#8c7f66"/><path d="M0 100H800M0 200H800M0 300H800M200 0V400M400 0V400M600 0V400" stroke="#8c7f66" stroke-width=".6" opacity=".5"/>`;
function mkMap(root,all,o={}){
 const list=all.filter(m=>m.place&&PLACES[m.place]).sort((a,b)=>a.date-b.date);
 const byPlace=new Map();list.forEach((m,i)=>{if(!byPlace.has(m.place))byPlace.set(m.place,[]);byPlace.get(m.place).push(i)});
 const locations=[...byPlace.entries()].map(([place,indices])=>({place,indices,xy:PLACES[place]}));
 root.innerHTML=`<div class="mapwrap"><svg viewBox="0 0 800 400" role="img" aria-label="Map of pinned memories"><defs><pattern id="mapgrain" width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="2" cy="3" r=".6" fill="#8c7f66" opacity=".25"/></pattern></defs>${LAND}<rect width="800" height="400" fill="url(#mapgrain)" opacity=".45"/><g class="th" fill="none" stroke="#b3342b" stroke-width="3.5" stroke-linecap="round" stroke-dasharray="7 6"></g><g class="pn"></g></svg>${locations.length?'':'<div class="mempty"><b class="hand">Your map is waiting for a pin</b><span>Add a location to a memory, or keep it as a note without a place.</span><button class="btn" data-newmem>Create a memory</button></div>'}<div class="journey-controls"><button class="btn rp"${list.length?'':' disabled'}>▶ Play journey</button><button class="btn alt prev"${list.length?'':' disabled'} aria-label="Previous memory">←</button><button class="btn alt next"${list.length?'':' disabled'} aria-label="Next memory">→</button><input class="scrub" aria-label="Journey position" type="range" min="0" max="${Math.max(0,list.length-1)}" value="0"${list.length?'':' disabled'}><select class="speed" aria-label="Replay speed"><option value="2200">1×</option><option value="1400">1.5×</option><option value="900">2×</option></select><span class="journey-progress">${list.length?'0 / '+list.length:'0 / 0'}</span></div><div class="map-memory"><div class="map-memory-copy"><span class="hand">${list.length?'Choose a pin or press play':'Your memories, in their own time'}</span><p class="note">${list.length?'Replay follows the dates in this board. Notes without a location remain in the timeline.':'A place is optional. Every story still belongs in your scrapbook.'}</p></div></div></div>${o.fan?'<div class="fan"></div>':''}`;
 const th=$('.th',root),pn=$('.pn',root),note=$('.note',root),scrub=$('.scrub',root),progress=$('.journey-progress',root),rp=$('.rp',root),speed=$('.speed',root),card=$('.map-memory',root),fan=$('.fan',root);
 const legs=[],pins=[];let active=-1,timer=null,playing=false;
 locations.forEach((loc,i)=>{
  const [x,y]=loc.xy,g=document.createElementNS(NS,'g');g.setAttribute('tabindex','0');g.setAttribute('role','button');g.setAttribute('aria-label',loc.place+', '+loc.indices.length+' memories');g.dataset.loc=String(i);
  g.innerHTML=`<circle cx="${x}" cy="${y}" r="${loc.indices.length>1?13:9}" fill="#b3342b" stroke="#fff" stroke-width="2.5"/><circle cx="${x-2}" cy="${y-2}" r="3" fill="#ffb1a6"/><text class="mp" x="${x+16}" y="${y+4}">${esc(loc.place)}</text>${loc.indices.length>1?`<text class="location-count" x="${x}" y="${y+3}">${loc.indices.length}</text>`:''}`;
  g.onclick=()=>setActive(loc.indices[0]);g.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();setActive(loc.indices[0])}};pn.appendChild(g);pins.push(g);
  if(i){const [px,py]=locations[i-1].xy,path=document.createElementNS(NS,'path');path.setAttribute('d',`M${px} ${py}Q${(px+x)/2} ${Math.min(py,y)-55-(i%2)*24} ${x} ${y}`);path.style.opacity='.2';th.appendChild(path);legs.push(path)}
 });
 const polHTML=m=>`<div class="pol"><i class="tape"></i><div class="ph" data-i="${m.img==null?'':m.img}">${m.img==null?'📝':''}</div><p class="hand">${esc(m.title)}</p></div>`;
 function setActive(i){if(!list.length)return;active=Math.max(0,Math.min(list.length-1,i));const m=list[active],groupIndex=locations.findIndex(x=>x.place===m.place);
  pins.forEach((p,j)=>p.classList.toggle('active',j===groupIndex));legs.forEach((l,j)=>{l.style.opacity=j<groupIndex?'1':'.2';l.style.strokeDasharray='7 6'});
  scrub.value=String(active);progress.textContent=(active+1)+' / '+list.length;
  const copies=byPlace.get(m.place)||[];card.innerHTML=`${polHTML(m)}<div class="map-memory-copy"><span class="hand">${esc(m.title)}</span><p>${esc(m.text||'A moment worth keeping.')}</p><small>${esc(m.place)} · ${fmt(m.date)} · ${copies.length} ${copies.length===1?'memory':'memories'} here</small><div>${o.open?'<button class="btn alt sm open-map-memory" type="button">Open memory</button>':''}${copies.length>1?` <button class="btn alt sm other-place" type="button">Next memory here</button>`:''}</div></div>`;paint(card);
  const opener=$('.open-map-memory',card);if(opener)opener.onclick=()=>o.open(m.id);const other=$('.other-place',card);if(other)other.onclick=()=>{const at=copies.indexOf(active);setActive(copies[(at+1)%copies.length])};
  if(fan){fan.innerHTML='';fan.insertAdjacentHTML('beforeend',polHTML(m));paint(fan)}
  note.textContent=`${m.place} · ${fmt(m.date)} · ${active+1} of ${list.length}`;
 }
 function pause(){if(timer){clearTimeout(timer);timer=null}playing=false;rp.textContent='▶ Resume journey'}
 function play(){if(!list.length)return;if(active>=list.length-1)active=-1;playing=true;rp.textContent='Ⅱ Pause';const tick=()=>{if(!playing)return;if(active<list.length-1){setActive(active+1);timer=setTimeout(tick,Number(speed.value))}else{pause();note.textContent='Journey complete. '+list.length+' located memories, one thread.'}};tick()}
 rp.onclick=()=>playing?pause():play();$('.prev',root).onclick=()=>{pause();setActive(active<=0?0:active-1)};$('.next',root).onclick=()=>{pause();setActive(active<0?0:Math.min(list.length-1,active+1))};scrub.oninput=()=>{pause();setActive(+scrub.value)};
 pins.forEach(()=>{});return {replay(){pause();active=-1;play()},pause};
}
const FONTS=[['Caveat',24],['Homemade Apple',17],['Reenie Beanie',30],['Kalam',20],['DM Sans',17]],STAMPS=[['✈️','#b3342b'],['🌸','#c9788c'],['💌','#b3342b'],['🧭','#2f6b6a'],['🕊️','#6b5a8c'],['🌍','#8a6d2f'],['⭐','#6b5a8c']];
function composer(root,app){const st={img:0,font:'Caveat',stamp:0,msg:'Dear Maya, the tram was late again and I loved every minute. Wish you were here.',front:'Greetings from Lisbon'};
 root.innerHTML=`<div class="pcgrid"><div><div class="flip"><div><div class="face front"><span class="ftx"></span></div><div class="face bk"><div class="msg"></div><div class="addr"><i></i><i></i><i></i></div><div class="stamp"></div><div class="pm">LISBOA<br>${new Date().toLocaleDateString(undefined,{month:'short',day:'numeric'}).toUpperCase()}<br>${new Date().getFullYear()}</div></div></div></div><button class="rot" type="button"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M20 12a8 8 0 1 1-3-6.2"/><path d="M20 3v5h-5"/></svg>Rotate</button> <span class="hand" style="font-size:22px">Rotate the card to write on the back</span></div>
 <div><b>Front picture</b><div class="samples">${SAMPLES.map(i=>`<button type="button" data-i="${i}" aria-label="Sample picture"></button>`).join('')}</div><label class="up">Upload your own<input type="file" accept="image/*" hidden></label>
 <label>Front title<input class="ft"></label><b>Handwriting</b><div class="opts fonts">${FONTS.map(f=>`<button type="button" data-f="${f[0]}" style="font-family:'${f[0]}'">Hello</button>`).join('')}</div><b>Stamp</b><div class="opts stamps">${STAMPS.map((s,i)=>`<button type="button" data-s="${i}" aria-label="Stamp ${i+1}">${s[0]}</button>`).join('')}</div>
 <label>Message<textarea class="tx"></textarea></label>${app?'<label>Share within a board<select class="to-board"></select><span class="form-help">Only people already invited to that board will appear below.</span></label><label>Send to<select class="to"></select></label>':''}<div class="memory-actions"><button class="btn alt save-pc-draft" type="button">Save draft</button><button class="btn sv" type="button">Save / send postcard</button></div><p style="margin:6px 0 0"><small>${app?'Keep it as a private memory or send it to someone on a shared board.':'Choose a stamp and handwriting, then keep the design as a private draft.'}</small></p></div></div>`;
 const q=s=>$(s,root),fl=q('.flip');
 function sync(){q('.front').style.background=scene(st.img);q('.ftx').textContent=st.front;const f=FONTS.find(x=>x[0]===st.font);const m=q('.msg');m.textContent=st.msg;m.style.fontFamily=`'${st.font}'`;m.style.fontSize=f[1]+'px';const sp=q('.stamp');sp.textContent=STAMPS[st.stamp][0];sp.style.borderColor=STAMPS[st.stamp][1];
  $$('.samples button',root).forEach(b=>{b.style.background=scene(b.dataset.i);b.setAttribute('aria-pressed',String(st.img)===b.dataset.i)});$$('.fonts button',root).forEach(b=>b.setAttribute('aria-pressed',b.dataset.f===st.font));$$('.stamps button',root).forEach(b=>b.setAttribute('aria-pressed',+b.dataset.s===st.stamp));q('.ft').value=st.front;q('.tx').value=st.msg}
 const flip=()=>{fl.classList.toggle('back');q('.rot').style.animation='none'};fl.onclick=flip;q('.rot').onclick=flip;
 $$('.samples button',root).forEach(b=>b.onclick=()=>{st.img=+b.dataset.i;sync()});$$('.fonts button',root).forEach(b=>b.onclick=()=>{st.font=b.dataset.f;fl.classList.add('back');sync()});$$('.stamps button',root).forEach(b=>b.onclick=()=>{st.stamp=+b.dataset.s;fl.classList.add('back');sync()});
 q('.ft').oninput=e=>{st.front=e.target.value;q('.ftx').textContent=st.front};q('.tx').oninput=e=>{st.msg=e.target.value;q('.msg').textContent=st.msg;fl.classList.add('back')};
 q('input[type=file]').onchange=e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{st.img=r.result;sync();fl.classList.remove('back')};r.readAsDataURL(f)};
  q('.save-pc-draft').onclick=()=>app?app.saveDraft({...st}):location.assign('/signup');
 q('.sv').onclick=()=>app?app.send(st,q('.to').value,+q('.to-board').value):location.assign('/signup');
 sync();return {set(o){Object.assign(st,o);sync();fl.classList.remove('back')},fill(){const s=q('.to'),bs=q('.to-board');if(!s||!bs)return;const U=app.user(),boards=app.boards();const shared=boards.filter(b=>b.members.some(n=>n!==U.name));bs.innerHTML='<option value="">Choose a board</option>'+shared.map(b=>`<option value="${b.id}">${esc(b.name)}</option>`).join('');const fillPeople=()=>{const b=boards.find(x=>x.id===+bs.value);s.innerHTML='<option value="me">Only me (private memory)</option>'+(b?b.members.filter(n=>n!==U.name).map(n=>`<option>${esc(n)}</option>`).join(''):'')};bs.onchange=fillPeople;fillPeople()},to(n){const s=q('.to');if(s)s.value=n}}}

export {$,$$,esc,NS,D,cols,LOGO,SAMPLES,PHOTO_SCENES,scene,paint,PLACES,dt,demoMems,fmt,mkMap,FONTS,STAMPS,composer};
