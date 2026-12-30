// Badan mixer 3D (WebGL). DOM lama tetap jadi otak dan target keyboard; layar sentuh tetap HTML di atas kanvas.
// Kalau WebGL nggak ada, tampilan CSS dari kamera.js yang dipakai.
if(self.THREE)(()=>{try{const T=THREE,$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],sc=$('#scroller'),H=SIM.HINGE*Math.PI/180,W=1400,HY=188,TB=-97;
const cv=document.createElement('canvas');cv.id='gl';const R=new T.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'});
R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.shadowMap.autoUpdate=false;
sc.prepend(cv);sc.classList.add('gl');$('#up').append($('#bez'));
const S=new T.Scene,cam=new T.Camera;cam.matrixAutoUpdate=cam.matrixWorldAutoUpdate=false;S.background=new T.Color('#3a2a1f');
const mat=(c,r=.6,m=0,o={})=>new T.MeshStandardMaterial({color:c,roughness:r,metalness:m,...o});
const canvas=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const tex=c=>{const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=R.capabilities.getMaxAnisotropy();return t};

/* ---------- cahaya dan pantulan ---------- */
{const e=new T.Scene;e.background=new T.Color('#4d4a48');const p=(x,y,z,w,h,i)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(i,i,i*.94),side:2}));m.position.set(x,y,z);m.lookAt(0,0,0);e.add(m)};
 p(0,3,9,9,2.2,7);p(-8,2,5,2,6,3);p(8,-3,5,2,5,2);p(0,-8,3,10,2,1.4);const g=new T.PMREMGenerator(R);S.environment=g.fromScene(e,.03).texture}
S.add(new T.HemisphereLight('#ffffff','#8a6a4a',.55));
const sun=new T.DirectionalLight('#fff3e0',2.5);sun.position.set(-1150,1050,2100);sun.castShadow=true;sun.shadow.mapSize.set(...(innerWidth<900?[2048,2048]:[4096,4096]));Object.assign(sun.shadow.camera,{left:-1250,right:1250,top:1250,bottom:-1250,near:200,far:5000});sun.shadow.bias=-.0006;sun.shadow.normalBias=1.5;sun.shadow.radius=3;S.add(sun);

