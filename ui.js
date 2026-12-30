{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
const at=(x,y,w,h)=>`left:${x}px;top:${y}px;`+(w!=null?`width:${w}px;`:'')+(h!=null?`height:${h}px;`:'');
const desk=$('#desk'),say=t=>$('#status').textContent=t;
const btn=(b,x,y,w,h,t='',c='')=>`<button data-b="${b}" class="${c}" style="${at(x,y,w,h)}">${t}</button>`;
const key=(b,x,y,w=38,h=28,c='g',t='<i></i>',n='')=>`<button data-b="${b}" aria-label="${n||b}" class="key ${c}" style="${at(x,y,w,h)}">${t}</button>`;
const hw=(p,cx,cy,c,r=27)=>`<div class="k hw" tabindex="0" role="slider" aria-label="${p}" data-p="${p}" style="${at(cx-r,cy-r,2*r,2*r)}--c:${c}"><u></u><b></b></div>`;
const lk=(p,cx,cy,r,c,s='')=>`<div class="k lk ${s}" tabindex="0" role="slider" aria-label="${p}" data-p="${p}" style="${at(cx-r,cy-r,2*r,2*r)}--c:${c};--l:${r}px"><b></b></div>`;
const v=(p,x,y)=>`<div class="v" data-v="${p}" style="${at(x,y)}"></div>`,l=(t,x,y)=>`<div class="l" style="${at(x,y)}">${t}</div>`;
const pan=(x,y,w,h,t,i='')=>`<div class="p" style="${at(x,y,w,h)}">${t?`<div class="h">${t}</div>`:''}${i}</div>`;
const T=(t,x,y)=>`<div class="tx" style="${at(x,y)}">${t}</div>`;

/* ---------- layar utama ---------- */
function lcdMain(){let h=btn('mt.mix',8,10,68,34,'MIX','tab')+btn('mt.matrix',80,10,68,34,'MATRIX','tab')+btn('pop.library',152,10,66,34,'LIBRARY');
 for(let i=0;i<16;i++){const x=8+(i%2)*106,y=48+(i>>1)*64,r=i%2,o=r?66:4,kx=r?32:74;
  h+=`<div class="p" data-sendcell="${i}" style="${at(x,y,105,63)}">`+btn('pre.'+i,o,4,34,11,'PRE','pre')+btn('son.'+i,o,18,34,26,'ON')+`<div class="v" style="${at(r?10:96,3)}">${i+1}</div>`+lk('send.'+i,kx,20,14,'#7d93bd')+v('send.'+i,kx,37)+`<div class="nm" data-mn="${i}" style="${at(1,48,101,13)}"></div></div>`}
 h+=pan(222,10,124,86,'A.GAIN',lk('gain',28,40,16,'#b9c9d8')+v('gain',28,60)+btn('v48',4,71,40,12,'+48V','red')+btn('pop.io',62,18,56,44,'<span data-t="input"></span>')+`<div class="v" style="${at(72,70)}">D.GAIN</div>`+`<div class="v fx" tabindex="0" role="slider" aria-label="D.GAIN" data-p="dg" data-v="dg" style="${at(106,70)}"></div>`);
 h+=pan(222,98,124,80,'PAN',lk('pan',28,40,17,'#ff3b57')+v('pan',28,62)+btn('st',62,8,56,30,'ST','red')+btn('mono',62,42,56,30,'MONO','red'));
 for(const d of[1,2]){const y=d==1?10:98;h+=pan(348,y,290,d==1?86:80,'DYNAMICS '+d,lk('d'+d+'.th',30,36,16,'#a9bdd6')+v('d'+d+'.th',30,56)+l('THRESHOLD',32,68)+`<div class="mt hz" style="${at(130,5,104,24)}"><i data-m="k${d}" style="height:7px;bottom:3px"></i><div class="v" data-t="d${d}" style="${at(70,1)}font-size:9px"></div></div>`+btn('d'+d,238,4,48,26,'ON')+
  ['ra','at','re','out','kn'].map((k,i)=>lk(`d${d}.${k}`,86+i*46,44,10,'','sm')+v(`d${d}.${k}`,86+i*46,57)+l(['RATIO','ATTACK','RELEASE','OUTGAIN','KNEE'][i],86+i*46,69)).join(''))}
 h+=pan(222,180,66,66,'DELAY',`<div class="v fx" tabindex="0" role="slider" aria-label="Delay" data-p="dly" style="${at(33,24,56,17)}background:#0d1220;line-height:17px" data-t="meter"></div>`+v('dly',33,48));
 h+=pan(290,180,118,66,'HPF',lk('hpf',30,35,15,'#a5dbe0')+v('hpf',30,54)+btn('hpf',66,6,46,26,'ON'));
 h+=pan(222,248,186,310,'EQ',btn('eq',134,5,46,26,'ON')+btn('flat',76,5,50,20,'FLAT')+[3,2,1,0].map((b,i)=>{const y=36+i*68;return`<div data-band="${b}" style="${at(2,y,178,67)}border-radius:4px"><div class="v" style="${at(89,2)}">${['LOW','LOW MID','HIGH MID','HIGH'][b]}</div>`+lk(`eq.${b}.q`,28,24,15,'#19bcd0')+v(`eq.${b}.q`,28,43)+l('Q',28,55)+lk(`eq.${b}.f`,89,31,15,'#19bcd0')+v(`eq.${b}.f`,89,49)+l('FREQUENCY',89,59)+lk(`eq.${b}.g`,150,24,15,'#19bcd0')+v(`eq.${b}.g`,150,43)+l('GAIN',150,55)+'</div>'}).join(''));
 h+=`<svg id="curve" width="228" height="86" viewBox="0 0 228 86" style="${at(410,180)}background:#05090c" role="img" aria-label="Kurva EQ"></svg>`;
 h+=pan(410,268,100,76,'INSERT',btn('pop.rack',4,20,46,24,'GEQ')+btn('ins',50,44,44,26,'ON')+`<div class="v" data-t="ins" style="${at(26,52)}"></div>`)+pan(410,346,100,54,'DIRECT OUT',btn('dout',50,22,44,26,'ON')+`<div class="v" style="${at(24,30)}">0.00</div>`)+pan(410,402,100,54,'RECALL SAFE',btn('safe',50,22,44,26,'ON'));
 h+=pan(410,458,100,100,'FADER',`<div class="trackm" style="${at(12,20,3,72)}background:#0a1020"></div><div class="fx lf" tabindex="0" role="slider" aria-label="Fader" data-p="fader" style="${at(4,0,19,14)}background:#eef4ff;border:1px solid #223;border-radius:2px"></div>`+[[10,20],[0,37],[-10,54],[-30,71],['∞',88]].map(([a,y])=>`<div style="${at(26,y-1)}font-size:9px">${a}</div>`).join('')+v('fader',72,26)+btn('on',50,42,44,50,'ON'));
 h+=btn('dt.dca',514,268,60,34,'DCA','tab')+btn('dt.mute',578,268,60,34,'MUTE','tab')+pan(514,304,124,254,'');
 for(let i=1;i<17;i++)h+=btn('as.'+i,520+(i>8?50:0),310+((i-1)%8)*30.5,46,27,i);
 for(let i=1;i<9;i++)h+=btn('mg.'+i,620,310+(i-1)*30.5,14,27,i,'red');
 // kolom kanan
 h+=`<button data-b="selm" aria-label="Channel sebelumnya" style="${at(646,10,18,54)}">−</button><button data-b="pop.name" id="cn" style="${at(666,10,108,54)}text-align:left;padding-left:6px;font-size:16px"><span data-t="name"></span></button><button data-b="selp" aria-label="Channel berikutnya" style="${at(776,10,18,54)}">+</button>`;
 h+=`<div data-t="clock" style="${at(650,72,90,16)}font-size:13px"></div><button data-b="clr" id="cuei" style="${at(648,90,82,20)}">CUE</button>`+btn('pop.help',738,70,56,40,'? HELP')+`<div class="v" data-t="tch" style="${at(720,115)}"></div>`;
 h+=btn('pop.sends',648,130,70,38,'SENDS')+btn('pop.job',724,130,70,38,'CH JOB')+btn('pop.io',648,172,70,46,'I/O<br>DEVICE')+btn('pop.monitor',724,172,70,46,'MONITOR')+btn('pop.rack',648,222,70,50,'RACK')+lk('phones',759,240,15,'#223')+l('LEVEL',759,262);
 h+=`<div class="p" data-b="pop.meter" style="${at(648,278,146,214)}background:#070b10;cursor:pointer"><div class="h">METER</div><div class="v" style="${at(116,4)}">IN</div>${[0,-6,-12,-18,-24,-30,-40,-50,-60].map((d,i)=>`<div style="${at(64,22+i*20)}font-size:10px">${d||'OVER'}</div>`).join('')}`+[['st',8,'L'],['st',24,'R'],['mono',42,'M'],['selin',108,''],['selin',122,'']].map(([m,x,t])=>`<div class="mt" style="${at(x,24,10,166)}"><i data-m="${m}"></i></div><div style="${at(x+1,194)}font-size:10px">${t}</div>`).join('')+`<div id="cuel" style="${at(106,194)}font-size:10px;color:#ffd21f">CUE</div></div>`;
 h+=btn('pop.setup',648,498,70,32,'SETUP')+btn('pop.rec',724,498,70,32,'RECORDER')+btn('pop.scene',648,536,146,58,'<span data-t="scene"></span>');
 h+=[['BRIGHTNESS<br>LAMP','lamp'],['BRIGHTNESS<br>PANEL','panel'],['BRIGHTNESS<br>NAME','nameb'],['INPUT DELAY<br>SELECTED CH','dly']].map(([t,p],i)=>`<div class="p" style="${at(8+i*158,563,155,33)}"><div style="${at(6,5)}font-size:10px;line-height:1.1">${'ABCD'[i]} ${t}</div>${lk(p,100,15,11,i==3?'#1668e0':'#b9c9d8')}${v(p,132,10)}</div>`).join('');
 return h+'<div id="pop" hidden></div>'}

/* ---------- badan konsol ---------- */
let H=`<div class="stk"><span>1</span></div><div class="logo" style="${at(500,62)}font-size:38px;letter-spacing:-1px">YAMAHA</div><div class="logo" style="${at(930,92)}font-size:12px;font-weight:500">DIGITAL MIXING CONSOLE</div><div class="logo" style="${at(1086,60)}font-size:44px;font-stretch:125%;line-height:1">QL1</div><div style="${at(1290,24,96,24)}background:#f2efe6;color:#222;font:13px/24px serif;text-align:center">AV.2.01</div><div class="panel"></div>
<div style="${at(1270,122,48,26)}border:3px solid #a08a55;background:#111;border-radius:3px"></div>${T('USB',1344,126)}
<div class="box" style="${at(58,156,144,536)}"></div><div class="cap" style="${at(58,156,144)}">SENDS ON FADER</div>`;
for(let i=0;i<16;i++){const y=202+(i>>1)*61,x=70+(i%2)*70;H+=T(i+1,x+24,y-18)+key('sof.'+(i+1),x+2,y,44,32,'g','<i></i>','Sends on fader '+(i+1))}
H+=`<div class="box" style="${at(1226,152,148,434)}"></div><div class="cap" style="${at(1226,152,148)}">USER DEFINED KEYS</div>`;
for(let i=0;i<12;i++){const y=196+(i>>1)*65,x=1238+(i%2)*66;H+=T(i+1,x+24,y-18)+key('udk.'+(i+1),x+2,y,44,32,'g','<i></i>','User defined key '+(i+1))}
H+=`<div class="box" style="${at(968,156,108,92)}"></div>${T('GAIN',1022,160)}${hw('gain',1022,212,'#e4d3bd')}<div class="box" style="${at(1084,156,114,184)}"></div>${T('DYNAMICS 1',1141,160)}${hw('d1.th',1141,206,'#8d8d8b',25)}${T('DYNAMICS 2',1141,242)}${hw('d2.th',1141,294,'#a9a9a5',25)}
<div class="box" style="${at(968,252,108,92)}"></div>${T('PAN',1022,256)}${hw('pan',1022,308,'#b3253f')}<div class="box" style="${at(968,350,230,70)}"></div>${T('HPF',990,354)}${hw('hpf',1082,384,'#cfe0d6')}${T('FREQUENCY',1153,392)}
<div class="box" style="${at(968,426,230,170)}"></div>${T('EQUALIZER',1010,430)}${hw('eq.s.q',1008,478,'#5aa79a',25)}${hw('eq.s.f',1082,494,'#5aa79a',25)}${hw('eq.s.g',1158,474,'#5aa79a',25)}${T('Q',1008,506)}${T('FREQUENCY',1082,522)}${T('GAIN',1158,502)}
${['LOW','LOW-MID','HIGH-MID','HIGH'].map((t,i)=>T(t,996+i*58,541).replace('tx','tx xs')+key('band.'+i,975+i*58,560,42,30,'g','<i></i>',t)).join('')}
<div class="box" style="${at(954,606,112,106)}"></div>${T('TOUCH AND TURN',1010,610).replace('tx','tx xs')}${hw('TT',1010,666,'#e9d3c2',31)}
<div class="box" style="${at(1080,604,294,106)}background:#1c1d1f"></div>${T('FADER BANK',1226,608)}${['1-16','17-32','ST IN/DCA','MIX/MTRX'].map((t,i)=>T(t,1140+i*62,630).replace('tx','tx xs')+key('bank.'+i,1119+i*62,650,42,30,'g','<i></i>','Fader bank '+t)).join('')}
<button data-b="ab" style="${at(1090,686,276,22)}background:none;color:#d8d9db;font-size:12px;white-space:nowrap"><span data-t="ab"></span></button>
<div class="low"></div><div class="tape">Saat mulai dan selesai menggunakan mohon lakukan “Recall”</div>
<div class="box" style="${at(38,806,1150,1022)}"></div><div class="box" style="${at(1208,806,152,1022)}"></div><div class="bezel" style="left:32px;width:580px"></div><div class="bezel" style="left:618px;width:578px"></div><div class="bezel" style="left:1202px;width:164px"></div>
<div id="bez"><div id="lcd">${lcdMain()}</div></div>`;
const SX=[...Array(16)].map((_,i)=>44+i*70+(i>7?20:0)).concat(1214,1284);
SX.forEach((x,i)=>{const n=i<16?i+1:'AB'[i-16];H+=`<div class="st" data-s="${i}" style="left:${x}px">${key('ssel.'+i,10,22,48,34,'g','SEL','SEL '+n)}${key('scue.'+i,14,74,40,28,'r','CUE','CUE '+n)}<div class="tx" style="${at(35,3)}">${n}</div>`+
 [0,-6,-12,-18,-30,-60].map((d,j)=>`<div class="led" data-l="${i}.${d}" style="top:${118+j*17}px;--c:${j?j<3?'#ffc21f':'#7dff2e':'#ff3018'}"></div><div class="sm" style="${at(37,115+j*17)}font-size:11px">${d||'OVER'}</div>`).join('')+
 `${key('son2.'+i,10,226,48,32,'r','ON','ON '+n)}<button class="lab" data-b="ssel.${i}" aria-label="Nama ${n}"><em>COMP</em><span></span><small style="left:4px"></small><small style="right:4px"></small></button><div class="bar"></div>`+
 Array.from({length:4},()=>'').join('')+TAPER.map(([d,p])=>`<div class="tk" style="${at(6,490+p*400,48)}"></div><div class="sm" style="${at(d>-138&&Math.abs(d)<10?57:54,482+p*400)}font-size:12px">${d>-138?Math.abs(d):'∞'}</div>`).join('')+
 [2.5,7.5,-1,-2,-3,-4,1,2,3,4,-7.5,-15,-25,-35].map(d=>`<div class="tk" style="${at(14,890-db2n(d)*400,32)}opacity:.55"></div>`).join('')+
 `<div class="trk"></div><div class="fad ${i>15?'red':''}" tabindex="0" role="slider" aria-label="Fader ${n}" data-f="${i}"></div><div class="tx" style="${at(35,966)}font-size:16px">${n}</div></div>`});
desk.innerHTML=H;

const slot=i=>{if(i==16)return'st';if(i==17)return'mono';const n=+i+1;return[()=>'ch'+n,()=>'ch'+(n+16),()=>n<9?'si'+n:'dca'+(n-8),()=>U.mtx?(n<9?'mtx'+n:null):'mix'+n][U.bank]()};
const tag=id=>id.replace(/^ch/,'CH').replace(/^si/,'STIN').replace(/^dca/,'DCA').replace(/^mix/,'MX').replace(/^mtx/,'MT').replace('mono','MONO').replace(/^st$/,'ST');

/* ---------- tombol ---------- */
const UDK=['Mute group 1','Mute group 2','Mute group 3','Mute group 4','Mute group 5','Mute group 6','Mute group 7','Mute group 8','Clear cue','Recall scene 001','Oscillator','Talkback (CH16)'];
function toggleCue(id){const h=U.cue.includes(id);U.cue=h?U.cue.filter(c=>c!==id):U.cueLast?[id]:[...U.cue,id];U.listen=U.cue.length?'hp':'pa';say(U.cue.length?`Cue ${D.e[id].name||tag(id)}: kamu dengar di headphone, jemaat tidak dengar bedanya.`:'Cue mati, balik dengar speaker gereja.')}
function recall(n){if(!SC[n])return;if(X.lock){say('Recall memang bakal beresin semuanya, tapi latihan ini nyari penyebabnya dulu.');return}mark();const safe={};for(const k in D.e)if(D.e[k].safe)safe[k]=clone(D.e[k]);D=clone(SC[n].d);Object.assign(D.e,safe);U.scene=n;U.edit=false;U.cue=[];U.listen='pa';U.sof=0;save();say(`Scene ${String(n).padStart(3,'0')} “${SC[n].name}” di-recall. Semua setelan balik.`)}
let clip=null;
const order=Object.keys(D.e);
function on(b){const x=E(),[a,i]=b.split('.');switch(a){case'mt':return U.mixTab===i;case'dt':return U.dcaTab===i;case'pre':return S(i).pre;case'son':return S(i).on;case'v48':return x.v48;case'st':return x.st;case'mono':return x.mono;case'd1':case'd2':return x[a].on;case'hpf':return x.hpfOn;case'eq':return x.eqOn;case'ins':return x.ins;case'dout':return x.dout;case'safe':return x.safe;case'on':return x.on;
 case'as':return x[U.dcaTab].includes(+i);case'mg':return D.mg[i-1];case'sof':return U.sof==i;case'band':return U.band==i;case'bank':return U.bank==i;
 case'udk':return i<9?D.mg[i-1]:i==11?U.osc:i==12?D.e.ch16.on:false;case'ssel':return slot(i)===U.sel;case'scue':return U.cue.includes(slot(i));
 case'son2':{const s=slot(i);return !!s&&(U.sof&&isIn(s)?D.e[s].sends[U.sof-1].on:D.e[s].on)}
 case'osc':return U.osc;case'oscT':return U.oscT===i;case'cl':return U.cueLast===(i==='last');case'iov':return D.e['ch'+i].v48}}
const off=()=>U.mixTab==='matrix'?16:0,S=i=>E().sends[+i+off()]||{l:INF};
const VIEW=/^(mt|dt|pop|band|bank|ssel|scue|sof|selm|selp|clr|ab|x|cl|copy)$/;
function press(b){if(X.stash&&/^(photo|def|store|del)/.test(b)){say('Tombol itu dikunci selama latihan.');return}const x=E(),[a,i]=b.split('.');if(!VIEW.test(a)&&a!=='recall'){mark();U.edit=true}
 const tog=(o,k)=>o[k]=!o[k];
 switch(a){case'mt':U.mixTab=i;break;case'dt':U.dcaTab=i;break;case'pre':tog(S(i),'pre');break;case'son':tog(S(i),'on');break;case'v48':case'st':case'mono':case'dout':case'safe':case'on':tog(x,a);break;
 case'ins':if(!x.geq)say('GEQ di rack cuma terpasang di LEKTOR (RACK 1B).');else tog(x,'ins');break;
 case'd1':case'd2':tog(x[a],'on');break;case'hpf':tog(x,'hpfOn');break;case'eq':tog(x,'eqOn');break;case'flat':x.eq.forEach(e=>e.g=0);break;
 case'as':{const k=U.dcaTab;if(k==='mute'&&i>8)break;if(!isIn(U.sel)&&k==='dca'){say('Di simulasi ini DCA cuma untuk channel input.');break}x[k]=x[k].includes(+i)?x[k].filter(n=>n!=i):[...x[k],+i];say(`${x.name||tag(U.sel)} ${x[k].includes(+i)?'masuk':'keluar dari'} ${k==='dca'?'DCA':'mute group'} ${i}.`);break}
 case'mg':tog(D.mg,i-1);say(`Mute group ${i} ${D.mg[i-1]?'aktif':'mati'}. Isi anggotanya lewat tab MUTE di layar.`);break;
 case'sof':U.sof=U.sof==i?0:+i;say(U.sof?`Sends on fader: fader input sekarang ngatur kiriman ke ${D.e['mix'+i].name}, bukan ke speaker utama.`:'Fader balik ngatur level utama.');break;
 case'band':U.band=+i;U.act=`eq.${i}.g`;break;case'bank':if(i==3&&U.bank==3)U.mtx=!U.mtx;U.bank=+i;break;case'ab':U.ab=U.ab==='A'?'B':'A';break;
 case'udk':if(i<9)press('mg.'+i);else if(i==9)press('clr');else if(i==10)recall(1);else if(i==11)tog(U,'osc');else tog(D.e.ch16,'on');break;
 case'ssel':{const s=slot(i);if(s){if(/^dca/.test(s))say('DCA nggak punya layar channel sendiri; fader dan ON-nya tetap jalan.');else U.sel=s}break}
 case'scue':if(slot(i))toggleCue(slot(i));break;
 case'son2':{const s=slot(i);if(s)tog(U.sof&&isIn(s)?D.e[s].sends[U.sof-1]:D.e[s],'on');break}
 case'selm':case'selp':{let k=order.indexOf(U.sel);do k=(k+(a==='selp'?1:-1)+order.length)%order.length;while(/^dca/.test(order[k]));U.sel=order[k];break}
 case'clr':U.cue=[];U.listen='pa';break;case'pop':U.pop=U.pop===i?null:i;pop();break;case'x':U.pop=null;pop();break;
 case'osc':tog(U,'osc');break;case'oscT':U.oscT=i;break;case'cl':U.cueLast=i==='last';if(U.cueLast)U.cue=U.cue.slice(-1);break;case'iov':tog(D.e['ch'+i],'v48');break;
 case'recall':recall(+i);pop();break;case'store':{const n=+i;SC[n]={name:$('#scn').value.trim()||'Scene '+n,d:clone(D)};U.scene=n;U.edit=false;say(`Disimpan ke scene ${String(n).padStart(3,'0')}.`);pop();break}case'del':delete SC[i];if(U.scene==i){U.scene=1;U.edit=true}pop();break;
 case'copy':clip=clone(x);say('Setelan '+(x.name||tag(U.sel))+' disalin.');break;case'paste':if(clip){const{name,c}=x;D.e[U.sel]={...clone(clip),name,c,geq:x.geq,ins:x.ins};say('Setelan ditempel.')}else say('Belum ada yang disalin.');break;
 case'def':D.e[U.sel]=clone(photo().e[U.sel]);say('Channel balik ke setelan foto.');break;
 case'lib':Object.assign(x,clone(LIB[i][1]));say('Preset “'+LIB[i][0]+'” dipasang.');break;case'geq0':if(x.geq)x.geq.fill(0);break;
 case'rec':record();break;case'photo':D=photo();break}
 save();refresh();sync()}
const eqs=(...a)=>a.map(([f,g,q])=>({f,g,q}));
const LIB=[['Suara pria',{hpf:100,hpfOn:true,eqOn:true,eq:eqs([160,-2,1],[350,-3,1.4],[3000,2.5,1],[9000,1,1])}],['Suara wanita',{hpf:140,hpfOn:true,eqOn:true,eq:eqs([220,-2,1],[500,-2,1.4],[3500,2,1],[10000,1.5,1])}],['Mic koor gantung',{hpf:150,hpfOn:true,eqOn:true,eq:eqs([250,-3,1],[800,-1.5,1],[2500,-1,1.5],[9000,2,.8])}],['Kurangi dengung ruangan',{hpf:160,hpfOn:true,eqOn:true,eq:eqs([200,-4,1.2],[400,-4,2],[2800,1.5,1],[8000,1,1])}],['Datar',{hpfOn:false,eqOn:true,eq:eqs([125,0,1],[1000,0,1],[4000,0,1],[10000,0,1])}]];

/* ---------- popup layar ---------- */
let mr,recUrl;
function record(){if(!A.ready){say('Nyalakan suara dulu.');return}if(mr?.state==='recording'){mr.stop();return}if(!window.MediaRecorder){say('Browser ini nggak mendukung rekaman.');return}
 try{const p=[];mr=new MediaRecorder(A.rec.stream);mr.ondataavailable=e=>p.push(e.data);mr.onstop=()=>{if(recUrl)URL.revokeObjectURL(recUrl);recUrl=URL.createObjectURL(new Blob(p,{type:mr.mimeType}));say('Rekaman selesai, bisa diputar di RECORDER.');if(U.pop==='rec')pop()};mr.start();say('Merekam output stereo…')}catch(e){say('Rekaman gagal di browser ini.')}setTimeout(()=>U.pop==='rec'&&pop())}
const b=(id,t)=>`<button data-b="${id}">${t}</button>`;
const POPS={
 library:()=>['EQ library',`<p>Preset latihan untuk <span data-t="who"></span>.</p>${LIB.map((p,i)=>b('lib.'+i,p[0])).join('')}`],
 name:()=>['Nama channel',`<p>${tag(U.sel)}</p><input id="nmi" maxlength="8" aria-label="Nama" value="${esc(E().name)}"><h3>Warna</h3>${['#19c3e0','#ff9b45','#0d4fe0','#f01ae0','#7a4fd0','#0fd850','#f0123c','#e5c21a','#8d8f94'].map(c=>`<button data-c="${c}" aria-label="Warna ${c}" style="background:${c};width:44px"></button>`).join('')}`],
 help:()=>['Help',`<h3>Mulai cepat</h3><p>Nyalakan suara, pilih situasi, lalu mainkan fader. SEL memilih channel yang tampil di layar. CUE memutar channel itu di headphone saja. Knob dan fader digeser naik/turun; Shift untuk halus; panah keyboard juga bisa. Touch and Turn mengikuti kontrol terakhir yang disentuh (bingkai pink).</p><h3>User defined keys</h3><table>${UDK.map((t,i)=>`<tr><td>${i+1}</td><td>${t}</td></tr>`).join('')}</table><h3>Yang diambil dari foto</h3><p>Nama, warna, level dan ON untuk 16 channel, ST dan MONO; seluruh halaman CH2 LEKTOR; nama MIX 1–16; scene 001.</p><h3>Yang belum diketahui</h3><p>EQ, dynamics, gain dan sends channel selain LEKTOR, isi bank 17–32 dan ST IN, fungsi user defined keys, serta isi bank B (di sini sama dengan A). Semuanya diisi nilai contoh.</p><p>Misi dan latihan ada di panel Panduan. Simulasi tidak resmi, bukan produk Yamaha. Suara mimbar dan koor buatan komputer.</p>`],
 sends:()=>['Sends on fader',`<p>Pilih mix; fader input akan mengatur kiriman ke mix itu.</p><div class="grid">${MIXN.map((n,i)=>b('sof.'+(i+1),`${i+1} ${esc(D.e['mix'+(i+1)].name)}`)).join('')}</div>`],
 job:()=>['CH JOB',`<p>Channel: <span data-t="who"></span></p>${b('copy','Copy')}${b('paste','Paste')}${b('def','Balik ke setelan foto')}${b('safe','Recall safe')}`],
 io:()=>['I/O device: input patch',`<table>${Array.from({length:16},(_,i)=>`<tr><td>INPUT ${i+1}</td><td>CH${i+1} ${esc(D.e['ch'+(i+1)].name)}</td><td>${D.e['ch'+(i+1)].gain} dB</td><td>${b('iov.'+(i+1),'+48V')}</td></tr>`).join('')}</table>`],
 monitor:()=>['Monitor',`<h3>Cue mode</h3>${b('cl.last','Last cue')}${b('cl.mix','Mix cue')}${b('clr','Clear cue')}<h3>Oscillator ke ST</h3>${b('osc','ON')}${b('oscT.pink','Pink noise')}${b('oscT.sine','Sine 1 kHz')}<p>Level: <span class="fx" tabindex="0" role="slider" aria-label="Level oscillator" data-p="oscL" data-v="oscL" style="background:#0d1530;padding:8px 14px;display:inline-block"></span> (geser)</p><p>Level headphone ada di knob LEVEL kolom kanan.</p>`],
 rack:()=>['GEQ RACK 1B: LEKTOR',null],meter:()=>['Meter',null],
 setup:()=>['Setup',`<p>Kembalikan seluruh mixer persis seperti di foto. Scene yang kamu simpan tidak hilang.</p>${b('photo','Balik ke setelan foto')}${b('pop.help','Lihat fungsi tombol')}`],
 rec:()=>['Recorder',`${b('rec',mr?.state==='recording'?'Stop':'Rekam ST')}<p>${mr?.state==='recording'?'Sedang merekam output stereo.':'Merekam output stereo di halaman ini saja; hilang kalau halaman ditutup.'}</p>${recUrl?`<audio controls src="${recUrl}"></audio>`:''}`],
 scene:()=>{const n=Array.from({length:98},(_,i)=>i+2).find(i=>!SC[i]);return['Scene list',`<table>${Object.keys(SC).map(k=>`<tr><td>${k.padStart(3,'0')}</td><td>${esc(SC[k].name)}</td><td>${b('recall.'+k,'Recall')}${SC[k].lock?'':b('del.'+k,'Hapus')}</td></tr>`).join('')}</table>${n?`<h3>Simpan setelan sekarang ke ${String(n).padStart(3,'0')}</h3><input id="scn" maxlength="16" aria-label="Nama scene" placeholder="Nama scene">${b('store.'+n,'Store')}`:''}`]}};
function pop(){const el=$('#pop');el.hidden=!U.pop;el.innerHTML='';if(!U.pop)return;if(U.pop==='rack'){U.sel='ch2'}const[t,body]=POPS[U.pop]();let h=`<h2>${t}</h2>${btn('x',586,6,44,30,'✕')}`;
 if(body!==null)h+=`<div class="flow">${body}</div>`;
 else if(U.pop==='rack'){h+=btn('ins',300,6,60,30,'ON')+btn('geq0',370,6,80,30,'FLAT');h+=GF.map((f,i)=>`<div style="${at(17+i*20,80,3,400)}background:#0d1530"></div><div class="fx gq" tabindex="0" role="slider" aria-label="GEQ ${hz(f)}" data-p="geq.${i}" style="${at(10+i*20,270,17,20)}background:#eef4ff;border-radius:2px"></div><div style="${at(12+i*20,500)}font-size:9px;transform:rotate(60deg)">${hz(f)}</div>`).join('')+`<div style="${at(12,56)}">+15 dB</div><div style="${at(560,56)}" data-t="geqv"></div>`}
 else{const ids=[...Array(16)].map((_,i)=>'ch'+(i+1)).concat([...Array(16)].map((_,i)=>'mix'+(i+1)),'st','mono');h+=ids.map((id,i)=>{const r=i>15?1:0,x=12+(i-r*16)*34,y=50+r*255;return`<div class="mt" style="${at(x,y,22,200)}"><i data-m="${id}"></i></div><div style="${at(x,y+206)}font-size:10px">${tag(id)}</div>`}).join('')}
 el.innerHTML=h;$('#nmi')?.addEventListener('input',e=>{E().name=e.target.value;U.edit=true;save();refresh()})}

/* ---------- refresh ---------- */
const txt={input:()=>/^ch/.test(U.sel)?'INPUT<br>'+U.sel.slice(2):isIn(U.sel)?'ST IN<br>'+U.sel.slice(2):'BUS',name:()=>tag(U.sel)+'<br>'+esc(E().name),who:()=>esc(E().name||tag(U.sel)),d1:()=>'EXP '+E().d1.th+'dB',d2:()=>'COMP '+E().d2.th+'dB',meter:()=>(E().dly*.3436).toFixed(1)+' m',ins:()=>E().geq?'1B':'---',ab:()=>`${U.ab==='A'?'●':'○'} A &nbsp; ${U.ab==='B'?'●':'○'} B &nbsp; tekan untuk ganti A↔B`,scene:()=>`SCENE <span style="font-size:18px">${String(U.scene).padStart(3,'0')}</span> ${U.edit?'<span style="background:#ffd21f;color:#222;padding:0 4px">E</span>':''}<br>${esc(SC[U.scene]?.name||'')}`,tch:()=>U.sof?'Send To MIX'+U.sof:'',clock:()=>new Date().toLocaleTimeString('en-US'),geqv:()=>U.act.startsWith('geq')&&E().geq?param(U.act).f(param(U.act).get()):''};
const pid=el=>{let p=el.dataset.p;if(el.dataset.f!=null){const s=slot(el.dataset.f);return s?'strip.'+s:null}if(p==='TT')p=U.act;if(p.startsWith('send.'))p='send.'+(+p.slice(5)+off());return p};
let cv='';
function refresh(){const x=E();
 for(const el of $$('[data-b]'))el.classList.toggle('on',!!on(el.dataset.b));
 for(const el of $$('[data-t]')){const h=txt[el.dataset.t]();if(el._h!==h){el._h=h;el.innerHTML=h}}
 $$('[data-sendcell]').forEach(el=>el.style.visibility=U.mixTab==='matrix'&&el.dataset.sendcell>7?'hidden':'');
 $$('[data-mn]').forEach(el=>{const i=+el.dataset.mn+1;el.textContent=D.e[(U.mixTab==='matrix'?'mtx':'mix')+i]?.name||''});
 for(const el of $$('[data-v]')){let p=el.dataset.v;if(p.startsWith('send.')){p='send.'+(+p.slice(5)+off());if(!x.sends[+p.slice(5)])continue}const q=param(p);el.textContent=q.f(q.get())}
 for(const el of $$('[data-p]')){const p=pid(el);if(p.startsWith('send.')&&!x.sends[+p.slice(5)])continue;if(p.startsWith('geq')&&!x.geq)continue;const q=param(p),n=v2n(q);el.setAttribute('aria-valuenow',Math.round(n*100));el.setAttribute('aria-valuetext',q.f(q.get()));
  if(el.classList.contains('k'))el.firstElementChild&&(el.querySelector('b').style.setProperty('--r',(n*270-135)+'deg'));else if(el.classList.contains('lf'))el.style.top=(85-n*72)+'px';else if(el.classList.contains('gq'))el.style.top=(470-n*400)+'px';
  el.classList.toggle('act',el.dataset.p!=='TT'&&p===U.act&&!!el.closest('#lcd'))}
 $$('[data-band]').forEach(el=>el.style.boxShadow=el.dataset.band==U.band?'inset 0 0 0 2px #dff':'none');
 $$('.st').forEach((el,i)=>{const s=slot(i),L=$('.lab',el),bar=$('.bar',el),f=$('.fad',el),sp=L.children;if(!s){sp[0].hidden=true;sp[1].textContent=sp[2].textContent=sp[3].textContent='';bar.style.setProperty('--c','#333');f.style.top='890px';return}
  const e=D.e[s],q=param('strip.'+s),n=e.name;sp[0].hidden=!isIn(s)||!e.comp;sp[1].textContent=n;L.style.setProperty('--fs',(n.length<6?25:n.length<8?21:17)+'px');sp[2].textContent=tag(s);sp[3].textContent=fdb(q.get());bar.style.setProperty('--c',e.c);f.style.top=(890-v2n(q)*400)+'px';f.setAttribute('aria-valuenow',Math.round(v2n(q)*100));f.setAttribute('aria-valuetext',fdb(q.get())+' dB');L.classList.toggle('sel',s===U.sel)});
 $('#cn').style.background=x.c;$('#cuei').style.background=U.cue.length?'#ffd21f':'';$('#cuei').style.color=U.cue.length?'#5a4600':'';$('#cuel').hidden=!U.cue.length;
 desk.style.setProperty('--nb',U.nameb);$('#lcd').style.filter=`brightness(${.45+U.panel*.69})`;desk.style.filter='';desk.style.backgroundColor='';
 const k=JSON.stringify([x.eq,x.eqOn,x.hpf,x.hpfOn]);if(k!==cv){cv=k;let d='';for(let i=0;i<=228;i+=2){const y=43-resp(x,20*1000**(i/228))*2.05;d+=(i?'L':'M')+i+' '+Math.max(0,Math.min(86,y)).toFixed(1)}
  $('#curve').innerHTML=[100,1000,10000].map(f=>{const X=228*Math.log10(f/20)/3;return`<path d="M${X} 0V86" stroke="#2a4fc0"/><text x="${X-9}" y="83" fill="#fff" font-size="9">${f<1000?f:f/1000+'k'}</text>`}).join('')+[-10,0,10].map(g=>`<path d="M0 ${43-g*2.05}H228" stroke="#2a4fc0"/><text x="2" y="${40-g*2.05}" fill="#fff" font-size="9">${g>0?'+':''}${g}</text>`).join('')+`<path d="${d}L228 43L0 43Z" fill="#1fd01f88"/><path d="${d}" fill="none" stroke="#4dff3a" stroke-width="2"/>`}
 $$('[data-listen]').forEach(e=>e.classList.toggle('on',e.dataset.listen===U.listen));$('#undo').disabled=!hist.length}

/* ---------- input ---------- */
let g=null,rq=0;const soon=()=>{if(!rq)rq=requestAnimationFrame(()=>{rq=0;refresh();sync()})};
const isPar=e=>e.target.closest?.('[data-p],[data-f]');
function setP(p,n){const q=param(p);q.set(n2v(q,n));if(!/^(lamp|panel|nameb|phones|oscL)/.test(p))U.edit=true;save();soon()}
function usable(p){return p&&!(p.startsWith('geq')&&!E().geq)}
desk.addEventListener('pointerdown',e=>{const el=isPar(e);if(!el||g)return;const p=pid(el);if(!usable(p))return;e.preventDefault();el.focus({preventScroll:true});mark();
 if(el.dataset.p&&el.dataset.p!=='TT'){U.act=p;if(/^eq\.\d/.test(p))U.band=+p[3]}
 const r=desk.getBoundingClientRect().width/1400,lcd=el.closest('#lcd')?.8587:1;
 g={el,p,y:e.clientY,n:v2n(param(p)),id:e.pointerId,t:el.dataset.f!=null?400*r:el.classList.contains('lf')?72*r*lcd:el.classList.contains('gq')?400*r*lcd:170};
 el.setPointerCapture(e.pointerId);el.classList.add('drag');refresh()});
desk.addEventListener('pointermove',e=>{if(!g||e.pointerId!==g.id)return;g.n+=(g.y-e.clientY)/g.t*(e.shiftKey?.2:1);g.y=e.clientY;setP(g.p,g.n);const q=param(g.p);say(`${g.el.dataset.f!=null?(D.e[g.p.slice(6)].name||tag(g.p.slice(6))):g.el.getAttribute('aria-label')}: ${q.f(q.get())}`)});
const end=()=>{if(g){g.el.classList.remove('drag');g=null}};for(const t of['pointerup','pointercancel','lostpointercapture'])desk.addEventListener(t,end);
desk.addEventListener('dblclick',e=>{const el=isPar(e);if(!el)return;const p=pid(el);if(!usable(p))return;param(p).set(param(p).def);U.edit=true;save();soon()});
desk.addEventListener('wheel',e=>{const el=isPar(e);if(!el||document.activeElement!==el)return;const p=pid(el);if(!usable(p))return;e.preventDefault();setP(p,v2n(param(p))-Math.sign(e.deltaY)*.012)},{passive:false});
desk.addEventListener('keydown',e=>{const el=isPar(e),d={ArrowUp:1,ArrowRight:1,ArrowDown:-1,ArrowLeft:-1,PageUp:8,PageDown:-8}[e.key];if(!el||!d)return;const p=pid(el);if(!usable(p))return;e.preventDefault();mark();const q=param(p),n=v2n(q),v0=q.get();let s=.01;do{setP(p,n+d*s);s+=.01}while(q.get()===v0&&s<.2)});
desk.addEventListener('click',e=>{const c=e.target.closest('[data-c]');if(c){mark();E().c=c.dataset.c;U.edit=true;save();refresh();return}const q=e.target.closest('[data-b]');if(q)press(q.dataset.b)});
const undo=()=>{if(hist.length){D=unpack(hist.pop());save();pop();refresh();sync();say('Perubahan terakhir dibatalkan.')}};
$('#undo').onclick=undo;addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key==='z'&&!/INPUT/.test(e.target.tagName)){e.preventDefault();undo()}});
const sit=$('#situasi');sit.innerHTML=Object.entries(SITS).map(([k,s])=>`<option value="${k}">${s[0]}</option>`).join('');
const info=()=>{const c=SITS[U.sit][1];say(c.length?'Yang bunyi: '+c.map(i=>D.e['ch'+i].name).join(', ')+'.'+(c.some(i=>!D.e['ch'+i].on||D.e['ch'+i].lvl===INF)?' Channel ini masih mati di foto: tekan ON dan naikkan fadernya.':''):'Semua sumber diam, tinggal noise mic.')};
sit.onchange=()=>{U.sit=sit.value;sync();info()};
$$('[data-listen]').forEach(b=>b.onclick=()=>{U.listen=b.dataset.listen;refresh();sync();say(U.listen==='pa'?'Dengar speaker gereja, lengkap dengan gema ruangan.':U.cue.length?'Dengar cue di headphone.':'Dengar output stereo di headphone.')});
const pw=$('#power');async function boot(){if(!A.ctx){pw.disabled=true;pw.textContent='Menyiapkan…';try{await start(say);pw.textContent='Suara nyala';pw.classList.add('on');info()}catch(e){console.error(e);say('Suara gagal dinyalakan di browser ini: '+e.message);pw.textContent='Suara gagal';return}pw.disabled=false}
 else if(A.ctx.state==='running'){await A.ctx.suspend();pw.textContent='Nyalakan suara';pw.classList.remove('on')}else{await A.ctx.resume();pw.textContent='Suara nyala';pw.classList.add('on')}}
