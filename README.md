# 레테온 생각하는 황소 대비 과정

온라인 학생용 가벼운 사이트입니다. 지필드 영재교육.

- `hselementary/`, `hsmiddle/`: `docssam1/lete-on` 이 게시하는 구성과 같게 복사
- `index.html`, `board.js`, `hello/`: 첫 화면(아바타 인사, 과정별 칠판 설명). 칠판의 날짜·점수는 해마다 확인해서 고침
- `middle/`: 중등 선발. `hsmiddle/` 의 시험지와 데이터를 씀
- `high/`: 황소 고등 선발. 시험지·해설은 암호화(`data/*.bin`)되어 있고 승인된 사람만 열 수 있음. 열쇠는 저장소에 두지 않음
- `elementary/`: 초등 선발대비. `docssam1/anssaem-math-advisor` 의 복사본(머리글 로고와 브라우저 저장 이름만 다름)
- `transfer/`: 4-2 편입 모의고사. `docssam1/hs-report` 의 `transfer-42/` 복사본(잠금·머리글·저장 이름만 다름)
- `assets/gate.js`: 새 사이트 전용 승인 확인. `elementary/`·`hselementary/`(과정 `elem`), `transfer/`(과정 `t42`)에 걸려 있음
- `admin/`: 중등·고등 통합 승인과 초등·편입 승인 화면