/* ---------- meja kayu ---------- */
{const c=canvas(1024,1024),x=c.getContext('2d');x.fillStyle='#7a5335';x.fillRect(0,0,1024,1024);let s=7;const rnd=()=>(s=s*16807%2147483647)/2147483647;
 for(let k=0;k<4;k++){x.fillStyle=`rgba(${k%2?'70,38,14':'255,214,160'},.05)`;x.fillRect(0,k*256,1024,256);for(let i=0;i<70;i++){const y=k*256+rnd()*256,a=rnd()*7;x.strokeStyle=`rgba(74,40,14,${.05+rnd()*.13})`;x.lineWidth=.6+rnd()*2;x.beginPath();x.moveTo(0,y);x.bezierCurveTo(340,y+a,680,y-a,1024,y);x.stroke()}x.fillStyle='rgba(40,20,6,.5)';x.fillRect(0,k*256,1024,2)}
 const t=tex(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(12,12);const m=new T.Mesh(new T.PlaneGeometry(16000,16000),mat('#fff',.75,0,{map:t,envMapIntensity:.35}));m.position.z=TB;m.receiveShadow=true;S.add(m)}

/* ---------- bodi ---------- */
const low=new T.Group,up=new T.Group;low.position.y=up.position.y=HY;up.rotation.x=H;S.add(low,up);
const YE=HY+742*Math.cos(H),ZE=742*Math.sin(H);
function side(rise,over){const s=new T.Shape,r=26;// profil samping: depan membulat, belakang tegak
 s.moveTo(-930-over+r,TB+8);s.quadraticCurveTo(-930-over,TB+8,-930-over,TB+8+r);s.lineTo(-930-over,rise-r);s.quadraticCurveTo(-930-over,rise,-930-over+r,rise);
 s.lineTo(HY-90,rise);s.quadraticCurveTo(HY,rise,HY+90*Math.cos(H)-rise*Math.sin(H),90*Math.sin(H)+rise*Math.cos(H));
 const y=YE-rise*Math.sin(H)+over*Math.cos(H),z=ZE+rise*Math.cos(H)+over*Math.sin(H);s.lineTo(y-r*Math.cos(H),z-r*Math.sin(H));s.quadraticCurveTo(y,z,y+4,z-r);s.lineTo(YE+over-30,TB+8);return s}
function slab(shape,w,x,m,bev){const g=new T.ExtrudeGeometry(shape,{depth:w-bev*2,bevelEnabled:bev>0,bevelSize:bev,bevelThickness:bev,bevelSegments:4,curveSegments:14});g.applyMatrix4(new T.Matrix4().set(0,0,1,x+bev,1,0,0,0,0,1,0,0,0,0,0,1));const o=new T.Mesh(g,m);o.castShadow=o.receiveShadow=true;S.add(o);return o}
{const s=new T.Shape;s.moveTo(-930,TB+8);s.lineTo(-930,-1);s.lineTo(HY,-1);s.lineTo(YE,ZE-1.2);s.lineTo(YE,TB+8);slab(s,W,-700,mat('#202225',.7,.1),0)}
const chk=mat('#5b5f66',.38,.65);slab(side(17,14),34,-734,chk,5);slab(side(17,14),34,700,chk,5);
for(const x of[-560,560])for(const y of[-800,760]){const f=new T.Mesh(new T.CylinderGeometry(34,34,12,24),mat('#0c0c0c',.9));f.rotation.x=Math.PI/2;f.position.set(x,y,TB+5);S.add(f)}

/* ---------- cetakan panel: dibaca dari DOM ---------- */
// Posisi elemen di bidangnya, tanpa pengaruh kamera
function loc(el){let x=0,y=0,e=el;while(e&&e.id!=='up'&&e.id!=='low'){x+=e.offsetLeft+(e!==el?e.clientLeft:0);y+=e.offsetTop+(e!==el?e.clientTop:0);e=e.offsetParent}const u=e?.id==='up';return{up:u,g:u?up:low,x,y,w:el.offsetWidth,h:el.offsetHeight,X:x+el.offsetWidth/2-700,Y:(u?742:0)-y-el.offsetHeight/2}}
const DPR=2,skip='.k,.key,.led,.fad,.lab,.bar,button,#bez';
const noise=(()=>{const c=canvas(256,256),x=c.getContext('2d');let s=3;for(let i=0;i<5200;i++){s=s*16807%2147483647;x.fillStyle=s%2?'rgba(255,255,255,.03)':'rgba(0,0,0,.07)';x.fillRect(s%256,(s>>9)%256,1.2,1.2)}return c})();
function ops(root){const o=[],walk=el=>{if(el.matches(skip))return;const q=getComputedStyle(el),p=loc(el),L=el.classList.contains('tx')?p.x-p.w/2:p.x,al=+q.opacity,rr=q.borderTopLeftRadius,r=(rr.includes('%')?Math.min(p.w,p.h)/2:0)||Math.min(parseFloat(rr)||0,p.w/2,p.h/2),b=[q.borderTopWidth,q.borderRightWidth,q.borderBottomWidth,q.borderLeftWidth].map(parseFloat),isBox=el.classList.contains('box');
  const bg=!/, 0\)$|transparent/.test(q.backgroundColor)?q.backgroundColor:isBox?'#3b3f48':'',bc=isBox?'#737984':q.borderTopColor,lc2=q.borderLeftColor;
  if(bg&&p.w)o.push(x=>{x.globalAlpha=al;x.fillStyle=bg;x.beginPath();x.roundRect(L,p.y,p.w,p.h,r);x.fill()});
  if(b[0]&&b[3])o.push(x=>{x.globalAlpha=al;x.strokeStyle=bc;x.lineWidth=isBox?1.3:b[0];x.beginPath();x.roundRect(L+b[0]/2,p.y+b[0]/2,p.w-b[0],p.h-b[0],r);x.stroke()});else if(b[1]||b[3])o.push(x=>{x.globalAlpha=al;x.fillStyle=lc2;if(b[3])x.fillRect(L,p.y,b[3],p.h);if(b[1])x.fillRect(L+p.w-b[1],p.y,b[1],p.h)});
  const t=el.children.length?'':el.textContent.trim();if(t){const f=`${q.fontWeight} ${q.fontSize} ${q.fontFamily}`,col=q.color,ls=q.letterSpacing==='normal'?'0px':q.letterSpacing,ce=q.textAlign==='center';o.push(x=>{x.globalAlpha=al;x.fillStyle=col;x.font=f;if('letterSpacing'in x)x.letterSpacing=ls;x.textBaseline='middle';x.textAlign=ce?'center':'left';x.fillText(t,ce?L+p.w/2:L,p.y+p.h/2+1)})}
  for(const k of el.children)walk(k)};for(const k of root.children)walk(k);return o}
