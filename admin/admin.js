'use strict';
const {db:db27,root:root27}=start27();
const $=i=>document.getElementById(i),TOAST=$('toast'),IRIS=$('iris'),YEAR='2027';
let TODAY='';const today=()=>{const d=new Date();TODAY=[d.getFullYear(),pad2(d.getMonth()+1),pad2(d.getDate())].join('-')};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const P={hall:'M12 3.5l2.600 5.400 5.900.800-4.300 4.100 1.100 5.900L12 16.900l-5.300 2.800 1.100-5.900L3.500 9.700l5.900-.800z',home:'M4 10.500 12 4l8 6.500V20h-5.500v-6h-5v6H4z',plan:'M4 6h16v14H4zM4 10.500h16M8.500 3.500V8M15.500 3.500V8',members:'M9 11.500a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7zM2.500 20c0-3.500 2.900-5.500 6.500-5.500s6.500 2 6.500 5.500M16 5a3.300 3.300 0 0 1 0 6.200M18 14.900c2.200.7 3.500 2.500 3.500 5.100',stats:'M4 4.500h16v15H4zM4 9.500h16M4 14.500h16M10 4.500v15',clock:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7.500V12l3 2',pin:'M12 21s7-6 7-11.500A7 7 0 0 0 5 9.500C5 15 12 21 12 21zM12 12a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5z',next:'m9.500 6 6 6-6 6',prev:'m14.500 6-6 6 6 6',x:'M6 6l12 12M18 6 6 18',plus:'M12 5v14M5 12h14',t0:'M3 7h12v10H3zM15 10.500l6-3v9l-6-3',t1:'M6 4v16M12 4v16M18 4v16M3.500 9h5M9.500 15h5M15.500 7.500h5',t2:'M3 7.500h4.500L9 5h6l1.500 2.500H21V19H3zM12 16.500a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7z',t3:'M3 6h18v12H3zM3 10h18M9 10v8M15 6v4M12.500 13.500h5',pen:'M4 20l1-4.500L16 4.500l3.500 3.500L8.500 19z'};
const face=m=>ic('t'+Math.max(0,TEAMS.indexOf(m.team)));
const ic=n=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${P[n]}"/></svg>`;
const WD='일월화수목금토',dt=s=>{const[y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)},pad2=n=>String(n).padStart(2,'0');
const fd=s=>{const d=dt(s);return `${d.getMonth()+1}월 ${d.getDate()}일 ${WD[d.getDay()]}요일`};
const TEAMS=['촬영팀','중계팀','사진팀','편집팀'],LV=['루키','프로듀서','디렉터'],GEAR=['카메라 본체','배터리와 충전기','메모리카드','삼각대','무선 마이크','조끼'],ROLES=['캠 1','캠 2','비디오 믹서','OBS 송출','사진','편집'],ST=[['ok','출석'],['late','지각'],['no','결석']],VT=[['yes','참석'],['maybe','미정'],['no','불참']];
today();
let D={M:[],E:[]},tab='att',team='전체',lvf=0,q='',mon=TODAY.startsWith(YEAR)?TODAY.slice(0,7):YEAR+(TODAY<YEAR?'-01':'-12'),sel=null,dlg=null,undo=null,tt,ink=false;
// 지운 회원과 일정은 gone 표시만 하고 남겨 둔다 (지난 출석과 봉사시간 보존, 되돌리기)
const act=()=>D.M.filter(m=>!m.gone),evs=()=>D.E.filter(e=>!e.gone),mem=i=>D.M.find(m=>m.id==i),ev=i=>evs().find(e=>e.id==i),sorted=()=>evs().sort((a,b)=>(a.date+a.from).localeCompare(b.date+b.from));
const mins=t=>{const[h,m]=(t||'0:0').split(':').map(Number);return h*60+m},hrs=e=>e.from&&e.to?Math.max(0,Math.min(8,Math.floor((mins(e.to)-mins(e.from))/30)/2)):0;
const lvn=m=>LV[m.lv-1]?+m.lv:1,pt=n=>`<span class="lv l${n}">${LV[n-1]}</span>`;
const went=(e,m)=>e.att[m]=='ok'||e.att[m]=='late',roster=e=>D.M.filter(m=>!m.gone||e.att[m.id]).sort((a,b)=>a.name.localeCompare(b.name,'ko')),cnt=(o,v,L)=>L.filter(m=>o[m.id]==v).length;
const past=()=>sorted().filter(e=>Object.keys(e.att).length),sumH=m=>evs().reduce((s,e)=>s+(went(e,m.id)?hrs(e):0),0),rate=m=>{const K=evs().filter(e=>e.att[m.id]);return K.length?Math.round(K.filter(e=>went(e,m.id)).length/K.length*100)+'%':'-'};
const route=()=>location.hash.slice(1)||'home',cur=()=>ev(route().slice(2));
const LG=['<path d="M14 6H62L49 58H33L42 22H10z" fill="currentColor"/><circle class="dot" cx="17" cy="45" r="13" fill="#ef3b2d"/>'];let lg=0;
const still=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const logo=()=>{document.querySelectorAll('.mk').forEach(x=>x.innerHTML=LG[lg]);document.querySelectorAll('[data-logo]').forEach((b,i)=>{b.innerHTML=`<svg viewBox="0 0 64 64" aria-hidden="true">${LG[i]}</svg>`;b.setAttribute('aria-pressed',i==lg)})};
const NF=30,FR=[];let fr0=0;const load=()=>{if(FR.length)return;for(let i=0;i<NF;i++){const m=new Image;m.onload=()=>paint(fr0);m.src=`../img/f/${pad2(i)}.jpg`;FR.push(m)}};
const paint=f=>{fr0=f;const c=document.querySelector('.hero canvas.ln');if(!c)return;let k=Math.max(0,Math.min(NF-1,Math.round(f))),b=-1;for(let d=0;d<NF&&b<0;d++)for(const j of[k-d,k+d])if(b<0&&FR[j]?.complete&&FR[j].naturalWidth)b=j;if(b<0||c.dataset.f==b)return;c.dataset.f=b;c.getContext('2d').drawImage(FR[b],0,0,1600,750)};
const sweep=()=>{if(still())return;const w=$('wipe3');w.className='';void w.offsetWidth;w.className='go'};
const go=r=>{if(route()!=r&&['home','plan','members','hall','stats'].includes(r)||r.startsWith('a-')&&!route().startsWith('a-'))sweep();if(route()!=r)location.hash=r;draw();scrollTo(0,0)};
const say=(t,back)=>{undo=back||null;const T=TOAST;T.innerHTML=`<span>${esc(t)}</span>${back?'<button data-a="undo">되돌리기</button>':''}`;if(T.matches(':popover-open'))T.hidePopover();T.showPopover();clearTimeout(tt);tt=setTimeout(()=>T.matches(':popover-open')&&T.hidePopover(),5000)};
const keep=()=>{const b=flat(D);let a;queueMicrotask(()=>a=flat(D));return()=>{const c=flat(D);for(const k of new Set([...Object.keys(a),...Object.keys(b)]))if(a[k]!==b[k])b[k]===undefined?delete c[k]:c[k]=b[k];D=grow(c);draw()}};
const sub=m=>[m.school,m.grade?m.grade+'학년':''].filter(Boolean).join(' ');
const facts=e=>`<div class="facts"><div>${ic('clock')}${esc(e.from)} ~ ${esc(e.to)}</div><div>${ic('pin')}${esc(e.place||'장소 미정')}</div></div>`;
const item=e=>{const L=roster(e),d=dt(e.date),y=cnt(e.vote,'yes',L);return `<button class="li${e.date==TODAY?' hot':''}" data-go="a-${esc(e.id)}"><span class="date"><b>${d.getDate()}</b>${d.getMonth()+1}월 ${WD[d.getDay()]}</span><span><h3>${esc(e.title)}</h3><span class="m">${esc(e.from)} ${esc(e.place||'장소 미정')}</span></span><span class="m">${e.date==TODAY?'<b class="live">오늘</b>':e.date<TODAY?`${L.filter(m=>went(e,m.id)).length}명 참여`:y?`${y}명 참석`:'투표 전'}</span></button>`};
const emp=(h,p,b,a)=>`<div class="emp"><h2>${h}</h2><p>${p}</p><button class="b p" data-a="${a}">${b}</button></div>`;
const cal=()=>{const[y,m]=mon.split('-').map(Number),f=new Date(y,m-1,1).getDay(),n=new Date(y,m,0).getDate();let h=[...WD].map(w=>`<span>${w}</span>`).join('');
 for(let i=0;i<f;i++)h+='<div></div>';
 for(let d=1;d<=n;d++){const x=`${mon}-${pad2(d)}`;h+=`<div class="c${x==TODAY?' now2':''}"><i>${d}</i>${sorted().filter(e=>e.date==x).map(e=>`<button class="e" data-go="a-${esc(e.id)}" aria-label="${esc(e.title)}">${esc(e.title)}</button>`).join('')}</div>`}
 return `<div class="cal big">${h}</div>`};
const band=(img,h,side='',up='')=>`<div class="band" style="background-image:url('${img}')"><div class="in"><div>${up}${h}</div>${side?`<div class="row">${side}</div>`:''}</div></div>`;
const day=x=>Math.round((dt(x)-new Date(+YEAR,0,1))/864e5),inY=()=>sorted().filter(e=>e.date.startsWith(YEAR));
const heroTx=e=>`<span class="wh${e.date==TODAY?' now3':''}">${e.date==TODAY?'오늘 ':''}${fd(e.date)}</span><h1>${esc(e.title)}</h1>${facts(e)}${e.memo?`<p class="memo">${esc(e.memo)}</p>`:''}<div class="row"><button class="b p" data-go="a-${esc(e.id)}" data-tab="att">출석부 열기</button><button class="b o" data-kiosk="${esc(e.id)}">서명 받기</button></div>`;
const roles=e=>ROLES.map(x=>`<button data-go="a-${esc(e.id)}" data-tab="crew"><span>${x}</span>${e.role[x]&&mem(e.role[x])?`<b>${esc(mem(e.role[x]).name)}</b>`:'<b class="none">미정</b>'}</button>`).join('');
let spin=0;const dial=()=>{const S=document.querySelector('.scale');if(!S)return paint(0);const B=[...S.querySelectorAll('button')],x0=+B[0].dataset.x,x1=+B.at(-1).dataset.x;
 const near=()=>{const c=S.scrollLeft;let k=B[0];for(const b of B)if(Math.abs(b.dataset.x-c)<Math.abs(k.dataset.x-c))k=b;return k};let tick=0;
 const upd=()=>{tick=0;const k=near();if(!spin)paint(x1>x0?(S.scrollLeft-x0)/(x1-x0)*(NF-1):0);if(k.dataset.pick!=sel){sel=k.dataset.pick;const e=ev(sel),t=$('htx');t.classList.remove('swap');t.innerHTML=heroTx(e);void t.offsetWidth;t.classList.add('swap');$('hro').innerHTML=roles(e)}B.forEach(b=>b.classList.toggle('on',b==k))};
 const at=B.find(b=>b.dataset.pick==sel);S.scrollLeft=+at.dataset.x;upd();paint(x1>x0?(+at.dataset.x-x0)/(x1-x0)*(NF-1):0);S.addEventListener('scroll',()=>tick||=requestAnimationFrame(upd),{passive:true});
 dial.to=b=>b&&S.scrollTo({left:+b.dataset.x,behavior:still()?'auto':'smooth'});dial.step=n=>dial.to(B[B.findIndex(b=>b.dataset.pick==sel)+n])};
const V={
home(){
 if(!act().length&&!evs().length)return `<section class="hero"><img alt="" src="../img/f/08.jpg"><div class="tx"><h1>2027</h1><div class="row"><button class="b p" data-a="newM">회원 등록</button><button class="b o" data-a="newE">일정 등록</button></div></div></section>`;
 const Y=inY();if(!Y.some(e=>e.id==sel))sel=(Y.find(e=>e.date>=TODAY)||Y.at(-1))?.id;
 const n=sorted().find(e=>e.date>=TODAY),L=n?roster(n):[],T=[],e=ev(sel);
 if(n){const a=L.filter(m=>!n.vote[m.id]).length,g=GEAR.filter(x=>!n.gear[x]).length;if(a)T.push([`투표 미응답 ${a}명`,n.id,'vote']);if(g)T.push([`장비 미확인 ${g}개`,n.id,'crew'])}
 evs().filter(e=>e.date<TODAY).forEach(e=>{const k=roster(e).filter(m=>went(e,m.id)&&!e.sig[m.id]).length;if(k)T.push([`${esc(e.title)} 서명 누락 ${k}명`,e.id,'att'])});
 const B=act().filter(m=>m.birth?.slice(5,7)==TODAY.slice(5,7));
 return `<section class="hero"><canvas class="ln" width="1600" height="750" aria-hidden="true"></canvas><div class="tx" id="htx">${e?heroTx(e):'<h1>2027</h1><div class="row"><button class="b p" data-a="newE">일정 등록</button></div>'}</div>${Y.length?`<div class="dial"><button class="ic" data-step="-1" aria-label="이전 활동">${ic('prev')}</button><button class="ic" data-step="1" aria-label="다음 활동">${ic('next')}</button><div class="scale" aria-label="2027년 활동 눈금"><div class="track"><div class="tk"></div>${[...Array(12)].map((_,i)=>`<span style="left:calc(50% - 2190px + ${day(`2027-${pad2(i+1)}-01`)*12}px)">${i+1}월</span>`).join('')}${Y.map(e=>`<button data-pick="${esc(e.id)}" data-x="${day(e.date)*12}" style="left:calc(50% - 2190px + ${day(e.date)*12}px)" aria-label="${fd(e.date)} ${esc(e.title)}">${dt(e.date).getDate()}</button>`).join('')}</div></div></div>`:''}</section>
 ${e?`<div class="cells" id="hro">${roles(e)}</div>`:''}
 <div class="sec two bigl"><section><div class="row sp" style="margin-bottom:18px"><h2>다음 일정</h2><button class="t" data-a="newE">일정 등록</button></div>${sorted().filter(e=>e.date>=TODAY).slice(0,4).map(item).join('')||'<p class="m">등록된 일정 없음</p>'}</section><section>${T.length?`<h2 style="margin:6px 0 10px">할 일</h2>${T.map(([t,i,k])=>`<button class="do" data-go="a-${esc(i)}" data-tab="${k}"><span>${t}</span>${ic('next')}</button>`).join('')}`:''}${B.length?`<h2 style="margin:44px 0 10px">이번 달 생일</h2>${B.map(m=>`<p style="font-size:17px">${esc(m.name)} <span class="m">${+m.birth.slice(8)}일</span></p>`).join('')}`:''}</section></div>`},
plan(){const L=sorted().filter(e=>e.date.startsWith(mon)),[y,m]=mon.split('-');return band('../img/top.jpg',`<h1>${y=='2027'?'':y+'년 '}${+m}월</h1>`,`<button class="ic arr" data-mon="-1" aria-label="이전 달">${ic('prev')}</button><button class="ic arr" data-mon="1" aria-label="다음 달">${ic('next')}</button><button class="b p" data-a="newE">일정 등록</button>`)+`<div class="sec">${cal()}<h2 style="margin:52px 0 8px">활동 목록</h2>${L.map(item).join('')||'<p class="m">등록된 일정 없음</p>'}</div>`},
members(){if(!act().length)return band('../img/top.jpg','<h1>회원</h1>')+`<div class="sec">${emp('등록된 회원 없음','','회원 등록','newM')}</div>`;return band('../img/top.jpg',`<h1>회원 ${act().length}명</h1>`,'<button class="b o" data-a="nums">앱 번호</button><button class="b p" data-a="newM">회원 등록</button>')+`<div class="sec"><div class="lvs">${LV.map((t,i)=>`<button class="l${i+1}" data-lv="${i+1}" aria-pressed="${lvf==i+1}" aria-label="${t} ${act().filter(m=>lvn(m)==i+1).length}명"><span>${t}</span><b>${act().filter(m=>lvn(m)==i+1).length}<small>명</small></b></button>`).join('')}</div><div class="row sp" style="margin-bottom:18px;gap:14px"><div class="chips">${['전체',...TEAMS].map(t=>`<button data-team="${t}" aria-pressed="${t==team}">${t}</button>`).join('')}</div><input id="q" type="search" placeholder="이름이나 학교" aria-label="회원 찾기" value="${esc(q)}" class="find"></div><div id="ml">${ml()}</div></div>`},
stats(){const E=past(),L=act();return band('../img/macro.jpg','<h1>연간 출석표</h1>','<button class="b o" data-a="copy">엑셀 복사</button>')+`<div class="sec">${E.length&&L.length?`<div class="tw"><table class="mx"><thead><tr><th>이름</th>${E.map(e=>`<th>${+e.date.slice(5,7)}/${+e.date.slice(8)}<br><span style="color:#fff">${esc(e.title)}</span></th>`).join('')}<th class="tot">출석률</th><th class="tot">봉사시간</th></tr></thead><tbody>${L.map(m=>`<tr><td>${esc(m.name)}</td>${E.map(e=>`<td class="${e.att[m.id]||''}">${(ST.find(s=>s[0]==e.att[m.id])||[,'-'])[1]}</td>`).join('')}<td class="tot">${rate(m)}</td><td class="tot">${sumH(m)}시간</td></tr>`).join('')}</tbody></table></div>`:'<p class="m">출석 기록 없음</p>'}</div>`},
act(id){const e=ev(id);if(e){ink4(id);phn4(id)}if(!e)return `<div class="sec">${emp('삭제된 일정','','새 일정 등록','newE')}</div>`;
 const L=roster(e);
 const B={att:()=>`<div class="row sp" style="margin-bottom:6px"><span></span><button class="t" data-a="all">남은 회원 모두 출석</button></div>${L.map(m=>`<div class="at"><div><h3>${esc(m.name)}</h3><span class="m">${esc(sub(m))}${e.sig[m.id]&&BY[e.id+'_'+m.id]?' · 서명 대신 넣음':''}</span></div><div class="sg">${ST.map(([k,t])=>`<button data-s="${k}" data-m="${esc(m.id)}" aria-pressed="${e.att[m.id]==k}" aria-label="${esc(m.name)} ${t}">${t}</button>`).join('')}</div><button class="sig ${e.sig[m.id]?'on':''}" data-sig="${esc(m.id)}" aria-label="${esc(m.name)} 서명">${e.sig[m.id]?(INK[e.id+'_'+m.id]?`<img alt="" src="${esc(INK[e.id+'_'+m.id])}">`:'<em>완료</em>'):'서명'}</button></div>`).join('')||'<p class="m">등록된 회원 없음</p>'}`,
 vote:()=>`<div class="row sp" style="margin-bottom:6px"><span class="m">${VT.map(([k,t])=>`${t} ${cnt(e.vote,k,L)}명`).join(', ')}, 미응답 ${L.filter(m=>!e.vote[m.id]).length}명</span><button class="t" data-a="stu">회원 화면</button></div>${L.map(m=>`<div class="at" style="grid-template-columns:minmax(0,1fr) min(282px,62%)"><h3>${esc(m.name)}</h3><div class="sg" style="grid-column:auto;order:0">${VT.map(([k,t])=>`<button data-v="${k}" data-m="${esc(m.id)}" aria-pressed="${e.vote[m.id]==k}" aria-label="${esc(m.name)} ${t}">${t}</button>`).join('')}</div></div>`).join('')}`,
 crew:()=>`<div class="two"><section><h2>역할</h2>${ROLES.map(r=>`<label class="fr"><span>${r}</span><select id="r-${r.replace(' ','')}" data-role="${r}"><option value="">정하지 않음</option>${L.filter(m=>e.vote[m.id]!='no'||e.role[r]==m.id).map(m=>`<option value="${esc(m.id)}" ${e.role[r]==m.id?'selected':''}>${esc(m.name)} (${LV[lvn(m)-1]})</option>`).join('')}</select></label>`).join('')}</section><section><h2>장비</h2>${GEAR.map((g,i)=>`<label class="fr"><input type="checkbox" id="g${i}" data-gear="${g}" ${e.gear[g]?'checked':''}><span>${g}</span></label>`).join('')}</section></div>`}[['vote','crew'].includes(tab)?tab:'att']();
 const N=(t,n)=>`<div><span>${t}</span><b>${n}<small>/ ${L.length}</small></b></div>`;
 return band('../img/macro.jpg',`<h1>${esc(e.title)}</h1><div class="facts" style="margin-top:16px"><div>${fd(e.date)}</div></div>${facts(e)}${e.memo?`<p>${esc(e.memo)}</p>`:''}`,`<button class="b p" data-kiosk="${esc(e.id)}">서명 받기</button><button class="b o" data-a="pho">사진${PHN[e.id]!=null?` ${PHN[e.id]}`:''}</button><button class="b o" data-a="sheet">서명부</button><button class="b o" data-a="editE">수정</button>`,`<button class="bk" data-go="plan">${ic('prev')}일정</button>`)+`<div class="cells four">${N('출석',cnt(e.att,'ok',L))}${N('지각',cnt(e.att,'late',L))}${N('결석',cnt(e.att,'no',L))}${N('서명',L.filter(m=>e.sig[m.id]).length)}</div><div class="sec" style="padding-top:30px"><div class="tabs">${[['att','출석'],['vote','참석투표'],['crew','역할과 장비']].map(([k,t])=>`<button data-t="${k}" aria-pressed="${tab==k}">${t}</button>`).join('')}</div>${B}</div>`}
};
const ml=()=>{const L=act().filter(m=>(team=='전체'||m.team==team)&&(!lvf||lvn(m)==lvf)&&(m.name+m.school).includes(q.trim())).sort((a,b)=>a.name.localeCompare(b.name,'ko'));
 return L.length?`<table class="desk"><thead><tr><th>이름</th><th>등급</th><th>팀</th><th>학교</th><th>연락처</th><th class="r">출석률</th><th class="r">봉사시간</th></tr></thead><tbody>${L.map(m=>`<tr data-mem="${esc(m.id)}"><td><button class="n" data-mem="${esc(m.id)}"><span class="av l${lvn(m)}">${face(m)}</span>${esc(m.name)}</button></td><td>${pt(lvn(m))}</td><td>${esc(m.team)}</td><td>${esc(sub(m))}</td><td>${esc(m.phone)}</td><td class="r">${rate(m)}</td><td class="r">${sumH(m)}시간</td></tr>`).join('')}</tbody></table><div class="mob">${L.map(m=>`<button class="li" data-mem="${esc(m.id)}"><span class="av l${lvn(m)}" style="margin:0">${face(m)}</span><span><h3>${esc(m.name)}</h3><span class="m">${esc(m.team)}, ${esc(sub(m))}</span></span>${pt(lvn(m))}</button>`).join('')}</div>`:'<p class="m" style="padding:24px 0">검색 결과 없음</p>'};
const draw=()=>{today();sync();const A=document.activeElement,S=A?.id?'#'+A.id:A?.dataset&&Object.keys(A.dataset).length?A.tagName+[...A.attributes].filter(x=>x.name.startsWith('data-')).map(x=>`[${x.name}="${CSS.escape(x.value)}"]`).join(''):'';
 const r=route(),a=r.startsWith('a-'),k=a?'act':['plan','members','hall','stats'].includes(r)?r:'home';$('nav').innerHTML=[['home','홈'],['plan','일정'],['members','회원'],['hall','전당'],['stats','출석표']].map(([i,t])=>`<button data-go="${i}" ${i==k||a&&i=='plan'?'aria-current="page"':''}>${ic(i)}${t}</button>`).join('');$('main').innerHTML=V[k](r.slice(2));dial();if(S&&!$('dlg').open)document.querySelector(S)?.focus({preventScroll:true});if(S=='#q'){const i=$('q');i?.setSelectionRange(q.length,q.length)}};
const F=(n,t,v,x='',w='')=>`<label class="f ${w}">${t}<input id="f-${n}" name="${n}" value="${esc(v)}" ${x}></label>`,O=(n,t,L,v)=>`<label class="f">${t}<select id="f-${n}" name="${n}">${L.map(o=>`<option ${o==v?'selected':''}>${o}</option>`).join('')}</select></label>`;
const head=t=>`<div class="dh"><h2>${t}</h2><button class="ic" data-a="close" aria-label="닫기">${ic('x')}</button></div>`,foot=d=>`<div class="w df">${d?`<button type="button" class="t" data-a="${d}" style="margin-right:auto;color:var(--red)">삭제</button>`:''}<button class="b p">저장</button></div>`;
const canvas=`<canvas id="cv"></canvas><div class="df"><button class="b o" data-a="clr" style="margin-right:auto">다시 쓰기</button><button class="b p" data-a="saveS">서명 저장</button></div>`;
const APP=new URL('../',location.href).href;
const K={
 M(id){const m=mem(id)||{grade:1,team:TEAMS[0]};return[head(id?'회원 정보 수정':'회원 등록')+`<div class="db"><form data-f="M">${F('name','이름',m.name,'required autocomplete="off"')}${F('birth','생년월일',m.birth,'type="date"')}${F('school','학교',m.school)}${O('grade','학년',[1,2,3,4,5,6],m.grade)}${F('phone','연락처',m.phone,'type="tel"')}${F('guard','보호자 연락처',m.guard,'type="tel"')}${O('team','팀',TEAMS,m.team)}<label class="f">등급<select id="f-lv" name="lv">${LV.map((t,i)=>`<option value="${i+1}" ${lvn(m)==i+1?'selected':''}>${t}</option>`).join('')}</select></label><label class="f w">메모<textarea id="f-note" name="note" rows="2">${esc(m.note)}</textarea></label>${foot(id&&'delM')}</form></div>`]},
 E(id){const e=ev(id)||{date:TODAY,from:'14:00',to:'16:00'};return[head(id?'일정 수정':'일정 등록')+`<div class="db"><form data-f="E">${F('title','활동 이름',e.title,'required','w')}${F('date','날짜',e.date,'type="date" required','w')}${F('from','시작',e.from,'type="time" required')}${F('to','끝',e.to,'type="time" required')}${F('place','장소',e.place,'','w')}<label class="f w">안내 사항<textarea id="f-memo" name="memo" rows="3" placeholder="모이는 시간, 준비물">${esc(e.memo)}</textarea></label>${foot(id&&'delE')}</form></div>`]},
 V(id){const m=mem(id),E=sorted().filter(e=>e.att[id]);return[head('회원 카드')+`<div class="db"><div class="row"><span class="av big l${lvn(m)}">${face(m)}</span><div><h1 style="font-size:32px;margin:0">${esc(m.name)}</h1><span class="m">${esc(sub(m))}</span></div></div><div class="lvc">${pt(lvn(m))}${lvn(m)<3?`<button class="b o" data-a="up">${LV[lvn(m)]}로 승급</button>`:''}</div><dl class="kv"><dt>팀</dt><dd>${esc(m.team)}</dd><dt>생년월일</dt><dd>${esc(m.birth||'입력 안 함')}</dd><dt>연락처</dt><dd>${esc(m.phone||'입력 안 함')}</dd><dt>보호자</dt><dd>${esc(m.guard||'입력 안 함')}</dd><dt>봉사시간</dt><dd>${sumH(m)}시간</dd><dt>앱 번호</dt><dd class="num">${has(m)?`<b>${pinf(PIN[id].pin)}</b><button class="t" data-a="renum">새 번호</button>`:`<button class="t" data-a="num">번호 만들기</button>`}</dd>${m.note?`<dt>메모</dt><dd>${esc(m.note)}</dd>`:''}</dl><h2>활동 기록</h2>${E.map(e=>`<div class="fr"><span>${esc(e.title)}<br><span class="m">${fd(e.date)}</span></span><span style="flex:none" class="${e.att[id]=='no'?'bad':'m'}">${ST.find(s=>s[0]==e.att[id])[1]}</span></div>`).join('')||'<p class="m">기록 없음</p>'}<button class="b o" data-a="editM" style="margin-top:20px">정보 수정</button></div>`,'side']},
 S(id){return[head(esc(mem(id).name)+' 서명')+`<div class="db"><div id="pen"></div>${canvas}</div>`]},
 K(id){const e=ev(id),L=roster(e),m=dlg.who&&mem(dlg.who);return[head(esc(e.title))+`<div class="db">${m?`<h1>${esc(m.name)} 서명</h1>${canvas}<button class="t" data-who="">이름 다시 선택</button>`:`<h1>이름 선택</h1><p class="m">서명 ${L.filter(x=>e.sig[x.id]).length} / ${L.length}</p><div class="names">${L.map(x=>`<button data-who="${esc(x.id)}" class="${e.sig[x.id]?'done':''}">${esc(x.name)}<small>${e.sig[x.id]?'서명 완료':esc(sub(x))}</small></button>`).join('')}</div>`}</div>`,'full']},
 T(id){const e=ev(id),m=dlg.who&&mem(dlg.who);return[head('참석투표')+`<div class="db"><h1 style="font-size:32px;margin-bottom:12px">${esc(e.title)}</h1><p style="margin-bottom:8px">${fd(e.date)}</p>${facts(e)}${m?`<h2 style="margin-top:26px">${esc(m.name)}</h2><div style="display:grid;gap:8px;margin:14px 0">${[['yes','참석'],['maybe','미정'],['no','불참']].map(([k,t])=>`<button class="b ${e.vote[m.id]==k?'k':'o'}" data-v="${k}" data-m="${esc(m.id)}" style="min-height:54px">${t}</button>`).join('')}</div><button class="t" data-who="">이름 다시 선택</button>`:`<h2 style="margin-top:26px">이름 선택</h2><div class="names">${roster(e).map(x=>`<button data-who="${esc(x.id)}" style="min-height:60px;font-size:16px">${esc(x.name)}</button>`).join('')}</div>`}</div>`]},
 W(id){const e=ev(id),i=dlg.who?PW?.findIndex(p=>p.id==dlg.who)??-1:-1,p=PW?.[i],nm=x=>esc(mem(x.mid)?.name||'삭제한 회원'),L=PW||[],big=TOT.b>7e8;return[head(p?nm(p):'사진')+`<div class="db">${p?`<img class="bigp" id="big" alt="${nm(p)} 회원이 올린 사진" src="${p.url}"><div class="row" style="margin-top:14px"><button class="b o" data-who="">목록</button><button class="ic arr" data-who="${L[i-1]?.id||''}" ${i?'':'disabled'} aria-label="이전 사진">${ic('prev')}</button><button class="ic arr" data-who="${L[i+1]?.id||''}" ${L[i+1]?'':'disabled'} aria-label="다음 사진">${ic('next')}</button><button class="b p" data-a="oneW" style="margin-left:auto">내려받기</button><button class="t" data-a="delW" style="color:var(--red)">삭제</button></div>`:`<div class="row sp"><p style="font-weight:700">${esc(e.title)}</p>${L.length?`<button class="b p" data-a="zipW" ${zipping?'disabled':''}>${zipping||`${L.length}장 모두 내려받기`}</button>`:''}</div>${lost?.eid==id?'<button class="b o" data-a="backW" style="margin-top:14px">삭제한 사진 되돌리기</button>':''}${L.length?`<div class="phg">${L.map((x,i)=>`<button data-who="${x.id}" aria-label="${nm(x)} 사진 ${i+1}"><img alt="" src="${x.url}"><span>${nm(x)}</span></button>`).join('')}</div>`:`<p class="m" style="margin-top:14px">${PW?'사진 없음':phErr?'사진을 불러오지 못했습니다':'불러오는 중'}</p>`}${TOT.n?`<p class="m ${big?'bad':''}" style="margin-top:18px">2027년 사진 ${TOT.n}장, ${Math.max(1,Math.round(TOT.b/1e6))}MB${big?'. 저장 공간이 거의 찼습니다. 지난 활동 사진을 내려받은 뒤 지워주세요':''}</p>`:''}`}</div>`,'wide']},
 Y(){return[head('청소년 앱')+`<div class="db yb"><img alt="청소년 앱 QR" src="../img/qr.svg"><p>${esc(APP.replace('https://','').replace(/\/$/,''))}</p><div class="df"><button class="b o" data-a="ylink">주소 복사</button><a class="b p" href="${esc(APP)}" target="_blank" rel="noopener">열기</a></div></div>`]},
 N(){const L=act().sort((a,b)=>a.name.localeCompare(b.name,'ko')),H=L.filter(has),n=L.length-H.length;return[head('앱 번호')+`<div class="df noprint" style="padding:0 28px 18px;margin:0">${n?`<button class="b o" data-a="numall" ${making?'disabled':''}>${making?'만드는 중':`번호 없는 ${n}명 만들기`}</button>`:''}${H.length?'<button class="b p" data-a="print">인쇄</button>':''}</div>${H.length?`<div class="slips">${H.map(m=>`<div><img alt="" src="../img/qr.svg"><div><span>기록 2027</span><h3>${esc(m.name)}</h3><b>${pinf(PIN[m.id].pin)}</b><small>chc4380-alt.github.io/girok</small></div></div>`).join('')}</div>`:''}`,'wide']},
 P(id){const e=ev(id);ink4(id);const L=roster(e).filter(m=>went(e,m.id));return[head('서명부')+`<div class="df noprint" style="padding:0 28px 18px;margin:0"><button class="b p" data-a="print">인쇄</button></div><div class="tw"><div class="a4"><h2>2027년 청소년사진영상동아리 기록 서명부</h2><p>활동명: ${esc(e.title)}</p><p>일시: ${e.date.slice(0,4)}년 ${fd(e.date)} ${esc(e.from)}~${esc(e.to)}</p><p>장소: ${esc(e.place)}</p><table><thead><tr>${['순번','이름','학교/학년','생년월일','연락처','서명'].map(t=>`<th>${t}</th>`).join('')}</tr></thead><tbody>${L.map((m,i)=>`<tr><td>${i+1}</td><td>${esc(m.name)}</td><td>${esc(sub(m))}</td><td>${esc((m.birth||'').slice(2).replaceAll('-',''))}</td><td>${esc(m.phone)}</td><td style="width:120px">${INK[e.id+'_'+m.id]?`<img alt="서명" src="${esc(INK[e.id+'_'+m.id])}">`:''}</td></tr>`).join('')||'<tr><td colspan="6">출석한 회원이 없습니다</td></tr>'}</tbody></table><p>&nbsp;</p><p>광양시청소년문화센터</p></div></div>`,'wide']}
};
const open=(kind,id,who,vals)=>{dlg={kind,id,who};const[h,c='']=K[kind](id),x=$('dlg');x.className=c;x.innerHTML=h;x.setAttribute('aria-label',x.querySelector('h2')?.textContent||'');if(vals)for(const k in vals){const f=$('f-'+k);if(f)f.value=vals[k]}if(!x.open)x.showModal();if($('cv'))pad();if(kind=='W'&&who)bigW(who);if(kind=='S')penS(id)};
const pad=()=>{const c=$('cv'),r=devicePixelRatio||1;c.width=c.clientWidth*r;c.height=c.clientHeight*r;const g=c.getContext('2d');g.scale(r,r);g.lineWidth=4;g.lineCap=g.lineJoin='round';g.strokeStyle='#111';ink=false;let on=false;const p=e=>{const b=c.getBoundingClientRect();return[(e.clientX-b.left)*c.clientWidth/b.width,(e.clientY-b.top)*c.clientHeight/b.height]};c.onpointerdown=e=>{on=true;c.setPointerCapture(e.pointerId);g.beginPath();g.moveTo(...p(e))};c.onpointermove=e=>{if(on){g.lineTo(...p(e));g.stroke();ink=true}};c.onpointerup=c.onpointercancel=()=>on=false};
const crop=c=>{const g=c.getContext('2d'),w=c.width,h=c.height,d=g.getImageData(0,0,w,h).data;let a=w,b=h,x=0,y=0;for(let j=0;j<h;j+=2)for(let i=0;i<w;i+=2)if(d[(j*w+i)*4+3]){a=Math.min(a,i);b=Math.min(b,j);x=Math.max(x,i);y=Math.max(y,j)}const m=12,o=document.createElement('canvas'),W=x-a+m*2,H=y-b+m*2,s=Math.min(1,360/W);o.width=W*s;o.height=H*s;o.getContext('2d').drawImage(c,a-m,b-m,W,H,0,0,W*s,H*s);return o.toDataURL()};
const shut=()=>{$('dlg').close();dlg=null};
const snap=()=>{if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;const I=IRIS;I.innerHTML=`<svg viewBox="-500 -500 1000 1000" preserveAspectRatio="xMidYMid slice">${[...Array(8)].map((_,i)=>`<path style="--a:${i*45}deg" d="M-30 0 1000-420 1000 640z"/>`).join('')}</svg>`;I.showPopover();setTimeout(()=>I.hidePopover(),540)};
const A={
 login,out(){firebase.auth().signOut()},print(){window.print()},
 undo(){undo?.();TOAST.hidePopover()},close:shut,newM:()=>open('M'),newE:()=>open('E'),editE:()=>open('E',cur().id),editM:()=>open('M',dlg.id),clr:pad,sheet:()=>open('P',cur().id),stu:()=>open('T',cur().id),
 all(){const e=cur(),b=keep(),L=roster(e).filter(m=>!e.att[m.id]);L.forEach(m=>e.att[m.id]='ok');draw();say(L.length?`${L.length}명 출석 처리`:'남은 회원 없음',L.length&&b)},
 up(){const b=keep(),m=mem(dlg.id);m.lv=lvn(m)+1;open('V',m.id);draw();say(`${m.name} ${LV[m.lv-1]} 승급`,b)},
 delM(){const b=keep(),i=dlg.id,n=mem(i).name;mem(i).gone=1;shut();draw();say(`${n} 삭제`,b)},
 delE(){const b=keep(),i=dlg.id;ev(i).gone=1;shut();go('plan');say('일정 삭제',b)},
 saveS(){if(!ink)return say('서명이 비어 있습니다');const k=dlg.kind=='K',e=k?ev(dlg.id):cur(),i=k?dlg.who:dlg.id;setInk(e.id,i,crop($('cv')));e.sig[i]=Date.now();if(!went(e,i))e.att[i]='ok';if(k)open('K',e.id);else shut();draw();snap();setTimeout(()=>say(`${mem(i).name} 서명 저장`),420)},
 async copy(){const E=past(),t=['이름',...E.map(e=>e.title),'봉사시간'].join('\t')+'\n'+act().map(m=>[m.name,...E.map(e=>(ST.find(s=>s[0]==e.att[m.id])||[,''])[1]),sumH(m)].join('\t')).join('\n');try{await navigator.clipboard.writeText(t);say('복사 완료')}catch{say('이 화면에서는 복사할 수 없습니다')}}
};
document.addEventListener('click',x=>{const b=x.target.closest('button,tr[data-mem]');if(!b)return;const d=b.dataset;
 if(d.go){if(d.go.startsWith('a-'))tab=d.tab||'att';go(d.go)}else if(d.a)A[d.a]();else if(d.kiosk)open('K',d.kiosk);else if('who'in d)open(dlg.kind,dlg.id,d.who);
 else if(d.t){tab=d.t;draw()}else if(d.team){team=d.team;draw()}else if(d.lv){lvf=lvf==d.lv?0:+d.lv;draw()}else if(d.mem)open('V',d.mem);else if(d.sig)open('S',d.sig);
 else if(d.hall)openH(d.hall);else if(d.bo)bonus(d.bo,+d.n);else if(d.why)$('f-why').value=d.why;else if(d.pk)pickPic(+d.pk);else if(d.hm){const[y,m]=hm.split('-').map(Number),n=new Date(y,m-1+ +d.hm,1);hm=`${n.getFullYear()}-${pad2(n.getMonth()+1)}`;draw()}
 else if(d.pick)dial.to(b);else if(d.step)dial.step(+d.step);else if(d.mon){const[y,m]=mon.split('-').map(Number),n=new Date(y,m-1+ +d.mon,1);mon=`${n.getFullYear()}-${pad2(n.getMonth()+1)}`;draw()}
 else if(d.s||d.v){const e=cur(),o=d.s?e.att:e.vote,v=d.s||d.v;if(o[d.m]==v&&!dlg)delete o[d.m];else o[d.m]=v;draw();if(dlg){open('T',e.id,d.m);say('투표 저장')}}});
$('dlg').addEventListener('click',e=>{if(e.target==$('dlg')&&!$('dlg').querySelector('form,canvas'))shut()});
document.addEventListener('input',x=>{if(x.target.id=='q'){q=x.target.value;$('ml').innerHTML=ml()}});
document.addEventListener('change',async x=>{const d=x.target.dataset,v=x.target.value,e=cur();
 if(d.role)v?e.role[d.role]=v:delete e.role[d.role];if(d.gear)x.target.checked?e.gear[d.gear]=1:delete e.gear[d.gear];if(d.role||d.gear)sync()});
document.addEventListener('submit',x=>{x.preventDefault();const k=x.target.dataset.f;if(k=='H')return A.putH();const o=Object.fromEntries([...new FormData(x.target)].map(([k,v])=>[k,v.trim()]));
 if(k=='M'){if(!o.name)return say('이름을 입력해 주세요');o.lv=+o.lv;o.grade=+o.grade;if(act().some(m=>nameKey(m.name)==nameKey(o.name)&&m.id!=dlg.id))return say('같은 이름이 있습니다. 구분할 글자를 붙여주세요')}
 if(k=='E'&&!o.title)return say('활동 이름을 입력해 주세요');
 if(k=='E'&&o.to<=o.from)return say('끝나는 시간은 시작보다 늦어야 합니다');
 const L=k=='M'?D.M:D.E,old=L.find(i=>i.id==dlg.id),was=k=='M'&&old&&has(old);if(old)Object.assign(old,o);else L.push({...(k=='E'?{att:{},sig:{},vote:{},role:{},gear:{}}:{}),...o,id:k.toLowerCase()+[...crypto.getRandomValues(new Uint8Array(8))].map(x=>x.toString(16).padStart(2,'0')).join('')});
 const who=k=='M'&&(!old||was&&!has(old))&&(old||L.at(-1)).id;if(k=='E')mon=o.date.slice(0,7);shut();draw();say('저장 완료');if(who)issue([who],0,1)});
$('dlg').addEventListener('cancel',()=>dlg=null);
addEventListener('hashchange',draw);

// ── 저장 ─────────────────────────────────────────────
// 화면은 D 를 고치고 draw() 를 부른다. sync() 가 마지막 저장본(S0)과 비교해 달라진 문서만 쓴다.
//   members/{회원}  events/{일정}  att|sigs|votes/{일정_회원}  ink/{일정_회원}(서명 그림, 일정을 열 때만 읽음)
const COL=['members','events','att','sigs','votes'];
const card=m=>!m||m.gone?null:{name:m.name,team:m.team,lv:+m.lv||1};
let S0={},ready=false,wait=0,INK={},inkId=null,inkOff=null,unsub=[],more=[];
const stable=o=>JSON.stringify(o,(k,v)=>v&&typeof v=='object'&&!Array.isArray(v)?Object.fromEntries(Object.entries(v).sort(([a],[b])=>a<b?-1:1)):v);
function flat(d){const o={},put=(c,i,v)=>o[c+'/'+i]=stable(v);
 d.M.forEach(({id,...m})=>put('members',id,m));
 d.E.forEach(({id,att,sig,vote,role,...e})=>{put('events',id,{...e,role:Object.fromEntries(Object.entries(role).map(([k,i])=>[k,{id:i,name:d.M.find(m=>m.id==i)?.name||''}]))});
  const each=(c,f,x)=>Object.entries(x).forEach(([mid,v])=>put(c,id+'_'+mid,{eid:id,mid,[f]:v}));each('att','st',att);each('sigs','at',sig);each('votes','v',vote)});
 return o}
function grow(f){const M=[],E={},rest=[];for(const p in f){const[c,id]=p.split('/'),v=JSON.parse(f[p]);
  if(c=='members')M.push({...v,id});
  else if(c=='events')E[id]={gear:{},...v,id,att:{},sig:{},vote:{},role:Object.fromEntries(Object.entries(v.role||{}).map(([k,r])=>[k,r.id]))};
  else rest.push([c,v])}
 rest.forEach(([c,v])=>{const e=E[v.eid];if(e)e[{att:'att',sigs:'sig',votes:'vote'}[c]][v.mid]=c=='att'?v.st:c=='sigs'?v.at:v.v});
 return{M,E:Object.values(E)}}
const net=()=>{const n=$('net'),t=!navigator.onLine?'인터넷 연결 없음':wait&&net.late?'저장 중':'';n.hidden=!t;n.textContent=t};
function sync(){if(!ready)return;names();const f=flat(D),w=[...more];more=[];
 for(const p in f)if(f[p]!==S0[p])w.push([p,JSON.parse(f[p])]);
 for(const p in S0)if(!(p in f))w.push([p,null]);
 // 청소년 앱이 읽는 이름표(이름, 팀, 등급)는 회원 정보를 따라간다
 for(const[p,v]of[...w])if(p.startsWith('members/'))w.push(['profiles/'+p.slice(8),card(v)]);
 S0=f;
 for(let i=0;i<w.length;i+=400){const b=db27.batch();w.slice(i,i+400).forEach(([p,v])=>{const r=root27.collection(p.split('/')[0]).doc(p.split('/')[1]);v?b.set(r,v):b.delete(r)});
  wait++;const t=setTimeout(()=>{net.late=1;net()},2500);
  b.commit().catch(e=>{console.warn(e);say('저장하지 못했습니다. 다시 시도해 주세요');return pull()}).finally(()=>{clearTimeout(t);if(!--wait)net.late=0;net()})}}
// 저장이 거절되면 화면을 서버 값으로 되돌린다
async function pull(){const f={};await Promise.all(COL.map(async c=>(await root27.collection(c).get()).forEach(d=>f[c+'/'+d.id]=stable(d.data()))));S0=f;D=grow(f);draw()}
function setInk(e,m,img,by){const k=e+'_'+m;INK[k]=img;by?BY[k]=by:delete BY[k];more.push([`ink/${k}`,img?{eid:e,mid:m,img,...by?{by}:{}}:null])}
// 회원이 미리 만들어 둔 서명. 서명 창을 열 때만 읽고, 대신 넣으면 ink 에 by:'staff' 를 남긴다
let BY={},penImg='',penOff=null;
function penS(i){const e=cur(),x=$('pen'),had=INK[e.id+'_'+i];penOff?.();penOff=null;penImg='';
 if(e.sig[i]){x.innerHTML=`<div class="pen">${had?`<img alt="서명부에 들어간 서명" src="${esc(had)}">`:''}<b>서명 완료</b></div><p class="m">이미 서명부에 들어가 있습니다. 바꾸려면 아래에 새로 서명</p>`;return}
 x.innerHTML='<p class="m">만들어 둔 서명 확인 중</p>';
 const off=penOff=root27.collection('pens').doc(i).onSnapshot({includeMetadataChanges:true},d=>{if(!x.isConnected||!$('dlg').open)return off();if(d.metadata.fromCache&&!d.exists)return;const s=d.exists?d.data().img:'',w=went(e,i);
  if(!/^data:image\/png;base64,[A-Za-z0-9+/=]+$/.test(s)){penImg='';x.innerHTML='<p><b>만들어 둔 서명 없음</b></p><p class="m">아이 휴대폰에서 청소년 앱을 열면 여기에 바로 나타납니다</p>';return}
  penImg=s;x.innerHTML=`<div class="pen"><img alt="만들어 둔 서명" src="${s}"><button class="b p" data-a="putS" ${w?'':'disabled'}>대신 넣기</button></div><p class="m">${w?'또는 아래에 직접 서명':'출석이나 지각으로 바꾼 뒤 대신 넣을 수 있습니다'}</p>`},er=>{console.warn(er);if(x.isConnected)x.innerHTML='<p class="m">만들어 둔 서명을 불러오지 못했습니다</p>'})}
A.putS=()=>{const e=cur(),i=dlg.id;if(!penImg||e.sig[i]||!went(e,i))return;const b=keep(),id=e.id;setInk(id,i,penImg,'staff');e.sig[i]=Date.now();shut();draw();snap();setTimeout(()=>say(`${mem(i).name} 서명 대신 넣음`,()=>{setInk(id,i,undefined);b()}),420)};
function ink4(id){if(inkId==id)return;inkOff?.();inkId=id;INK={};BY={};inkOff=root27.collection('ink').where('eid','==',id).onSnapshot(s=>{let n=0;s.docChanges().forEach(c=>{const g=c.type=='removed'?{}:c.doc.data(),v=g.img;if(INK[c.doc.id]!==v||BY[c.doc.id]!==g.by){INK[c.doc.id]=v;g.by?BY[c.doc.id]=g.by:delete BY[c.doc.id];n=1}});if(n)refresh()},e=>console.warn(e))}
const refresh=()=>{draw();if($('dlg').open&&dlg&&(dlg.kind=='P'||dlg.kind=='V'||dlg.kind=='N'||dlg.kind=='K'&&!dlg.who)){if(dlg.kind=='V'&&mem(dlg.id)?.gone||!['V','N'].includes(dlg.kind)&&!ev(dlg.id))return shut();const y=$('dlg').scrollTop;open(dlg.kind,dlg.id);$('dlg').scrollTop=y}};
function listen(){const got=new Set;unsub=COL.map(c=>root27.collection(c).onSnapshot({includeMetadataChanges:true},s=>{let n=0;if(!ready&&s.metadata.fromCache)return;(ready?s.docChanges():s.docs.map(doc=>({type:'added',doc}))).forEach(x=>{const p=c+'/'+x.doc.id,v=x.type=='removed'?undefined:stable(x.doc.data());if(S0[p]===v)return;n=1;v===undefined?delete S0[p]:S0[p]=v});
  if(!ready){got.add(c);if(got.size==COL.length){D=grow(S0);ready=true;show()}}else if(n){D=grow(S0);refresh()}},e=>{console.warn(e);if(!ready)gate('자료를 불러오지 못했습니다','다시 시도','again')}))}

// ── 직원 로그인 (직원 계정 목록은 Firestore 규칙 isStaff() 에만 있다) ──────────
const gate=(t,b='',a='',p='')=>{$('gate').hidden=false;$('gt').innerHTML=`<h1>${esc(t)}</h1>${p?`<p>${esc(p)}</p>`:''}${b?`<button class="b p" data-a="${a}">${esc(b)}</button>`:''}`};
A.again=()=>location.reload();
A.swap=()=>firebase.auth().signOut().then(login);
async function login(){const g=new firebase.auth.GoogleAuthProvider();g.setCustomParameters({prompt:'select_account'});
 try{await firebase.auth().signInWithPopup(g)}catch(e){if(e.code=='auth/popup-blocked')return firebase.auth().signInWithRedirect(g);if(!['auth/popup-closed-by-user','auth/cancelled-popup-request'].includes(e.code)){console.warn(e);say(e.code=='auth/network-request-failed'?'인터넷 연결을 확인해 주세요':'로그인하지 못했습니다')}}}
// ── 사진 ─────────────────────────────────────────────
// photos/{사진} 작은 그림, full/{사진} 큰 그림(열거나 내려받을 때만 읽음)
let PHN={},phnId=null,PW=null,phErr=0,phOff=null,TOT={n:0,b:0},zipping='',lost=null;
const jpg=b=>new Blob([b.toUint8Array()],{type:'image/jpeg'});
async function agg(eid){const q={from:[{collectionId:'photos'}]};if(eid)q.where={fieldFilter:{field:{fieldPath:'eid'},op:'EQUAL',value:{stringValue:eid}}};
 const x=await fetch(API27+':runAggregationQuery',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+await firebase.auth().currentUser.getIdToken()},body:JSON.stringify({structuredAggregationQuery:{structuredQuery:q,aggregations:[{alias:'n',count:{}},...eid?[]:[{alias:'b',sum:{field:{fieldPath:'n'}}}]]}})});
 if(!x.ok)throw Error('agg '+x.status);const f=(await x.json())[0].result.aggregateFields;return{n:+f.n.integerValue,b:+(f.b?.integerValue??f.b?.doubleValue??0)}}
