function art(type,seed){
  let s=seed*97+13;const r=()=>(s=(s*16807)%2147483647)/2147483647;
  const c=(x,y,R,f,x2='')=>`<circle cx="${x}" cy="${y}" r="${R}" fill="${f}" ${x2}/>`;
  const e=(x,y,rx,ry,f,a)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" transform="rotate(${a} ${x} ${y})"/>`;
  const scatter=(n,R,fn)=>{let o='';for(let i=0;i<n;i++){const a=r()*6.283,d=Math.sqrt(r())*R;o+=fn(100+Math.cos(a)*d,100+Math.sin(a)*d,r()*180)}return o};
  let o=c(100,100,98,'#e9edf8')+c(100,100,90,'none','stroke="#2446a8" stroke-width="7" stroke-dasharray="10 5"')+c(100,100,80,'#fbfcff');
  if(type==='rice'){o+=c(100,100,70,'#b9772b')+scatter(420,66,(x,y,a)=>e(x,y,5,1.4,['#e7b65c','#d99a3d','#f3d28a'][r()*3|0],a))
    +scatter(55,48,(x,y,a)=>`<rect x="${x}" y="${y}" width="16" height="3" rx="1.5" fill="#ee7218" transform="rotate(${a} ${x} ${y})"/>`)
    +scatter(40,52,(x,y,a)=>e(x,y,4,2.6,'#4a1d24',a))+scatter(22,50,(x,y,a)=>e(x,y,5,2,'#8fae3a',a))}
  if(type==='mantu'||type==='ashak'){const g=type==='ashak';for(const [x,y] of [[100,58],[64,82],[136,82],[100,100],[72,127],[128,127],[100,142]])
      o+=c(x,y,21,g?'#cfe0a8':'#f0dcae')+`<path d="M${x-13} ${y}Q${x} ${y-14} ${x+13} ${y}M${x} ${y-14}V${y+8}" stroke="#bd9a5e" stroke-width="2" fill="none"/>`;
    o+=`<path d="M45 90Q80 55 105 98T158 112" stroke="#fff" stroke-width="13" stroke-linecap="round" fill="none"/>`+scatter(28,55,(x,y)=>c(x,y,3.5,'#b8321f'))+scatter(60,60,(x,y,a)=>e(x,y,3,1.2,'#47752c',a))}
  if(type==='kebab'){o+=e(100,100,72,60,'#d9a867',-35);for(const d of [-30,0,30]){o+=`<g transform="rotate(-35 100 100)"><rect x="18" y="${99+d}" width="164" height="3" fill="#8b8f9b"/>`;
      for(let i=0;i<6;i++)o+=`<rect x="${42+i*20}" y="${89+d}" width="18" height="22" rx="7" fill="${i%2?'#7c3417':'#a24a1c'}"/><rect x="${46+i*20}" y="${93+d}" width="10" height="3" fill="#3d1707"/>`;o+='</g>'}
    o+=c(142,142,17,'#d63b2f')+c(142,142,11,'#f27a66')+scatter(25,60,(x,y,a)=>e(x,y,4,1.4,'#3f7a2e',a))}
  if(type==='bolani'){for(const a of [0,120,240])o+=`<g transform="rotate(${a} 100 100)"><path d="M48 90Q100 15 152 90Z" fill="#dc9c45" stroke="#a9651f" stroke-width="3"/>${c(85,72,7,'#a9651f','opacity=".6"')}${c(116,78,5,'#a9651f','opacity=".6"')}</g>`;
    o+=c(100,100,17,'#2446a8')+c(100,100,13,'#fff')+scatter(14,10,(x,y)=>c(x,y,1.6,'#47752c'))}
  if(type==='firni'){o+=c(100,100,66,'#2446a8')+c(100,100,57,'#fff3d6')+scatter(45,42,(x,y,a)=>e(x,y,5,2.4,'#7fa332',a))+scatter(14,38,(x,y,a)=>e(x,y,7,3,'#c89156',a))}
  if(type==='icecream'){o+=c(100,100,66,'#2446a8')+c(100,100,57,'#cdd8f5')+c(78,88,29,'#fffdf4')+c(122,90,29,'#fff6dc')+c(100,122,29,'#fffaf0')+scatter(60,45,(x,y,a)=>e(x,y,3.5,1.6,'#6f9a2b',a))}
  if(type==='doogh'||type==='tea'){const t=type==='tea';o+=c(100,100,56,'#b9c4e6')+c(100,100,48,t?'#8aa83c':'#f7fbff')+(t?e(88,92,12,6,'#4f6b1d',30)+e(115,112,10,5,'#4f6b1d',-40):scatter(50,40,(x,y,a)=>e(x,y,4,1.8,'#4e8a3c',a))+c(120,82,13,'#a8d58a'))}
  return `<svg viewBox="0 0 200 200" aria-hidden="true">${o}</svg>`;
}