function print(list,c,k,ox,oy,w,h){const x=c.getContext('2d');x.setTransform(k,0,0,k,-ox*k,-oy*k);x.globalAlpha=1;x.fillStyle='#292b30';x.fillRect(ox,oy,w,h);for(const f of list)f(x);x.globalAlpha=1;x.fillStyle=x.createPattern(noise,'repeat');x.fillRect(ox,oy,w,h)}
const pm=(t,o={})=>mat('#dfe3ec',.66,.12,{map:t,envMapIntensity:.5,...o});
const faces=[['#upf',742,up,1],['#lowf',1118,low,0]].map(([q,h,g,u])=>{const c=canvas(W*DPR,h*DPR),t=tex(c),m=new T.Mesh(new T.PlaneGeometry(W,h),pm(t));m.position.set(0,u?h/2:-h/2,0);m.receiveShadow=true;g.add(m);
 const dc=canvas(8,8),dt=tex(dc),d=new T.Mesh(new T.PlaneGeometry(1,1),pm(dt,{polygonOffset:true,polygonOffsetFactor:-1}));d.visible=false;d.receiveShadow=true;g.add(d);let list=[],key='';
 return{paint(){list=ops($(q));print(list,c,DPR,0,0,W,h);t.needsUpdate=true;key=''},
 // Potongan panel yang kelihatan digambar ulang setajam layar
 detail(){const want=SIM.C.s*full*1.3;if(want<=DPR*1.05){if(d.visible){d.visible=false;key='';return true}return false}const r=seen(g,u?h:0,h);if(!r){d.visible=false;return true}const[x0,y0,w,hh]=r,k=Math.min(want,big/w,big/hh),n=[x0,y0,w,hh,k.toFixed(2)].join();if(n===key)return false;key=n;if(k<=DPR){d.visible=false;return true}
  dc.width=Math.ceil(w*k);dc.height=Math.ceil(hh*k);print(list,dc,k,x0,y0,w,hh);dt.dispose();dt.needsUpdate=true;d.scale.set(w,hh,1);d.position.set(x0+w/2-700,(u?h:0)-y0-hh/2,.12);d.visible=true;return true}}});
