// Mesin suara: tiap channel HA > delay > HPF > EQ > GEQ > gate > comp > ON > fader > pan
const A={ctx:null,ch:{},buf:{},lv:{},ready:false};
const SITS={bacaan:['Lektor membaca',[2]],prolog:['Prolog pembuka',[1]],pastor:['Pastor bicara',[4]],altar:['Mic altar',[3]],koor:['Koor + organ',[5,6,7,8,14,15]],solo:['Solis wireless + organ',[9,14,15]],umum:['Pengumuman wireless',[10,11,12]],komputer:['Musik komputer',[13]],semua:['Koor, organ, solis, pastor',[4,5,6,7,8,9,14,15]],talk:['Operator talkback',[16]],bocor:['Lektor + operator talkback',[2,16]],hening:['Hening',[]]};
const SAY={1:['selamat pagi bapak ibu dan saudara saudari. selamat datang di misa kudus hari ini.',165],2:['bacaan dari kitab nabi yesaya. bangsa yang berjalan di dalam kegelapan telah melihat terang yang besar.',195],3:['terpujilah allah selama lamanya.',118],4:['tuhan bersamamu. marilah kita berdoa. ya allah yang maha baik. dengarkanlah doa umat mu.',108],10:['ada beberapa pengumuman minggu ini. latihan koor hari kamis malam.',180],11:['mari kita berdiri dan bernyanyi bersama.',130],12:['terima kasih atas perhatian anda.',210],16:['tes satu dua tiga. cek mik lektor. oke.',122]};
const FM={a:[750,1250,2550],e:[480,1900,2550],i:[300,2250,2950],o:[480,880,2450],u:[330,780,2300],m:[250,1000,2200],n:[260,1600,2500],l:[350,1200,2600],r:[420,1300,1800],w:[310,700,2200],y:[280,2200,2900],h:[600,1400,2500]};
// Sintesis formant kecil: teks jadi suara robot
function speak(text,f0,sr=24000){const seg=[];for(const c of text){
  if(c===' ')seg.push([.05,null,0,0]);else if(c==='.')seg.push([.65,null,0,0]);
  else if('aeiou'.includes(c))seg.push([.115,FM[c],1,0]);else if(FM[c]&&c!=='h')seg.push([.065,FM[c],.5,0]);
  else if(c==='h')seg.push([.055,FM.h,.1,.25]);else if(c==='s')seg.push([.095,null,0,.5]);
  else if('bdgj'.includes(c))seg.push([.045,[220,1100,2300],.22,0],[.012,FM.e,.4,.3]);else seg.push([.055,null,0,0],[.018,FM.h,0,.7])}
 const N=Math.ceil(seg.reduce((s,x)=>s+x[0],0)*sr),o=new Float32Array(N),F=[500,1400,2500],z=[0,0,0,0,0,0],bw=[80,110,160],co=[[],[],[]];
 let p=0,ph=0,av=0,an=0,g=0,ln=0,t=0;
 for(const[d,f,v,n]of seg){const e=Math.min(N,p+Math.round(d*sr));for(;p<e;p++,t++){
  if(t%60===0){for(let i=0;i<3;i++){if(f)F[i]+=(f[i]-F[i])*.17;const r=Math.exp(-Math.PI*bw[i]/sr);co[i]=[1-2*r*Math.cos(2*Math.PI*F[i]/sr)+r*r,2*r*Math.cos(2*Math.PI*F[i]/sr),-r*r]}}
  av+=(v-av)*.004;an+=(n-an)*.006;const T=t/sr;
  ph+=f0*(1+.1*Math.sin(T*2.1)+.05*Math.sin(T*5.3)+.008*Math.sin(T*33))/sr;let im=0;if(ph>=1){ph-=1;im=1}
  g=g*.93+im*3;const w=Math.random()*2-1;let x=g*av+w*an*(f?.6:0)+w*.03*av;
  for(let i=0;i<3;i++){const y=co[i][0]*x+co[i][1]*z[i*2]+co[i][2]*z[i*2+1];z[i*2+1]=z[i*2];z[i*2]=y;x=y+(i?0:x*.02)}
  o[p]=x*3+(f?0:(w-ln)*an*.12);ln=w}}
 return norm(o)}
