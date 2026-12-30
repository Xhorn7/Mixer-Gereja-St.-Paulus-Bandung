// Data konsol, scene, dan definisi parameter
const INF=-Infinity;
// Posisi skala fader (0 = atas, 1 = bawah) diukur dari foto
const TAPER=[[10,0],[5,.12],[0,.238],[-5,.357],[-10,.475],[-20,.594],[-30,.714],[-40,.834],[-50,.89],[-60,.948],[-138,1]];
function db2n(d){if(!(d>-138))return 0;for(let i=1;i<TAPER.length;i++){const[a,p]=TAPER[i-1],[b,q]=TAPER[i];if(d>=b)return 1-(p+(a-d)/(a-b)*(q-p))}return 0}
function n2db(n){const y=1-n;if(y>=.995)return INF;for(let i=1;i<TAPER.length;i++){const[a,p]=TAPER[i-1],[b,q]=TAPER[i];if(y<=q)return Math.round((a-(y-p)/(q-p)*(a-b))*20)/20}return INF}
const lin=d=>d>-138?10**(d/20):0;
const fdb=d=>d>-138?d.toFixed(2):'-∞';
const MIXN=['STAGE','MONITOR',...Array.from({length:14},(_,i)=>(i<7?'MX ':'MX')+(i+3))];
const CH=[ // nama, warna, level, on (dari foto)
['PROLOG','#19c3e0',-.75,1],['LEKTOR','#19c3e0',.3,1],['ALTAR','#19c3e0',.35,1],['PASTOR','#19c3e0',1,1],
['KA BLK','#ff9b45',-1.45,1],['KI BLK','#ff9b45',0,1],['KA DPN','#ff9b45',.5,1],['KI DPN','#ff9b45',0,1],
['WRL I','#0d4fe0',0,1],['WRL II','#0d4fe0',.05,1],['WRL III','#0d4fe0',.1,1],['WRL IIII','#0d4fe0',-1,1],
['COMPUTER','#f01ae0',INF,0],['ad LEFT','#7a4fd0',0,1],['ad RIGHT','#7a4fd0',-1,1],['TalkBack','#0fd850',2.5,0]];
function ent(name,c,lvl,on){return{name,c,lvl,on:!!on,st:true,mono:false,gain:20,dg:0,v48:false,pan:0,dly:0,hpf:80,hpfOn:false,eqOn:true,
 eq:[{q:1,f:125,g:0},{q:1,f:1000,g:0},{q:1,f:4000,g:0},{q:1,f:10000,g:0}],
 d1:{on:false,th:-50,ra:2,at:0,re:200,out:0,kn:0},d2:{on:false,th:-10,ra:2.5,at:30,re:229,out:0,kn:2},
 ins:false,geq:null,dout:false,safe:false,comp:true,sends:Array.from({length:24},(_,i)=>({l:INF,on:false,pre:i<12})),dca:[],mute:[]}}
function photo(){const e={};
 CH.forEach((c,i)=>{const x=e['ch'+(i+1)]=ent(...c);if(i<12){x.hpfOn=true;x.hpf=i>3&&i<8?100:120}if(i==12||i>12){x.gain=0;x.comp=i==13||i==14}});
 e.ch14.pan=-63;e.ch15.pan=63;
 Object.assign(e.ch2,{gain:7,v48:true,hpf:170,ins:true,geq:Array(31).fill(0),
  eq:[{q:8,f:90,g:-18},{q:3.5,f:265,g:3},{q:2.8,f:1320,g:2},{q:4,f:8000,g:1}],
  d1:{on:false,th:-44,ra:1.5,at:0,re:64,out:1.2,kn:0},d2:{on:true,th:-37,ra:4,at:5,re:229,out:2.5,kn:2}});
 e.ch2.sends[0].l=4;e.ch2.sends[6]={l:-35,on:true,pre:true};
 for(let i=17;i<33;i++)e['ch'+i]=ent('ch'+i,'#8d8f94',INF,1);
 for(let i=1;i<9;i++)e['si'+i]=ent('ST IN'+i,'#8d8f94',INF,1);
 for(let i=1;i<17;i++)e['dca'+i]=ent('DCA '+i,'#e5c21a',0,1);
 MIXN.forEach((n,i)=>{const x=e['mix'+(i+1)]=ent(n,'#ff7a1a',0,1);x.st=false;x.gain=0});
 for(let i=1;i<9;i++){const x=e['mtx'+i]=ent('MT '+i,'#b06be0',0,1);x.st=false;x.gain=0}
 e.st=ent('ST L','#f0123c',0,1);e.mono=ent('','#a08d86',INF,0);e.st.gain=e.mono.gain=0;e.st.st=e.mono.st=false;
 return{e,mg:Array(8).fill(false)}}
