// 기록 2027 공용 설정. 자료는 2026년 페이지(clubs/girok)와 따로 girok27 아래에 저장한다.
const CFG27 = {
  apiKey: "AIzaSyBkQ2_Hdv5Tzwr9OpZlb8tAYwWxigvyYKM",
  authDomain: "youthgroup-7f5d3.firebaseapp.com",
  projectId: "youthgroup-7f5d3",
  storageBucket: "youthgroup-7f5d3.firebasestorage.app",
  messagingSenderId: "387401045856",
  appId: "1:387401045856:web:34cde87c848d9cf67bb005"
};
// 청소년 앱은 이름을 따로 붙여 연다. 그래야 같은 브라우저의 직원 로그인이 풀리지 않는다.
const LOCAL27 = ['localhost', '127.0.0.1'].includes(location.hostname), PORT27 = 8080;
const API27 = (LOCAL27 ? 'http://127.0.0.1:' + PORT27 : 'https://firestore.googleapis.com') + '/v1/projects/' + CFG27.projectId + '/databases/(default)/documents/girok27/main';
function start27(name) {
  const app = name ? firebase.initializeApp(CFG27, name) : firebase.initializeApp(CFG27);
  const auth = app.auth(), db = app.firestore();
  // 내 컴퓨터에서 시험할 때는 실제 저장소 대신 Firebase 에뮬레이터를 쓴다
  if (LOCAL27) {
    db.useEmulator('127.0.0.1', PORT27);
    auth.useEmulator('http://127.0.0.1:9099', { disableWarnings: true });
  }
  return { auth, db, root: db.collection('girok27').doc('main') };
}
// 청소년 계정 주소: 이름을 알아볼 수 없게 바꿔 만든다 (메일이 가지 않는 예약 도메인)
const nameKey = n => n.normalize('NFC').replace(/\s+/g, '').toLowerCase();
async function mailOf(name) {
  const h = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('girok27|' + nameKey(name)));
  return [...new Uint8Array(h)].slice(0, 16).map(x => x.toString(16).padStart(2, '0')).join('') + '@girok27.example.com';
}
// 안내 창(popover) 기능이 없는 휴대폰에서도 같은 코드가 돌아가게 채워 준다 (아이폰 iOS 16 이하, 오래된 앱 안 브라우저)
if (!HTMLElement.prototype.showPopover) {
  const matches = Element.prototype.matches;
  Element.prototype.matches = function (q) { return q === ':popover-open' ? !this.hidden : matches.call(this, q); };
  HTMLElement.prototype.showPopover = function () {
    // 열려 있는 창 위에 보이려면 그 창 안에 있어야 한다
    (document.querySelector('dialog[open]') || document.body).append(this); this.style.zIndex = 60; this.hidden = false;
  };
  HTMLElement.prototype.hidePopover = function () { this.hidden = true; document.body.append(this); };
  document.querySelectorAll('[popover]').forEach(e => { e.hidden = true; e.removeAttribute('popover'); });
}
// 명예의 전당 렌즈. h: {name, team, lv, ym}, url: 유리 속 사진(없으면 빈 렌즈), base: img 폴더 위치, small: 앞테 글자 없이
// 사진이 없는 렌즈에는 조리개 날개와 로고를 넣는다. r: 조리개가 열린 크기
function blades27(r) {
  const N = 9, R = 98, p = a => [Math.cos(a), Math.sin(a)], V = [], E = [];
  for (let i = 0; i < N; i++) { const [x, y] = p(i * 2 * Math.PI / N + r / 90); V.push([x * r, y * r]); }
  for (let i = 0; i < N; i++) {
    const [ax, ay] = V[(i + N - 1) % N], [bx, by] = V[i], l = Math.hypot(bx - ax, by - ay), dx = (bx - ax) / l, dy = (by - ay) / l, b = bx * dx + by * dy;
    const t = -b + Math.sqrt(b * b - r * r + R * R); E.push([bx + dx * t, by + dy * t]);
  }
  const f = v => v.map(n => n.toFixed(1)).join(' ');
  return V.map((v, i) => { const j = (i + 1) % N; return `M${f(v)}L${f(E[i])}A${R} ${R} 0 0 1 ${f(E[j])}L${f(V[j])}z`; });
}
const iris27 = () => `<svg class="ir" viewBox="-93 -93 186 186" aria-hidden="true"><defs><radialGradient id="irg"><stop offset="0" stop-color="#fff" stop-opacity=".2"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs><circle r="60" fill="url(#irg)"/><g transform="translate(-27 -27) scale(.84)"><path d="M14 6H62L49 58H33L42 22H10z" fill="#fff"/><circle cx="17" cy="45" r="13" fill="#ef3b2d"/></g><g class="bl">${blades27(46).map((d, i) => { const k = Math.round(26 + 40 * (.5 + .5 * Math.cos((i - 5.4) * 2 * Math.PI / 9)) ** 2); return `<path d="${d}" fill="rgb(${k} ${k + 1} ${k + 5})" stroke="#8b8d94" stroke-width=".7"/>`; }).join('')}</g></svg>`;
// 조리개가 닫혔다가 열린다
function open27(el) {
  const P = el ? [...el.querySelectorAll('.bl path')] : []; if (!P.length || matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  const t0 = performance.now(), go = t => { if (!P[0].isConnected) return; const x = Math.min(1, Math.max(0, (t - t0 - 150) / 1300)), e = 1 - (1 - x) ** 4; blades27(3 + 43 * e).forEach((d, i) => P[i].setAttribute('d', d)); if (x < 1) requestAnimationFrame(go); };
  go(t0); requestAnimationFrame(go);
}
// 드론 단원은 촬영팀 안에 둔다. 4종 수료 표시는 어느 팀이든 붙는다
// 디렉터는 팀 없이 총괄. 회원 자료의 team 에는 있던 팀이 남고, 앱에 내보낼 때 team 총괄, from 있던 팀이 된다
const HEAD = '총괄', cap = m => +m.lv == 3 && !m.staff;
const teamOf = m => cap(m) ? HEAD : m.team + (m.dr && m.team == '촬영팀' ? ' 드론' : '');
const DR4 = '<svg class="dr4" viewBox="0 0 24 24" role="img" aria-label="드론 4종 수료"><g fill="none"><circle cx="5" cy="5.5" r="3.600"/><circle cx="19" cy="5.5" r="3.600"/><circle cx="5" cy="18.5" r="3.600"/><circle cx="19" cy="18.5" r="3.600"/><path d="M7.500 8l9 8M16.500 8l-9 8"/></g><rect x="9.300" y="7.500" width="5.400" height="9" rx="1.200" fill="currentColor" stroke="none"/></svg>';
let lens27n = 0;
function lens27(h, url, base = '', small = false) {
  const k = 'hr' + lens27n++, lv = [1, 2, 3].includes(+h.lv) ? +h.lv : 1, [y, m] = h.ym.split('-');
  const T = h.ring || [['nm', h.name, 0], ['', '기록 ' + y, 270], ['', h.team + ' ' + LV[lv - 1], 90], ['', +m + '월', 180]];
  return `<div class="hln">${url ? `<img class="ph" alt="" src="${esc(url)}">` : small ? '' : iris27()}<img class="gl" alt="" src="${base}img/hall/l${lv}.jpg">${small ? '' : `<div class="rg"><svg viewBox="0 0 312 312" aria-hidden="true"><defs><path id="${k}" d="M156 270.5A114.5 114.5 0 1 1 156.01 270.5"/></defs><g class="tn">${T.map(([c, t, a]) => `<g transform="rotate(${a} 156 156)"><text class="${c}" text-anchor="middle"><textPath href="#${k}" startOffset="50%">${esc(t)}</textPath></text></g>`).join('')}${(h.dots || [45, 135, 225, 315]).map((a, i) => `<circle cx="156" cy="37" r="${i ? 1.5 : 3.6}" fill="${i ? '#d8d8da' : '#ef3b2d'}" transform="rotate(${a} 156 156)"/>`).join('')}</g></svg></div>`}</div>`;
}