function norm(o){let s=0,c=0;for(const v of o)if(Math.abs(v)>1e-3){s+=v*v;c++}const k=.1/Math.sqrt(s/(c||1));for(let i=0;i<o.length;i++)o[i]=Math.max(-.9,Math.min(.9,o[i]*k));return o}
// "Malam Kudus" (domain publik), satuan 0,3 detik
const G=67,MEL=[[G,3],[69,1],[G,2],[64,6],[G,3],[69,1],[G,2],[64,6],[74,4],[74,2],[71,6],[72,4],[72,2],[G,6],[69,4],[69,2],[72,3],[71,1],[69,2],[G,3],[69,1],[G,2],[64,6],[69,4],[69,2],[72,3],[71,1],[69,2],[G,3],[69,1],[G,2],[64,6],[74,4],[74,2],[77,3],[74,1],[71,2],[72,6],[76,6],[72,2],[G,2],[64,2],[G,3],[65,1],[62,2],[60,12]];
const CHD='CCCCGGCCFFCCFFCCGGCCCGCC',CT={C:[0,4,7],G:[7,11,2,5],F:[5,9,0]},BASS={C:48,G:43,F:41},UN=.3;
function parts(){let t=0;return MEL.map(([m,d])=>{const c=CHD[Math.floor(t/6)%24],below=(n)=>{do n--;while(!CT[c].includes(n%12));return n},a=below(m),te=below(a),r=[t*UN,d*UN,[m,a,te,BASS[c]]];t+=d;return r})}
const DUR=144*UN,hzm=m=>440*2**((m-69)/12);
async function song(kind,v){const c=new OfflineAudioContext(1,24000*DUR,24000),out=c.createGain();out.connect(c.destination);let bus=out;
 if(kind==='voice'){bus=c.createGain();[[700,6,1],[1100,8,.6],[2700,9,.3]].forEach(([f,q,g])=>{const b=c.createBiquadFilter(),k=c.createGain();b.type='bandpass';b.frequency.value=f*(v>1?.88:1);b.Q.value=q;k.gain.value=g;bus.connect(b).connect(k).connect(out)});const k=c.createGain();k.gain.value=.12;bus.connect(k).connect(out)}
 const vib=c.createOscillator(),vg=c.createGain();vib.frequency.value=5.1;vg.gain.value=kind==='voice'?14:0;vib.connect(vg);vib.start();
 const org=c.createPeriodicWave(new Float32Array(9),Float32Array.from([0,1,.6,.25,.4,0,.12,0,.18]));
 for(const[t,d,n]of parts()){const list=kind==='voice'?[n[v]]:kind==='organ'?[n[0],n[1],n[2],n[3],n[3]-12]:n;
  list.forEach((m,j)=>{if(kind==='piano'){for(let s=j*.12;s<d;s+=.6){const o=c.createOscillator(),g=c.createGain();o.type='triangle';o.frequency.value=hzm(m);g.gain.setValueAtTime(0,t+s);g.gain.linearRampToValueAtTime(.3,t+s+.006);g.gain.exponentialRampToValueAtTime(.001,t+s+1);o.connect(g).connect(bus);o.start(t+s);o.stop(t+s+1)}return}
   (kind==='voice'?[-9,0,8]:[0]).forEach(det=>{const o=c.createOscillator(),g=c.createGain();if(kind==='organ')o.setPeriodicWave(org);else o.type='sawtooth';o.frequency.value=hzm(m);o.detune.value=det+(v||0);vg.connect(o.detune);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.2,t+.07);g.gain.setValueAtTime(.2,t+d-.05);g.gain.linearRampToValueAtTime(0,t+d);o.connect(g).connect(bus);o.start(t);o.stop(t+d)})})}
 return norm((await c.startRendering()).getChannelData(0))}
