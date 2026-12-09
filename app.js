const $=s=>document.querySelector(s);
const preview=location.search.includes('preview');
let DATA=window.ZIYAFAT;
if(preview){try{DATA=JSON.parse(localStorage.getItem('zy-draft'))||DATA}catch(e){}}
const FEE=Number(DATA.deliveryFee)||0;
const M=Object.fromEntries(DATA.dishes.map(d=>[d.id,d]));
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const wa=t=>'https://wa.me/93782322222?text='+encodeURIComponent(t);
const money=n=>n.toLocaleString('en-US')+' AFN';
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}};
const save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
let cart=load('zy-cart',{}), who=load('zy-who',{}), cat='All', view='cart', order='';
for(const k in cart)if(!M[k])delete cart[k];

$('#hero').insertAdjacentHTML('afterbegin',art('rice',1));
['All',...DATA.categories.filter(c=>DATA.dishes.some(d=>d.cat===c))].forEach(n=>{const b=document.createElement('button');b.className='chip';b.textContent=n;b.setAttribute('aria-pressed',n===cat);
  b.onclick=()=>{cat=n;document.querySelectorAll('.chip').forEach(x=>x.setAttribute('aria-pressed',x===b));menu()};$('#search').before(b)});
function menu(){
  const q=$('#search').value.trim().toLowerCase();
  const list=DATA.dishes.filter(d=>(cat==='All'||d.cat===cat)&&(d.name+d.fa).toLowerCase().includes(q));
  $('#grid').innerHTML=list.map((d,i)=>`<article class="dish" style="animation-delay:${i*50}ms">${d.photo?`<img class="photo" src="${esc(d.photo)}" alt="${esc(d.name)}">`:art(d.art,i+2)}<h3>${esc(d.name)}<span lang="fa">${esc(d.fa)}</span></h3><p>${esc(d.desc)}</p><div class="buy"><b class="price">${money(d.price)}</b><button class="btn" data-add="${esc(d.id)}">Add</button></div></article>`).join('')
   ||'<p class="sub">No dish matches that search. Try another word.</p>';
}
$('#search').oninput=menu;
/* ---------- cart ---------- */
const items=()=>Object.entries(cart), subtotal=()=>items().reduce((t,[i,n])=>t+M[i].price*n,0);
function badge(){$('#count').textContent=items().reduce((t,[,n])=>t+n,0);save('zy-cart',cart)}
function fly(from){
  if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  const a=from.getBoundingClientRect(),b=$('#openCart').getBoundingClientRect(),d=document.createElement('i');
  d.className='fly';d.style.left=a.left+a.width/2+'px';d.style.top=a.top+'px';document.body.append(d);
  d.animate([{},{transform:`translate(${b.left-a.left}px,${b.top-a.top}px) scale(.5)`}],{duration:600,easing:'cubic-bezier(.5,-.3,.7,1)'}).onfinish=()=>{d.remove();const c=$('#count');c.classList.remove('bump');void c.offsetWidth;c.classList.add('bump')};
}
const head=t=>`<div class="top"><h2 style="font-size:26px">${t}</h2><button class="x" data-close aria-label="Close">×</button></div>`;
const totals=()=>`<p class="sum"><span>Food</span><span>${money(subtotal())}</span></p><p class="sum"><span>Delivery</span><span>${money(FEE)}</span></p><p class="sum price"><span>Total</span><span>${money(subtotal()+FEE)}</span></p>`;
function drawer(){
  const d=$('#drawer');
  if(view==='done'){d.innerHTML=head('Order ready')+`<p>Open WhatsApp and press send. Your order is confirmed when the restaurant replies.</p><pre id="ord"></pre><a class="btn wide" style="text-align:center" target="_blank" rel="noopener" href="${wa(order)}">Send on WhatsApp</a><button class="btn wide" data-copy>Copy order</button>`;$('#ord').textContent=order;return}
  if(!items().length){d.innerHTML=head('Your order')+'<p>Your cart is empty. Add a dish from the menu to start.</p>';return}
  if(view==='cart'){d.innerHTML=head('Your order')+items().map(([i,n])=>`<div class="line"><div><b>${esc(M[i].name)}</b><br>${money(M[i].price*n)}</div><button class="q" data-q="${i}" data-d="-1" aria-label="One less">−</button>${n}<button class="q" data-q="${i}" data-d="1" aria-label="One more">+</button></div>`).join('')+totals()+'<button class="btn wide" data-next>Continue to delivery</button>';return}
  d.innerHTML=head('Delivery details')+`<form id="form"><label for="n">Name</label><input id="n" required><label for="p">Phone</label><input id="p" type="tel" required><label for="a">Address</label><textarea id="a" rows="2" required></textarea><label for="pay">Payment</label><select id="pay"><option>Cash on delivery</option><option>Pay at pickup</option></select>${totals()}<button class="btn wide">Review order</button></form>`;
  ['n','p','a'].forEach(k=>$('#'+k).value=who[k]||'');
  $('#form').onsubmit=ev=>{ev.preventDefault();who={n:$('#n').value,p:$('#p').value,a:$('#a').value};save('zy-who',who);
    order='Ziyafat order\n'+items().map(([i,n])=>`${n} x ${M[i].name}`).join('\n')+`\nTotal: ${money(subtotal()+FEE)}\n${who.n}, ${who.p}\n${who.a}\n${$('#pay').value}`;view='done';drawer()};
}
const show=on=>{$('#drawer').hidden=$('#shade').hidden=!on;if(on){drawer()}else if(view==='done')view='cart'};
document.addEventListener('click',ev=>{
  const t=ev.target.closest('button,.shade');if(!t)return;
  if(t.dataset.add!==undefined){const i=t.dataset.add;cart[i]=(cart[i]||0)+1;view='cart';badge();fly(t);t.textContent='Added ✓';setTimeout(()=>t.textContent='Add',900)}
  else if(t.id==='openCart')show(true);
  else if(t.id==='shade'||t.hasAttribute('data-close'))show(false);
  else if(t.dataset.q!==undefined){const i=t.dataset.q;cart[i]+=+t.dataset.d;if(cart[i]<1)delete cart[i];badge();drawer()}
  else if(t.hasAttribute('data-next')){view='form';drawer()}
  else if(t.hasAttribute('data-copy')){const sel=()=>{getSelection().selectAllChildren($('#ord'));t.textContent='Selected, now copy it'};
    navigator.clipboard?navigator.clipboard.writeText(order).then(()=>t.textContent='Copied ✓',sel):sel()}
});
addEventListener('keydown',e=>{if(e.key==='Escape')show(false)});
menu();badge();

$('#book').onsubmit=e=>{e.preventDefault();window.open(wa(`Ziyafat reservation request\nName: ${$('#bn').value}\nWhen: ${$('#bd').value.replace('T',' ')}\nGuests: ${$('#bg').value}\nNotes: ${$('#bm').value}`),'_blank')};
