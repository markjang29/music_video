# 일상(혼인·TOPIK·F-6) 브라우저 회귀 체크리스트 — RELAY-42 재검토 대응

재현 명령(서버 기동 후 브라우저에서 수행):

```bash
cd /home/ubuntu/deploy/music_video && python3 server.py --port 8020   # 이미 systemd로 상주 중
./check.sh                                                            # 22/22 unit + syntax/compile/diff 게이트
```

대상 URL: `http://13.125.131.126:8020/#daily` (또는 `http://127.0.0.1:8020/#daily`)

## 1. v1 → v2 마이그레이션 (반려 5)

1. 시크릿 탭에서 `http://13.125.131.126:8020/#daily` 진입 → 서류 12개 seed 확인 (v2 신규 사용자 경로).
2. DevTools Console:
   ```js
   localStorage.setItem("aloha-daily-marriage-v1", JSON.stringify({version:1,timelines:[{id:"old1",date:"",phase:"v1",title:"사용자 일정",status:"todo",cost:0,note:"직접 등록"}],documents:[{id:"old2",name:"사용자 서류",owner:"두 사람",country:"한국",use:"기타",status:"todo",issue:"",validity:0,translation:"-",notary:"-",auth:"-",note:"v1 데이터"}]}));
   localStorage.removeItem("aloha-daily-marriage-v2");
   ```
3. 새로고침 → ①"사용자 일정"·"사용자 서류"가 그대로 표시됨 ②seed 서류 12개가 추가되어 총 13개 ③v1 키가 삭제되지 않음(`localStorage.getItem("aloha-daily-marriage-v1")` 로 원문 확인 가능).

## 2. 저장 원자성 (반려 3)

1. 서류 추가 → Status에 `done!` 같은 enum 외 값 입력 후 저장 → "Invalid input" alert.
2. Console에서 `JSON.parse(localStorage.getItem("aloha-daily-marriage-v2")).documents.length` 가 저장 시도 전과 동일 → 원자성 확인.

## 3. 서류별 공식 출처 (반려 6)

1. 서류 카드마다 하단에 "출처 · (기관 라벨) · 2026-08-23" 링크 표시.
2. 클릭 시 새 탭에서 해당 공식 페이지(efamily/dichvucong/대사관/TOPIK 등) 열림.

## 4. KO/EN/VI 전환 (반려 7)

1. `#daily` 진입 후 KO/EN/VI 버튼 전환 → 문서명·소유자·용도·번역/공증/인증·메모·출처 라벨·facts 라벨이 모두 해당 언어로 변경됨.
2. 사용자가 직접 추가한 항목은 원문 언어 그대로 유지됨.
3. 편집(수정)한 seed 항목은 커스텀 항목으로 전환되어 이후 언어 전환에도 사용자 입력 텍스트 유지.

## 5. 기존 여행 기능 회귀 (기존 통과 항목 유지)

1. `#travel` 진입 → 일정·촬영·기념품·용어 탭 정상.
2. 일상 사용 중 Network 탭에서 POST 요청 0건.
3. 여권번호 등 개인번호 입력란 없음(안내 문구 존재).