function toBuf(a){const b=A.ctx.createBuffer(1,a.length,24000);b.copyToChannel(a,0);return b}
const GF=Array.from({length:31},(_,i)=>1000*2**((i-17)/3));
function chain(id){if(A.ch[id])return A.ch[id];const c=A.ctx,g=()=>c.createGain(),bq=t=>{const b=c.createBiquadFilter();b.type=t;return b},an=()=>{const a=c.createAnalyser();a.fftSize=1024;return a};
 const n=A.ch[id]={in:g(),ha:g(),dg:g(),dly:c.createDelay(.3),hpf:bq('highpass'),eq:[0,1,2,3].map(()=>bq('peaking')),geq:[],gin:g(),gout:g(),gate:g(),comp:g(),on:g(),fad:g(),pan:c.createStereoPanner(),st:g(),mono:g(),cue:g(),a1:an(),a2:an(),a3:an(),snd:{},g1:0,g2:0};
 n.hpf.Q.value=-3.01;n.in.connect(n.ha).connect(n.dg).connect(n.dly).connect(n.hpf);n.dg.connect(n.a1);let p=n.hpf;for(const b of n.eq){p.connect(b);p=b}
 p.connect(n.gin);if(D.e[id].geq){p=n.gin;n.geq=GF.map(f=>{const b=bq('peaking');b.frequency.value=Math.min(f,20000);b.Q.value=4.3;p.connect(b);p=b;return b});p.connect(n.gout)}else n.gin.connect(n.gout);
 n.gout.connect(n.a2);n.gout.connect(n.gate).connect(n.comp).connect(n.on).connect(n.fad).connect(n.pan);n.pan.connect(n.a3);
 n.cue.gain.value=0;(isIn(id)?n.comp:n.pan).connect(n.cue).connect(A.cue);
 if(id==='st'||id==='mono')n.pan.connect(A.pa);else{n.st.gain.value=n.mono.gain.value=0;n.pan.connect(n.st).connect(chain('st').in);n.pan.connect(n.mono).connect(chain('mono').in)}
 return n}
function setA(p,v){p.setTargetAtTime(v,A.ctx.currentTime,.012)}
function sync(){if(!A.ctx||!A.pa)return;
 for(const id in A.ch){const n=A.ch[id],x=D.e[id];setA(n.ha.gain,id==='ch2'&&!x.v48?0:lin(x.gain-A.nom(id)));setA(n.dg.gain,lin(x.dg));setA(n.dly.delayTime,x.dly/1000);setA(n.hpf.frequency,x.hpfOn?x.hpf:5);
  n.eq.forEach((b,i)=>{const e=x.eq[i];setA(b.frequency,e.f);setA(b.Q,e.q);setA(b.gain,x.eqOn?e.g:0)});n.geq.forEach((b,i)=>setA(b.gain,x.ins&&x.geq?x.geq[i]:0));
  setA(n.on.gain,live(id)?1:0);setA(n.fad.gain,lin(eff(id)));setA(n.pan.pan,x.pan/63);setA(n.st.gain,x.st?1:0);setA(n.mono.gain,x.mono?.7:0);setA(n.cue.gain,cued(id)?1:0);
  if(!/^(st|mono|mtx)/.test(id))x.sends.forEach((s,i)=>{if(!isIn(id)&&i<16)return;let k=n.snd[i];if(!k){if(!s.on||s.l===INF)return;k=n.snd[i]={g:A.ctx.createGain(),pre:null};k.g.gain.value=0;k.g.connect(chain(i<16?'mix'+(i+1):'mtx'+(i-15)).in)}
   if(k.pre!==s.pre){if(k.pre!==null)(k.pre?n.on:n.fad).disconnect(k.g);(s.pre?n.on:n.fad).connect(k.g);k.pre=s.pre}setA(k.g.gain,s.on?lin(s.l):0)})}
 const on=SITS[U.sit][1];for(let i=1;i<17;i++)setA(A.src[i].gain,A.own[i]||on.includes(i)?1:0);
 noiseSync();roomSync();
 const hp=U.listen==='hp',q=U.cue.length>0;setA(A.paOut.gain,hp?0:2.2);setA(A.hpSt.gain,hp&&!q?2.2:0);setA(A.hpCue.gain,hp&&q?2.2:0);setA(A.phones.gain,hp?(U.phones/6)**2:1);
 setA(A.osc.gain,U.osc?lin(U.oscL):0);setA(A.oP.gain,U.oscT==='pink'?1:0);setA(A.oS.gain,U.oscT==='pink'?0:1)}
