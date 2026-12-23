// 기록 2027 공용 설정. 자료는 2026년 페이지(clubs/girok)와 따로 girok27 아래에 저장한다.
firebase.initializeApp({
  apiKey: "AIzaSyBkQ2_Hdv5Tzwr9OpZlb8tAYwWxigvyYKM",
  authDomain: "youthgroup-7f5d3.firebaseapp.com",
  projectId: "youthgroup-7f5d3",
  storageBucket: "youthgroup-7f5d3.firebasestorage.app",
  messagingSenderId: "387401045856",
  appId: "1:387401045856:web:34cde87c848d9cf67bb005"
});
const db27 = firebase.firestore();
// 내 컴퓨터에서 시험할 때는 실제 저장소 대신 Firebase 에뮬레이터를 쓴다
if (['localhost', '127.0.0.1'].includes(location.hostname)) {
  db27.useEmulator('127.0.0.1', 8080);
  firebase.auth().useEmulator('http://127.0.0.1:9099', { disableWarnings: true });
}
const root27 = db27.collection('girok27').doc('main');
