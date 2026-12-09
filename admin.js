const $=s=>document.querySelector(s);
const copy=o=>JSON.parse(JSON.stringify(o));
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
let D;try{D=JSON.parse(localStorage.getItem('zy-draft'))}catch(e){}
D=D||copy(window.ZIYAFAT);
let editing=null,photo='',drag=null;
function save(){try{localStorage.setItem('zy-draft',JSON.stringify(D))}catch(e){alert('حافظه مرورگر پر است. همین حالا menu.js را دانلود کنید.')}}
const move=(a,i,j)=>{if(j<0||j>=a.length)return;a.splice(j,0,a.splice(i,1)[0]);save();draw()};
const btns=(k,i)=>`<button type="button" data-k="${k}" data-i="${i}" data-a="up" aria-label="بالا">↑</button><button type="button" data-k="${k}" data-i="${i}" data-a="down" aria-label="پایین">↓</button>`;
function draw(){
  $('#cat').innerHTML=D.categories.map(c=>`<option>${esc(c)}</option>`).join('');
  $('#list').innerHTML=D.dishes.map((d,i)=>`<div class="item" draggable="true" data-i="${i}"><span><b>${esc(d.fa||d.name)}</b> · ${esc(d.price)} افغانی</span>${btns('d',i)}<button data-k="d" data-i="${i}" data-a="edit">ویرایش</button><button data-k="d" data-i="${i}" data-a="del">حذف</button></div>`).join('');
  $('#cats').innerHTML=D.categories.map((c,i)=>`<div class="item"><span dir="ltr">${esc(c)}</span>${btns('c',i)}<button data-k="c" data-i="${i}" data-a="del">حذف</button></div>`).join('');
  $('#fee').value=D.deliveryFee;
}
function clear(){editing=null;photo='';$('#form').reset();$('#title').textContent='غذای جدید'}
document.addEventListener('click',e=>{
  const t=e.target.closest('[data-a]');if(!t)return;
  const i=+t.dataset.i,a=t.dataset.a,list=t.dataset.k==='d'?D.dishes:D.categories;
  if(a==='up')move(list,i,i-1);
  if(a==='down')move(list,i,i+1);
  if(a==='del'){
    if(t.dataset.k==='c'&&D.dishes.some(d=>d.cat===list[i]))return alert('اول غذاهای این دسته را حذف یا منتقل کنید.');
    if(confirm('حذف شود؟')){list.splice(i,1);clear();save();draw()}
  }
  if(a==='edit'){const d=list[i];editing=d.id;photo=d.photo;['name','fa','price','cat','desc','art'].forEach(k=>$('#'+k).value=d[k]);$('#photo').value='';$('#title').textContent='ویرایش: '+(d.fa||d.name);$('#form').scrollIntoView({behavior:'smooth'})}
});
$('#list').addEventListener('dragstart',e=>{drag=+e.target.dataset.i;e.dataTransfer.setData('text','')});
$('#list').addEventListener('dragover',e=>e.preventDefault());
$('#list').addEventListener('drop',e=>{e.preventDefault();const t=e.target.closest('.item');if(t&&drag!==null)move(D.dishes,drag,+t.dataset.i);drag=null});
$('#photo').onchange=e=>{const f=e.target.files[0];if(!f)return;const img=new Image();img.onload=()=>{const k=Math.min(1,600/Math.max(img.width,img.height)),c=document.createElement('canvas');c.width=img.width*k;c.height=img.height*k;c.getContext('2d').drawImage(img,0,0,c.width,c.height);photo=c.toDataURL('image/jpeg',.78);URL.revokeObjectURL(img.src)};img.src=URL.createObjectURL(f)};
$('#form').onsubmit=e=>{e.preventDefault();
  const d={id:editing||'d'+Date.now()};['name','fa','cat','desc','art'].forEach(k=>d[k]=$('#'+k).value.trim());d.price=Number($('#price').value);d.photo=photo;
  const i=D.dishes.findIndex(x=>x.id===d.id);if(i<0)D.dishes.push(d);else D.dishes[i]=d;clear();save();draw()};
$('#cancel').onclick=clear;
$('#addcat').onclick=()=>{const v=$('#newcat').value.trim();if(v&&!D.categories.includes(v)){D.categories.push(v);$('#newcat').value='';save();draw()}};
$('#fee').onchange=e=>{D.deliveryFee=Number(e.target.value)||0;save()};
$('#down').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['window.ZIYAFAT = '+JSON.stringify(D,null,1)+';\n'],{type:'text/javascript'}));a.download='menu.js';a.click()};
$('#reset').onclick=()=>{if(confirm('تغییرات این دستگاه پاک شود؟')){localStorage.removeItem('zy-draft');D=copy(window.ZIYAFAT);clear();draw()}};
draw();