// Gain preamp dihitung relatif ke setelan foto supaya sumber contoh masuk sekitar -20 dBFS
A.nom=id=>id==='ch2'?7:/^ch(\d+)$/.test(id)&&+id.slice(2)<13?20:0;
A.own={};
async function start(say){if(A.ctx)return;const c=A.ctx=new(window.AudioContext||window.webkitAudioContext)();c.resume();
 say('Menyiapkan suara mimbar…');const wait=()=>new Promise(r=>setTimeout(r));await wait();const B={};
 for(const k in SAY){B[k]=speak(...SAY[k]);await wait()}
 say('Menyiapkan koor dan organ…');const[s,al,t,b,o,p]=await Promise.all([song('voice',0),song('voice',1),song('voice',2),song('voice',3),song('organ'),song('piano')]);
 Object.assign(B,{5:t,6:b,7:s,8:al,9:s,13:p,14:o,15:o});
 A.pa=c.createGain();A.cue=c.createGain();A.paOut=c.createGain();A.hpSt=c.createGain();A.hpCue=c.createGain();A.phones=c.createGain();A.ac=c.createAnalyser();A.ac.fftSize=1024;A.cue.connect(A.ac);
 // gema ruangan gereja, hanya di jalur speaker
 const ir=c.createBuffer(2,c.sampleRate*2.2,c.sampleRate);for(let k=0;k<2;k++){const d=ir.getChannelData(k);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.exp(-i/c.sampleRate*3.4)}
 const rv=c.createConvolver(),wet=c.createGain();rv.buffer=ir;A.wet=wet;A.front=c.createDelay(.3);A.dry=c.createGain();A.air=c.createBiquadFilter();A.air.type='lowpass';A.rear=c.createDelay(.3);A.rearG=c.createGain();A.pa.connect(A.front).connect(A.air).connect(A.dry).connect(A.paOut);A.pa.connect(A.rear).connect(A.rearG).connect(A.paOut);A.pa.connect(rv).connect(wet).connect(A.paOut);A.pa.connect(A.hpSt);A.cue.connect(A.hpCue);
 const lim=c.createDynamicsCompressor();lim.threshold.value=-4;lim.ratio.value=20;lim.attack.value=.002;for(const g of[A.paOut,A.hpSt,A.hpCue])g.connect(A.phones);A.phones.connect(lim).connect(c.destination);
 A.rec=c.createMediaStreamDestination();A.pa.connect(A.rec);
 const pk=c.createBuffer(1,c.sampleRate*3,c.sampleRate),d=pk.getChannelData(0);let q=[0,0,0];for(let i=0;i<d.length;i++){const w=Math.random()*2-1;q=[.99765*q[0]+w*.099,.963*q[1]+w*.2965,.57*q[2]+w*1.0527];d[i]=(q[0]+q[1]+q[2]+w*.1848)*.2}
 const loop=(b,at=0,off=0)=>{const n=c.createBufferSource();n.buffer=b;n.loop=true;n.start(at,off);return n},noise=loop(pk);
 A.osc=c.createGain();A.osc.gain.value=0;A.oP=c.createGain();A.oS=c.createGain();const sn=c.createOscillator();sn.frequency.value=1000;sn.start();noise.connect(A.oP).connect(A.osc);sn.connect(A.oS).connect(A.osc);
 const N={};for(const k of['hiss','amb','buzz','crack'])N[k]=loop(noiseBuf(c,k));A.nz={};
 chain('st');chain('mono');A.osc.connect(chain('st').in);A.src={};const t0=c.currentTime+.15;
 for(let i=1;i<17;i++){const n=chain('ch'+i),g=A.src[i]=c.createGain();g.gain.value=0;A.bs??={};A.demo??={};A.demo[i]=toBuf(B[i]);A.bs[i]=loop(A.demo[i],t0);A.bs[i].connect(g).connect(n.in);A.nz[i]={};for(const k in N){const h=c.createGain();h.gain.value=0;N[k].connect(h).connect(k==='hiss'?n.dg:n.in);A.nz[i][k]=h}}
 A.roomN={};for(const k of['amb','hiss']){const h=c.createGain();h.gain.value=0;N[k].connect(h).connect(A.paOut);A.roomN[k]=h}
 A.fbO=c.createOscillator();A.fbG=c.createGain();A.fbG.gain.value=0;A.fbO.connect(A.fbG);A.fbO.start();
 A.ready=true;sync();setInterval(tick,16)}
