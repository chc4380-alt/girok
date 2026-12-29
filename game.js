'use strict';
// ── 전당 게임: 초점 맞추기 3번(300점)은 하루 한 번, 퀴즈(200점)는 선생님이 열 때마다 한 번. app.js 가 rankBox, wireQuiz, quizOn 을 쓴다.
// 중간에 닫으면 하던 자리(girok27.game, girok27.quiz)에서 이어서 한다. plays/{달_회원} 한 줄에 그 달 최고점을 남긴다
// f, q 최고점 / fl, ql 마지막 점수 / fd, qd 한 날 / qr 푼 회차 / s 합계. quiz/open 은 {on, r 회차}
// 그림, 맞는 자리, 흔들리는 폭, 빠르기, 시간(초). 뒤로 갈수록 빨리 움직이고 시간이 짧다. SHARP 안이면 완전히 선명하고 만점. 초록 모서리는 첫 장에만 나온다
// 링에서 손을 떼면 HOLD 동안 초점이 멈춰, 버튼으로 손을 옮기는 사이에 흐려지지 않는다
const FOCUS=[['d1',.62,.09,1.1,8],['d2',.4,.18,1.5,7],['0',.56,.24,1.8,6]],SHARP=.016,TURN=480,HOLD=1200,QN=5;
let G=null,QO={},gRaf=0,gT=0,gUrl='';
const gKey=k=>`girok27.${k=='q'?'quiz':'game'}.${me.id}`,seenKey=()=>'girok27.seen.'+me.id,parse=(k,d)=>{try{return JSON.parse(ls(k))||d}catch{return d}};
const myPlay=()=>me.staff?null:PL?.[me.id],doneToday=()=>myPlay()?.fd==TODAY,quizDone=()=>!me.staff&&(myPlay()?.qr==QO.r||ls('girok27.qdone.'+me.id)==QO.r),quizOn=()=>!!QO.on&&!me.staff&&!quizDone();
const half=k=>{if(me.staff)return null;const g=parse(gKey(k),null);return k=='q'?g?.r==QO.r?g:null:g?.day==TODAY&&!doneToday()?g:null};
const wireQuiz=()=>root.collection('quiz').doc('open').onSnapshot(s=>{const o=s.exists?s.data():{};if(o.r==QO.r&&o.on==QO.on)return;QO=o;if(phase=='on')draw()},e=>console.warn(e));
const total=i=>(PL[i]?.s||0)+(BD[i]||0);
const rankBox=()=>{const all=Object.keys({...PL,...BD}).filter(i=>NA[i]&&total(i)>0).sort((a,b)=>total(b)-total(a)||(PL[a]?.at||0)-(PL[b]?.at||0)),L=rt=='team'?all.filter(i=>NA[i].team==me.team):all,top=L[0],no=i=>L.findIndex(x=>total(x)==total(i))+1;
 const li=i=>`<li class="${i==me.id?'u':''}"><span>${no(i)}</span><span>${esc(NA[i].name)}${NA[i].c?DR4:''}<small>게임 ${PL[i]?.s||0}, 활동 ${BD[i]||0}</small></span><b>${total(i)}</b></li>`,rest=L.slice(1,10),mi=L.indexOf(me.id);
 return `<div class="cs vf hv"><span class="q"></span><span class="rec"><i></i>${mo(ymNow())}</span><div class="king">${top?`<div><small>${rt=='team'?esc(me.team)+' 1위':'지금 1위'}</small><h1 style="--n:${Math.max(3,[...NA[top].name].length)}">${esc(NA[top].name)}</h1></div><b>${total(top)}</b>`:'<div><small>아직 기록 없음</small><h1 style="--n:4">첫 도전</h1></div>'}</div></div>
 <div class="gob">${me.staff||quizOn()?`<button class="bt y" data-a="quiz">${half('q')?'퀴즈 이어서 풀기':'퀴즈 풀기'}</button>`:QO.on&&myPlay()?.qr==QO.r?`<div class="dn"><span>퀴즈</span><b>${myPlay().ql}</b></div>`:''}${doneToday()?`<div class="dn"><span>오늘 초점</span><b>${myPlay().fl}</b></div>`:`<button class="bt ${me.staff||quizOn()?'':'y'}" data-a="play">${half('f')?'초점 이어서 맞추기':'초점 맞추기'}</button>`}</div>
 ${me.staff||cap(me)||!TEAMS.includes(me.team)?'':`<div class="rt" role="group" aria-label="순위 범위">${[['all','전체'],['team',me.team]].map(([k,t])=>`<button data-rt="${k}" aria-pressed="${rt==k}">${t}</button>`).join('')}</div>`}
 ${rest.length||mi>9?`<ol class="rk">${rest.map(li).join('')}${mi>9?li(me.id):''}</ol>`:''}<p class="m gn">초점은 하루 한 번, 퀴즈는 선생님이 열면 한 번. 그 달의 최고 점수에 활동 점수를 더합니다</p>`};