const full=Math.min(devicePixelRatio||1,3),big=Math.min(R.capabilities.maxTextureSize,innerWidth<900?3072:4096);
function seen(g,top,h){camera();S.updateMatrixWorld();const inv=g.matrixWorld.clone().invert(),pi=new T.Matrix4().multiplyMatrices(inv,cam.matrixWorld).multiply(cam.projectionMatrixInverse);let a=1e9,b=1e9,c=-1e9,d=-1e9,n=0;
 for(let i=0;i<=8;i++)for(let j=0;j<=8;j++){const p=new T.Vector3(i/4-1,j/4-1,-1).applyMatrix4(pi),q=new T.Vector3(i/4-1,j/4-1,1).applyMatrix4(pi),t=p.z/(p.z-q.z);if(!(t>=0&&t<=1)){return[0,0,W,h]}const x=p.x+(q.x-p.x)*t+700,y=top-(p.y+(q.y-p.y)*t);a=Math.min(a,x);c=Math.max(c,x);b=Math.min(b,y);d=Math.max(d,y);n++}
 a=Math.max(0,Math.floor(a/20)*20-20);b=Math.max(0,Math.floor(b/20)*20-20);c=Math.min(W,Math.ceil(c/20)*20+20);d=Math.min(h,Math.ceil(d/20)*20+20);return c-a>20&&d-b>20?[a,b,c-a,d-b]:null}

/* ---------- tombol ---------- */
const picks=[],geo={},rrect=(w,h,r)=>{const s=new T.Shape,a=w/2,b=h/2;s.moveTo(-a+r,-b);s.lineTo(a-r,-b);s.quadraticCurveTo(a,-b,a,-b+r);s.lineTo(a,b-r);s.quadraticCurveTo(a,b,a-r,b);s.lineTo(-a+r,b);s.quadraticCurveTo(-a,b,-a,b-r);s.lineTo(-a,-b+r);s.quadraticCurveTo(-a,-b,-a+r,-b);return s};
const box=(w,h,d,r=4,b=2.2)=>geo[[w,h,d,r,b]]??=new T.ExtrudeGeometry(rrect(w-b*2,h-b*2,r),{depth:d-b,bevelEnabled:true,bevelSize:b,bevelThickness:b,bevelSegments:3,curveSegments:5});
const KM={off:mat('#5b6069',.46,.05),g:mat('#12a85a',.4,0,{emissive:'#0fce66',emissiveIntensity:.42}),r:mat('#e6300f',.4,0,{emissive:'#ff3512',emissiveIntensity:.4})},well=mat('#0d0e0f',.9),LT={};
function label(t,k){return LT[t+k]??=(()=>{const c=canvas(768,512),x=c.getContext('2d');x.scale(4,4);if(t){x.font='700 70px Barlow,Arial';x.textAlign='center';x.textBaseline='middle';x.fillStyle=k==='off'?'#c3c6ca':k==='g'?'#eafff2':'#fff0dd';x.fillText(t,96,68)}else{x.fillStyle=k==='off'?'#9a9ea4':'#f1fff6';x.beginPath();x.roundRect(78,46,36,36,7);x.fill()}return new T.MeshBasicMaterial({map:tex(c),transparent:true,depthWrite:false,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-2})})()}
const add=(g,m,ge,x,y,z,sh=true)=>{const o=new T.Mesh(ge,m);o.position.set(x,y,z);o.castShadow=sh;o.receiveShadow=true;g.add(o);return o};
const keys=[],DPT=13;
for(const el of $$('.key')){const p=loc(el),t=el.textContent.trim();add(p.g,well,box(p.w+7,p.h+7,2.4,5,.6),p.X,p.Y,-.6,false);const o=add(p.g,KM.off,box(p.w,p.h,DPT,5),p.X,p.Y,0),l=new T.Mesh(geo.lab??=new T.PlaneGeometry(1,1),label(t,'off'));l.scale.set(p.h*1.4,p.h*.94,1);l.position.z=DPT+2.4;o.add(l);o.userData.el=el;picks.push(o);keys.push({el,o,l,t,k:'off',c:el.classList.contains('r')?'r':'g',z:0})}

