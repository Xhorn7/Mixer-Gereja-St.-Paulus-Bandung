// Badan 3D dan kamera: putar, geser, zoom
{const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],sc=$('#scroller'),desk=$('#desk'),HINGE=22;
/* ---------- susun konsol datar jadi dua bidang berengsel ---------- */
const mk=(id,html='')=>{const e=document.createElement('div');e.id=id;e.innerHTML=html;return e},side='<div class="wall wl"></div><div class="wall wr"></div>';
const shade=mk('shade'),up=mk('up',side+'<div class="wall wt"></div>'),low=mk('low',side+'<div class="wall wb"></div>'),uf=mk('upf'),lf=mk('lowf'),kn=mk('kn'),caps=mk('caps');
for(const el of [...desk.children].map(e=>[e,e.offsetTop]))if(el[0].matches('.hw'))kn.append(el[0]);else(el[1]<742?uf:lf).append(el[0]);
$$('.fad').forEach((f,i)=>{f.style.left=f.closest('.st').offsetLeft+9.5+'px';f.innerHTML='<s></s><s></s><s></s>';caps.append(f)});
up.append(uf,kn);low.append(lf,caps);up.style.transform=`rotateX(${-HINGE}deg)`;desk.append(shade,low,up);

/* ---------- kamera ---------- */
const C={x:0,y:0,s:.5,rx:0,rz:0},MIN=.12,MAX=3.2;let auto='tiga',raf=0;SIM.HINGE=HINGE;
// Skala z kecil setelah perspective(): bentuk sama, tapi Chrome nggak lagi menghilangkan sebagian panel saat di-zoom
// Layar sentuh digambar ulang di resolusi yang pas, supaya tetap tajam waktu di-zoom
let crispT=0,lz=0;function crisp(){const l=$('#lcd'),z=Math.max(.5,Math.min(innerWidth<900?4:6,Math.ceil(C.s*.8587*(devicePixelRatio||1)*2)/2));if(z===lz)return;lz=z;l.style.zoom=z;l.style.left=l.style.top=10/z+'px';l.style.transform=`scale(${.8587/z})`}
const put=()=>{desk.style.transform=`translate(${C.x}px,${C.y}px) scale3d(${C.s},${C.s},.01) translate(700px,930px) perspective(4200px) rotateX(${C.rx}deg) rotateZ(${C.rz}deg) translate(-700px,-930px)`;SIM.oncam?.();clearTimeout(crispT);crispT=setTimeout(crisp,140)};
const clampA=()=>{C.rx=Math.max(-10,Math.min(74,C.rx));C.rz=((C.rz+180)%360+360)%360-180};
function union(els){let a=1e9,b=1e9,c=-1e9,d=-1e9;for(const e of els){const r=e.getBoundingClientRect();a=Math.min(a,r.left);b=Math.min(b,r.top);c=Math.max(c,r.right);d=Math.max(d,r.bottom)}return{x:a,y:b,w:c-a,h:d-b}}
// Posisi kamera supaya sekelompok elemen pas di layar
function frame(els,rx,rz,pad=20,max=MAX,by='both'){const o={...C};Object.assign(C,{x:0,y:0,s:1,rx,rz});put();const v=sc.getBoundingClientRect(),r=union(els),w=sc.clientWidth,h=sc.clientHeight;Object.assign(C,o);put();
 const s=Math.max(MIN,Math.min(max,by==='w'?(w-pad*2)/r.w:Math.min((w-pad*2)/r.w,(h-pad*2)/r.h)));
 return{s,rx,rz,x:w/2-(r.x-v.left+r.w/2)*s,y:by==='w'&&r.h*s>h?pad-(r.y-v.top)*s:h/2-(r.y-v.top+r.h/2)*s}}
const calm=matchMedia('(prefers-reduced-motion:reduce)');
function fly(to,quick){cancelAnimationFrame(raf);const a={...C};if(quick||calm.matches){Object.assign(C,to);put();return}
 let dz=to.rz-a.rz;dz=((dz+180)%360+360)%360-180;const t0=performance.now();
 const step=t=>{const k=Math.min(1,(t-t0)/380),e=1-(1-k)**3;C.s=a.s*(to.s/a.s)**e;for(const q of['x','y','rx'])C[q]=a[q]+(to[q]-a[q])*e;C.rz=a.rz+dz*e;put();if(k<1)raf=requestAnimationFrame(step)};raf=requestAnimationFrame(step)}
const VIEWS={tiga:()=>frame([up,low],44,-20,sc.clientWidth<700?14:44),fit:()=>frame([up,low],10,0,24),lcd:()=>frame([$('#bez')],HINGE,0,8),
 fader:()=>sc.clientWidth<700?frame($$('.st').slice(0,8),0,0,6,MAX,'w'):frame([lf.querySelector('.box'),...$$('.st')],0,0,14)};