const gStop=()=>{cancelAnimationFrame(gRaf);clearTimeout(gT);if(gUrl){URL.revokeObjectURL(gUrl);gUrl=''}};
const gShut=()=>{gStop();G=null;$('game').hidden=true;$('game').innerHTML='';document.body.classList.remove('ply');for(const x of['main','nav'])$(x).inert=false};
const gSave=()=>{if(!me.staff)ls(gKey(G.k),JSON.stringify(G))};
const gView=(pic,l,r,body)=>{$('game').innerHTML=`<header class="top"><svg class="mk" viewBox="0 0 64 64" aria-hidden="true"><path d="M14 6H62L49 58H33L42 22H10z" fill="#fff"/><circle cx="17" cy="45" r="13" fill="#ef3b2d"/></svg><span>기록 <small>2027</small></span><button data-a="gOut">나가기</button></header>${pic?`<div class="vf">${pic}<span class="q"></span><span class="rec"><i></i>${l}</span><span class="tr">${r}</span></div><div class="gbar"><i id="gb"></i></div>`:''}${body}`;$('game').scrollTop=0};
// 문제 고르기: 공통 2, 우리 팀 3(디렉터는 모든 팀에서 3). 덜 본 문제가 먼저, 그중 새로 낸 문제가 먼저 나온다
const pick=(L,n)=>{const S=parse(seenKey(),{});return L.map(q=>[S[q.id]||0,-q.at,Math.random(),q]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]||a[2]-b[2]).slice(0,n).map(x=>x[3])};
const gOpen=()=>{gSave();$('game').hidden=false;document.body.classList.add('ply');for(const x of['main','nav'])$(x).inert=true;gNext()},gWait=a=>{const b=document.querySelector(`[data-a=${a}]`);if(b){b.disabled=true;b.textContent='준비 중'}};
async function playFocus(){const who=me.id;gWait('play');G=null;await Promise.all(FOCUS.map(([k])=>{const m=new Image;m.src=`img/cam/${k}.jpg`;return m.decode().catch(()=>{})}));if(me?.id!=who)return;G=half('f')||{k:'f',day:TODAY,n:0,p:0};gOpen()}
async function playQuiz(){const who=me.id,r=QO.r;gWait('quiz');
 try{const mine=!TEAMS.includes(me.team)||cap(me)?['드론',...TEAMS]:[me.dr&&me.team=='촬영팀'?'드론':me.team],s=await root.collection('quiz').where('t','in',['공통',...mine]).get({source:'server'});if(me?.id!=who)return;
  const A=s.docs.map(d=>({...d.data(),id:d.id})).filter(q=>!q.off),h=half('q');if(!A.length){say('나온 문제가 없습니다');return draw()}
  if(h&&h.ids.every(i=>A.some(q=>q.id==i)))G=h;
  else{const T=pick(A.filter(q=>mine.includes(q.t)),3),C=pick(A.filter(q=>q.t=='공통'),QN-T.length),X=pick(A.filter(q=>!T.includes(q)&&!C.includes(q)),QN-T.length-C.length);G={k:'q',r,n:h?.n||0,p:h?.p||0,ids:[...C,...T,...X].map(q=>q.id)}}
  gQ=Object.fromEntries(A.map(q=>[q.id,q]));gOpen()}
 catch(e){console.warn(e);say(e.code=='permission-denied'?'퀴즈가 닫혔습니다':'불러오지 못했습니다. 인터넷 연결을 확인해 주세요');draw()}}
