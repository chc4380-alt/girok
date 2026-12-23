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
