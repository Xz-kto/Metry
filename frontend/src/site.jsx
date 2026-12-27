import {useState, useEffect, useRef, useSyncExternalStore} from "react"
import {useLocation,Link} from "react-router-dom"
import SvgIcon from "./SvgIcon"
export const cities=[...new Set(homes.map(h=>h.city))].sort()
const key="metry-v2"
function load(){
 try{
 const s=JSON.parse(localStorage.getItem(key)||localStorage.getItem("metry-demo-v1"))
 const id=x=>String(x).replace(/^DEMO-/,"M-")
 return {saved:s.saved.map(id),trips:s.trips.map(t=>({...t,code:id(t.code)})),ads:s.ads||[],city:s.city}
 }catch{return {saved:[],trips:[],ads:[]}}
}
let state=load(), listeners=new Set()
const subscribe=f=>{listeners.add(f);return ()=>listeners.delete(f)}
export function useStateData(){return useSyncExternalStore(subscribe,()=>state)}
export function save(change){
 const next={...state,...change}
 try{localStorage.setItem(key,JSON.stringify(next))}catch{alert("Браузер не смог сохранить изменения.");return false}
 state=next;listeners.forEach(f=>f());return true
}
export function all(){return [...state.ads,...homes]}
export function useParams(){return new URLSearchParams(useLocation().search)}
export function useHome(){const p=useParams();return find(p.get('id'))||homes[0]}
export const pic=h=>h.photo||'./stock/'+h.images[0]+'.jpg'
export const money=n=>Number(n).toLocaleString('ru-RU')+' ₽'
export const rate=h=>money(h.price)+(h.period==='month'?'/месяц':'/сутки')
export const card=h=>({id:h.code,image:pic(h),title:h.title,price:rate(h),description:h.description})
export function Heart({id, className}){
 const {saved}=useStateData(), on=saved.includes(id)
 return <span role="button" tabIndex={0} aria-label={on?'Убрать из избранного':'В избранное'} aria-pressed={on} style={{display:'contents'}} onKeyDown={e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();e.currentTarget.click()}}} onClick={e=>{e.preventDefault();e.stopPropagation();save({saved:on?saved.filter(x=>x!==id):[id,...saved]})}}><SvgIcon className={className}/></span>
}
export function City(){return useSyncExternalStore(subscribe,()=>state.city||'Екатеринбург')}
export function useList(){
 const p=useParams(),city=City(),{ads}=useStateData()
 return [...ads,...homes].filter(h=>(city==='Все города'||city===h.city)&&(!p.get('district')||p.get('district')===h.district)&&(!p.get('type')||p.get('type')===h.kind)&&(!p.get('period')||p.get('period')===h.period)&&(!p.get('rooms')||(p.get('rooms')==='4+'?h.rooms>=4:h.rooms==p.get('rooms')))&&(!p.get('price')||h.price<=+p.get('price')))
}
export function LocationMap({h}){
 const ref=useRef()
 useEffect(()=>{if(!h.lat||!window.L)return
 const m=L.map(ref.current).setView([h.lat,h.lon],13)
 L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{attribution:'© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'}).addTo(m)
 L.marker([h.lat,h.lon]).addTo(m)
 return ()=>m.remove()},[h])
 return h.lat?<details onToggle={e=>{if(e.currentTarget.open)window.dispatchEvent(new Event('resize'))}}><summary>На карте</summary><div ref={ref} style={{height:300}}/></details>:null
}
export function Credits(){return <section style={{maxWidth:1100,margin:'42px auto',padding:20}}><h2>Авторы фотографий</h2><p>Open Images / Flickr · <a href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a> · Снимки уменьшены и перекодированы.</p>{Object.entries(sources).map(([id,[name,title,url]])=><p key={id}><a href={'./stock/'+id+'.jpg'}>{id}</a> · {name} · <a href={url}>{title||'Flickr'}</a></p>)}</section>}
export function book(h){
 const inputs=document.querySelectorAll('.transparent-input-style-8')
 const [a,n,g]=Array.from(inputs,x=>x.value),count=Number(n), guests=Number(g)
 const now=new Date(),today=new Date(now.getTime()-now.getTimezoneOffset()*60000).toISOString().slice(0,10)
 if(!a||a<today||a.length!==10||!Number.isInteger(count)||count<1||count>(h.period==='month'?24:730)||!Number.isInteger(guests)||guests<1||guests>h.guests)return alert('Проверьте дату и срок аренды. Гостей от 1 до '+h.guests+'.')
 const end=new Date(a)
 let amount=count*h.price
 if(h.period==='month'){
 const d=end.getUTCDate();end.setUTCMonth(end.getUTCMonth()+count,1);end.setUTCDate(Math.min(d,new Date(Date.UTC(end.getUTCFullYear(),end.getUTCMonth()+1,0)).getUTCDate()))
 }else{
 for(let i=0;i<count;i++){if(h.weekend&&[5,6].includes(end.getUTCDay()))amount+=h.weekend-h.price;end.setUTCDate(end.getUTCDate()+1)}
 if(count>=7)amount-=Math.floor(amount*h.discount/100)
 }
 const b=end.toISOString().slice(0,10)
 if(state.trips.some(t=>t.code===h.code&&['approved','pending'].includes(t.status)&&t.a<b&&t.b>a))return alert('Эти даты уже заняты.')
 if(confirm(h.title+' · '+money(amount)+'\nЗалог отдельно — '+money(h.deposit)+'\nСохранить заявку в этом браузере? Владельцу она не отправляется.')&&save({trips:[{code:h.code,a,b,amount,count,guests,status:'pending'},...state.trips]}))location.hash='/Profile?tab=rental_requests'
}
export function useTrips(){
 const {trips}=useStateData()
 return trips.flatMap((t,i)=>{
 const h=find(t.code);if(!h)return []
 const status={approved:'одобрен',pending:'на рассмотрении',declined:'отклонён',cancelled:'отменён'}[t.status]
 return [{...card(h),i,status,ownerComment:h.city+' · '+t.a+' — '+t.b+' · '+money(t.amount),passportInfo:[],propertyInfo:{imgContent:pic(h),description1:h.title,description2:rate(h),description3:h.description},imageReservationBlockDataList:[t.a+' — '+t.b,'Гостей: '+t.guests,money(t.amount)].map((reservationDetails,id)=>({id,reservationDetails,imgContent:'./assets/image_c2603420.png'})),imageReservationBlockDataList1:[{id:1,currentUserFullName:status,imgContent1:'./assets/image_c2603420.png'}]}]
 })
}
export function decide(i,status){save({trips:state.trips.map((t,j)=>i===j?{...t,status}:t)})}
import {guestData} from './mockData'
const featured=guestData.map((g,i)=>({...homes.find(h=>h.city==='Екатеринбург'),code:'G'+i,city:'Екатеринбург',title:g.info[0],description:g.info[1],photo:g.image,price:Number(g.price.replace(/\D/g,'')),period:'month',features:'Длительная аренда, '+g.info[1],deposit:0,lat:null}))
export const find=id=>[...all(),...featured].find(x=>x.code===id)
export async function publish(type,period){
 const field=name=>document.querySelector('[placeholder="'+name+'"]')?.value.trim()
 const rooms=+field('Количество комнат'), area=+field('Площадь, м2'),price=+field('Арендная плата'),street=field('Улица')
 const city=document.querySelector('.city-title-2').textContent
 const district=document.querySelector('p.transparent-input-style-2')?.textContent||'Район'
 const kind={apartment:'Квартира',house:'Дом',room:'Комната'}[type]
 if(!street||![rooms,area,price].every(v=>Number.isFinite(v)&&v>0)||!Number.isInteger(rooms))return alert('Укажите улицу, количество комнат, площадь и цену.')
 const file=document.querySelector('input[type=file]').files[0]
 if(file&&(!['image/png','image/jpeg','image/webp'].includes(file.type)||file.size>2000000))return alert('Выберите JPG, PNG или WebP до 2 МБ.')
 if(!confirm('Сохранить объявление в этом браузере? Другим посетителям оно не будет видно.'))return
 let photo='./static/missing.svg'
 if(file)photo=await new Promise(resolve=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.readAsDataURL(file)})
 const h={photo,kind,period,city,district,rooms,area,price,title:kind+' · '+area+' м², '+street,features:rooms+' комн., '+area+' м²',description:field('Расскажите о недвижимости')||city,code:crypto.randomUUID(),deposit:0,guests:2*rooms,discount:0}
 if(save({ads:[h,...state.ads]}))location.hash='/Profile'
}
