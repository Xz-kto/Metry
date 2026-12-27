function album(){
const byId = id=>document.getElementById(id);
const dialog=byId("zoom"),main=byId("scene"),full=byId("full");
const thumbs=[...document.querySelectorAll(".strip button")];
const links=thumbs.length?thumbs.map(el=>el.firstElementChild.src):[main.src];
let current=0;
function select(i){
  current=(i+links.length)%links.length;
  full.src=main.src=links[current];
  thumbs.forEach((el,k)=>el.setAttribute('aria-pressed',String(k===current)));
  byId('position').textContent=byId('counter').textContent=(current+1)+' / '+links.length;
}
thumbs.forEach((el,i)=>el.addEventListener('click',()=>select(i)));
document.querySelector('.album-main').onclick=()=>{select(current);dialog.showModal()};
byId('prev').onclick=()=>select(current-1);
byId('next').onclick=()=>select(current+1);
byId('close-zoom').onclick=()=>dialog.close();
dialog.addEventListener('keydown',e=>{
 if(e.key==='ArrowLeft')select(current-1);
 if(e.key==='ArrowRight')select(current+1);
});
let initial;
dialog.addEventListener('touchstart',e=>initial=e.touches[0].clientX,{passive:true});
dialog.addEventListener('touchend',e=>{
 const delta=e.changedTouches[0].clientX-initial;
 if(Math.abs(delta)>50)select(current+(delta>0?-1:1));
});

}

