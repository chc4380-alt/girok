'use strict';
// ── 전당 게임: 초점 맞추기 3번(300점)과 퀴즈(200점). app.js 가 이 파일의 rankBox, playGame 을 쓴다.
// 하루 한 번. 중간에 닫으면 하던 자리(girok27.game)에서 이어서 한다. 점수는 plays/{달_회원} 한 줄에 그 달 최고점만 남긴다.
const FOCUS=[['d1',.7,.10],['d2',.28,.17],['0',.62,.25]],QN=5;
let G=null,gRaf=0,gT=0,gUrl='';
const gKey=()=>'girok27.game.'+me.id,seenKey=()=>'girok27.seen.'+me.id,parse=(k,d)=>{try{return JSON.parse(ls(k))||d}catch{return d}};
const myPlay=()=>me.staff?null:PL?.[me.id],doneToday=()=>myPlay()?.day==TODAY,half=()=>{const g=parse(gKey(),null);return g?.day==TODAY&&!doneToday()?g:null};
const total=i=>(PL[i]?.s||0)+(BD[i]||0);
const rankBox=()=>{const all=Object.keys({...PL,...BD}).filter(i=>NA[i]&&total(i)>0).sort((a,b)=>total(b)-total(a)||(PL[a]?.at||0)-(PL[b]?.at||0)),L=rt=='team'?all.filter(i=>NA[i].team==me.team):all,top=L[0],no=i=>L.findIndex(x=>total(x)==total(i))+1;
 const li=i=>`<li class="${i==me.id?'u':''}"><span>${no(i)}</span><span>${esc(NA[i].name)}${NA[i].c?DR4:''}<small>게임 ${PL[i]?.s||0}, 활동 ${BD[i]||0}</small></span><b>${total(i)}</b></li>`,rest=L.slice(1,10),mi=L.indexOf(me.id);
 return `<div class="cs vf hv"><span class="q"></span><span class="rec"><i></i>${mo(ymNow())}</span><div class="king">${top?`<div><small>${rt=='team'?esc(me.team)+' 1위':'지금 1위'}</small><h1 style="--n:${Math.max(3,[...NA[top].name].length)}">${esc(NA[top].name)}</h1></div><b>${total(top)}</b>`:'<div><small>아직 기록 없음</small><h1 style="--n:4">첫 도전</h1></div>'}</div></div>
 <div class="gob">${doneToday()?`<div class="dn"><span>오늘 점수</span><b>${myPlay().l}</b></div>`:`<button class="bt y" data-a="play">${half()?'이어서 도전':'도전'}</button>`}</div>
 ${me.staff||!TEAMS.includes(me.team)?'':`<div class="rt" role="group" aria-label="순위 범위">${[['all','전체'],['team',me.team]].map(([k,t])=>`<button data-rt="${k}" aria-pressed="${rt==k}">${t}</button>`).join('')}</div>`}
 ${rest.length||mi>9?`<ol class="rk">${rest.map(li).join('')}${mi>9?li(me.id):''}</ol>`:''}<p class="m gn">하루 한 번 도전, 그 달의 최고 점수에 활동 점수를 더합니다</p>`};