const clone=o=>JSON.parse(JSON.stringify(o,(k,v)=>v===INF?'-inf':v),(k,v)=>v==='-inf'?INF:v);
const pack=o=>JSON.stringify(o,(k,v)=>v===INF?'-inf':v),unpack=s=>JSON.parse(s,(k,v)=>v==='-inf'?INF:v);
const KEY='ql1-gereja-v1';
let D=photo(); // isi scene
const U={sel:'ch2',bank:0,mtx:false,ab:'A',sof:0,cue:[],cueLast:true,mixTab:'mix',dcaTab:'dca',band:1,pop:null,act:'fader',lamp:.8,panel:.8,nameb:1,phones:6,osc:false,oscL:-20,oscT:'pink',noise:0,scene:1,edit:false,listen:'pa',sit:'bacaan',meterDim:false};
let SC={1:{name:'Misa Mingguan 26',d:photo(),lock:true}};
try{const s=unpack(localStorage.getItem(KEY)||'null');if(s){D=s.D;SC={...s.SC,1:SC[1]};U.scene=s.scene;U.edit=s.edit}}catch(e){}
let saveT;function save(){clearTimeout(saveT);saveT=setTimeout(()=>{try{localStorage.setItem(KEY,pack({D:X.stash||D,SC,scene:U.scene,edit:U.edit}))}catch(e){}},400)}
// X: keadaan latihan. stash menyimpan mixer asli supaya latihan nggak menimpanya
const X={stash:null,noise:{},fb:null,swing:0,lock:false};const R={rev:.28,pos:.35,ac:0,rain:0,rear:false,del:0};const hist=[];function mark(){const s=pack(D);if(hist.at(-1)!==s){hist.push(s);if(hist.length>40)hist.shift()}}
const E=()=>D.e[U.sel],isIn=id=>/^(ch|si)/.test(id);
const inputs=Object.keys(D.e).filter(isIn);
// Level akhir setelah DCA, mute group, dan tombol ON
function live(id){const x=D.e[id];if(!x.on||x.mute.some(m=>D.mg[m-1]))return false;return !x.dca.some(d=>!D.e['dca'+d].on)}
function eff(id){const x=D.e[id];let l=x.lvl;for(const d of x.dca)l+=D.e['dca'+d].lvl;return l}
const cued=id=>U.cue.includes(id)||(D.e[id]?.dca||[]).some(d=>U.cue.includes('dca'+d));

const rng=(o,k,min,max,step,f,def,log)=>({get:()=>o[k],set:v=>o[k]=v,min,max,step,log,f,def});
const sg=v=>(v>0?'+':'')+v.toFixed(1),ms=v=>v>=1000?(v/1000).toFixed(2)+'s':Math.round(v)+'m';
const taper=(o,k)=>({get:()=>o[k],set:v=>o[k]=v,taper:1,f:fdb,def:0});
const hz=v=>v>=1000?(v/1000).toFixed(2)+'k':v>=100?Math.round(v)+'':v.toFixed(1);
function param(id){const x=E(),[a,b,c]=id.split('.');switch(a){
 case'gain':return rng(x,'gain',-6,66,1,v=>(v>0?'+':'')+v,20);
 case'dg':return rng(x,'dg',-96,24,.5,v=>v.toFixed(1),0);
 case'pan':return rng(x,'pan',-63,63,1,v=>v?(v<0?'L':'R')+Math.abs(v):'C',0);
 case'dly':return rng(x,'dly',0,200,.1,v=>v.toFixed(2)+'ms',0);
 case'hpf':return rng(x,'hpf',20,600,1,v=>Math.round(v)+'',80,1);
 case'eq':{const i=b==='s'?U.band:+b,o=x.eq[i];return{q:rng(o,'q',.1,10,.1,v=>v.toFixed(1),1,1),f:rng(o,'f',20,20000,0,hz,[125,1000,4000,10000][i],1),g:rng(o,'g',-18,18,.5,sg,0)}[c]}
 case'd1':case'd2':{const o=x[a];return{th:rng(o,'th',a=='d1'?-72:-54,0,1,v=>v+'',-20),ra:rng(o,'ra',1,20,.1,v=>+v.toFixed(1)+':1',2,1),at:rng(o,'at',0,120,1,v=>v+'',10),re:rng(o,'re',5,4000,1,ms,200,1),out:rng(o,'out',0,18,.1,sg,0),kn:rng(o,'kn',0,5,1,v=>v?v+'':'HARD',2)}[b]}
 case'send':return taper(x.sends[b],'l');
 case'fader':return taper(x,'lvl');
 case'strip':return U.sof&&isIn(b)?taper(D.e[b].sends[U.sof-1],'l'):taper(D.e[b],'lvl');
 case'geq':return rng(x.geq||{},b,-15,15,.5,sg,0);
 case'lamp':case'panel':case'nameb':return rng(U,a,.15,1,.01,v=>Math.round(v*100)+'%',.8);
 case'phones':return rng(U,'phones',0,10,.1,v=>v.toFixed(1),6);
 case'oscL':return rng(U,'oscL',-60,0,1,v=>v+' dB',-20);
}}
function v2n(p,v=p.get()){if(p.taper)return db2n(v);return p.log?Math.log(v/p.min)/Math.log(p.max/p.min):(v-p.min)/(p.max-p.min)}
function n2v(p,n){n=Math.min(1,Math.max(0,n));if(p.taper)return n2db(n);let v=p.log?p.min*(p.max/p.min)**n:p.min+(p.max-p.min)*n;if(p.step)v=Math.round(v/p.step)*p.step;return Math.min(p.max,Math.max(p.min,+v.toPrecision(5)))}
// Respons EQ (rumus RBJ, sama dengan BiquadFilter browser)
function resp(x,f,fs=48000){let d=0;const w=2*Math.PI*f/fs,mag=(b,a)=>{const n=c=>{const r=c[0]+c[1]*Math.cos(w)+c[2]*Math.cos(2*w),i=c[1]*Math.sin(w)+c[2]*Math.sin(2*w);return r*r+i*i};return 10*Math.log10(n(b)/n(a)+1e-12)};
 if(x.hpfOn){const o=2*Math.PI*x.hpf/fs,al=Math.sin(o)*Math.SQRT1_2,c=Math.cos(o);d+=mag([(1+c)/2,-1-c,(1+c)/2],[1+al,-2*c,1-al])}
 if(x.eqOn)for(const b of x.eq)if(b.g){const o=2*Math.PI*b.f/fs,A=10**(b.g/40),al=Math.sin(o)/2/b.q,c=Math.cos(o);d+=mag([1+al*A,-2*c,1-al*A],[1+al/A,-2*c,1-al/A])}return d}