async function loadFile(f){const b=await A.ctx.decodeAudioData(await f.arrayBuffer()),n=chain(U.sel),i=+U.sel.replace(/\D/g,''),k=U.sel;
 if(/^ch/.test(k)&&i<17)return putBuf(i,b,true);
 const s=A.ctx.createBufferSource();s.buffer=b;s.loop=true;s.start(); A.x??={};A.x[k]?.stop();A.x[k]=s;s.connect(n.in);sync()}
// Empat jenis noise, masing-masing dinormalkan ke 0 dBFS RMS
function noiseBuf(c,k){const sr=c.sampleRate,b=c.createBuffer(1,sr*7,sr),d=b.getChannelData(0);let p=0,q=0,e=0,s=0;
 for(let i=0;i<d.length;i++){const w=Math.random()*2-1;
  if(k==='hiss'){d[i]=w-.45*p;p=w} // semut: desis preamp, berat di frekuensi tinggi
  else if(k==='amb'){q=.997*q+w*.055;const t=i/sr;d[i]=q*1.3+Math.sin(2*Math.PI*49*t)*.35+Math.sin(2*Math.PI*98*t)*.18*(1+.4*Math.sin(2*Math.PI*t*3/7))+w*.012} // AC dan kipas
  else if(k==='buzz'){let y=0;for(let h=1;h<14;h+=h<3?1:2)y+=Math.sin(2*Math.PI*50*h*i/sr)/h**.6;d[i]=y} // ground loop
  else{if(Math.random()<9/sr)e=.4+Math.random();if(Math.random()<.5/sr)s=1;e*=.9985;s*=.99994;d[i]=w*(e*e+s*.5*(Math.random()<.35?1:.1))}} // RF wireless
 let r=0;for(const v of d)r+=v*v;r=Math.sqrt(r/d.length);for(let i=0;i<d.length;i++)d[i]/=r;return b}
const NZ=[-28,-5,14];
function noiseSync(){for(let i=1;i<17;i++){const base=i<9?{hiss:-63,amb:-60}:i<13?{hiss:-60,amb:-66,crack:-66}:i==13?{buzz:-66,hiss:-72}:i<16?{hiss:-74}:{hiss:-64,amb:-60},o=X.noise['ch'+i]||{};
  for(const k in A.nz[i]){const v=o[k]!=null?o[k]+(U.noise?6:0)*Math.sign(U.noise):base[k]!=null?base[k]+NZ[U.noise+1]:-200;const own=A.own[i]&&o[k]==null;setA(A.nz[i][k].gain,own?0:lin(v))}}}
