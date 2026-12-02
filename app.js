const $=id=>document.getElementById(id);
const cv=$('cv'),ctx=cv.getContext('2d');
const PALETTES={
 'Midnight Violet':{bg1:'#0d0a1f',bg2:'#2a1757',acc:'#8b5cf6',txt:'#f4f1ff',chip:'#1c1440'},
 'Emerald Noir':{bg1:'#04120e',bg2:'#0c3d2e',acc:'#00d4a6',txt:'#eafff8',chip:'#072a20'},
 'Crimson Dusk':{bg1:'#160608',bg2:'#4a0f1c',acc:'#ff4d6d',txt:'#fff1f3',chip:'#2b0a12'},
 'Ocean Deep':{bg1:'#050b16',bg2:'#0d2b4d',acc:'#38bdf8',txt:'#eef7ff',chip:'#0a1f38'},
 'Amber Slate':{bg1:'#120c04',bg2:'#3d2706',acc:'#fbbf24',txt:'#fff8e7',chip:'#2a1c05'},
 'Mono Chrome':{bg1:'#0a0a0c',bg2:'#26262e',acc:'#e5e7eb',txt:'#fafafa',chip:'#17171c'}};
const sel=$('ppal');
Object.keys(PALETTES).forEach(k=>{const o=document.createElement('option');o.textContent=k;sel.appendChild(o)});
sel.addEventListener('change',()=>render());
const state={img:null,bg:null,layout:0,copy:null,copySrc:'template',bgSrc:'none'};
let pal=()=>PALETTES[sel.value]||PALETTES['Midnight Violet'];

const FALLBACK={
 Premium:{h:['Crafted for those who notice','Luxury, engineered','The art of {cat}'],s:['{name}. Quietly exceptional.','Precision in every detail.','Made to be kept, not replaced.'],c:['Discover more','Own it today']},
 Playful:{h:['Say hello to fun','Your new favourite thing','This one sparks joy'],s:['{name} makes every day brighter.','Warning: may cause smiles.','Grab it before your friends do.'],c:['Get yours','Join the fun']},
 Minimal:{h:['Less, but better','Simply {cat}','{name}'],s:['Everything you need. Nothing you don\'t.','Designed to disappear into your life.','Form follows purpose.'],c:['Learn more','Shop now']},
 Bold:{h:['LOUD. PROUD. YOURS.','No compromises','Built to be noticed'],s:['{name} doesn\'t ask for attention. It takes it.','Power you can feel.','Make a statement.'],c:['Claim it','Go big']}};
function tpl(a,name,cat){return a[Math.floor(Math.random()*a.length)].replace('{name}',name).replace('{cat}',cat.toLowerCase())}
function templateCopy(){const t=FALLBACK[$('ptone').value],n=$('pname').value||'Your Product',c=$('pcat').value;
 return{headline:tpl(t.h,n,c),sub:tpl(t.s,n,c),cta:t.c[Math.floor(Math.random()*t.c.length)]}}

async function aiCopy(){const n=$('pname').value||'a product',c=$('pcat').value,t=$('ptone').value;
 const prompt=`Write one short advertising headline (max 7 words), one subline (max 12 words) and one call-to-action (max 3 words) for a ${t.toLowerCase()} ${c} product called "${n}". Reply only as three lines: headline, subline, cta.`;
 try{$('status').textContent='Asking free AI for copy...';
  const r=await fetch('https://text.pollinations.ai/'+encodeURIComponent(prompt),{signal:AbortSignal.timeout(20000)});
  if(!r.ok)throw 0;const txt=(await r.text()).trim().split('\n').map(x=>x.replace(/^[-*\d. ]+/,'').trim()).filter(Boolean);
  if(txt.length<3)throw 0;
  state.copy={headline:txt[0].slice(0,70),sub:txt[1].slice(0,110),cta:txt[2].slice(0,24)};state.copySrc='AI (free public endpoint)';
 }catch(e){state.copy=templateCopy();state.copySrc='template (AI unavailable)'}
 $('status').textContent='Copy: '+state.copySrc;render()}

