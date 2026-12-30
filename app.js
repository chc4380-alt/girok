'use strict';
const {auth,root}=start27('youth');
const $=i=>document.getElementById(i),TOAST=$('toast'),IRIS=$('iris'),WD='일월화수목금토',pad2=n=>String(n).padStart(2,'0');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const P={share:'M12 15V3M8 6.500 12 3l4 3.500M8 10H5.500v11h13V10H16',add:'M4 4h16v16H4zM12 8v8M8 12h8',more:'M5.500 12h.01M12 12h.01M18.500 12h.01',dots:'M12 5.500h.01M12 12h.01M12 18.500h.01',menu:'M4 7h16M4 12h16M4 17h16',home:'M4 10.500 12 4l8 6.500V20h-5.500v-6h-5v6H4z',plan:'M4 6h16v14H4zM4 10.500h16M8.500 3.500V8M15.500 3.500V8',pic:'M3 7.500h4.500L9 5h6l1.500 2.500H21V19H3zM12 16.500a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7z',me:'M12 11.500a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4.500 20.500c0-4 3.300-6 7.500-6s7.500 2 7.500 6',clock:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7.500V12l3 2',pin:'M12 21s7-6 7-11.500A7 7 0 0 0 5 9.500C5 15 12 21 12 21zM12 12a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5z',x:'M6 6l12 12M18 6 6 18',memo:'M5 4h14v16H5zM8.500 9h7M8.500 13h7',촬영팀:'M3 7h12v10H3zM15 10.500l6-3v9l-6-3',중계팀:'M6 4v16M12 4v16M18 4v16M3.500 9h5M9.500 15h5M15.500 7.500h5',사진팀:'M3 7.500h4.500L9 5h6l1.500 2.500H21V19H3zM12 16.500a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7z',편집팀:'M3 6h18v12H3zM3 10h18M9 10v8M15 6v4M12.500 13.500h5'},ic=n=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${P[n]}"/></svg>`;
P.hall='M12 3.5l2.600 5.400 5.900.800-4.300 4.100 1.100 5.900L12 16.900l-5.300 2.800 1.100-5.900L3.500 9.700l5.900-.800z';P.ok='M5 12.5 10 17.5 19.5 7';const TEAMS=['촬영팀','중계팀','사진팀','편집팀'],LV=['루키','프로듀서','디렉터'],VT=[['yes','참석'],['maybe','미정'],['no','불참']],ROLES=['캠 1','캠 2','비디오 믹서','OBS 송출','사진','편집'],ST={ok:'출석',late:'지각',no:'결석'};
let TODAY='';const today=()=>{const d=new Date();TODAY=[d.getFullYear(),pad2(d.getMonth()+1),pad2(d.getDate())].join('-')};today();
// phase: wait 여는 중, login 로그인 전, on 로그인됨
let phase='wait',me=null,E=[],my={votes:{},att:{},sigs:{}},tab='home',atId=null,dlg=null,tt,ink=false,name='',pin='',step=0,busy=false,stuck=false;
const dt=x=>{const[y,m,d]=x.split('-').map(Number);return new Date(y,m-1,d)},fd=x=>`${dt(x).getMonth()+1}월 ${dt(x).getDate()}일 ${WD[dt(x).getDay()]}요일`,next=()=>E.filter(e=>e.date>=TODAY),went=e=>['ok','late'].includes(my.att[e.id]);
const mins=t=>{const[h,m]=(t||'0:0').split(':').map(Number);return h*60+m},hrs=e=>e.from&&e.to?Math.max(0,Math.min(8,Math.floor((mins(e.to)-mins(e.from))/30)/2)):0;
const role=e=>ROLES.filter(r=>e.role?.[r]?.id===me.id).join(', '),lvn=()=>LV[me.lv-1]?me.lv:1;
const still=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const say=(t,ok)=>{const x=TOAST;clearTimeout(tt);if(x.matches(':popover-open'))x.hidePopover();x.innerHTML=(ok?ic('ok'):'')+`<span>${esc(t)}</span>`;x.showPopover();tt=setTimeout(()=>x.matches(':popover-open')&&x.hidePopover(),3000)};
// ── 캠코더 그림(#cam): 탭마다 한 부분으로 다가간다. 자리는 .cs 칸이 정한다 (가운데 x, y, 폭 — 그림 비율)
const CV={home:[.5,.5,1],plan:[.36,.55,.34],pic:[.655,.625,.34],hall:[.60,.42,.42],me:[.235,.47,.30]};let cvs='',mvT=0;
const shot=mv=>{const C=$('cam'),I=C.firstElementChild,s=$('main').querySelector('.cs'),k=phase=='on'?tab:'home',first=!cvs,off=()=>{C.className='off';cvs=''};if(!s&&(k!='me'||first||!mv&&cvs!='me'))return off();
 const[x,y,w]=CV[k],W=document.body.clientWidth,H=W*384/390,h=s?s.offsetHeight:H*.6,z=1/w;if(!W)return;
 if(first)C.style.transition=I.style.transition='none';
 if(s)C.style.top=s.offsetTop+$('main').offsetTop+'px';C.style.height=h+'px';
 I.style.transform=`translate(${-(x-w/2)*W*z}px,${h/2-y*H*z}px) scale(${z})`;
 C.className=(s?'':'thru')+(k=='home'?'':' near')+(k=='hall'?' vw':'');C.querySelectorAll('[data-z]').forEach(e=>e.classList.toggle('on',e.dataset.z==k));cvs=k;
 if(first){C.offsetHeight;C.style.transition=I.style.transition=''}};
const moved=()=>{const m=$('main');clearTimeout(mvT);m.className='mv'+(tab=='me'&&cvs?' lt':'');mvT=setTimeout(()=>m.className='',950)};
addEventListener('resize',()=>{cvs='';shot()});
const lens='<div class="lens cs"></div>';
const facts=e=>`<div class="fa"><div>${ic('clock')}${esc(e.from)} ~ ${esc(e.to)}</div><div>${ic('pin')}${esc(e.place||'장소 미정')}</div>${e.memo?`<div>${ic('memo')}<span style="white-space:pre-line">${esc(e.memo)}</span></div>`:''}</div>`;
const vote=e=>`<div class="vt" role="group" aria-label="참석투표">${VT.map(([k,t])=>`<button data-v="${k}" data-e="${esc(e.id)}" aria-pressed="${my.votes[e.id]==k}">${t}</button>`).join('')}</div>`;
const sign=e=>e.date==TODAY?my.sigs[e.id]?'<button class="bt" disabled>서명 완료</button>':`<button class="bt y" data-sign="${esc(e.id)}">서명하기</button>`:'';
// 미리 만든 서명은 이 휴대폰과 pens/{회원} 에 둔다. pens 는 본인과 직원만 읽고, 직원은 깜빡한 회원의 서명부에 대신 넣을 때 쓴다
const PNG=/^data:image\/png;base64,[A-Za-z0-9+/=]+$/,sigKey=(i=me.id)=>'girok27.sign.'+i,ls=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k)||'';v?localStorage.setItem(k,v):localStorage.removeItem(k);return true}catch{return v===undefined?'':false}};
const mySig=i=>{const s=ls(sigKey(i));return PNG.test(s)?s:''};
// 아직 못 올린 서명은 .up 표시를 남겨 다음에 열 때 다시 올린다
async function upPen(i,img){await root.collection('pens').doc(i).set({mid:i,img});if(mySig(i)==img)ls(sigKey(i)+'.up','');redraw()}
const redraw=()=>{if(phase=='on'&&tab=='home'&&!$('dlg').open)draw()};
const setSig=s=>{const i=me.id,k=ls(sigKey(i),s);ls(sigKey(i)+'.up',s?'1':'');if(s)upPen(i,s).catch(e=>{console.warn(e);penBad=1;redraw()});return k};let penBad=0;
async function syncPen(i){penBad=0;try{const d=await root.collection('pens').doc(i).get({source:'server'}),s=mySig(i);if(mid!=i)return;
 if(s&&(!d.exists||ls(sigKey(i)+'.up')))await upPen(i,s);else if(d.exists&&PNG.test(d.data().img)&&d.data().img!=s){ls(sigKey(i),d.data().img);redraw()}}catch(e){console.warn(e);if(mid==i&&mySig(i)&&(e.code=='permission-denied'||ls(sigKey(i)+'.up'))){ls(sigKey(i)+'.up','1');penBad=1;redraw()}}}