pw.onclick=boot;
$('#file').onchange=async e=>{const f=e.target.files[0];if(!f)return;if(!isIn(U.sel)){say('Pilih channel input dulu (tombol SEL).');e.target.value='';return}if(!A.ctx)await boot();if(!A.ready)return;try{const n=E().name;await loadFile(f);say(`“${f.name}” sekarang masuk ke ${n}.`)}catch(x){say('File itu nggak bisa dibaca sebagai audio.')}e.target.value=''};

/* ---------- tampilan & meter ---------- */
let view='fit';const sc=$('#scroller');
function layout(scroll){const w=sc.clientWidth,h=sc.clientHeight,few=w<700;let s,x=0,y=0;if(view==='fit')s=Math.min(1.15,(w-(few?8:32))/1400);else if(view==='lcd'){s=few?.95:Math.min(w/720,h/550);x=233;y=142}else{s=few?Math.max(.62,h/1040):Math.min(w/1400,1.15);if(few)s=Math.min(s,w/360);x=few?36:0;y=804}
 const z=$('#sizer');z.style.width=1400*s+'px';z.style.height=1860*s+'px';desk.style.transform=`scale(${s})`;if(scroll){sc.scrollLeft=x*s;sc.scrollTop=y*s}$$('[data-view]').forEach(b=>b.classList.toggle('on',b.dataset.view===view))}