function roomSync(){const m=3+R.pos*25;setA(A.front.delayTime,m/343);setA(A.dry.gain,1.25/(1+R.pos*1.9));setA(A.air.frequency,18000-R.pos*11000);setA(A.wet.gain,R.rev);
 setA(A.rear.delayTime,Math.abs(22-m)/343+R.del/1000);setA(A.rearG.gain,R.rear?.9/(1+Math.abs(22-m)/6):0);setA(A.roomN.amb.gain,R.ac?lin(-44+NZ[U.noise+1]/3):0);setA(A.roomN.hiss.gain,R.rain?lin(-46):0)}
function putBuf(i,buf,own){A.bs[i].disconnect();try{A.bs[i].stop()}catch(e){}const s=A.ctx.createBufferSource();s.buffer=buf;s.loop=true;s.connect(A.src[i]);s.start();A.bs[i]=s;if(own)A.own[i]=buf;else delete A.own[i];sync()}
function restartOwn(){const t=A.ctx.currentTime+.1;for(const i in A.own){A.bs[i].disconnect();A.bs[i].stop();const s=A.bs[i]=A.ctx.createBufferSource();s.buffer=A.own[i];s.loop=true;s.connect(A.src[i]);s.start(t)}}
let fbL=-90,fbOn=null,swT=0;
function extras(dt){const f=X.fb;if(fbOn!==(f?.id||null)){A.fbG.disconnect();fbL=-90;fbOn=f?.id||null;if(f)A.fbG.connect(chain(f.id).in)}
 if(f){const x=D.e[f.id],loop=live(f.id)&&x.st&&live('st')?eff(f.id)+eff('st')+x.gain-20+x.dg+resp(x,f.f)+(f.m??3):-40;A.fbO.frequency.value=f.f;fbL=Math.max(-90,Math.min(-12,fbL+Math.max(-30,loop*2.5)*dt/200));A.fbL=fbL;setA(A.fbG.gain,fbL>-88?lin(fbL):0)}
 if(X.swing){swT+=dt/1000;setA(A.src[X.swing].gain,.12+1.5*Math.sin(swT*.8)**2)}}
const tmp=new Float32Array(1024);
function peak(a){a.getFloatTimeDomainData(tmp);let m=0;for(let i=0;i<1024;i++){const v=Math.abs(tmp[i]);if(v>m)m=v}return m>1e-6?20*Math.log10(m):-120}
let lastT=0;
function tick(){if(A.ctx.state!=='running')return;const t=performance.now(),dt=Math.min(100,t-lastT);lastT=t;extras(dt);const fall=dt*.03;
 for(const id in A.ch){const n=A.ch[id],x=D.e[id],L=A.lv[id]??={i:-120,k:-120,o:-120,g1:0,g2:0};L.i=Math.max(peak(n.a1),L.i-fall);L.o=Math.max(peak(n.a3),L.o-fall);L.k=peak(n.a2);
  const go=(d,want,key)=>{const ms=want<L[key]?(key==='g1'?d.re:d.at):(key==='g1'?d.at:d.re);L[key]+=(want-L[key])*(1-Math.exp(-dt/Math.max(1,ms)))};
  // Dynamics 1: expander, Dynamics 2: compressor dengan soft knee
  go(x.d1,x.d1.on&&L.k<x.d1.th?Math.max(-60,(L.k-x.d1.th)*(x.d1.ra-1)):0,'g1');
  const w=x.d2.kn*4,ov=L.k-x.d2.th,s=1/x.d2.ra-1;go(x.d2,!x.d2.on?0:w&&Math.abs(ov)<w/2?s*(ov+w/2)**2/2/w:ov>0?s*ov:0,'g2');
  setA(n.gate.gain,lin(L.g1+(x.d1.on?x.d1.out:0)));setA(n.comp.gain,lin(L.g2+(x.d2.on?x.d2.out:0)))}
 A.lv.cue=Math.max(U.cue.length?peak(A.ac):-120,(A.lv.cue??-120)-fall)}
