const $=id=>document.getElementById(id);
const cv=$('cv'),ctx=cv.getContext('2d');
const SF='https://specfinder.denelli.in/';
const THEMES={
 Cream:{bg:'#f4f1ea',g1:'rgba(0,102,255,.13)',g2:'rgba(212,168,74,.18)',ink:'#101826',acc:'#0a58e6',brand:'#0a2a66',card:'#ffffff',line:'#e3ddcf',badge:'#e8f0ff',dim:'#5d6880',pill:'#fff8e6',pillLine:'#d4a84a',pillTxt:'#8a6a1c',war1:'#d4a84a',war2:'#f0cf7d',warTxt:'#2a1d00'},
 Sky:{bg:'#eaf3fb',g1:'rgba(10,88,230,.16)',g2:'rgba(0,180,200,.14)',ink:'#0d1b2e',acc:'#0a6be6',brand:'#0b2b5c',card:'#ffffff',line:'#d3e2f0',badge:'#dcebff',dim:'#56677f',pill:'#ffffff',pillLine:'#0a6be6',pillTxt:'#0a4fb0',war1:'#0a58e6',war2:'#4b8dff',warTxt:'#ffffff'},
 Slate:{bg:'#12151d',g1:'rgba(124,92,255,.25)',g2:'rgba(0,212,166,.14)',ink:'#f1f3f8',acc:'#8b7bff',brand:'#ffffff',card:'#1b2030',line:'#2a3148',badge:'#262d45',dim:'#9aa3b8',pill:'#1b2030',pillLine:'#8b7bff',pillTxt:'#cfc8ff',war1:'#00d4a6',war2:'#4ae8c6',warTxt:'#04231b'}};