async function aiBg(){const p=pal();
 try{$('status').textContent='Asking free AI for a background...';
  const prompt=`premium dark abstract product advertisement background, ${sel.value} color palette, soft gradients, subtle geometric shapes, no text, no watermark`;
  const u='https://image.pollinations.ai/prompt/'+encodeURIComponent(prompt)+'?width='+cv.width+'&height='+cv.height+'&nologo=true&seed='+Math.floor(Math.random()*1e6);
  const img=new Image();img.crossOrigin='anonymous';
  await new Promise((res,rej)=>{img.onload=res;img.onerror=rej;setTimeout(rej,45000);img.src=u});
  state.bg=img;state.bgSrc='AI (free public endpoint)';
 }catch(e){state.bg=null;state.bgSrc='generated gradient (AI unavailable)'}
 $('status').textContent='Background: '+state.bgSrc;render()}

$('pimg').addEventListener('change',e=>{const f=e.target.files[0];if(!f){state.img=null;return}
 const img=new Image();img.onload=()=>{state.img=img;extractPalette(img);render()};img.src=URL.createObjectURL(f)});
function extractPalette(img){try{const c=document.createElement('canvas');c.width=c.height=50;const x=c.getContext('2d');
 x.drawImage(img,0,0,50,50);const d=x.getImageData(0,0,50,50).data;let r=0,g=0,b=0,n=0;
 for(let i=0;i<d.length;i+=16){r+=d[i];g+=d[i+1];b+=d[i+2];n++}
 r=Math.round(r/n);g=Math.round(g/n);b=Math.round(b/n);
 const lum=.299*r+.587*g+.114*b;
 if(lum<200){const hx=v=>v.toString(16).padStart(2,'0');
  PALETTES['From photo']={bg1:'#0b0d12',bg2:'#'+hx(Math.round(r*.35))+hx(Math.round(g*.35))+hx(Math.round(b*.35)),acc:'#'+hx(r)+hx(g)+hx(b),txt:'#f5f6fa',chip:'#161a26'};
  const o=[...sel.options].find(o=>o.value==='From photo')||document.createElement('option');
  o.value=o.textContent='From photo';if(!o.parentNode)sel.appendChild(o);sel.value='From photo'}}catch(e){}}

function fmt(){const[w,h]=$('pfmt').value.split('x').map(Number);return{w,h}}
function roundRect(x,y,w,h,r){ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath()}
function wrap(text,maxW){const words=text.split(' ');const lines=[];let line='';
 for(const w of words){const t=line?line+' '+w:w;if(ctx.measureText(t).width>maxW&&line){lines.push(line);line=w}else line=t}
 if(line)lines.push(line);return lines}

