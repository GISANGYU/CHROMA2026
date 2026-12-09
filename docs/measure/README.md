# 측정 기록

포트폴리오(CHROMA 상세 페이지)에 적은 숫자의 원본 기록과 측정 스크립트입니다.

| 파일 | 내용 | 조건 |
|---|---|---|
| `timers.py` | setTimeout · setInterval 호출 수, 끝나지 않은 interval, 페이지 오류 수를 세는 스크립트 | Chrome, 1920×1080, 로컬 파일. 페이지를 열고 6초 뒤 섹션 휠 이동으로 7칸 내렸다가 7칸 올라옴(1.3초 간격) |
| `timers_2023.json` | 2023 원본(GISANGYU/CHROMA d541832) 결과 | BRAND intervals 828 · TREND timeouts 14,155 · RECOMMEND timeouts 4,770 · RECOMMEND page_errors 223 |
| `timers_2026_fix.json` | FIX 01~07 작업본 결과(섹션 휠 이동을 유지한 단계) | 같은 조작 |
| `video_timing.py` · `video_timing.txt` | INDEX 첫 화면 영상의 loadedmetadata · loadeddata · playing 시점 | Chrome 네트워크 제한(10Mbps / 4Mbps), 캐시 끔, 배포 주소, 페이지당 1회 |
| `transfer.py` · `transfer_index.json` | INDEX 첫 방문 때 받은 응답 본문 크기 합계와 요청 목록 | 배포 주소, 1440×900, networkidle 뒤 3초까지 |

`page_errors`는 페이지에서 잡히지 않은 오류(pageerror) 수입니다. 콘솔 경고나 네트워크 실패는 세지 않습니다.