const $=s=>document.querySelector(s),app=$('#app'),key='metry-demo-v1';
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const money=n=>n.toLocaleString('ru-RU')+' ₽',period=h=>h.period==='day'?'сутки':'месяц';
const initial=()=>({saved:[],trips:[]});
let state=initial(),map=null;
try{const v=JSON.parse(localStorage.getItem(key));if(Array.isArray(v?.saved)&&Array.isArray(v.trips))state=v}catch{}
function save(){
 try{localStorage.setItem(key,JSON.stringify(state))}catch{$('.demo').textContent='Демо · Сохранение отключено. Изменения доступны до перезагрузки.'}
 $('#total').textContent=state.saved.length;
}
const fav=h=>state.saved.includes(h.code);
const image=id=>'stock/'+id+'.jpg';
const byCode=c=>homes.find(h=>h.code===c);
const now=new Date(),today=new Date(now.getTime()-now.getTimezoneOffset()*60000).toISOString().slice(0,10);
const stamp=d=>Date.parse(d+'T00:00:00Z');
const dateRU=d=>d.split('-').reverse().join('.');
let q={},page=1,back='#catalog';
function stay(h,a,b){
 if(!a||!b)return 'Выберите даты заезда и выезда.';
 const nights=(stamp(b)-stamp(a))/86400000;
 if(a<today||!Number.isInteger(nights)||nights<1||nights>730)return 'Проверьте даты. Выезд должен быть позже заезда, срок до 730 дней.';
 if(state.trips.some(t=>t.code===h.code&&['approved','pending'].includes(t.status)&&t.a<b&&t.b>a))return 'На эти даты уже есть бронь или заявка.';
 if(h.period==='month'){
  const [y,m,d]=a.split('-').map(Number),[Y,M,D]=b.split('-').map(Number);
  const months=12*(Y-y)+M-m;
  if(months<1||D!==Math.min(d,new Date(Date.UTC(Y,M,0)).getUTCDate()))return 'Выберите целое число месяцев, например с 10 мая по 10 июня.';
  return months*h.price;
 }
 let total=nights*h.price;
 if(h.weekend){
  const weekday=new Date(stamp(a)).getUTCDay();
  let count=Math.floor(nights/7)*2;
  for(let i=0;i<nights%7;i++)if([5,6].includes((weekday+i)%7))count++;
  total+=count*(h.weekend-h.price);
 }
 return total-(nights>=7?Math.floor(total*h.discount/100):0);
}
function card(h){
 const sum=q.start&&q.end?stay(h,q.start,q.end):null;
 return `<article><a href="#home/${h.code}"><img loading="lazy" src="${image(h.images[0])}" alt="${esc(h.title)}"><span class="tag">${h.kind}</span>
 <h3>${esc(h.title)}</h3><p>${h.city} · ${h.district}</p><p>${h.area} м² · Комнат ${h.rooms} · Гостей ${h.guests}</p><strong>${money(h.price)}</strong> / ${period(h)}${typeof sum==='number'?'<p>За весь срок · '+money(sum)+'</p>':''}</a>
 <button class="heart" aria-label="Избранное" aria-pressed="${fav(h)}" data-fav="${h.code}">${fav(h)?'♥':'♡'}</button></article>`
}
function select(name,title,values){
 return `<label>${title}<select name="${name}">${Object.entries(values).map(([v,t])=>`<option value="${v}" ${q[name]===v?'selected':''}>${t}</option>`).join('')}</select></label>`
}
const choices=(k,label)=>Object.fromEntries([['',label],...[...new Set(homes.map(h=>h[k]))].sort().map(v=>[v,v])]);
function catalog(saved){
 back=saved?'#saved':'#catalog';
 const list=homes.filter(h=>(!saved||fav(h))&&['city','period','kind','rooms'].every(k=>!q[k]||q[k]==h[k])&&(!q.guests||h.guests>=+q.guests)&&(!q.price||h.price<=+q.price)&&(!q.start||!q.end||typeof stay(h,q.start,q.end)==='number'));
 if(q.sort)list.sort((a,b)=>(a.price-b.price)*(q.sort==='up'?1:-1));
 const pages=Math.max(1,Math.ceil(list.length/12));page=Math.min(page,pages);
 app.innerHTML=`<section class="hero"><small>МЕТРЫ &nbsp; / &nbsp; АРЕНДА ЖИЛЬЯ</small><h1>Место, где<br>вам <em>хорошо.</em></h1><p>На пару ночей или надолго</p></section>
 <form class="search panel" id="search"><div class="row">${select('city','Город',choices('city','Все города'))}${select('period','Срок аренды',{'':'Любой',day:'Посуточно',month:'Помесячно'})}
 <label>Гостей<input type="number" name="guests" min="1" max="30" value="${q.guests||''}" placeholder="Сколько?"></label>
 <label>Цена до, ₽<input type="number" name="price" min="1" value="${q.price||''}" placeholder="Любая"></label><button>Найти жильё</button></div>
 <details ${q.start||q.kind||q.rooms||q.sort?'open':''}><summary>Даты и другие фильтры</summary><div class="row">${select('kind','Тип жилья',choices('kind','Любой'))}${select('rooms','Комнат',choices('rooms','Любое'))}
 <label>Заезд<input type="date" min="${today}" name="start" value="${q.start||''}"></label><label>Выезд<input type="date" min="${today}" name="end" value="${q.end||''}"></label>
 ${select('sort','По цене',{'':'По умолчанию',up:'Дешевле',down:'Дороже'})}</div></details></form>
 <div class="line" id="results"><h2>${saved?'Избранное':'Варианты жилья'} <small>${list.length}</small></h2><button class="light" id="clear">Сбросить фильтры</button>${list.length?'<button id="openmap" title="Подложка OpenStreetMap">На карте</button>':''}</div>
 <div id="map" hidden></div><div class="grid">${list.slice((page-1)*12,page*12).map(card).join('')||'<p>Нет подходящих вариантов. '+(saved?'Добавьте жильё в избранное через ♡.':'Измените условия поиска.')+'</p>'}</div>
 <div class="line"><button id="prevpage" ${page===1?'disabled':''}>← Назад</button>${page} из ${pages}<button id="nextpage" ${page===pages?'disabled':''}>Дальше →</button></div>`;
 const refresh=()=>{render(false);$('#results').scrollIntoView()};
 $('#search').onsubmit=e=>{
  e.preventDefault();const v=Object.fromEntries(new FormData(e.target));
  if((v.start||v.end)&&(!v.start||!v.end||v.end<=v.start)){alert('Укажите обе даты. Выезд должен быть позже заезда.');return}
  q=v;page=1;refresh()
 };
 $('#clear').onclick=()=>{q={};page=1;refresh()};
 $('#prevpage').onclick=()=>{page--;refresh()};
 $('#nextpage').onclick=()=>{page++;refresh()};
 if($('#openmap'))$('#openmap').onclick=()=>{
   const box=$('#map');box.hidden=!box.hidden;
   $('#openmap').textContent=box.hidden?'На карте':'Скрыть карту';
   if(box.hidden||map)return;
   map=L.map(box);
   L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{attribution:'© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'}).addTo(map);
   const points=list.map(h=>[h.lat,h.lon]);
   list.forEach((h,i)=>{
    const link=document.createElement('a');link.href='#home/'+h.code;link.textContent=h.title+' · '+money(h.price);
    L.circleMarker(points[i],{radius:7,fillColor:'#ffcb46',color:'#222636',weight:2,fillOpacity:1}).bindPopup(link).addTo(map)
   });
   map.fitBounds(points,{maxZoom:14})
 };
}