function render(){const{w,h}=fmt();if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}
 const p=pal(),name=$('pname').value||'Your Product',offer=$('poffer').value.trim();
 const copy=state.copy||templateCopy();state.copy=copy;
 const g=ctx.createLinearGradient(0,0,w,h);g.addColorStop(0,p.bg1);g.addColorStop(1,p.bg2);
 ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
 if(state.bg){ctx.globalAlpha=.55;ctx.drawImage(state.bg,0,0,w,h);ctx.globalAlpha=1;
  ctx.fillStyle='rgba(0,0,0,.35)';ctx.fillRect(0,0,w,h)}
 ctx.strokeStyle=p.acc;ctx.globalAlpha=.5;ctx.lineWidth=3;
 const L=state.layout%3;
 if(L===0){ctx.beginPath();ctx.arc(w*.88,h*.14,w*.12,0,7);ctx.stroke();ctx.beginPath();ctx.arc(w*.05,h*.92,w*.2,0,7);ctx.stroke()}
 else if(L===1){for(let i=0;i<4;i++){ctx.beginPath();ctx.moveTo(w*.62+i*40,0);ctx.lineTo(w,h*.5+i*40);ctx.stroke()}}
 else{ctx.beginPath();ctx.moveTo(0,h*.85);ctx.quadraticCurveTo(w*.5,h*.7,w,h*.9);ctx.stroke()}
 ctx.globalAlpha=1;
 const m=w*.07,wide=w<1400&&w<h;
 const imgBox=state.img?(wide?{x:m,y:h*.44,w:w-2*m,h:h*.34}:{x:w*.52,y:h*.18,w:w*.4,h:h*.56}):null;
 if(state.img&&imgBox){ctx.save();roundRect(imgBox.x,imgBox.y,imgBox.w,imgBox.h,24);ctx.clip();
  ctx.fillStyle=p.chip;ctx.fill();roundRect(imgBox.x,imgBox.y,imgBox.w,imgBox.h,24);ctx.clip();
  const s=Math.max(imgBox.w/state.img.width,imgBox.h/state.img.height);
  const iw=state.img.width*s,ih=state.img.height*s;
  ctx.drawImage(state.img,imgBox.x+(imgBox.w-iw)/2,imgBox.y+(imgBox.h-ih)/2,iw,ih);ctx.restore();
  ctx.strokeStyle=p.acc;ctx.lineWidth=2;roundRect(imgBox.x,imgBox.y,imgBox.w,imgBox.h,24);ctx.stroke()}
 const tx=state.img&&!wide?m:m,ty=wide?h*.1:h*.16,tw=state.img&&!wide?w*.42:w-2*m;
 ctx.fillStyle=p.acc;ctx.font=`600 ${Math.round(w*.018)}px "Segoe UI",sans-serif`;
 ctx.fillText($('pcat').value.toUpperCase()+(offer?'  •  '+offer.toUpperCase():''),tx,ty);
 ctx.fillStyle=p.txt;ctx.font=`800 ${Math.round(w*(wide?.075:.062))}px "Segoe UI",sans-serif`;
 let y=ty+w*.085;wrap(copy.headline,tw).slice(0,3).forEach(l=>{ctx.fillText(l,tx,y);y+=w*.075});
 ctx.fillStyle=p.txt;ctx.globalAlpha=.82;ctx.font=`400 ${Math.round(w*.024)}px "Segoe UI",sans-serif`;
 y+=w*.014;wrap(copy.sub,tw).slice(0,3).forEach(l=>{ctx.fillText(l,tx,y);y+=w*.034});ctx.globalAlpha=1;
 const ctaY=state.img&&!wide?h*.82:wide?h*.84:h*.8;
 ctx.font=`700 ${Math.round(w*.022)}px "Segoe UI",sans-serif`;
 const cw=ctx.measureText(copy.cta).width+w*.06;
 ctx.fillStyle=p.acc;roundRect(tx,ctaY,cw,w*.062,31);ctx.fill();
 ctx.fillStyle=p.bg1;ctx.fillText(copy.cta,tx+w*.03,ctaY+w*.04);
 ctx.font=`700 ${Math.round(w*.026)}px "Segoe UI",sans-serif`;ctx.fillStyle=p.txt;
 const nameY=state.img?(wide?h*.94:h*.93):Math.max(ctaY+w*.062+h*.045,h*.93);
 ctx.fillText(name,tx,nameY);
 ctx.globalAlpha=.55;ctx.font=`400 ${Math.round(w*.014)}px "Segoe UI",sans-serif`;
 ctx.fillText('postern.denelli.in',w-m-ctx.measureText('postern.denelli.in').width,h*.965);ctx.globalAlpha=1}

$('gen').addEventListener('click',()=>{state.copy=null;$('status').textContent='Copy: template';render()});
$('vary').addEventListener('click',()=>{state.layout++;render()});
$('aicopy').addEventListener('click',aiCopy);
$('aibg').addEventListener('click',aiBg);
$('pfmt').addEventListener('change',()=>{render()});
$('dl').addEventListener('click',()=>{const a=document.createElement('a');a.download='poster.png';a.href=cv.toDataURL('image/png');a.click()});
render();