let gQ={};
const gNext=()=>{gStop();if(!G)return;G.k=='f'?G.n<3?gFocus(G.n):gEnd():G.n<G.ids.length?gQuiz(G.n):gEnd()};
// 링을 돌려 선명해진 순간에 찍는다. 맞는 자리는 계속 움직인다
function gFocus(n){const[im,t1,dr,sp,sec]=FOCUS[n],T=sec*1000,t0=t1+(Math.random()-.5)*.16,ph=Math.random()*6,st=performance.now();let v=n==1?.85:.15,t=t0,done=false,px=null,hold=0,mt=0,last=st;
 gView(`<img class="sub" id="gs" src="img/cam/${im}.jpg" alt="">`,'초점 맞추기',`${n+1} / 3`,'<div class="pan"><h2>선명할 때 손 떼고 찍기</h2><div class="ring" id="gr" role="slider" tabindex="0" aria-label="초점 링" aria-valuemin="0" aria-valuemax="100"></div><button class="shut" id="gk" aria-label="찍기"><i></i></button></div>');
 const s=$('gs'),r=$('gr'),b=$('gb'),set=x=>{v=Math.max(0,Math.min(1,x));r.style.setProperty('--x',v*TURN+'px');r.setAttribute('aria-valuenow',Math.round(v*100))},err=()=>Math.max(0,Math.abs(v-t)-SHARP);set(v);
 r.onpointerdown=e=>{px=e.clientX;r.setPointerCapture(e.pointerId)};r.onpointermove=e=>{if(px!=null&&!done){set(v+(e.clientX-px)/TURN);px=e.clientX}};r.onpointerup=r.onpointercancel=()=>{if(px!=null)hold=performance.now()+HOLD;px=null};r.onkeydown=e=>{const d={ArrowLeft:-.02,ArrowRight:.02}[e.key];if(d&&!done){e.preventDefault();set(v+d);hold=performance.now()+HOLD}};
 const snapIt=()=>{if(done||!G)return;done=true;cancelAnimationFrame(gRaf);const p=Math.max(0,Math.round(100-err()*700));G.p+=p;G.n++;gSave();s.style.filter=`blur(${(err()*46).toFixed(1)}px) brightness(.7)`;s.parentNode.insertAdjacentHTML('beforeend',`<div class="res" role="status"><b>${p}</b><span>${p>=90?'완벽한 초점':p>=60?'좋아요':p>0?'조금 흐림':'초점 놓침'}</span></div>`);gT=setTimeout(gNext,1500)};
 const tick=now=>{const e=Math.max(0,now-st);if(px!=null||now>hold)mt+=Math.max(0,now-last)/1000;last=now;t=t0+(Math.sin(mt*sp+ph)*.75+Math.sin(mt*sp*1.7+ph*2.3)*.25)*dr;if(!n)s.parentNode.classList.toggle('ok',!err());s.style.filter=`blur(${(err()*46).toFixed(1)}px)`;s.style.transform=still()?'scale(1.12)':`translate(${Math.sin(e/1300)*10}px,${Math.cos(e/900)*8}px) scale(1.12)`;b.style.transform=`scaleX(${Math.max(0,1-e/T)})`;if(e>T)return snapIt();gRaf=requestAnimationFrame(tick)};gRaf=requestAnimationFrame(tick);$('gk').onclick=snapIt}
function gQuiz(n){const N=G.ids.length,q=gQ[G.ids[n]],T=12000,worth=200/N,O=[q.a,...q.w].map(o=>[Math.random(),o]).sort((a,b)=>a[0]-b[0]).map(o=>o[1]),[im,x,y,z]=/^(cam|sl|d1|d2),[\d.]+,[\d.]+,[\d.]+$/.test(q.v||'')?q.v.split(','):['cam',50,50,1.3];let done=false,st=performance.now();
 if(q.img)gUrl=blobUrl(q.img);
 gView(q.img?`<img src="${gUrl}" alt="" class="own">`:`<div class="zoom" id="gz" style="--ox:${x}%;--oy:${y}%"><img src="img/cam/${im=='cam'?'0':im}.jpg" alt=""></div>`,'퀴즈',`${n+1} / ${N}`,`<div class="ask"><h2>${esc(q.q)}</h2><div class="op">${O.map((o,i)=>`<button data-o="${i}">${esc(o)}</button>`).join('')}</div></div>`);
 requestAnimationFrame(()=>requestAnimationFrame(()=>{const e=$('gz');if(e)e.style.transform=`scale(${z})`}));const b=$('gb'),B=[...$('game').querySelectorAll('.op button')];
 const end=k=>{if(done||!G)return;done=true;cancelAnimationFrame(gRaf);const left=Math.max(0,Math.min(1,1-(performance.now()-st)/T));if(O[k]===q.a)G.p+=worth*(.75+.25*left);G.n++;gSave();const S=parse(seenKey(),{});S[q.id]=(S[q.id]||0)+1;ls(seenKey(),JSON.stringify(S));
  B.forEach((e,i)=>{e.disabled=true;e.className=O[i]===q.a?'o':i==k?'x':'d';if(O[i]===q.a)e.insertAdjacentHTML('beforeend','<span>정답</span>')});gT=setTimeout(gNext,1700)};
 B.forEach((e,i)=>e.onclick=()=>end(i));const tick=now=>{const e=Math.max(0,now-st);b.style.transform=`scaleX(${Math.max(0,1-e/T)})`;if(e>T)return end(-1);gRaf=requestAnimationFrame(tick)};gRaf=requestAnimationFrame(tick)}
