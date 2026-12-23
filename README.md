# 기록 2027

- `admin/` 관리자용 (직원 구글 로그인)
- 자료는 Firestore `girok27/main/…` 에 저장한다. 2026년 페이지의 `clubs/girok` 은 건드리지 않는다.
- Firestore 규칙에 필요한 줄 (기존 `isStaff()` 사용):

```
match /girok27/{path=**} { allow read, write: if isStaff(); }
```

- `localhost` 로 열면 실제 저장소 대신 Firebase 에뮬레이터(auth 9099, firestore 8080)에 연결된다.
