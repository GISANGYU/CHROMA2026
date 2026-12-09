# CHROMA 2026

2023년 10월에 혼자 기획 · 디자인 · 퍼블리싱한 색상 추천 사이트 [CHROMA](https://github.com/GISANGYU/CHROMA)를 2026년에 다시 손본 버전입니다.

- 원본(2023): https://gisangyu.github.io/CHROMA/
- 2026: https://gisangyu.github.io/CHROMA2026/

## 2026에 바꾼 것
- 버그 수정: 연도 탭이 푸터를 덮어쓰던 선택자, 보드 번호와 팝업 상태를 같이 쓰던 변수, 스크롤마다 쌓이던 타이머, 브랜드 필터 범위, 복사 색 불일치
- 4개 페이지에 복사돼 있던 메뉴 · 스크롤 · 헤더 색 코드를 `js/common.js`로 통합
- 섹션 단위 휠 이동 → 기본 스크롤 + Lenis, 등장 연출은 IntersectionObserver
- 반응형: `css/responsive.css` (1100px · 760px)
- 영상: 해상도 그대로 다시 인코딩하고 재생 정보(moov)를 파일 앞으로 옮김 (첫 화면 33.3MB → 6.6MB)

디자인과 연출 타이밍은 2023년 그대로이고, 문법도 같은 jQuery로 고쳤습니다.