const gStop=()=>{cancelAnimationFrame(gRaf);clearTimeout(gT);if(gUrl){URL.revokeObjectURL(gUrl);gUrl=''}};
const gShut=()=>{gStop();G=null;$('game').hidden=true;$('game').innerHTML='';document.body.classList.remove('ply');for(const x of['main','nav'])$(x).inert=false};
const gSave=()=>{if(!me.staff)ls(gKey(),JSON.stringify(G))};
const gView=(pic,l,r,body)=>{$('game').innerHTML=`<header class="top"><svg class="mk" viewBox="0 0 64 64" aria-hidden="true"><path d="M14 6H62L49 58H33L42 22H10z" fill="#fff"/><circle cx="17" cy="45" r="13" fill="#ef3b2d"/></svg><span>기록 <small>2027</small></span><button data-a="gOut">나가기</button></header>${pic?`<div class="vf">${pic}<span class="q"></span><span class="rec"><i></i>${l}</span><span class="tr">${r}</span></div><div class="gbar"><i id="gb"></i></div>`:''}${body}`;$('game').scrollTop=0};
// 문제 고르기: 공통 2, 우리 팀 3. 덜 본 문제가 먼저, 그중 새로 낸 문제가 먼저 나온다
const pick=(L,n)=>{const S=parse(seenKey(),{});return L.map(q=>[S[q.id]||0,-q.at,Math.random(),q]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]||a[2]-b[2]).slice(0,n).map(x=>x[3])};
async function playGame(){const b=document.querySelector('[data-a=play]');if(b){b.disabled=true;b.textContent='준비 중'}
 try{const mine=me.dr&&me.team=='촬영팀'?'드론':TEAMS.includes(me.team)?me.team:TEAMS[0],who=me.id,s=await root.collection('quiz').where('t','in',['공통',mine]).get();if(me?.id!=who)return;
  const A=s.docs.map(d=>({...d.data(),id:d.id})).filter(q=>!q.off),h=me.staff?null:half();
  if(h&&h.ids.every(i=>A.some(q=>q.id==i)))G=h;
  else{const T=pick(A.filter(q=>q.t==mine),3),C=pick(A.filter(q=>q.t=='공통'),QN-T.length),X=pick(A.filter(q=>!T.includes(q)&&!C.includes(q)),QN-T.length-C.length);G={day:TODAY,n:h?.n||0,f:h?.f||0,q:h?.q||0,ids:[...C,...T,...X].map(q=>q.id)}}
  gQ=Object.fromEntries(A.map(q=>[q.id,q]));await Promise.all(FOCUS.map(([k])=>{const m=new Image;m.src=`img/cam/${k}.jpg`;return m.decode().catch(()=>{})}));if(me?.id!=who)return;
  gSave();$('game').hidden=false;document.body.classList.add('ply');for(const x of['main','nav'])$(x).inert=true;gNext()}
 catch(e){console.warn(e);say(e.code=='permission-denied'?'게임이 아직 열리지 않았습니다. 선생님께 알려주세요':'불러오지 못했습니다. 인터넷 연결을 확인해 주세요');draw()}}
let gQ={};
const gNext=()=>{gStop();if(!G)return;G.n<3?gFocus(G.n):G.n-3<G.ids.length?gQuiz(G.n-3):gEnd()};
// 링을 돌려 선명해진 순간에 찍는다. 맞는 자리는 계속 움직인다
function gFocus(n){const[im,t0,dr]=FOCUS[n],T=9000,ph=Math.random()*6,st=performance.now();let v=n==1?.8:.15,t=t0,done=false,px=null;
 gView(`<img class="sub" id="gs" src="img/cam/${im}.jpg" alt="">`,'초점 맞추기',`${n+1} / 3`,'<div class="pan"><h2>선명할 때 찍기</h2><div class="ring" id="gr" role="slider" tabindex="0" aria-label="초점 링" aria-valuemin="0" aria-valuemax="100"></div><button class="shut" id="gk" aria-label="찍기"><i></i></button></div>');
 const s=$('gs'),r=$('gr'),b=$('gb'),set=x=>{v=Math.max(0,Math.min(1,x));r.style.setProperty('--x',v*620+'px');r.setAttribute('aria-valuenow',Math.round(v*100))},err=()=>Math.abs(v-t);set(v);
 r.onpointerdown=e=>{px=e.clientX;r.setPointerCapture(e.pointerId)};r.onpointermove=e=>{if(px!=null&&!done){set(v+(e.clientX-px)/620);px=e.clientX}};r.onpointerup=r.onpointercancel=()=>px=null;r.onkeydown=e=>{const d={ArrowLeft:-.02,ArrowRight:.02}[e.key];if(d&&!done){e.preventDefault();set(v+d)}};
 const snapIt=()=>{if(done||!G)return;done=true;cancelAnimationFrame(gRaf);const p=Math.max(0,Math.round(100-Math.max(0,err()-.012)*420));G.f+=p;G.n++;gSave();s.style.filter=`blur(${(err()*46).toFixed(1)}px) brightness(.7)`;s.parentNode.insertAdjacentHTML('beforeend',`<div class="res" role="status"><b>${p}</b><span>${p>=90?'완벽한 초점':p>=60?'좋아요':p>0?'조금 흐림':'초점 놓침'}</span></div>`);gT=setTimeout(gNext,1500)};
 const tick=now=>{const e=Math.max(0,now-st);t=t0+Math.sin(e/1000*(1.1+n*.35)+ph)*dr;s.style.filter=`blur(${(err()*46).toFixed(1)}px)`;s.style.transform=still()?'scale(1.12)':`translate(${Math.sin(e/1300)*10}px,${Math.cos(e/900)*8}px) scale(1.12)`;b.style.transform=`scaleX(${Math.max(0,1-e/T)})`;if(e>T)return snapIt();gRaf=requestAnimationFrame(tick)};gRaf=requestAnimationFrame(tick);$('gk').onclick=snapIt}