const gPts=()=>Math.min(G.k=='f'?300:200,Math.round(G.p));
function gEnd(){const l=gPts(),w=myPlay(),F=G.k=='f',f=Math.max(w?.f||0,F?l:0),q=Math.max(w?.q||0,F?0:l),best=l>0&&l>((F?w?.f:w?.q)||0);
 gView('','','',`<div class="sum"><p>${me.staff?'연습 점수':(F?'초점':'퀴즈')+(best?' 이번 달 최고 점수':' 점수')}</p><h1 id="gn">${l}</h1></div>${me.staff?'':`<div class="two gt"><div><span class="m">초점 최고</span><b>${f}</b></div><div><span class="m">퀴즈 최고</span><b>${q}</b></div></div>`}<div class="pad" id="gsv"></div>`);
 if(me.staff)$('gsv').innerHTML='<p class="m" style="margin-bottom:16px">관리자 점수는 저장되지 않습니다</p><button class="bt y" data-a="gOut">전당 보기</button>';else gSend();
 if(!still()){const N=$('gn'),t0=performance.now(),up=t=>{const k=Math.min(1,Math.max(0,(t-t0)/900));N.textContent=Math.round(l*(1-(1-k)**3));if(k<1)gRaf=requestAnimationFrame(up)};gRaf=requestAnimationFrame(up)}}
// 저장이 안 되면 하던 기록이 휴대폰에 남아 다시 보낼 수 있다
async function gSend(){const x=$('gsv'),g=G,l=gPts(),F=g.k=='f',day=F?g.day:TODAY,ym=day.slice(0,7),r=root.collection('plays').doc(ym+'_'+me.id);x.innerHTML='<button class="bt" disabled>저장 중</button>';
 const ok=await send(async()=>{const s=await r.get({source:'server'}),o=s.exists?s.data():{ym,mid:me.id,s:0,f:0,fl:0,fd:'',q:0,ql:0,qd:'',qr:0,n:0,at:0};if(F?o.fd==day:o.qr==g.r)return;
  const n={...o,n:o.n+1,...(F?{fl:l,fd:day,f:Math.max(o.f,l)}:{ql:l,qd:day,qr:g.r,q:Math.max(o.q,l)})};n.s=n.f+n.q;if(n.s>o.s||!o.at)n.at=Date.now();await r.set(n)});
 const shutQ=!F&&!ok&&!(QO.on&&QO.r==g.r),late=F&&day!=TODAY;if(ok||shutQ)ls(gKey(g.k),'');if(ok&&!F)ls('girok27.qdone.'+me.id,g.r);if(!x.isConnected)return;
 const out='<button class="bt y" data-a="gOut">전당 보기</button>';x.innerHTML=ok?out:`<p class="why" role="alert" style="margin:0 0 14px">${shutQ?'퀴즈가 닫혀 저장하지 못했습니다':'점수를 저장하지 못했습니다'+(late?'. 날짜가 바뀌어 오늘 다시 할 수 있습니다':'')}</p>${shutQ||late?out:'<button class="bt y" data-a="gAgain">다시 보내기</button>'}`}
const GA={play(){playFocus()},quiz(){playQuiz()},gOut(){gShut();draw();scrollTo(0,0)},gAgain(){gSend()}};
