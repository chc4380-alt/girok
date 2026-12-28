# 기록 2027

- `/` 청소년용 휴대폰 앱 (이름과 숫자 6자리)
- `/admin/` 관리자용 (직원 구글 로그인)
- 자료는 Firestore `girok27/main/…` 에 저장한다. 2026년 페이지의 `clubs/girok` 은 건드리지 않는다.
- 명예의 전당: `noms`(회원 추천, 본인과 직원만), `bonus`(가산점, 직원만), `hall`(뽑힌 회원, 모든 회원), `names/all`(회원 이름과 팀, 관리자 앱이 자동으로 맞춤).
- Firestore 규칙은 `girok27.rules`. 이메일/비밀번호 로그인을 켜기 전에 기존 `isStaff()` 가 구글 로그인만 인정하는지 먼저 확인한다.
- `localhost` 로 열면 실제 저장소 대신 Firebase 에뮬레이터(auth 9099, firestore 8080)에 연결된다.