/* ---------- knob ---------- */
const flute=(r,h,n,d)=>{const g=new T.CylinderGeometry(r*.93,r,h,96,1),a=g.attributes.position;for(let i=0;i<a.count;i++){const x=a.getX(i),z=a.getZ(i),q=Math.hypot(x,z);if(q>1){const k=1-d*(.5+.5*Math.cos(Math.atan2(z,x)*n));a.setX(i,x*k);a.setZ(i,z*k)}}g.computeVertexNormals();g.rotateX(Math.PI/2);return g};
const cyl=(a,b,h,n=56)=>new T.CylinderGeometry(a,b,h,n).rotateX(Math.PI/2),kb=mat('#1d1e20',.45,.1),kw=mat('#ffffff',.5,0,{emissive:'#fff',emissiveIntensity:.35}),knobs=[];
for(const el of $$('.hw')){const p=loc(el),r=p.w/2,g=new T.Group;g.position.set(p.X,p.Y,0);g.scale.z=.78;p.g.add(g);add(g,kb,cyl(r,r+1.5,6),0,0,3);add(g,kb,flute(r*.86,24,18,.07),0,0,17);const cp=mat(el.style.getPropertyValue('--c'),.42,.05);add(g,cp,cyl(r*.6,r*.66,5),0,0,31);add(g,kw,new T.BoxGeometry(3.2,r*.62,1.4),0,r*.52,33.6,false);g.traverse(o=>{if(o.isMesh){o.userData.el=el;picks.push(o)}});knobs.push({el,g,b:el.querySelector('b'),v:null})}

// cincin titik nilai di sekeliling knob
const NT=11,ring=knobs.map(k=>{const p=loc(k.el),m=new T.InstancedMesh(new T.BoxGeometry(3.4,3.4,1.6),new T.MeshBasicMaterial({toneMapped:false}),NT);for(let i=0;i<NT;i++){const a=(-135+27*i)*Math.PI/180,r=p.w/2+7;m.setMatrixAt(i,new T.Matrix4().makeRotationZ(-a).setPosition(p.X+Math.sin(a)*r,p.Y+Math.cos(a)*r,.6));m.setColorAt(i,new T.Color('#14161a'))}p.g.add(m);return m}),RON=new T.Color('#ff8a50'),ROFF=new T.Color('#15171b');
{const p=loc($('#bez')),s=rrect(p.w+30,p.h+30,16);s.holes.push(rrect(p.w-2,p.h-2,6));const m=new T.Mesh(new T.ExtrudeGeometry(s,{depth:3,bevelEnabled:true,bevelSize:3,bevelThickness:3,bevelSegments:4}),mat('#8b9099',.3,.85));m.position.set(p.X,p.Y,-1);m.castShadow=m.receiveShadow=true;up.add(m)}

/* ---------- fader ---------- */
const fp=new T.Shape;fp.moveTo(-43,9);fp.lineTo(-43,27);fp.quadraticCurveTo(-41,35,-34,34);fp.quadraticCurveTo(-18,20,-2,25);fp.lineTo(0,23);fp.lineTo(2,25);fp.quadraticCurveTo(18,20,34,34);fp.quadraticCurveTo(41,35,43,27);fp.lineTo(43,9);
const fg=new T.ExtrudeGeometry(fp,{depth:43,bevelEnabled:true,bevelSize:1.6,bevelThickness:3,bevelSegments:3,curveSegments:16});fg.applyMatrix4(new T.Matrix4().set(0,0,1,-21.5,1,0,0,0,0,1,0,0,0,0,0,1));
const fm=mat('#c4c7cc',.26,.92,{envMapIntensity:1.25}),stem=mat('#0a0a0a',.6,.3),fads=$$('.fad').map(el=>{const p=loc(el),g=new T.Group;g.position.x=p.X;low.add(g);add(g,fm,fg,0,0,0);add(g,stem,new T.BoxGeometry(5,30,12),0,0,5);add(g,el.classList.contains('red')?mat('#e0142e',.5,0,{emissive:'#a00016'}):mat('#111',.6),new T.BoxGeometry(47,2.6,1.6),0,0,25.2,false);g.traverse(o=>{if(o.isMesh){o.userData.el=el;picks.push(o)}});return{el,g,v:null}});