const mys=()=>{const s=mySig();return s?`<div class="mys"><span>내 서명</span><img alt="내 서명" src="${s}"><button class="tx" data-a="mk">다시 만들기</button></div>${penBad&&ls(sigKey()+'.up')?'<div class="mysx"><p class="why" role="alert">서명이 선생님께 아직 전달되지 않았습니다</p><button class="bt" data-a="reup">다시 보내기</button></div>':''}`:''},mkBar=()=>mySig()||me.staff?'':'<div class="mkb"><span>활동 날 한 번에 서명</span><button class="bt" data-a="mk">서명 만들기</button></div>';
const V={
 home(){const L=next();return mkBar()+lens+(L.length?`<div class="car" id="car">${L.map(e=>`<article aria-label="${esc(e.title)}"><span class="tag ${e.date==TODAY?'now':''}">${e.date==TODAY?'오늘 ':''}${fd(e.date)}</span><h1>${esc(e.title)}</h1>${facts(e)}<div class="mine">내 역할<b>${role(e)||'미정'}</b></div>${vote(e)}${sign(e)}</article>`).join('')}</div>${L.length>1?`<div class="dots">${L.slice(0,7).map((e,i)=>`<button data-dot="${i}" aria-label="${esc(e.title)}"><i></i></button>`).join('')}</div>`:''}`:'<div class="none"><h1>다음 일정 없음</h1></div>')+mys()},
 plan(){return `<div class="cs hdp"><h1>일정</h1></div><div class="pad pt">${next().map(e=>{const v=my.votes[e.id];return `<button class="li" data-ev="${esc(e.id)}"><span class="dt"><b>${dt(e.date).getDate()}</b>${dt(e.date).getMonth()+1}월 ${WD[dt(e.date).getDay()]}</span><span><h3>${esc(e.title)}</h3><span class="m">${esc(e.from)} ${esc(e.place||'장소 미정')}</span></span><span class="st ${v?v=='no'?'n':'':'q'}">${v?VT.find(x=>x[0]==v)?.[1]:'투표'}</span></button>`}).join('')||'<p class="m">등록된 일정 없음</p>'}</div>`},
 pic(){const L=E.filter(e=>e.date<=TODAY).reverse();if(!L.length)return '<div class="cs hdp"><h1>내 사진</h1></div><div class="pad pt"><p class="m">지난 활동 없음</p></div>';if(!L.some(e=>e.id==pe))pe=L[0].id;watch(pe);
  return `<div class="cs hdp"><h1>내 사진</h1></div><div class="pad pt"><div class="ev" id="evs" role="group" aria-label="활동">${L.map(x=>`<button data-pe="${esc(x.id)}" aria-pressed="${x.id==pe}"><b>${+x.date.slice(5,7)}/${+x.date.slice(8)}</b>${esc(x.title)}</button>`).join('')}</div>${up?`<div class="up go" role="status">${up.i} / ${up.n} 올리는 중</div>`:PH?.length>=MAXP?`<div class="up go">${MAXP}장까지 올릴 수 있습니다</div>`:'<label class="up"><input type="file" id="pf" accept="image/*" multiple>사진 올리기</label>'}${upErr&&!up?`<p class="why" role="alert">${esc(upErr)}</p>`:''}${PH?`<div class="gr">${PH.map((p,i)=>`<button data-ph="${p.id}" aria-label="내 사진 ${i+1} 크게 보기"><img alt="" src="${p.url}"></button>`).join('')}</div>${PH.length?'':'<p class="m" style="padding:20px 0">사진 없음</p>'}`:`<p class="m" style="padding:20px 0">${phErr=='permission-denied'?'사진 기능이 아직 열리지 않았습니다. 선생님께 알려주세요':phErr?'사진을 불러오지 못했습니다':'불러오는 중'}</p>`}</div>`},
 me(){if(me.staff)return '<div class="pad"><h1>관리자</h1><p class="m" style="margin-top:14px">아이들에게는 여기에 봉사시간, 출석률, 활동 기록이 나옵니다</p></div>';const n=lvn(),L=E.filter(e=>my.att[e.id]),W=L.filter(went);return `<section class="me l${n}">${ic(cap(me)?'hall':TEAMS.includes(me.team)?me.team:TEAMS[0])}<h1>${esc(me.name)}</h1><p>${esc(teamOf(me))} ${LV[n-1]}</p>${me.cert?`<button class="mark" style="--w:${[,,,,130][[...me.name].length]||([...me.name].length>4?104:170)}px" data-a="cert" aria-label="드론 4종 수료"><img alt="" src="img/drone4.webp"></button>`:''}</section><div class="lad l${n}">${LV.map((t,i)=>`<span class="${i+1==n?'on':''}">${t}</span>`).join('')}</div><div class="two"><div><span class="m">봉사시간</span><b>${W.reduce((a,e)=>a+hrs(e),0)}<small>시간</small></b></div><div><span class="m">출석률</span><b>${L.length?Math.round(W.length/L.length*100)+'<small>%</small>':'-'}</b></div></div><div class="pad"><h2>활동 기록</h2>${[...L].reverse().map(e=>`<div class="li"><span class="dt"><b>${dt(e.date).getDate()}</b>${dt(e.date).getMonth()+1}월</span><span><h3>${esc(e.title)}</h3><span class="m">${went(e)?hrs(e)+'시간':'-'}</span></span><span class="st ${my.att[e.id]=='no'?'n':''}">${ST[my.att[e.id]]||''}</span></div>`).join('')||'<p class="m" style="margin-top:14px">기록 없음</p>'}${(IOS||DROID)&&!alone()?'<button class="bt" style="margin-top:28px" data-a="add">홈 화면에 추가</button>':''}</div>`}
};
// ── 홈 화면 설치 ─────────────────────────────────────
const UA=navigator.userAgent,IOS=/iPhone|iPad|iPod/.test(UA)||/Macintosh/.test(UA)&&navigator.maxTouchPoints>1,DROID=/Android/.test(UA),INAPP=/KAKAOTALK/i.test(UA)?'카톡':/Instagram|FBAN|FBAV|NAVER\(|Line\/|DaumApps|everytimeApp/i.test(UA)?'이 앱':'';
const ROOT=new URL('.',document.baseURI).href,alone=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
let ask=null,ins=alone()||!(IOS||DROID)||ls('girok27.skip')?'':INAPP?'k':IOS?'i':'a';
addEventListener('beforeinstallprompt',e=>{e.preventDefault();ask=e});
addEventListener('appinstalled',()=>{ask=null;if($('dlg').open)$('dlg').close();if(phase=='login'){ins='h';draw()}else say('설치 완료',1)});
const APPI='<span class="app"><svg viewBox="0 0 64 64" aria-hidden="true"><path d="M14 6H62L49 58H33L42 22H10z" fill="#fff"/><circle cx="17" cy="45" r="13" fill="#ef3b2d"/></svg></span>';
const steps=L=>`<ol>${L.map(([i,t,x],n)=>`<li><b>${n+1}</b><span>${t}</span><i>${ic(i)}</i>${x?`<small>${x}</small>`:''}</li>`).join('')}</ol>`;
const how=()=>IOS?steps([['share','공유 버튼 누르기',`안 보이면 ${ic('more')} 버튼 먼저`],['add','홈 화면에 추가'],['ok','오른쪽 위 추가']]):/SamsungBrowser/.test(UA)?steps([['menu','아래 메뉴 버튼'],['add','현재 페이지 추가'],['ok','홈 화면']]):steps([['dots','오른쪽 위 메뉴'],['add','홈 화면에 추가'],['ok','설치']]);
const inst=()=>lens+`<div class="ins ${ins}">${APPI}<h1>${{a:'기록 앱 설치',i:'홈 화면에 추가',k:'브라우저로 열기',h:'설치 완료'}[ins]}</h1>${ins=='a'?'<button class="bt y" data-a="put">앱 설치</button>':ins=='i'?how():ins=='h'?'<p class="m">홈 화면에서 기록을 눌러 여세요</p>':`<p class="m">${INAPP} 안에서는 설치할 수 없습니다</p>${INAPP=='카톡'||DROID?'<button class="bt y" data-a="ext">브라우저로 열기</button>':'<p class="m">주소를 복사해 사파리에 붙여넣으세요</p>'}<button class="skip" data-a="cpy">주소 복사</button>`}${ins=='k'?'':`<button class="skip" data-a="skip">${ins=='h'?'여기서 계속':'설치 없이 열기'}</button>`}</div>`;
const login=()=>ins?inst():!step?`${lens}<form class="lg" id="lf"><h1>기록 2027</h1><label class="nmf"><input id="nm" aria-label="이름" placeholder="이름" value="${esc(name)}" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="next" maxlength="20"></label><button class="bt w">다음</button></form>`:`<div class="pad ${busy?'busy':''}"><h1>${esc(name)}</h1><p class="m" style="margin-top:12px">숫자 6자리</p><div class="pin" role="status" aria-label="${pin.length}자리 입력">${[0,1,2,3,4,5].map(i=>`<i class="${i<pin.length?'f':''}"></i>`).join('')}</div><div class="key">${[1,2,3,4,5,6,7,8,9].map(k=>`<button data-k="${k}">${k}</button>`).join('')}<button class="z" data-a="back">이름 변경</button><button data-k="0">0</button><button class="z" data-a="del">지우기</button></div></div>`;
const wait=()=>stuck?'<div class="pad"><h1>인터넷 연결 없음</h1><button class="bt w" style="margin-top:24px" data-a="again">다시 시도</button></div>':'<div class="pad"><p class="m" role="status">불러오는 중</p></div>';
// 무엇이든 멈추면 검은 화면 대신 이유와 다시 시도를 보여준다
const oops=e=>{const m=String(e?.message||e||'');console.warn(e);if(phase=='login'||$('main').querySelector('h1'))return;$('main').innerHTML=`<div class="pad"><h1>열지 못했습니다</h1><p class="m" style="margin:14px 0 24px">${esc(m)}</p><button class="bt w" data-a="again">다시 시도</button></div>`};
addEventListener('error',x=>oops(x.error||x.message));addEventListener('unhandledrejection',x=>oops(x.reason));
let slow=0;
const draw=mv=>{today();const ex=$('evs')?.scrollLeft;const on=phase=='on',F=document.activeElement,D=F?.dataset&&Object.keys(F.dataset).length?[...F.attributes].filter(x=>x.name.startsWith('data-')).map(x=>`[${x.name}="${CSS.escape(x.value)}"]`).join(''):'';
 $('nav').hidden=$('who').hidden=!on;$('main').innerHTML=on?V[tab]():phase=='login'?login():wait();
 $('nav').innerHTML=[['home','홈'],['plan','일정'],['pic','사진'],['hall','전당'],['me','내 기록']].map(([k,t])=>`<button data-tab="${k}" ${k==tab?'aria-current="page"':''}>${ic(k)}${t}${k=='hall'&&on&&quizOn()?'<i class="nd" role="img" aria-label="새 퀴즈"></i>':''}</button>`).join('');
 const c=$('car');
 if(c){const L=next(),n=L.length,up=()=>{if(!c.clientWidth)return;const x=c.scrollLeft/c.clientWidth;atId=L[Math.round(x)]?.id;document.querySelectorAll('.dots button').forEach((b,i)=>i==Math.round(x)?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current'))};c.scrollLeft=Math.max(0,L.findIndex(e=>e.id==atId))*c.clientWidth;up();c.addEventListener('scroll',up,{passive:true})}
 if(on&&tab=='hall')wireHall();if(mv)moved();shot(mv);
 if(ex&&$('evs'))$('evs').scrollLeft=ex;
 if(D&&!$('dlg').open)document.querySelector(D)?.focus({preventScroll:true})};
const show=(h,b)=>{$('dlg').innerHTML=`<div class="dh"><h2>${h}</h2><button data-a="close" aria-label="닫기">${ic('x')}</button></div><div class="db">${b}</div>`;$('dlg').setAttribute('aria-label',$('dlg').querySelector('h2').textContent);if(!$('dlg').open)$('dlg').showModal()};
const detail=i=>{const e=E.find(e=>e.id==i);if(!e)return $('dlg').close();show(esc(e.title),`<p style="font-size:18px;font-weight:700;margin-bottom:12px">${fd(e.date)}</p>${facts(e)}${vote(e)}${sign(e)}<div class="ro">${ROLES.map(r=>`<div class="${e.role?.[r]?.id===me.id?'i':''}"><span>${r}</span><b>${esc(e.role?.[r]?.name||'미정')}</b></div>`).join('')}</div>`);dlg=i};
const refresh=()=>{draw();if(dlg)detail(dlg)};
const pad=()=>{const c=$('cv'),r=devicePixelRatio||1;c.width=c.clientWidth*r;c.height=c.clientHeight*r;const g=c.getContext('2d');g.scale(r,r);g.lineWidth=4;g.lineCap=g.lineJoin='round';g.strokeStyle='#111';ink=false;let on=false;const p=e=>{const b=c.getBoundingClientRect();return[(e.clientX-b.left)*c.clientWidth/b.width,(e.clientY-b.top)*c.clientHeight/b.height]};c.onpointerdown=e=>{on=true;c.setPointerCapture(e.pointerId);g.beginPath();g.moveTo(...p(e))};c.onpointermove=e=>{if(on){g.lineTo(...p(e));g.stroke();ink=true}};c.onpointerup=c.onpointercancel=()=>on=false};
const crop=c=>{const g=c.getContext('2d'),w=c.width,h=c.height,d=g.getImageData(0,0,w,h).data;let a=w,b=h,x=0,y=0;for(let j=0;j<h;j+=2)for(let i=0;i<w;i+=2)if(d[(j*w+i)*4+3]){a=Math.min(a,i);b=Math.min(b,j);x=Math.max(x,i);y=Math.max(y,j)}const m=12,o=document.createElement('canvas'),W=x-a+m*2,H=y-b+m*2,s=Math.min(1,360/W);o.width=W*s;o.height=H*s;o.getContext('2d').drawImage(c,a-m,b-m,W,H,0,0,W*s,H*s);return o.toDataURL()};
const snap=()=>{if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;const I=IRIS;I.innerHTML=`<svg viewBox="-500 -500 1000 1000" preserveAspectRatio="xMidYMid slice">${[...Array(8)].map((_,i)=>`<path style="--a:${i*45}deg" d="M-30 0 1000-420 1000 640z"/>`).join('')}</svg>`;I.showPopover();setTimeout(()=>I.hidePopover(),540)};

// ── 저장 ─────────────────────────────────────────────
const noSave=()=>say('관리자는 보기만 할 수 있습니다');let sending=0;const net=()=>{const t=!navigator.onLine?'인터넷 연결 없음':sending&&net.late?'저장 중':'';$('net').hidden=!t;$('net').textContent=t};
const send=async f=>{if(me?.staff){noSave();return false}sending++;const t=setTimeout(()=>{net.late=1;net()},2500);try{await f();return true}catch(e){send.why=e.code;console.warn(e);say(e.code=='permission-denied'?'저장할 수 없습니다':'저장하지 못했습니다. 다시 시도해 주세요');return false}finally{clearTimeout(t);if(!--sending)net.late=0;net()}};
const saveVote=async(i,v)=>{if(await send(()=>root.collection('votes').doc(i+'_'+me.id).set({eid:i,mid:me.id,v})))say(VT.find(x=>x[0]==v)[1]+' 저장됨',1)};
async function saveSign(i,img){const id=i+'_'+me.id,b=root.firestore.batch(),k={eid:i,mid:me.id};
 b.set(root.collection('ink').doc(id),{...k,img});b.set(root.collection('sigs').doc(id),{...k,at:Date.now()});if(!my.att[i])b.set(root.collection('att').doc(id),{...k,st:'ok'});
 return send(()=>b.commit())}

// ── 사진 ─────────────────────────────────────────────
// photos/{사진} 작은 그림, full/{사진} 큰 그림. 올린 본인과 직원만 읽는다. 다시 그려서 올리므로 촬영 위치 정보는 남지 않는다.
const MAXP=20;let pe=null,PH=null,phErr=false,phOff=null,phFor=null,up=null,view=null,upErr='';
const blobUrl=b=>URL.createObjectURL(new Blob([b.toUint8Array()],{type:'image/jpeg'}));
const unwatch=()=>{phOff?.();phOff=phFor=null;PH?.forEach(p=>URL.revokeObjectURL(p.url));PH=null;phErr=false};
function watch(id){if(phFor==id)return;unwatch();phFor=id;phOff=root.collection('photos').where('mid','==',me.id).where('eid','==',id).onSnapshot(LIVE,s=>{if(!PH&&s.metadata.fromCache&&s.empty)return;
  const was=new Map((PH||[]).map(p=>[p.id,p])),L=s.docs.map(d=>was.get(d.id)||{id:d.id,at:d.data().at,url:blobUrl(d.data().thumb)}).sort((a,b)=>b.at-a.at);if(PH&&L.length==PH.length&&L.every((p,i)=>p.id==PH[i].id))return;
  was.forEach((p,k)=>L.some(x=>x.id==k)||URL.revokeObjectURL(p.url));PH=L;if(view&&!L.some(p=>p.id==view))$('dlg').close();if(tab=='pic')draw()},e=>{console.warn(e);phErr=e.code||'error';PH=null;if(tab=='pic')draw()})}
const decode=async f=>{try{return await createImageBitmap(f,{imageOrientation:'from-image'})}catch{const u=URL.createObjectURL(f);try{const m=new Image;m.src=u;await m.decode();return m}finally{setTimeout(()=>URL.revokeObjectURL(u),5000)}}};
const jpeg=async(im,side,max)=>{const w=im.naturalWidth||im.width,h=im.naturalHeight||im.height,c=document.createElement('canvas');for(let q=.84,s=side;;q>.5?q-=.1:s*=.8){const k=Math.min(1,s/Math.max(w,h));c.width=Math.max(1,Math.round(w*k));c.height=Math.max(1,Math.round(h*k));const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(im,0,0,c.width,c.height);const b=await new Promise(r=>c.toBlob(r,'image/jpeg',q));if(!b)throw Error('jpeg');if(b.size<max)return new Uint8Array(await b.arrayBuffer())}};
async function upload(files){const eid=pe,room=MAXP-(PH?.length||0),F=files.slice(0,room),who=me.id,B=firebase.firestore.Blob;let n=0,bad=0,why='';up={i:0,n:F.length};
 for(const f of F){up.i++;draw();try{const im=await decode(f),img=await jpeg(im,1600,420000),thumb=await jpeg(im,560,60000);im.close?.();if(me?.id!=who)break;
   const id=root.collection('photos').doc().id,b=root.firestore.batch(),k={eid,mid:who};b.set(root.collection('full').doc(id),{...k,img:B.fromUint8Array(img)});b.set(root.collection('photos').doc(id),{...k,thumb:B.fromUint8Array(thumb),n:img.length+thumb.length,at:Date.now()});
   if(await send(()=>b.commit()))n++;else{bad+=F.length-up.i+1;why=send.why=='permission-denied'?'사진 저장이 아직 허용되지 않았습니다. 선생님께 알려주세요':send.why=='resource-exhausted'?'저장 공간이 찼습니다. 선생님께 알려주세요':'인터넷 연결을 확인해 주세요 ('+(send.why||'알 수 없음')+')';break}}catch(e){console.warn(e);bad++;why=/\.hei[cf]$/i.test(f.name)||/hei[cf]/.test(f.type)?'이 휴대폰에서는 HEIC 사진을 열 수 없습니다':'열 수 없는 파일입니다 ('+(f.type||f.name.split('.').pop())+')'}}
 up=null;upErr=why;if(!me)return;draw();const over=files.length-F.length;say(bad?`${n}장 저장됨, ${bad}장 실패`:over?`${n}장 저장됨. 활동마다 ${MAXP}장까지 올릴 수 있습니다`:`사진 ${n}장 저장됨`,!bad)}
async function look(id){const p=PH.find(p=>p.id==id),e=E.find(e=>e.id==pe);show(esc(e.title),`<img class="bigp" id="big" alt="내 사진" src="${p.url}"><button class="bt" style="margin-top:14px" data-a="delp">사진 삭제</button>`);view=id;
 try{const s=await root.collection('full').doc(id).get();if(view==id&&s.exists){const u=blobUrl(s.data().img),m=$('big');m.onload=()=>URL.revokeObjectURL(u);m.src=u}}catch(e){console.warn(e)}}

// ── 명예의 전당 ──────────────────────────────────────
// names/all 이름과 팀, hall/{달_회원} 뽑힌 회원, plays/{달_회원} 게임 점수, board/{달} 활동 점수(직원 앱이 씀). 탭을 처음 열 때부터 읽는다
let H=null,NA={},naOk=false,PL=null,BD={},plFor='',plOff=[],rt='all',offH=[],hErr=false,hAt=0,hNew=false,hv='g';const HU={};
const ymNow=()=>TODAY.slice(0,7),mo=ym=>+ym.slice(5)+'월';
const endHall=()=>{offH.forEach(f=>f());offH=[];plOff.forEach(f=>f());plOff=[];plFor='';PL=null;BD={};for(const k in HU){URL.revokeObjectURL(HU[k]);delete HU[k]}H=null;NA={};naOk=false;hErr=false;hAt=0};
const reHall=()=>{if(phase=='on'&&tab=='hall')draw()};
function onHall(){const bad=e=>{console.warn(e);hErr=e.code||'error';reHall()};
 if(!offH.length){const v={includeMetadataChanges:true};
  offH=[root.collection('hall').onSnapshot(v,s=>{if(!H&&s.metadata.fromCache)return;const L=s.docs.map(d=>({...d.data(),id:d.id})).sort((a,b)=>b.ym.localeCompare(a.ym)||a.at-b.at),key=x=>x.id+'_'+x.at;
    for(const k in HU)if(!L.some(x=>key(x)==k)){URL.revokeObjectURL(HU[k]);delete HU[k]}
    L.forEach(x=>{if(x.img)HU[key(x)]??=blobUrl(x.img);x.url=HU[key(x)]||'';delete x.img});if(JSON.stringify(H)===JSON.stringify(L))return;if(!H)hNew=true;H=L;reHall()},bad),
   root.collection('names').doc('all').onSnapshot(s=>{NA=s.exists?s.data():{};naOk=!s.metadata.fromCache||s.exists;reHall()},bad)]}
 const ym=ymNow();if(plFor!=ym){plOff.forEach(f=>f());plFor=ym;PL=null;BD={};plOff=[root.collection('plays').where('ym','==',ym).onSnapshot({includeMetadataChanges:true},s=>{if(!PL&&s.metadata.fromCache&&!s.metadata.hasPendingWrites)return;const n=Object.fromEntries(s.docs.map(d=>[d.data().mid,d.data()]));if(JSON.stringify(n)===JSON.stringify(PL))return;PL=n;reHall()},bad),
  root.collection('board').doc(ym).onSnapshot(s=>{BD=s.exists?s.data():{};reHall()},bad)]}}
V.hall=()=>{onHall();if(hErr)return `<div class="pad"><h1>명예의 전당</h1><p class="m" style="padding:20px 0">${hErr=='permission-denied'?'명예의 전당이 아직 열리지 않았습니다. 선생님께 알려주세요':'불러오지 못했습니다'}</p></div>`;if(!H||!PL)return '<div class="pad"><p class="m" role="status">불러오는 중</p></div>';
 hAt=Math.min(hAt,Math.max(0,H.length-1));const yr=H[0]?.ym.slice(0,4)||(ymNow()<'2027'?'2027':ymNow().slice(0,4)),DR=Object.entries(NA).filter(([,n])=>n.d).sort((a,b)=>a[1].name.localeCompare(b[1].name,'ko')),MS=[...new Set(H.map(h=>h.ym))];
 const top=`<div class="hd" role="group" aria-label="전당">${[['g','이번 달'],['m','촬영왕'],['d','디렉터']].map(([k,t])=>`<button data-hv="${k}" aria-pressed="${hv==k}">${t}</button>`).join('')}</div>`;
 if(hv=='g')return `<div class="hall">${top}${rankBox()}</div>`;
 if(hv=='d')return `<div class="hall dirs l3 ${hNew?'in':''}">${top}<div class="dh1">${lens27({name:'디렉터',team:'기록',lv:3,ym:yr+'-01'},'','',true)}<h1>디렉터</h1></div><div class="dr2">${DR.map(([,n])=>`<div class="plt" style="background-image:url(img/hall/plate.jpg)"><b>${esc(n.name)}</b><span>${n.since?n.since.split('-').map(Number).join('. ')+' 임명':HEAD}</span></div>`).join('')||'<p class="m">아직 디렉터가 없습니다</p>'}</div></div>`;
 const slide=(h,i)=>{const S=H.filter(x=>x.ym==h.ym),lv=LV[h.lv-1]?h.lv:1;return `<section class="sl l${lv} ${i==hAt?'on':''}">${lens27(h,h.url)}<div class="cp"><h1 style="--n:${Math.max(3,[...h.name].length)}">${esc(h.name)}</h1><p class="sub"><i></i>${esc(h.team)} ${LV[lv-1]}${S.length>1?`<small>${S.indexOf(h)+1} / ${S.length}</small>`:''}</p><p class="why2">${esc(h.why)}</p></div></section>`};
 return `<div class="hall ${hNew?'in':''}">${top}${H.length?`<div class="sw" id="sw" tabindex="0" aria-label="뽑힌 회원">${H.map(slide).join('')}</div><div class="dial" role="group" aria-label="달 고르기"><div id="dl">${MS.map(y=>`<button data-h="${H.findIndex(h=>h.ym==y)}">${mo(y)}</button>`).join('')}</div></div>`:`<div class="zero">${lens27({lv:1,ym:yr+'-01',ring:[['nm','기록 '+yr,0],...TEAMS.map((t,i)=>['',t,72*(i+1)])],dots:[36,108,180,252,324]},'')}</div>`}
 <section class="yr"><div class="t"><h2>${yr}</h2></div><div class="gd">${[...Array(12)].map((_,i)=>{const y=yr+'-'+pad2(i+1),L=H.filter(h=>h.ym==y);return L.length?`<button data-h="${H.indexOf(L[0])}"><span class="stk">${L.map(h=>lens27(h,h.url,'',true)).join('')}</span><span>${i+1}월 ${esc(L[0].name)}${L.length>1?` <span style="white-space:nowrap">외 ${L.length-1}명</span>`:''}</span></button>`:`<div><span class="cap" style="background-image:url(img/hall/cap.jpg)"><b>${i+1}</b></span><span>${i+1}월</span></div>`}).join('')}</div></section><div style="height:40px"></div></div>`};
// 옆으로 넘기면 앞테가 돌고 아래 눈금이 따라 움직인다. 같은 달에 여러 명이면 눈금은 그대로 있다
const wireHall=()=>{const s=$('sw');if(hNew)open27(document.querySelector('.hall .zero,.hall .sl.on'));hNew=false;if(!s)return;const S=[...s.children],B=[...$('dl').children],MS=[...new Set(H.map(h=>h.ym))],pos=H.map(h=>MS.indexOf(h.ym));
 const up=()=>{if(!s.clientWidth)return;const x=Math.max(0,Math.min(S.length-1,s.scrollLeft/s.clientWidth)),a=Math.floor(x),b=Math.min(S.length-1,a+1),p=pos[a]+(pos[b]-pos[a])*(x-a);S.forEach((e,i)=>e.style.setProperty('--r',still()?0:(i-x)*115));$('dl').style.transform=`translateX(${-(p+.5)*96}px)`;hAt=Math.round(x);B.forEach((e,i)=>i==pos[hAt]?e.setAttribute('aria-current','true'):e.removeAttribute('aria-current'))};
 s.scrollLeft=hAt*s.clientWidth;up();s.addEventListener('scroll',up,{passive:true});s.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();toHall(hAt+d)}})};
const toHall=i=>{const s=$('sw');s.scrollTo({left:i*s.clientWidth,behavior:still()?'auto':'smooth'})};
addEventListener('resize',()=>{const s=$('sw');if(s)s.scrollLeft=hAt*s.clientWidth});

// ── 로그인 (이름과 숫자 6자리, 계정은 관리자 앱에서 만든다) ───────────────
async function enter(){busy=true;draw();
 try{await auth.signInWithEmailAndPassword(await mailOf(name),pin)}
 catch(e){pin='';const c=e.code||'';say(c=='auth/network-request-failed'?'인터넷 연결을 확인해 주세요':c=='auth/too-many-requests'?'여러 번 틀렸습니다. 잠시 후 다시 해주세요':['auth/invalid-credential','auth/wrong-password','auth/user-not-found','auth/invalid-login-credentials','auth/user-disabled'].includes(c)?'이름이나 숫자가 맞지 않습니다':'로그인하지 못했습니다');console.warn(e)}
 busy=false;draw()}
let off=[],offMe=null,mid=null;
const clear=()=>{gShut();unwatch();endHall();pe=null;off.forEach(f=>f());off=[];offMe?.();offMe=null;mid=null;me=null;E=[];my={votes:{},att:{},sigs:{}};QO={};dlg=null;if($('dlg').open)$('dlg').close()};
const kick=()=>{if(phase=='login')return;auth.signOut();say('다시 로그인해 주세요')};
const fail=e=>{console.warn(e);if(e.code=='permission-denied')kick()};
const LIVE={includeMetadataChanges:true};
function follow(id){mid=id;off.forEach(f=>f());off=[];const got=new Set,need=5;
 const ok=k=>{got.add(k);if(got.size<need)return;if(phase!='on'){phase='on';stuck=false;tab='home';if(TOAST.matches(':popover-open'))TOAST.hidePopover();draw();scrollTo(0,0)}else refresh()};
 const on=(k,q,f)=>{let was='';off.push(q.onSnapshot(LIVE,s=>{if(!got.has(k)&&s.metadata.fromCache){stuck=true;if(phase=='wait')draw();return}const n=f(s);if(n===false)return;const j=JSON.stringify(n);if(got.has(k)&&j===was)return;was=j;ok(k)},fail))};
 on('me',root.collection('profiles').doc(id),s=>{if(!s.exists){if(!s.metadata.fromCache)kick();return false}return me={...s.data(),id}});
 on('events',root.collection('events'),s=>E=s.docs.map(d=>({...d.data(),id:d.id})).filter(e=>!e.gone).sort((a,b)=>(a.date+a.from).localeCompare(b.date+b.from)));
 for(const[k,f]of[['votes','v'],['att','st'],['sigs','at']])on(k,root.collection(k).where('mid','==',id),s=>my[k]=Object.fromEntries(s.docs.map(d=>[d.data().eid,d.data()[f]])));off.push(wireQuiz());syncPen(id)}
auth.onAuthStateChanged(u=>{clear();stuck=false;pin='';if(!u){phase='login';step=0;return draw()}phase='wait';draw();clearTimeout(slow);slow=setTimeout(()=>{if(phase=='wait'){stuck=true;draw()}},15000);
 offMe=root.collection('users').doc(u.uid).onSnapshot(LIVE,s=>{if(!s.exists){if(s.metadata.fromCache){stuck=true;draw()}else kick();return}const m=s.data().mid;if(m!=mid)follow(m)},fail)});

const pen=(id,title)=>{dlg=null;A.id=id;show(title,'<canvas id="cv"></canvas><div class="pair"><button class="bt" data-a="clr">다시</button><button class="bt w" data-a="save">저장</button></div><p class="m" style="margin-top:14px">서명을 깜빡한 날에는 선생님이 이 서명을 대신 넣을 수 있습니다</p>');pad()};
async function tapSign(i,img,b){if(b.disabled)return;b.disabled=true;b.textContent='저장 중';if(await saveSign(i,img)){if($('dlg').open)$('dlg').close();draw();snap();setTimeout(()=>say('서명 저장됨',1),420)}else refresh()}
const A={...GA,cert(){show('드론 4종',`<img class="mkb2" alt="" src="img/drone4.webp"><h1>드론 4종 수료</h1><div class="ro"><div><span>수료일</span><b>${me.cert.split('-').map(Number).join('. ')}.</b></div><div><span>소속</span><b>${esc(teamOf(me))}</b></div></div>`)},
 async put(){if(!ask)return show('앱 설치',`<div class="ins">${how()}</div>`);const e=ask;ask=null;try{await e.prompt()}catch(x){console.warn(x);A.put()}},
 ext(){location.href=INAPP=='카톡'?'kakaotalk://web/openExternal?url='+encodeURIComponent(ROOT):'intent://'+ROOT.replace(/^https?:\/\//,'')+'#Intent;scheme=https;package=com.android.chrome;end'},
 async cpy(){try{await navigator.clipboard.writeText(ROOT);say('주소 복사됨',1)}catch{show('주소 복사',`<p style="font-size:18px;user-select:all;-webkit-user-select:all;word-break:break-all">${esc(ROOT)}</p>`)}},
 skip(){ls('girok27.skip','1');ins='';draw();scrollTo(0,0)},
 add(){INAPP?show('홈 화면에 추가',`<p class="m" style="margin-bottom:18px">${INAPP} 안에서는 설치할 수 없습니다</p><button class="bt" data-a="cpy">주소 복사</button>`):IOS?show('홈 화면에 추가',`<div class="ins">${how()}</div>`):A.put()},
 async delp(){const b=document.querySelector('[data-a=delp]'),id=view;if(!b.dataset.sure){b.dataset.sure=1;b.textContent='한 번 더 누르면 삭제';b.classList.add('red');return}b.disabled=true;const w=root.firestore.batch();w.delete(root.collection('photos').doc(id));w.delete(root.collection('full').doc(id));if(await send(()=>w.commit())){if(view==id)$('dlg').close();say('사진 삭제됨',1)}else b.disabled=false},again:()=>location.reload(),back(){step=0;pin='';draw()},del(){pin=pin.slice(0,-1);draw()},close(){$('dlg').close()},clr:pad,
 out(){show('나가기','<p style="font-size:18px;margin-bottom:22px">다시 들어올 때 숫자 6자리가 필요합니다</p><div class="pair even"><button class="bt" data-a="close">취소</button><button class="bt w" data-a="bye">나가기</button></div>')},bye(){name='';setSig('');auth.signOut()},
 async reup(){const b=document.querySelector('[data-a=reup]');b.disabled=true;b.textContent='보내는 중';await syncPen(me.id);say(penBad?'전달하지 못했습니다. 선생님께 알려주세요':'서명 전달됨',!penBad);redraw()},
 mk(){pen('','서명 만들기')},
 async save(){if(!ink)return say('서명이 비어 있습니다');const i=A.id,b=document.querySelector('[data-a=save]');if(b.disabled)return;const img=crop($('cv')),kept=setSig(img);if(!i){$('dlg').close();draw();return say(kept?'서명 저장됨':'이 휴대폰에는 서명을 저장할 수 없습니다',kept)}b.disabled=true;if(await saveSign(i,img)){$('dlg').close();draw();snap();setTimeout(()=>say('서명 저장됨',1),420)}else if(b.isConnected)b.disabled=false}};
const key=k=>{if(busy||pin.length>5)return;pin+=k;draw();if(pin.length==6)enter()};
document.addEventListener('click',x=>{const b=x.target.closest('button');if(!b)return;const d=b.dataset;if(d.a)A[d.a]();else if(d.k)key(d.k);
 else if(d.tab){if(d.tab=='hall'&&tab!='hall'){hAt=0;hNew=true;hv='g'}const mv=tab!=d.tab;tab=d.tab;draw(mv);scrollTo(0,0)}else if(d.v)saveVote(d.e,d.v);
 else if(d.hv){if(hv!=d.hv){hv=d.hv;hNew=true;draw();scrollTo(0,0)}}
 else if(d.h){if(b.closest('.gd'))scrollTo({top:0,behavior:still()?'auto':'smooth'});toHall(+d.h)}else if(d.rt){rt=d.rt;draw()}
 else if(d.sign&&me.staff)noSave();
 else if(d.sign){const s=mySig();s?tapSign(d.sign,s,b):pen(d.sign,'서명')}
 else if(d.pe){pe=d.pe;upErr='';draw()}else if(d.ph)look(d.ph);
 else if(d.ev)detail(d.ev);else if(d.dot)$('car').scrollTo({left:d.dot*$('car').clientWidth,behavior:still()?'auto':'smooth'})});
document.addEventListener('submit',x=>{x.preventDefault();name=$('nm').value.trim();if(!name)return say('이름을 입력해 주세요');step=1;pin='';$('nm').blur();draw();scrollTo(0,0)});
document.addEventListener('keydown',x=>{if(phase!='login'||!step||$('dlg').open)return;if(/^\d$/.test(x.key))key(x.key);else if(x.key=='Backspace')A.del()});
$('dlg').addEventListener('close',()=>dlg=view=null);
document.addEventListener('change',x=>{if(x.target.id!='pf'||up)return;if(me.staff){x.target.value='';return noSave()}const F=[...x.target.files];if(F.length)upload(F)});
addEventListener('beforeunload',e=>{if(up)e.preventDefault()});
addEventListener('online',net);addEventListener('offline',net);net();
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&phase=='on'){const t=TODAY;today();if(t!=TODAY)draw();if(ls(sigKey()+'.up'))syncPen(me.id)}});
draw();
