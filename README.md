# PART 11 · 업무 통합 ERP 빈 껍데기 (Starter Shell)

직무·회사 이름만 바꿔 바로 시작하는 업무 통합 ERP 기본 틀입니다.  
왼쪽 4그룹 사이드바, 6개 빈 모듈 탭, 통합 검색 모달(`⌘K`), 하단 전체 새로고침 카드, 라이트·다크 모드 전환 버튼이 포함되어 있습니다.  
실제 메일·회의록·이미지·모션·분석·SNS 데이터는 포함하지 않습니다.

## 미리보기 화면

| 라이트 모드 (홈) | 다크 모드 (홈) |
|---|---|
| ![홈 대기 화면](./docs/preview/01-home.png) | ![다크 모드 홈 화면](./docs/preview/04-dark-mode.png) |

| 빈 모듈 탭 화면 | 통합 검색 모달 |
|---|---|
| ![빈 모듈 탭 화면](./docs/preview/02-empty-tab.png) | ![통합 검색 모달](./docs/preview/03-search-modal.png) |

## 1. 빠른 실행

```bash
git clone https://github.com/rainvibecode-blip/PART11_ERP.git
cd PART11_ERP
python3 serve.py
```

실행하면 터미널에 빈 포트가 자동 배정된 `localhost` 주소가 출력됩니다.  
출력된 주소를 브라우저에서 엽니다.

## 2. 폴더 구성

| 파일 | 역할 |
|---|---|
| `index.html` | 앱 껍데기 HTML (외부 CDN 없음) |
| `styles.css` | 무채색 `#F7F7F7` 사이드바 · `#FFFFFF` 12px 고리 카드 · 디자인 토큰 |
| `fonts/` | 로컬 자체 호스팅 `IBM Plex Sans KR` 4종 (`woff2`) |
| `config.json` | 회사명·담당자·사이드바 그룹·모듈 6개·체크리스트 설정 |
| `app.js` | 홈 대기 화면, 빈 모듈 탭 6개, `⌘K` 검색 모달, 새로고침 동작 |
| `serve.py` | Python 표준 라이브러리 로컬 서버 (`/api/health`, `/api/config`, `/api/refresh`) |
| `docs/preview/` | README 미리보기 화면 이미지 4종 |

## 3. 내 회사에 맞게 바꾸기

1. `config.json`의 `company.name`, `company.logoMark`, `company.owner`를 수정합니다.
2. `styles.css` 상단 `:root`의 `--accent`, `--side`, `--radius-card` 값을 수정합니다.
3. 각 탭(`mail`, `meetings`, `image`, `motion`, `analytics`, `sns`)을 실제 에이전트 데이터나 샘플 JSON으로 순차 연결합니다.

## 4. 주의 사항

- `serve.py`는 로컬 실습용 서버입니다. 외부에 공개 배포하지 마세요.
- 향후 연동 시 발급하는 `.env`, `.env.local`, `token.json`, `credentials.json`은 Git에 올리지 마세요(`.gitignore`에 기본 등록됨).
- 이 저장소에는 가명 세계관 `(주)온누리푸드` 설정만 들어 있습니다.