/* ---------- LED, layar nama, bar warna ---------- */
const ledE=$$('.led'),ledM=new T.InstancedMesh(box(24,9,3,1.5,.8),new T.MeshBasicMaterial({toneMapped:false}),ledE.length),OFF=new T.Color('#62666c'),lc=ledE.map(e=>new T.Color(e.style.getPropertyValue('--c')));
ledE.forEach((e,i)=>{const p=loc(e);ledM.setMatrixAt(i,new T.Matrix4().makeTranslation(p.X,p.Y,0));ledM.setColorAt(i,OFF)});low.add(ledM);
const labs=$$('.lab').map(el=>{const p=loc(el),c=canvas(610,760),t=tex(c);add(low,well,box(p.w+6,p.h+6,5,4,1),p.X,p.Y,0,false);const o=add(low,new T.MeshBasicMaterial({map:t,toneMapped:false}),new T.PlaneGeometry(p.w,p.h),p.X,p.Y,5.8,false);o.userData.el=el;picks.push(o);
 const b=el.parentElement.querySelector('.bar'),q=loc(b),bm=new T.MeshBasicMaterial({toneMapped:false});add(low,bm,box(q.w,q.h,6,3,1.2),q.X,q.Y,0,false);return{el,c,t,b,bm,s:'',sel:0}});
function drawLab(L){const[a,b,d,e]=L.el.children,fs=parseFloat(L.el.style.getPropertyValue('--fs'))||19,sel=L.el.classList.contains('sel'),s=[a.hidden,b.textContent,d.textContent,e.textContent,fs,sel,U.nameb].join('|'),col=L.b.style.getPropertyValue('--c')||'#333';let ch=false;if(L.col!==col){L.col=col;L.bm.color.set(col);ch=true}if(L.s===s)return ch;L.s=s;
 const x=L.c.getContext('2d');x.setTransform(10,0,0,10,0,0);const g=x.createLinearGradient(0,0,20,76);g.addColorStop(0,'#e4f0ff');g.addColorStop(1,'#a9c6ee');x.globalAlpha=1;x.fillStyle='#0c1420';x.fillRect(0,0,61,76);x.globalAlpha=U.nameb;x.fillStyle=g;x.fillRect(0,0,61,76);x.globalAlpha=1;x.fillStyle='#2b3c5e';x.textBaseline='middle';
 if(!a.hidden){x.font="600 11px 'Barlow Condensed',Arial";x.textAlign='left';x.fillText('COMP',4,14);x.strokeStyle='#6f85ab';x.strokeRect(30.5,11,26,6)}x.font=`700 ${fs}px 'Barlow Condensed',Arial`;x.textAlign='center';x.fillText(b.textContent,30.5,38,59);x.font="600 13px 'Barlow Condensed',Arial";x.textAlign='left';x.fillText(d.textContent,4,65);x.textAlign='right';x.fillText(e.textContent,57,65);if(sel){x.strokeStyle='#12c765';x.lineWidth=4;x.strokeRect(1,1,59,74)}L.t.needsUpdate=true;return true}
const abE=$('[data-b=ab]'),abP=loc(abE),abC=canvas(828,66),abT=tex(abC),abO=add(up,new T.MeshBasicMaterial({map:abT,transparent:true,toneMapped:false}),new T.PlaneGeometry(276,22),abP.X,abP.Y,1.5,false);abO.userData.el=abE;picks.push(abO);let abS='';

/* ---------- penanda petunjuk dan fokus ---------- */
const mk=c=>{const m=new T.LineSegments(new T.EdgesGeometry(new T.BoxGeometry(1,1,1)),new T.LineBasicMaterial({color:c,toneMapped:false,depthTest:false}));const f=new T.Mesh(new T.BoxGeometry(1,1,1),new T.MeshBasicMaterial({color:c,transparent:true,opacity:.35,depthTest:false,toneMapped:false}));m.add(f);m.visible=false;m.renderOrder=9;f.renderOrder=9;S.add(m);return m},hint=mk('#ffb300'),foc=mk('#ffe2ad');foc.children[0].visible=false;
function mark(m,el){const on=el&&!el.closest('#bez')&&el.closest('#desk');m.visible=!!on;if(on){const p=loc(el);p.g.add(m);m.position.set(p.X,p.Y,18);m.scale.set(p.w+12,p.h+12,38)}}