const license='<a href="https://creativecommons.org/licenses/by/2.0/" rel="noreferrer">CC BY 2.0</a> · Open Images / Flickr. Снимки уменьшены и сохранены в JPEG.';
function credits(h){
 return h.images.map(id=>{const [author,title,url]=sources[id];return `<p><a href="${esc(url)}" target="_blank" rel="noreferrer">${esc(author)} · ${esc(title||'Без названия')}</a></p>`}).join('')
}
function detail(h){
 app.innerHTML=`<a href="${back}">← Назад</a><h2>${esc(h.title)}</h2><div class="split"><section>
 <div class="album"><button class="album-main" aria-label="Развернуть"><img id="scene" src="${image(h.images[0])}" alt="${esc(h.title)}"><span id="position">1 / 3</span></button>
 <div class="strip">${h.images.map((id,i)=>`<button aria-pressed="${!i}"><img src="${image(id)}" alt="Фото ${i+1}"></button>`).join('')}</div>
 <details class="photo-credits"><summary>Иллюстрации · авторы и источники</summary><p>${license}</p>${credits(h)}</details></div>
 <dialog id="zoom"><button id="close-zoom" aria-label="Закрыть">×</button><img id="full" alt="Увеличенное фото"><div><button id="prev">←</button><span id="counter"></span><button id="next">→</button></div></dialog>
 <h3>${h.city} · ${h.district}</h3><p>${h.kind} · ${h.area} м² · Комнат ${h.rooms} · До ${h.guests} гостей</p>
 <p>${esc(h.description)}</p><p>${esc(h.features)}</p><button class="light" data-fav="${h.code}">${fav(h)?'♥ В избранном':'♡ В избранное'}</button></section>
 <aside class="panel"><b class="price">${money(h.price)}</b> / ${period(h)}
 ${h.weekend?'<p>Пятница и суббота · '+money(h.weekend)+'</p>':''}
 ${h.discount?'<p>От 7 ночей · скидка '+h.discount+'%</p>':''}
 ${h.deposit?'<p>Возвратный залог отдельно · '+money(h.deposit)+'</p>':''}
 <form id="book" class="stack"><label>Заезд<input name="start" type="date" required min="${today}" value="${q.start||''}"></label>
 <label>Выезд<input name="end" type="date" required min="${today}" value="${q.end||''}"></label>
 <label>Гостей<input name="guests" type="number" min="1" max="${h.guests}" required value="${q.guests||1}"></label>
 <output id="quote" aria-live="polite"></output><button id="submit">Отправить тестовую заявку</button></form>
 <p class="small">Реальной брони и оплаты нет. Для подтверждения откройте раздел «Владелец».</p></aside></div>`;
 album();
 const form=$('#book');
 function recalc(){
   const {start:a,end:b,guests}=Object.fromEntries(new FormData(form)),amount=stay(h,a,b);
   $('#quote').textContent=typeof amount==='number'?'Итого за проживание · '+money(amount):amount;
   $('#submit').disabled=typeof amount!=='number';
   return {a,b,guests:+guests,amount}
 }
 form.oninput=recalc;recalc();
 form.onsubmit=e=>{
   e.preventDefault();const info=recalc();if(typeof info.amount!=='number')return;
   state.trips.unshift({...info,code:h.code,status:'pending'});save();location.hash='guest';
 };
}
const labels={pending:'Ожидает решения',approved:'Подтверждено',declined:'Отклонено',cancelled:'Отменено'};
function trips(host){
 back=host?'#host':'#guest';
 app.innerHTML=`<div class="line"><h2>${host?'Входящие заявки':'Мои поездки'}</h2><a class="btn" href="#${host?'guest':'host'}">${host?'Перейти к поездкам':'Перейти к владельцу'} →</a></div>
 <p>${host?'Примите решение по тестовой заявке, затем вернитесь в «Поездки».':'Для проверки обеих ролей откройте «Владелец» в этом же браузере.'}</p>
 ${state.trips.map((t,i)=>{
   const h=byCode(t.code);if(!h)return '';
   return `<section class="panel trip"><a href="#home/${h.code}"><img alt="" src="${image(h.images[0])}"></a><div>
   <span class="pill ${esc(t.status)}">${esc(labels[t.status])}</span><h3>${h.city} · ${esc(h.title)}</h3>
   <p>${esc(dateRU(t.a))} — ${esc(dateRU(t.b))} · Гостей ${+t.guests} · <b>${money(+t.amount)}</b></p>
   <div class="line">${host&&t.status==='pending'?`<button data-approve="${i}">Подтвердить</button><button class="light" data-decline="${i}">Отклонить</button>`:!host&&['pending','approved'].includes(t.status)?`<button class="light" data-cancel="${i}">Отменить</button>`:''}</div></div></section>`
 }).join('')||'<section class="panel"><h3>Заявок пока нет</h3><p>Выберите жильё в каталоге и укажите даты.</p><a class="btn" href="#catalog">Найти жильё</a></section>'}`;
}
function render(top=true){
 if(map){map.remove();map=null}
 const [route,code]=location.hash.slice(1).split('/');
 if(route==="home"&&byCode(code))detail(byCode(code));
 else if(route==='guest'||route==='host')trips(route==='host');
 else if(route==='credits')app.innerHTML='<h2>Авторы фотографий</h2><p>'+license+'</p>'+homes.map(h=>'<details><summary>'+esc(h.title)+' · '+h.code+'</summary>'+credits(h)+'</details>').join('');
 else catalog(route==='saved');
 if(top)window.scrollTo(0,0);
}
app.addEventListener('click',e=>{
 const btn=e.target.closest('button');if(!btn)return;
 const code=btn.dataset.fav;
 if(code){
  const on=state.saved.includes(code);state.saved=on?state.saved.filter(c=>c!==code):[...state.saved,code];save();
  if(location.hash==='#saved')render(false);
  else{btn.setAttribute('aria-pressed',String(!on));btn.textContent=btn.classList.contains('heart')?(on?'♡':'♥'):(on?'♡ В избранное':'♥ В избранном')}
 }
 for(const [act,status] of Object.entries({approve:'approved',decline:'declined',cancel:'cancelled'})){
  if(btn.dataset[act]!==undefined){state.trips[+btn.dataset[act]].status=status;save();render(false)}
 }
});
$('#reset').onclick=()=>{
 if(!confirm('Очистить тестовые заявки и избранное в этом браузере?'))return;
 state=initial();save();q={};page=1;location.hash='catalog';render()
};
document.addEventListener('error',e=>{if(e.target.tagName==='IMG'&&!e.target.src.endsWith('missing.svg'))e.target.src='static/missing.svg'},true);
window.addEventListener('hashchange',()=>{page=1;render()});
$('#total').textContent=state.saved.length;
render();