function view(v,quick){auto=v;fly(VIEWS[v](),quick);$$('[data-view]').forEach(b=>b.classList.toggle('on',b.dataset.view===v))}
function free(){if(auto){auto='';$$('[data-view]').forEach(b=>b.classList.remove('on'))}cancelAnimationFrame(raf)}
// Jaga supaya mixer nggak hilang dari layar
function keep(){const v=sc.getBoundingClientRect(),r=union([up,low]),m=80;let dx=0,dy=0;if(r.x>v.right-m)dx=v.right-m-r.x;if(r.x+r.w<v.left+m)dx=v.left+m-r.x-r.w;if(r.y>v.bottom-m)dy=v.bottom-m-r.y;if(r.y+r.h<v.top+m)dy=v.top+m-r.y-r.h;if(dx||dy){C.x+=dx;C.y+=dy;put()}}
function zoom(f,cx,cy){free();const v=sc.getBoundingClientRect(),px=cx==null?v.width/2:cx-v.left,py=cy==null?v.height/2:cy-v.top,s=Math.max(MIN,Math.min(MAX,C.s*f)),k=s/C.s;C.x=px-(px-C.x)*k;C.y=py-(py-C.y)*k;C.s=s;put();keep()}
function pan(dx,dy){C.x+=dx;C.y+=dy;put();keep()}
// Putar mengelilingi titik tengah layar mixer
function orbit(dx,dy){const mid=()=>{const r=union([up,low]);return[r.x+r.w/2,r.y+r.h/2]},[a,b]=mid();C.rz-=dx*.25;C.rx-=dy*.25;clampA();put();const[c,d]=mid();C.x+=a-c;C.y+=b-d;put()}
function focus(el){const v=sc.getBoundingClientRect(),r=el.getBoundingClientRect(),out=r.left<v.left+20||r.right>v.right-20||r.top<v.top+20||r.bottom>v.bottom-20,want=el.closest('#lcd')?1:.75;
 if(!out&&C.s>=want*.75)return;free();const s=Math.max(C.s,want),k=s/C.s,cx=r.left+r.width/2-v.left,cy=r.top+r.height/2-v.top;fly({s,rx:C.rx,rz:C.rz,x:v.width/2-(cx-C.x)*k,y:v.height/2-(cy-C.y)*k})}

/* ---------- gerakan ---------- */
const pts=new Map;let ges=null,eat=false;
const own=t=>t.closest('[data-p],[data-f],input,select,audio,.flow');
sc.addEventListener('contextmenu',e=>e.preventDefault());
sc.addEventListener('pointerdown',e=>{eat=false;if(e.pointerType==='touch'){if(!own(e.target)||pts.size)pts.set(e.pointerId,[e.clientX,e.clientY])}
 if(pts.size===2){const[a,b]=[...pts.values()];ges={t:'pinch',d:Math.hypot(a[0]-b[0],a[1]-b[1]),x:(a[0]+b[0])/2,y:(a[1]+b[1])/2,a:Math.atan2(b[1]-a[1],b[0]-a[0]),on:true};free();eat=true;return}
 if(e.button===0&&own(e.target))return;if(e.button===1)e.preventDefault();
 ges={t:e.pointerType==='touch'||e.button!==0||e.shiftKey?'pan':'orbit',id:e.pointerId,x:e.clientX,y:e.clientY,on:false}});
addEventListener('pointermove',e=>{if(pts.has(e.pointerId))pts.set(e.pointerId,[e.clientX,e.clientY]);if(!ges)return;
 if(ges.t==='pinch'){if(pts.size<2)return;const[a,b]=[...pts.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]),x=(a[0]+b[0])/2,y=(a[1]+b[1])/2;pan(x-ges.x,y-ges.y);zoom(d/(ges.d||1),x,y);const an=Math.atan2(b[1]-a[1],b[0]-a[0]);let da=(an-ges.a)*180/Math.PI;da=((da+180)%360+360)%360-180;orbit(-da*4,0);Object.assign(ges,{d,x,y,a:an});return}
 if(e.pointerId!==ges.id)return;const dx=e.clientX-ges.x,dy=e.clientY-ges.y;if(!ges.on){if(Math.hypot(dx,dy)<7)return;ges.on=true;eat=true;free();sc.classList.add('mv')}ges.x=e.clientX;ges.y=e.clientY;ges.t==='pan'?pan(dx,dy):orbit(dx,dy)});
for(const t of['pointerup','pointercancel'])addEventListener(t,e=>{pts.delete(e.pointerId);if(ges&&(ges.t==='pinch'||ges.id===e.pointerId)){ges=null;sc.classList.remove('mv')}
 if(ges===null&&pts.size===1){const[id,p]=[...pts][0];ges={t:'pan',id,x:p[0],y:p[1],on:true}}});
// Setelah menggeser kamera, jangan sampai tombol di bawah jari ikut kepencet
sc.addEventListener('click',e=>{if(eat){eat=false;e.stopPropagation();e.preventDefault()}},true);
sc.addEventListener('wheel',e=>{if(e.defaultPrevented||e.target.closest('.flow'))return;e.preventDefault();zoom(Math.exp(-e.deltaY*(e.deltaMode?.05:e.ctrlKey?.01:.0014)),e.clientX,e.clientY)},{passive:false});
$('#zoom').addEventListener('click',e=>{const z=e.target.closest('[data-z]')?.dataset.z;if(z==='in')zoom(1.3);else if(z==='out')zoom(1/1.3)});
addEventListener('keydown',e=>{if(/INPUT|SELECT/.test(e.target.tagName)||e.ctrlKey||e.metaKey)return;if(e.key==='+'||e.key==='=')zoom(1.2);else if(e.key==='-')zoom(1/1.2);else if(e.key==='0')view('tiga')});
$$('[data-view]').forEach(b=>b.onclick=()=>view(b.dataset.view));
let lw=sc.clientWidth;const ro=new ResizeObserver(()=>{const w=sc.clientWidth,far=Math.abs(w-lw)>lw*.25;lw=w;auto||far?view(auto||'tiga',true):keep()});ro.observe(sc);view('tiga',true);
Object.assign(SIM,{busy:()=>pts.size>0,C,view,focus,zoom})}