/* ---------- gambar ---------- */
let dirty=true,moving=0,shadow=true;const kick=()=>{dirty=true;moving=performance.now()+500};
function camera(){const w=sc.clientWidth,h=sc.clientHeight,C=SIM.C,D=4200,ax=2*(C.x+700*C.s)/w-1,ay=1-2*(C.y+930*C.s)/h;
 cam.matrixWorldInverse.makeTranslation(0,0,-D).multiply(new T.Matrix4().makeRotationX(-C.rx*Math.PI/180)).multiply(new T.Matrix4().makeRotationZ(-C.rz*Math.PI/180));cam.matrixWorld.copy(cam.matrixWorldInverse).invert();
 const n=1200,f=14000;cam.projectionMatrix.set(2*D*C.s/w,0,-ax,0,0,2*D*C.s/h,-ay,0,0,0,-(f+n)/(f-n),-2*f*n/(f-n),0,0,-1,0);cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert()}
// Waktu bergerak, resolusi boleh turun kalau perangkat keteteran. Begitu diam, selalu digambar penuh.
let fast=full,cur=0,still=0,gap=0,rest=false,last=0,run=0,slow=0,nf=0;
function pace(now){const d=now-last;if(run&&d<1500){gap=d;slow+=d;if(++nf>=10){if(slow/nf>34&&fast>1)fast=Math.max(1,fast*.75);slow=nf=0}}else if(!run)gap=300;last=now;run=1}
let sw=0,sh=0;function size(q){const w=sc.clientWidth,h=sc.clientHeight;if(w&&h&&(w!==sw||h!==sh||q!==cur)){sw=w;sh=h;cur=q;R.setPixelRatio(q);R.setSize(w,h,false);dirty=true}}
function frame(now){requestAnimationFrame(frame);const mv=now<still;size(mv?fast:full);if(!mv&&!rest){rest=true;for(const f of faces)if(f.detail())dirty=true}if(!mv)run=gap=0;
 if(now<moving){for(const k of keys){const s=k.el.classList.contains('on')?k.c:'off',z=s==='off'?0:-3.5;if(s!==k.k){k.k=s;k.o.material=KM[s];k.l.material=label(k.t,s)}if(k.z!==z){k.z=z;k.o.position.z=z;dirty=shadow=true}}
  for(const k of knobs){const v=parseFloat(k.b.style.getPropertyValue('--r'))||0;if(v!==k.v){k.v=v;k.g.rotation.z=-v*Math.PI/180;const q=ring[knobs.indexOf(k)];for(let i=0;i<NT;i++)q.setColorAt(i,-135+27*i<=v+1?RON:ROFF);q.instanceColor.needsUpdate=true;dirty=true}}
  for(const f of fads){const v=f.el.offsetTop;if(v!==f.v){f.v=v;f.g.position.y=loc(f.el).Y;dirty=shadow=true}}
  for(const L of labs)if(drawLab(L))dirty=true;
  if(abE.textContent!==abS){abS=abE.textContent;const x=abC.getContext('2d');x.clearRect(0,0,828,66);x.font="600 40px 'Barlow Condensed',Arial";x.fillStyle='#d8d9db';x.textAlign='center';x.textBaseline='middle';x.fillText(abS,414,34);abT.needsUpdate=true;dirty=true}}
 let c=false;for(let i=0;i<ledE.length;i++){const o=!!ledE[i]._o;if(o!==!!ledE[i]._g){ledE[i]._g=o;ledM.setColorAt(i,o?lc[i]:OFF);c=true}}if(c){ledM.instanceColor.needsUpdate=true;dirty=true}
 const he=$('#desk .hint');if(he||hint.visible){mark(hint,he);if(he)hint.children[0].material.opacity=.22+.22*Math.sin(now/110);dirty=true}
 const a=document.activeElement,fe=a?.closest?.('#desk')&&a.matches(':focus-visible')?a:null;if(fe!==foc.el){foc.el=fe;dirty=true}mark(foc,fe);
 if(!dirty)return;dirty=false;if(shadow){R.shadowMap.needsUpdate=true;shadow=false}camera();R.render(S,cam);if(mv)pace(now)}

