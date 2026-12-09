# 청년 창업가의 생존 로드맵

청년 창업 지원 프로그램을 한곳에서 보는 공개 가이드입니다. 교육·아카데미, 액셀러레이터·투자, 정부 사업화 지원금, 공모전·경진대회, 공간·주거, 해외 진출, 기타 지원 7개 분류로 프로그램을 나누고, 추천 점수, 보통의 모집 시기, 지원 자격, 공식 공고 링크를 보여 줍니다.

지금 데이터는 2026.12.09 확인 기준 275개입니다. 나이·신분·창업 단계·지역·혜택·온·오프라인으로 맞는 곳을 거르고, 12개월 캘린더로 보통 어느 달에 모집하는지도 볼 수 있습니다.

사이트 주소: https://munyul.github.io/founder-survival-roadmap/

## 로컬에서 실행

Node.js 22 이상을 기준으로 합니다.

```bash
npm install
npm run dev
```

개발 서버는 Vite 기본 주소에 프로젝트 경로가 붙습니다.

http://localhost:5173/founder-survival-roadmap/

빌드와 빌드 결과 확인:

```bash
npm run build
npm run preview
```

미리보기는 http://127.0.0.1:4173/founder-survival-roadmap/ 입니다.

## 데이터 고치기

프로그램, 지금 모집 중 여부, 모집 시기, 전국 통계는 코드가 아니라 데이터 파일에 있습니다. 매주 숫자를 바꿀 때는 이 두 파일만 고치고 `main`에 푸시하면 됩니다.

- `data/programs.json` — 프로그램 275개의 모든 필드
- `data/meta.json` — `lastChecked`, `live`, `season`, 히어로 수치, 연도별 추이, 통계 표, 출처

절차, 점수 계산, 흐리게 보이는 규칙, 새 프로그램을 넣는 방법은 [docs/DATA_UPDATE.md](docs/DATA_UPDATE.md)에 있습니다.

## 법적 안내

사이트 안에서 개인정보처리방침, 이용약관, 면책 및 출처 안내를 볼 수 있습니다. 주소는 `#/privacy`, `#/terms`, `#/notice` 입니다. 운영자는 문동율 개인이고, 문의와 정보 수정 요청은 GitHub Issues로 받습니다.

## 배포

`main`에 푸시되면 GitHub Actions(`.github/workflows/pages.yml`)가 사이트를 빌드하고 GitHub Pages에 올립니다. Vite `base`는 `/founder-survival-roadmap/` 입니다.

Pages를 처음 켜는 경우, 저장소 소유자가 한 번 설정을 바꿔야 합니다. **Settings → Pages → Build and deployment → Source를 GitHub Actions로 선택**한 뒤 저장하세요. 그다음 `main` 푸시(또는 Actions 탭의 Deploy GitHub Pages를 수동 실행)가 끝나면 위 주소에 사이트가 나옵니다.

## 글꼴

화면 글꼴은 [Pretendard](https://github.com/orioncactus/pretendard)(SIL Open Font License 1.1)입니다. 라이선스 원문은 `src/fonts/LICENSE.txt`에 있습니다.