const KEYS=[[/hdmi/i,'HDMI'],[/usb/i,'USB'],[/\bram\b|memory/i,'RAM'],[/\brom\b|storage/i,'ROM'],[/wi-?fi/i,'WiFi'],[/bluetooth/i,'BT'],[/hdr/i,'HDR'],[/refresh|hz/i,'Hz'],[/dolby/i,'DA'],[/resolution|display|panel/i,'4K'],[/operating|os\b|smart/i,'OS'],[/audio|speaker|sound/i,'SND'],[/power|watt/i,'W'],[/capacity|litre|volume/i,'CAP'],[/speed|rpm/i,'RPM'],[/warranty/i,'YR'],[/colou?r/i,'CLR'],[/weight/i,'KG']];
function badge(l){for(const[r,b]of KEYS)if(r.test(l))return b;const w=l.replace(/[^A-Za-z0-9 ]/g,'').split(/\s+/).filter(Boolean);return(w.length>1?w.slice(0,3).map(x=>x[0]).join(''):(w[0]||'').slice(0,3)).toUpperCase()}
function parseSpecs(){return $('specs').value.split('\n').map(s=>s.trim()).filter(Boolean).map(s=>{const i=s.indexOf('|');return i<0?{l:'',v:s}:{l:s.slice(0,i).trim(),v:s.slice(i+1).trim()}}).filter(x=>x.v||x.l).slice(0,18)}
function rr(x,y,w,h,r){ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath()}
function wrap(t,maxW,max){const words=t.split(' ');const out=[];let line='';for(const w of words){const n=line?line+' '+w:w;if(ctx.measureText(n).width>maxW&&line){out.push(line);line=w}else line=n}if(line)out.push(line);if(out.length>max){out.length=max;out[max-1]=out[max-1].replace(/.{1}$/,'…')}return out}
function fit(text,maxW,start,weight){let s=start;do{ctx.font=`${weight} ${s}px "Segoe UI","DejaVu Sans",Arial,sans-serif`;s-=2}while(ctx.measureText(text).width>maxW&&s>30);return s+2}
function render(){
 const[w,h]=$('pfmt').value.split('x').map(Number);cv.width=w;cv.height=h;
 const T=THEMES[$('theme').value],F='"Segoe UI","DejaVu Sans",Arial,sans-serif',m=70,k=w/1080;
 ctx.fillStyle=T.bg;ctx.fillRect(0,0,w,h);
 let g=ctx.createRadialGradient(w*.8,h*.06,0,w*.8,h*.06,w*.85);g.addColorStop(0,T.g1);g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
 g=ctx.createRadialGradient(0,h,0,0,h,w*.75);g.addColorStop(0,T.g2);g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
 const brand=$('brand').value.trim(),tag=$('tagtxt').value.trim().toUpperCase();
 ctx.textBaseline='alphabetic';ctx.fillStyle=T.brand;ctx.font=`800 ${56*k}px ${F}`;ctx.fillText(brand,m,60*k+52*k);
 if(tag){ctx.font=`700 ${20*k}px ${F}`;const tw=ctx.measureText(tag).width+40*k,tx=w-m-tw,ty=60*k+8*k;ctx.fillStyle=T.pill;rr(tx,ty,tw,50*k,25*k);ctx.fill();ctx.strokeStyle=T.pillLine;ctx.lineWidth=2;ctx.stroke();ctx.fillStyle=T.pillTxt;ctx.fillText(tag,tx+20*k,ty+33*k)}
 let y=160*k;const h1=$('head1').value.trim(),h2=$('head2').value.trim();
 const full=(h1+' '+h2).trim();
 let fs=100*k;ctx.font=`800 ${fs}px ${F}`;
 while(ctx.measureText(h1+' '+h2).width>w-2*m&&false){}
 const s1=h1?fit(h1,w-2*m,100*k,800):100*k,s2=h2?fit(h2,w-2*m,100*k,800):100*k;
 if(h1){ctx.font=`800 ${s1}px ${F}`;ctx.fillStyle=T.ink;ctx.fillText(h1,m,y+s1*.88);y+=s1*.98}
 if(h2){ctx.font=`800 ${s2}px ${F}`;ctx.fillStyle=T.acc;ctx.fillText(h2,m,y+s2*.88);y+=s2*.98}
 y+=18*k;const model=$('model').value.trim();
 if(model){ctx.font=`600 ${28*k}px ${F}`;ctx.fillStyle=T.dim;const lbl='MODEL: ';ctx.fillText(lbl,m+4*k,y+26*k);ctx.fillStyle=T.ink;ctx.font=`800 ${28*k}px ${F}`;ctx.fillText(model,m+4*k+ctx.measureText(lbl).width+6*k,y+26*k);y+=60*k}
 const war=$('war').value.trim(),botH=war?(76+50)*k:60*k,gap=14*k;
 const specs=parseSpecs(),n=specs.length,cols=2,rows=Math.max(1,Math.ceil(n/cols));
 const top=y+10*k,avail=h-botH-top;let ch=(avail-gap*(rows-1))/rows;ch=Math.min(ch,128*k);
 const cw=(w-2*m-gap)/2;
 const used=rows*ch+gap*(rows-1),oy=top+Math.max(0,(avail-used)/2);
 specs.forEach((s,i)=>{const c=i%cols,r=Math.floor(i/cols);let x=m+c*(cw+gap),yy=oy+r*(ch+gap),cwd=cw;
  if(n%2===1&&i===n-1){x=m;cwd=w-2*m}
  ctx.fillStyle=T.card;rr(x,yy,cwd,ch,20*k);ctx.fill();ctx.strokeStyle=T.line;ctx.lineWidth=1.5;ctx.stroke();
  const bs=Math.min(58*k,ch-24*k);ctx.fillStyle=T.badge;rr(x+16*k,yy+(ch-bs)/2,bs,bs,16*k);ctx.fill();
  const b=badge(s.l||s.v);ctx.fillStyle=T.acc;ctx.font=`800 ${(b.length>3?13:15)*k}px ${F}`;ctx.textAlign='center';ctx.fillText(b,x+16*k+bs/2,yy+ch/2+5*k);ctx.textAlign='left';
  const tx=x+16*k+bs+14*k,tw=cwd-(tx-x)-16*k;
  const main=s.v||s.l,sub=s.v?s.l:'';
  const mf=Math.min(30*k,ch*.3);ctx.font=`700 ${mf}px ${F}`;const lines=wrap(main,tw,sub?2:3);
  const sf=Math.min(20*k,ch*.2),lh=mf*1.18,blockH=lines.length*lh+(sub?sf*1.5:0);let ty=yy+(ch-blockH)/2+mf*.9;
  ctx.fillStyle=T.ink;lines.forEach(l=>{ctx.fillText(l,tx,ty);ty+=lh});
  if(sub){ctx.font=`500 ${sf}px ${F}`;ctx.fillStyle=T.dim;ctx.fillText(wrap(sub,tw,1)[0],tx,ty-lh+mf*.1+sf*1.35)}
 });
 if(war){const wy=h-(76+50)*k+30*k;const gr=ctx.createLinearGradient(m,0,w-m,0);gr.addColorStop(0,T.war1);gr.addColorStop(1,T.war2);ctx.fillStyle=gr;rr(m,wy,w-2*m,76*k,16*k);ctx.fill();
  ctx.fillStyle=T.warTxt;const fz=fit(war.toUpperCase(),w-2*m-56*k,25*k,800);ctx.font=`800 ${Math.min(fz,25*k)}px ${F}`;ctx.fillText(war.toUpperCase(),m+28*k,wy+76*k/2+9*k)}
}
// SpecFinder lookup
let idxCache=null;
const norm=s=>String(s).toLowerCase().replace(/[\s\-_/]/g,'');
const SKIP=/included|accessor|dimension|weight|manual|energy|standby|consumption|barcode|\bean\b|carton|packing|gross|net |remote|battery|power cord|installation|warranty/i;
const PRI=/resolution|panel|display|refresh|hdr|dolby|sound|audio|operating|ram|rom|storage|capacity|processor|wi-?fi|hdmi|usb|type/i;
function pri(r){return r.filter(x=>PRI.test(x)).concat(r.filter(x=>!PRI.test(x)))}
async function loadIdx(){if(!idxCache){const r=await fetch(SF+'data/index.json');if(!r.ok)throw 0;idxCache=await r.json()}return idxCache}
async function lookup(hitArg){const q=norm($('lookup').value);const st=$('fstatus');if(!hitArg&&!q){st.textContent='Type a model number first.';return}
 try{st.textContent='Searching SpecFinder...';await loadIdx();
  const hit=hitArg||idxCache.items.find(i=>norm(i[2])===q||norm(i[0])===q);
  if(!hit){st.textContent='Not found in SpecFinder. Type the specs yourself below.';return}
  const br=idxCache.brands.find(b=>b.b===hit[1]);const r2=await fetch(SF+br.f);if(!r2.ok)throw 0;const data=await r2.json();
  const rec=data.records.find(x=>x.id===hit[0]);if(!rec)throw 0;
  const rows=[];const seen=new Set();let warranty='';
  for(const gp of rec.groups||[])for(const it of gp.items||[]){
   const l=(it.label||'').trim(),v=String(it.value??'').trim().replace(/,\s*$/,'');
   if(/^warranty/i.test(l)&&!warranty){warranty=l.replace(/^warranty:?\s*/i,'').slice(0,60)}
   if(!l||!v||SKIP.test(l)||/^(no|none|0|-)$/i.test(v)||v.length>46||seen.has(norm(l)))continue;seen.add(norm(l));rows.push(l+' | '+(/^yes$/i.test(v)?'Yes':v))}
  $('brand').value=rec.brand;$('model').value=rec.model;$('head1').value='Key Specs';$('head2').value=rec.model;
  $('tagtxt').value=rec.category||'';$('specs').value=pri(rows).slice(0,14).join('\n');$('war').value=warranty.toUpperCase();
  $('lookup').value=rec.model;
  st.textContent=`Loaded ${Math.min(rows.length,14)} of ${rows.length} specs for ${rec.model} (${rec.brand}). Edit freely.`;render()
 }catch(e){st.textContent='SpecFinder could not be reached. Type the specs yourself below.'}}