/* ---------- klik di kanvas diteruskan ke kontrol aslinya ---------- */
const ray=new T.Raycaster;function pick(e){camera();const b=cv.getBoundingClientRect(),x=(e.clientX-b.left)/b.width*2-1,y=1-(e.clientY-b.top)/b.height*2,o=new T.Vector3(x,y,-1).applyMatrix4(cam.projectionMatrixInverse).applyMatrix4(cam.matrixWorld),d=new T.Vector3(x,y,1).applyMatrix4(cam.projectionMatrixInverse).applyMatrix4(cam.matrixWorld).sub(o).normalize();ray.set(o,d);S.updateMatrixWorld();return ray.intersectObjects(picks,false)[0]?.object.userData.el||null}
const opt=e=>({bubbles:true,cancelable:true,clientX:e.clientX,clientY:e.clientY,button:e.button,buttons:e.buttons,shiftKey:e.shiftKey,ctrlKey:e.ctrlKey});
cv.addEventListener('pointerdown',e=>{if(e.button||SIM.busy())return;const el=pick(e);if(el&&el.matches('[data-p],[data-f]')){e.stopPropagation();el.dispatchEvent(new PointerEvent('pointerdown',{...opt(e),pointerId:e.pointerId,pointerType:e.pointerType,isPrimary:e.isPrimary}))}});
cv.addEventListener('click',e=>pick(e)?.click());
cv.addEventListener('dblclick',e=>{const el=pick(e);if(el?.matches('[data-p],[data-f]'))el.dispatchEvent(new MouseEvent('dblclick',opt(e)))});
cv.addEventListener('wheel',e=>{const a=document.activeElement;if(a?.matches('.hw,.fad')&&pick(e)===a){e.preventDefault();e.stopPropagation();a.dispatchEvent(new WheelEvent('wheel',{...opt(e),deltaY:e.deltaY}))}},{passive:false});
cv.addEventListener('pointermove',e=>{if(e.buttons||e.pointerType==='touch')return;const el=pick(e);cv.style.cursor=el?el.matches('[data-p],[data-f]')?'ns-resize':'pointer':''});
cv.addEventListener('webglcontextlost',()=>{cv.remove();sc.classList.remove('gl')});
addEventListener('mixer',kick);SIM.oncam=()=>{dirty=true;still=performance.now()+160+gap*2;rest=false};
const paint=()=>{faces.forEach(f=>f.paint());rest=false;for(const L of labs)L.s='';for(const k in LT){LT[k].map.dispose();LT[k].dispose();delete LT[k]}for(const k of keys)k.l.material=label(k.t,k.k);abS='';shadow=true;kick()};
paint();Promise.all([...['600 20px Barlow','700 20px Barlow',"500 20px 'Barlow Condensed'","600 20px 'Barlow Condensed'","700 20px 'Barlow Condensed'"].map(f=>document.fonts.load(f))]).then(()=>document.fonts.ready).then(paint);requestAnimationFrame(frame);
SIM.gl={pick,R,S,kick,picks,cam}}catch(e){console.warn('WebGL nggak jalan, pakai tampilan CSS',e);document.querySelector('#gl')?.remove();document.querySelector('#scroller').classList.remove('gl')}})();