function gQuiz(n){const N=G.ids.length,q=gQ[G.ids[n]],T=12000,worth=200/N,O=[q.a,...q.w].map(o=>[Math.random(),o]).sort((a,b)=>a[0]-b[0]).map(o=>o[1]),[im,x,y,z]=/^(cam|sl|d1|d2),[\d.]+,[\d.]+,[\d.]+$/.test(q.v||'')?q.v.split(','):['cam',50,50,1.3];let done=false,st=performance.now();
 if(q.img)gUrl=blobUrl(q.img);
 gView(q.img?`<img src="${gUrl}" alt="" class="own">`:`<div class="zoom" id="gz" style="--ox:${x}%;--oy:${y}%"><img src="img/cam/${im=='cam'?'0':im}.jpg" alt=""></div>`,'퀴즈',`${n+1} / ${N}`,`<div class="ask"><h2>${esc(q.q)}</h2><div class="op">${O.map((o,i)=>`<button data-o="${i}">${esc(o)}</button>`).join('')}</div></div>`);
 requestAnimationFrame(()=>requestAnimationFrame(()=>{const e=$('gz');if(e)e.style.transform=`scale(${z})`}));const b=$('gb'),B=[...$('game').querySelectorAll('.op button')];
 const end=k=>{if(done||!G)return;done=true;cancelAnimationFrame(gRaf);const left=Math.max(0,Math.min(1,1-(performance.now()-st)/T));if(O[k]===q.a)G.q+=worth*(.75+.25*left);G.n++;gSave();const S=parse(seenKey(),{});S[q.id]=(S[q.id]||0)+1;ls(seenKey(),JSON.stringify(S));
  B.forEach((e,i)=>{e.disabled=true;e.className=O[i]===q.a?'o':i==k?'x':'d';if(O[i]===q.a)e.insertAdjacentHTML('beforeend','<span>정답</span>')});gT=setTimeout(gNext,1700)};
 B.forEach((e,i)=>e.onclick=()=>end(i));const tick=now=>{const e=Math.max(0,now-st);b.style.transform=`scaleX(${Math.max(0,1-e/T)})`;if(e>T)return end(-1);gRaf=requestAnimationFrame(tick)};gRaf=requestAnimationFrame(tick)}
function gEnd(){const f=Math.min(300,G.f),q=Math.min(200,Math.round(G.q)),l=f+q,was=myPlay(),best=!was||l>was.s;
 gView('','','',`<div class="sum"><p>${me.staff?'연습 점수':best?'이번 달 내 최고 점수':'오늘 점수'}</p><h1 id="gn">${l}</h1></div><div class="two gt"><div><span class="m">초점</span><b>${f}</b></div><div><span class="m">퀴즈</span><b>${q}</b></div></div><div class="pad" id="gsv"></div>`);
 if(me.staff)$('gsv').innerHTML='<p class="m" style="margin-bottom:16px">관리자 점수는 저장되지 않습니다</p><button class="bt y" data-a="gOut">전당 보기</button>';else gSend(f,q);
 if(!still()){const N=$('gn'),t0=performance.now(),up=t=>{const k=Math.min(1,Math.max(0,(t-t0)/900));N.textContent=Math.round(l*(1-(1-k)**3));if(k<1)gRaf=requestAnimationFrame(up)};gRaf=requestAnimationFrame(up)}}
// 저장이 안 되면 하던 기록이 휴대폰에 남아 다시 보낼 수 있다
async function gSend(f,q){const x=$('gsv'),day=G.day,ym=day.slice(0,7),id=ym+'_'+me.id,l=f+q;x.innerHTML='<button class="bt" disabled>저장 중</button>';
 const r=root.collection('plays').doc(id),ok=await send(async()=>{const s=await r.get({source:'server'}),o=s.exists?s.data():null;if(o?.day==day)return;await r.set({ym,mid:me.id,day,s:Math.max(l,o?.s||0),l,f,q,n:(o?.n||0)+1,at:Date.now()})});
 if(ok)ls(gKey(),'');if(!x.isConnected)return;x.innerHTML=ok?'<button class="bt y" data-a="gOut">전당 보기</button>':`<p class="why" role="alert" style="margin:0 0 14px">점수를 저장하지 못했습니다${day!=TODAY?'. 날짜가 바뀌어 오늘 다시 도전할 수 있습니다':''}</p>${day==TODAY?'<button class="bt y" data-a="gAgain">다시 보내기</button>':'<button class="bt y" data-a="gOut">전당 보기</button>'}`}
const GA={play(){playGame()},gOut(){gShut();draw();scrollTo(0,0)},gAgain(){gSend(Math.min(300,G.f),Math.min(200,Math.round(G.q)))}};