$$('[data-view]').forEach(b=>b.onclick=()=>{view=b.dataset.view;layout(true)});const ro=new ResizeObserver(()=>layout(false));ro.observe(sc);
const leds=$$('[data-l]').map(el=>{const[i,d]=el.dataset.l.split('.');return[el,+i,+d]});let sec=0;
function meters(){requestAnimationFrame(meters);const run=A.ready&&A.ctx.state==='running',lv=id=>run&&A.lv[id]||{i:-120,o:-120,k:-120,g1:0,g2:0};
 for(const[el,i,d]of leds){const s=slot(i),m=s?(isIn(s)?lv(s).i:lv(s).o):-120,o=m>=(d||-.5);if(el._o!==o){el._o=o;el.classList.toggle('on',o)}}
 for(const el of $$('[data-m]')){const m=el.dataset.m;if(m[0]==='k'){const q=Math.max(0,Math.min(1,(lv(U.sel).k+60)/60));el.style.clipPath=`inset(0 ${100-q*100}% 0 0)`;continue}
  const x=m==='selin'?(U.cue.length&&run?A.lv.cue:lv(U.sel).i):isIn(m)?lv(m).i:lv(m).o;el.style.clipPath=`inset(${100-Math.max(0,Math.min(1,(x+60)/60))*100}% 0 0 0)`}
 const t=Math.floor(Date.now()/1000);if(t!==sec){sec=t;$('[data-t=clock]').textContent=txt.clock()}}
refresh();layout(true);meters();
window.SIM={say,pop,boot,view:v=>{view=v;layout(true)},relayout:()=>layout(false),U,A,get D(){return D},press,refresh,sync}}