const phn4=id=>{if(phnId==id)return;phnId=id;agg(id).then(x=>{if(PHN[id]!==x.n){PHN[id]=x.n;refresh()}},e=>console.warn(e))};
const offW=()=>{phOff?.();phOff=null;PW?.forEach(p=>URL.revokeObjectURL(p.url));PW=null;phErr=0};
function onW(id){offW();const tot=()=>agg().then(x=>{TOT=x;if(dlg?.kind=='W'&&!dlg.who)redoW()},e=>console.warn(e));tot();
 phOff=root27.collection('photos').where('eid','==',id).onSnapshot({includeMetadataChanges:true},s=>{if(!PW&&s.metadata.fromCache&&s.empty)return;const was=new Map((PW||[]).map(p=>[p.id,p])),L=s.docs.map(d=>was.get(d.id)||{id:d.id,mid:d.data().mid,at:d.data().at,url:URL.createObjectURL(jpg(d.data().thumb))}).sort((a,b)=>a.at-b.at);
  if(PW&&L.length==PW.length&&L.every((p,i)=>p.id==PW[i].id))return;const first=!PW;was.forEach((p,k)=>L.some(x=>x.id==k)||URL.revokeObjectURL(p.url));PW=L;PHN[id]=L.length;if(!first)tot();draw();if(dlg?.kind=='W')redoW()},e=>{console.warn(e);phErr=1;PW=null;if(dlg?.kind=='W')redoW()})}