// dropdown of matching models
const sug=$('sug');let sugItems=[],sugSel=-1,tmr;
function hideSug(){sug.hidden=true;sugSel=-1}
function showSug(items){sugItems=items;sugSel=-1;sug.innerHTML='';if(!items.length){hideSug();return}
 items.forEach((it,i)=>{const li=document.createElement('li');li.innerHTML='<b></b><span></span>';li.firstChild.textContent=it[2];li.lastChild.textContent=it[1]+' \u00b7 '+it[3];
  li.addEventListener('mousedown',e=>{e.preventDefault();pick(i)});sug.appendChild(li)});sug.hidden=false}
function pick(i){const it=sugItems[i];hideSug();if(it)lookup(it)}
const words=s=>String(s).toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
async function onType(){const raw=$('lookup').value.toLowerCase().trim();const toks=raw.split(/\s+/).filter(Boolean).map(norm).filter(Boolean);if(!toks.length||norm(raw).length<2){hideSug();return}
 try{await loadIdx()}catch(e){hideSug();return}
 const scored=[];
 for(const it of idxCache.items){const m=norm(it[2]),id=norm(it[0]),bw=words(it[1]),cw=words(it[3]);let ok=true,sc=0;
  for(const t of toks){if(cw.length<=2&&cw.includes(t))sc+=5;else if(norm(it[1]).startsWith(t)||bw.some(w=>w.startsWith(t)))sc+=4;else if(m.startsWith(t))sc+=3;else if(cw.some(w=>w.startsWith(t)))sc+=2;else if(t.length>=3&&it[2].length<=40&&(m.includes(t)||id.includes(t)))sc+=1;else{ok=false;break}}
  if(ok)scored.push([sc,it])}
 scored.sort((x,y)=>y[0]-x[0]);
 const items=scored.slice(0,8).map(x=>x[1]);
 if(items.length){showSug(items);return}
 sugItems=[];sug.innerHTML='';const li=document.createElement('li');li.className='note';
 const br=idxCache.brands.find(b=>toks.some(t=>t.length>1&&norm(b.b).startsWith(t)));
 const cats=[...new Set(idxCache.items.map(i=>i[3]))].filter(c=>toks.some(t=>t.length>1&&words(c).some(w=>w.startsWith(t))));
 if(br&&cats.length){const have=idxCache.items.some(i=>i[1]===br.b&&cats.includes(i[3]));li.textContent=`SpecFinder has no ${br.b} ${cats.join('/')} yet. ${br.b} has: ${br.cats.join(', ')}.`}
 else if(!br&&cats.length){const f=raw.split(/\s+/).filter(w=>!cats.some(c=>words(c).some(x=>x.startsWith(norm(w)))))[0]||raw;const bs=[...new Set(idxCache.items.filter(i=>cats.includes(i[3])).map(i=>i[1]))].sort();li.textContent=`SpecFinder has no "${f}" ${cats.join('/')} yet. Brands with ${cats.join('/')}: ${bs.join(', ')}.`}
 else li.textContent=br?`No match. SpecFinder has ${br.b}: ${br.cats.join(', ')}.`:'No matching model in SpecFinder. You can type the specs yourself.';
 sug.appendChild(li);sug.hidden=false}