const redoW=()=>{const y=$('dlg').scrollTop,w=dlg.who&&PW?.some(p=>p.id==dlg.who)?dlg.who:'';if(w)return;open('W',dlg.id);$('dlg').scrollTop=y};
const fullOf=async id=>{const s=await root27.collection('full').doc(id).get();if(!s.exists)throw Error('사진 없음');return s.data()};
async function bigW(id){try{const u=URL.createObjectURL(jpg((await fullOf(id)).img)),m=$('big');if(m&&dlg?.who==id){m.onload=()=>URL.revokeObjectURL(u);m.src=u}else URL.revokeObjectURL(u)}catch(e){console.warn(e)}}
const safe=s=>s.replace(/[\\/:*?"<>|\x00-\x1f]/g,' ').trim()||'사진',give=(b,n)=>{const a=document.createElement('a'),u=URL.createObjectURL(b);a.href=u;a.download=n;a.click();setTimeout(()=>URL.revokeObjectURL(u),60000)};
const fileW=p=>{const m=mem(p.mid)?.name||'삭제한 회원';return safe(m)+'_'+pad2(PW.filter(x=>x.mid==p.mid).indexOf(p)+1)+'.jpg'},nameW=e=>safe(e.date+' '+e.title);
// 압축 없이 묶는 zip (사진은 이미 압축되어 있다)
const CRC=Array.from({length:256},(_,n)=>{for(let k=0;k<8;k++)n=n&1?0xedb88320^n>>>1:n>>>1;return n>>>0});
function zip(files){const out=[],dir=[];let at=0;for(const[name,d]of files){const n=new TextEncoder().encode(name);let c=~0;for(const x of d)c=CRC[(c^x)&255]^c>>>8;c=~c>>>0;
  const h=(sig,extra)=>{const v=new DataView(new ArrayBuffer(extra?46:30));let o=0;const w=(x,s)=>{s==4?v.setUint32(o,x,true):v.setUint16(o,x,true);o+=s};w(sig,4);if(extra)w(20,2);w(20,2);w(0x800,2);w(0,2);w(0,2);w(0x21,2);w(c,4);w(d.length,4);w(d.length,4);w(n.length,2);w(0,2);if(extra){w(0,2);w(0,2);w(0,2);w(0,4);w(at,4)}return v.buffer};
  dir.push(h(0x02014b50,1),n);out.push(h(0x04034b50),n,d);at+=30+n.length+d.length}
 const size=dir.reduce((s,x)=>s+(x.byteLength),0),v=new DataView(new ArrayBuffer(22));v.setUint32(0,0x06054b50,true);v.setUint16(8,files.length,true);v.setUint16(10,files.length,true);v.setUint32(12,size,true);v.setUint32(16,at,true);return new Blob([...out,...dir,v.buffer],{type:'application/zip'})}
A.pho=()=>{lost=null;open('W',cur().id);onW(dlg.id)};
A.oneW=async()=>{const p=PW.find(p=>p.id==dlg.who),n=nameW(ev(dlg.id))+'_'+fileW(p);try{give(jpg((await fullOf(p.id)).img),n)}catch(e){console.warn(e);say('내려받지 못했습니다')}};
A.zipW=async()=>{if(zipping)return;const L=PW.map(p=>[p.id,fileW(p)]),n=nameW(ev(dlg.id)),out=Array(L.length);let i=0,k=0;const show=()=>{zipping=`${k} / ${L.length}`;const b=document.querySelector('[data-a=zipW]');if(b){b.textContent=zipping;b.disabled=true}};show();
 try{await Promise.all([0,1,2,3].map(async()=>{while(i<L.length){const j=i++;out[j]=[n+'/'+L[j][1],(await fullOf(L[j][0])).img.toUint8Array()];k++;show()}}));give(zip(out),n+'.zip')}catch(e){console.warn(e);say('내려받지 못했습니다. 다시 시도해 주세요')}finally{zipping='';if(dlg?.kind=='W'&&!dlg.who)redoW()}};
A.delW=async()=>{const id=dlg.who,eid=dlg.id,P=root27.collection('photos').doc(id),F=root27.collection('full').doc(id);try{const[p,f]=await Promise.all([P.get(),F.get()]),pd=p.data(),big=f.data(),b=db27.batch();b.delete(P);b.delete(F);
 lost={eid,put(){const b=db27.batch();b.set(P,pd);if(big)b.set(F,big);return b.commit()}};await b.commit();say('사진 삭제')}catch(e){console.warn(e);lost=null;say('삭제하지 못했습니다')}};
A.backW=async()=>{const x=lost;lost=null;redoW();try{await x.put();say('사진 되돌림')}catch(e){console.warn(e);lost=x;redoW();say('되돌리지 못했습니다')}};
$('dlg').addEventListener('close',()=>{if(phOff)offW()});

// ── 명예의 전당 ──────────────────────────────────────
// 점수 = 추천 1명에 1점 + 가산점. noms/{달_추천한 회원}, bonus/{달_회원}(직원만), hall/{달_회원}(모두에게 보임, 한 달 3명까지)
const HMAX=3,PMAX=10;let hm=TODAY.slice(0,7),HL=null,NO=[],BO={},hallOff=null,mOff=[],mFor='',HU={},hErr=0,PK=null,pick=null;
const hkey=h=>h.id+'_'+h.at,reV=()=>{if(route()=='hall')draw()},hbad=e=>{console.warn(e);hErr=1;reV()},inM=()=>(HL||[]).filter(h=>h.ym==hm);
function onHall(){
 hallOff??=root27.collection('hall').onSnapshot({includeMetadataChanges:true},s=>{if(!HL&&s.metadata.fromCache)return;const L=s.docs.map(d=>({...d.data(),id:d.id})).sort((a,b)=>a.at-b.at);for(const k in HU)if(!L.some(h=>hkey(h)==k)){URL.revokeObjectURL(HU[k]);delete HU[k]}L.forEach(h=>{if(h.img)HU[hkey(h)]??=URL.createObjectURL(jpg(h.img))});HL=L;reV()},hbad);
 if(mFor!=hm){mOff.forEach(f=>f());mFor=hm;NO=[];BO={};mOff=[root27.collection('noms').where('ym','==',hm).onSnapshot(s=>{NO=s.docs.map(d=>d.data());reV()},hbad),root27.collection('bonus').where('ym','==',hm).onSnapshot(s=>{BO=Object.fromEntries(s.docs.map(d=>[d.data().to,d.data().p]));reV()},hbad)]}}
const recs=i=>NO.filter(n=>n.to==i&&n.mid!=i),pts=i=>recs(i).length+(BO[i]||0),timesH=i=>(HL||[]).filter(h=>h.mid==i&&h.ym.slice(0,4)==hm.slice(0,4)).length;
V.hall=()=>{onHall();const[y,m]=hm.split('-'),W=inM(),top=band('../img/macro.jpg',`<h1>${y=='2027'?'':y+'년 '}${+m}월 전당</h1>`,`<button class="ic arr" data-hm="-1" aria-label="이전 달">${ic('prev')}</button><button class="ic arr" data-hm="1" aria-label="다음 달">${ic('next')}</button>`);
 if(hErr||!HL)return top+`<div class="sec"><p class="m">${hErr?'불러오지 못했습니다':'불러오는 중'}</p></div>`;
 const L=act().map(x=>({x,n:recs(x.id),p:pts(x.id)})).sort((a,b)=>b.p-a.p||b.n.length-a.n.length||a.x.name.localeCompare(b.x.name,'ko'));
 return top+`<div class="sec">${W.length?`<div class="hw">${W.map(h=>`<button data-hall="${esc(h.mid)}" aria-label="${esc(h.name)} 수정">${lens27(h,HU[hkey(h)],'../')}<b>${esc(h.name)}</b><span class="m">${esc(h.why)}</span></button>`).join('')}</div>`:''}<div class="row sp" style="margin-bottom:10px"><h2>추천과 가산점</h2><span class="m">추천 1명에 1점, 가산점 ${PMAX}점까지</span></div>${L.map(({x,n,p})=>{const on=W.some(h=>h.mid==x.id),t=timesH(x.id),b=BO[x.id]||0,i=esc(x.id);return `<div class="hr"><div><h3>${esc(x.name)}</h3><span class="m">추천 ${n.length}명${t?`, ${y=='2027'?'올해':y+'년'} ${t}번`:''}</span></div><b class="tt">${p}<small>점</small></b><div class="stp" role="group" aria-label="${esc(x.name)} 가산점"><button data-bo="${i}" data-n="-1" aria-label="가산점 빼기" ${b?'':'disabled'}>-</button><span>가산점<b>${b}</b></span><button data-bo="${i}" data-n="1" aria-label="가산점 더하기" ${b<PMAX?'':'disabled'}>+</button></div><button class="b ${on?'k':'o'}" data-hall="${i}">${on?'수정':'올리기'}</button>${n.length?`<ul>${n.map(r=>`<li>${esc(r.why)}<span class="m">${esc(mem(r.mid)?.name||'삭제한 회원')}</span></li>`).join('')}</ul>`:''}</div>`}).join('')||'<p class="m">등록된 회원 없음</p>'}</div>`};
function bonus(i,n){const p=Math.max(0,Math.min(PMAX,(BO[i]||0)+n)),r=root27.collection('bonus').doc(hm+'_'+i);if(p==(BO[i]||0))return;(p?r.set({ym:hm,to:i,p}):r.delete()).catch(e=>{console.warn(e);say('저장하지 못했습니다. 다시 시도해 주세요')})}
// 올리기 창. pick: {url 보여줄 그림, img 새로 고른 그림(바이트), keep 원래 그림 그대로}
const pickBox=()=>{const x=$('hpic');if(!x)return;x.innerHTML=`${pick?`<div class="row"><img alt="고른 사진" src="${pick.url}"><button type="button" class="t" data-a="noPic">사진 빼기</button></div><label class="fr"><input type="checkbox" id="hok" ${pick.keep?'checked':''}><span>본인에게 공개 허락을 받음</span></label>`:PK?PK.length?`<div class="phg">${PK.map((p,i)=>`<button type="button" data-pk="${i}" aria-label="사진 ${i+1} 고르기"><img alt="" src="${p.url}"></button>`).join('')}</div>`:'<p class="m">이 회원이 올린 사진 없음</p>':'<button type="button" class="b o" data-a="pics">사진 고르기</button>'}`};
const dropPK=()=>{PK?.forEach(p=>URL.revokeObjectURL(p.url));PK=null;if(pick?.img)URL.revokeObjectURL(pick.url);pick=null};
K.H=id=>{const m=mem(id),h=inM().find(h=>h.mid==id),n=recs(id);return[head(`${esc(m?.name||h?.name)} ${+hm.slice(5)}월 전당`)+`<div class="db"><form data-f="H"><label class="f w">뽑은 이유 (모두에게 보임)<textarea id="f-why" name="why" rows="2" maxlength="60">${esc(h?.why||n[0]?.why)}</textarea></label>${n.length>1?`<div class="w whys">${n.map(r=>`<button type="button" data-why="${esc(r.why)}">${esc(r.why)}</button>`).join('')}</div>`:''}<div class="w" id="hpic"></div><div class="w df">${h?'<button type="button" class="t" data-a="delH" style="margin-right:auto;color:var(--red)">내리기</button>':''}<button class="b p">${h?'저장':'올리기'}</button></div></form></div>`]};
const openH=i=>{const h=inM().find(h=>h.mid==i);if(!h&&inM().length>=HMAX)return say(`한 달에 ${HMAX}명까지 올릴 수 있습니다`);dropPK();pick=h&&HU[hkey(h)]?{url:HU[hkey(h)],keep:h.img}:null;open('H',i);pickBox()};
A.noPic=()=>{if(pick?.img)URL.revokeObjectURL(pick.url);pick=null;pickBox()};
A.pics=async()=>{const i=dlg.id,b=document.querySelector('[data-a=pics]');b.disabled=true;b.textContent='불러오는 중';try{const s=await root27.collection('photos').where('mid','==',i).get();if(dlg?.kind!='H'||dlg.id!=i)return;PK=s.docs.map(d=>({at:d.data().at,b:d.data().thumb,url:URL.createObjectURL(jpg(d.data().thumb))})).sort((a,b)=>b.at-a.at);pickBox()}catch(e){console.warn(e);say('사진을 불러오지 못했습니다');pickBox()}};
async function pickPic(k){const p=PK[k],im=new Image;im.src=p.url;try{await im.decode();const s=Math.min(im.naturalWidth,im.naturalHeight),c=document.createElement('canvas'),z=Math.min(480,s);c.width=c.height=z;c.getContext('2d').drawImage(im,(im.naturalWidth-s)/2,(im.naturalHeight-s)/2,s,s,0,0,z,z);const f=await new Promise(r=>c.toBlob(r,'image/jpeg',.82));if(dlg?.kind!='H'||!PK)return;pick={url:URL.createObjectURL(f),img:new Uint8Array(await f.arrayBuffer())};pickBox()}catch(e){console.warn(e);say('사진을 열지 못했습니다')}}
const saveH=(r,v)=>(v?r.set(v):r.delete()).catch(e=>{console.warn(e);say('저장하지 못했습니다. 다시 시도해 주세요')});
A.putH=()=>{const i=dlg.id,m=mem(i),h=inM().find(h=>h.mid==i),why=$('f-why').value.replace(/\s+/g,' ').trim();if(!why)return say('뽑은 이유를 입력해 주세요');if(pick&&!$('hok').checked)return say('사진 공개 허락을 확인해 주세요');if(!h&&inM().length>=HMAX)return say(`한 달에 ${HMAX}명까지 올릴 수 있습니다`);
 const img=pick?.img?firebase.firestore.Blob.fromUint8Array(pick.img):pick?.keep,who=h||{name:m.name,team:m.team,lv:lvn(m)};
 saveH(root27.collection('hall').doc(hm+'_'+i),{ym:hm,mid:i,name:who.name,team:who.team,lv:who.lv,why,at:pick?.keep&&h||h&&!pick&&!h.img?h.at:h?h.at+1:Date.now(),...img?{img}:{}});shut();if(!h)snap();setTimeout(()=>say(h?'저장 완료':`${who.name} 전당에 올림`),h?0:420)};
A.delH=()=>{const{id,...v}=inM().find(h=>h.mid==dlg.id),r=root27.collection('hall').doc(id);saveH(r);shut();say(`${v.name} 내림`,()=>saveH(r,v))};
$('dlg').addEventListener('close',dropPK);
// 청소년 앱에서 서로 볼 수 있는 이름표: names/all {회원: 이름, 팀, 디렉터면 d}
let NM;const names=()=>{if(NM===undefined)return;const o=Object.fromEntries(act().map(m=>[m.id,{name:m.name,team:m.team,...lvn(m)==3?{d:1}:{}}])),t=stable(o);if(t!=NM){NM=t;root27.collection('names').doc('all').set(o).catch(e=>console.warn(e))}};
const onNames=()=>unsub.push(root27.collection('names').doc('all').onSnapshot({includeMetadataChanges:true},s=>{if(s.metadata.fromCache&&NM===undefined)return;const f=NM===undefined;NM=stable(s.exists?s.data():{});if(f)names()},e=>console.warn(e)));

// ── 청소년 앱 번호 ───────────────────────────────────
// pins/{회원} 번호(직원만 읽음), users/{계정} 어느 회원인지. 번호를 새로 만들면 예전 계정은 지워져 바로 막힌다.
let PIN={},making=0,chain=Promise.resolve(),acct=null;
const has=m=>!!(PIN[m.id]?.uid&&PIN[m.id].name==m.name),pinf=p=>p.slice(0,3)+' '+p.slice(3);
const newPin=()=>{let p;do p=String(crypto.getRandomValues(new Uint32Array(1))[0]%1e6).padStart(6,'0');while(new Set(p).size<4||'0123456789876543210'.includes(p));return p};
async function dropPin(id){const p=PIN[id],b=db27.batch();
 try{const{user}=await acct.signInWithEmailAndPassword(p.mail,p.pin);await user.delete()}catch(e){if(!['auth/user-not-found','auth/invalid-credential','auth/wrong-password','auth/invalid-login-credentials'].includes(e.code))throw e}
 if(p.uid)b.delete(root27.collection('users').doc(p.uid));b.delete(root27.collection('pins').doc(id));await b.commit();delete PIN[id]}
async function makePin(id,fresh){const m=mem(id);if(!m||m.gone||!fresh&&has(m))return;const mail=await mailOf(m.name),old=PIN[id]?.pin,ref=root27.collection('pins').doc(id);
 if(!acct){acct=start27('acct').auth;await acct.setPersistence('none')}
 for(const k of Object.keys(PIN))if(k!=id&&PIN[k].mail==mail){if(!mem(k)?.gone)throw Error('same name');await dropPin(k)}
 if(PIN[id]&&(fresh||PIN[id].mail!=mail))await dropPin(id);
 const pin=!fresh&&old||newPin();await ref.set({pin,mail,name:m.name});let c;
 try{c=await acct.createUserWithEmailAndPassword(mail,pin)}catch(e){if(e.code!='auth/email-already-in-use')throw e;c=await acct.signInWithEmailAndPassword(mail,pin)}
 const b=db27.batch(),uid=c.user.uid;b.set(root27.collection('users').doc(uid),{mid:id});b.set(ref,{pin,mail,name:m.name,uid});await b.commit();PIN[id]={pin,mail,name:m.name,uid};await acct.signOut()}
const issue=(ids,fresh,quiet)=>chain=chain.then(async()=>{making=1;try{for(const id of ids)await makePin(id,fresh);if(!quiet)say(ids.length>1?`${ids.length}명 번호 저장`:'번호 저장')}catch(e){console.warn(e);if(!quiet)say(['auth/operation-not-allowed','auth/admin-restricted-operation'].includes(e.code)?'Firebase에서 이메일 로그인을 먼저 켜야 합니다':'번호를 만들지 못했습니다. 다시 시도해 주세요')}finally{making=0;refresh()}});
A.yapp=()=>open('Y');A.ylink=async()=>{try{await navigator.clipboard.writeText(APP);say('주소 복사 완료')}catch{say('이 화면에서는 복사할 수 없습니다')}};
A.nums=()=>open('N');A.num=()=>issue([dlg.id]);A.numall=()=>{issue(act().filter(m=>!has(m)).map(m=>m.id));making=1;open('N')};
A.renum=()=>{if(confirm('지금 번호는 더 이상 쓸 수 없고, 휴대폰에서 다시 로그인해야 합니다.'))issue([dlg.id],1)};
async function profiles(){const f={};(await root27.collection('profiles').get()).forEach(d=>f[d.id]=stable(d.data()));const b=db27.batch();let n=0;for(const m of D.M){const c=card(m);if(c?f[m.id]!==stable(c):f[m.id]){const r=root27.collection('profiles').doc(m.id);c?b.set(r,c):b.delete(r);n++}}if(n)await b.commit()}
function show(){onNames();profiles().catch(e=>console.warn(e));unsub.push(root27.collection('pins').onSnapshot(s=>{PIN={};s.forEach(d=>PIN[d.id]=d.data());if(!making)refresh()},e=>console.warn(e)));
 $('gate').hidden=true;load();
 if(still()||route()!='home')$('intro')?.remove();else{document.body.className='boot';setTimeout(()=>{document.body.className='';$('intro')?.remove()},2300);spin=1;const t0=performance.now();const go2=t=>{const p=Math.min(1,Math.max(0,(t-t0-650)/1450)),e=1-(1-p)**4,S=document.querySelector('.scale'),B=S?[...S.querySelectorAll('button')]:[];if(B.length<2){spin=0;return}const x0=+B[0].dataset.x,g=(S.scrollLeft-x0)/(+B.at(-1).dataset.x-x0)*(NF-1);paint(NF-1+(g-NF+1)*e);if(p<1)requestAnimationFrame(go2);else spin=0};requestAnimationFrame(go2)}
 draw()}
logo();$('intro').style.display='none';gate('기록 2027');
firebase.auth().getRedirectResult().catch(e=>console.warn(e));
firebase.auth().onAuthStateChanged(async u=>{if(!u){if(ready||unsub.length)return location.reload();return gate('기록 2027','구글로 로그인','login')}
 if(unsub.length)return;$('who').textContent=u.email;gate('기록 2027');
 try{await db27.collection('staffcheck').doc('ping').get()}catch(e){if(e.code=='permission-denied')return gate('권한 없는 계정','다른 계정으로 로그인','swap',u.email);return gate('인터넷 연결 없음','다시 시도','again')}
 $('intro').style.display='';listen()});
addEventListener('online',net);addEventListener('offline',net);net();
addEventListener('beforeunload',e=>{if(wait)e.preventDefault()});
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&ready){const t=TODAY;today();if(t!=TODAY)draw()}});