$('lookup').addEventListener('input',()=>{clearTimeout(tmr);tmr=setTimeout(onType,120)});
$('lookup').addEventListener('focus',()=>{if($('lookup').value.length>1)onType()});
$('lookup').addEventListener('blur',()=>setTimeout(hideSug,150));
$('lookup').addEventListener('keydown',e=>{
 if(e.key==='ArrowDown'&&!sug.hidden){e.preventDefault();sugSel=(sugSel+1)%sugItems.length}
 else if(e.key==='ArrowUp'&&!sug.hidden){e.preventDefault();sugSel=(sugSel-1+sugItems.length)%sugItems.length}
 else if(e.key==='Enter'){e.preventDefault();if(!sug.hidden&&sugSel>=0)pick(sugSel);else{hideSug();lookup()}return}
 else if(e.key==='Escape'){hideSug();return}else return;
 [...sug.children].forEach((c,i)=>c.classList.toggle('on',i===sugSel))});
['brand','tagtxt','head1','head2','model','specs','war','pfmt','theme'].forEach(id=>$(id).addEventListener('input',render));
$('fetch').addEventListener('click',()=>{hideSug();lookup()});
$('dl').addEventListener('click',()=>{const a=document.createElement('a');a.download=(($('model').value||'spec')+'-poster.png').replace(/[^\w.\-]+/g,'_');a.href=cv.toDataURL('image/png');a.click()});
render();
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(render);
