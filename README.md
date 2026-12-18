# Hong Jian — Portfolio

BX 디자이너 홍지안의 작업과 디자인 과정을 소개하는 반응형 포트폴리오입니다. 관심 있는 분야에서 작업을 찾고, 상세 목차를 따라 디자인 과정을 읽은 뒤 메일로 문의할 수 있습니다.

[사이트 방문](https://jjaani2024.github.io/Portfoliov1/) · [과제 제출 버전 v1.0.0](https://github.com/jjaani2024/Portfoliov1/tree/v1.0.0) · [변경 이력](https://github.com/jjaani2024/Portfoliov1/commits/main/)

| 데스크톱 · 1280px | 모바일 · 390px |
|---|---|
| ![카페 당연희를 대표 작업으로 보여주는 데스크톱 홈](docs/images/home-1280.jpg) | ![한 열로 정렬한 모바일 홈](docs/images/home-390.jpg) |

현재 작업 6건은 기능 시연을 위한 예시 콘텐츠를 포함합니다.

## 주요 기능

| 화면 | 할 수 있는 일 |
|---|---|
| 홈 | 직접 지정한 대표 작업과 다른 작업 최대 4개를 확인합니다. PC에서는 보조 이미지가 있는 카드에 마우스를 올려 미리 봅니다. |
| Works | Branding, Digital, Graphic, Editorial 중 여러 분야를 선택합니다. 선택한 분야 중 하나라도 해당하는 작업이 표시됩니다. |
| 상세 | 소개를 지나 본문부터 목차가 활성화됩니다. 여러 구간을 선택해도 뒤로가기 한 번으로 진입한 페이지에 돌아갑니다. |
| 모티프 | 마지막 구간에서 모양이 완성됩니다. 본문 끝과 패턴 절반 이상이 보이는 상태를 잠시 유지하면 탭별로 한 번 수집됩니다. 푸터에서 패턴을 섞을 수 있습니다. |
| Contact | 주소를 복사하거나 기본 메일 앱에서 초안을 엽니다. 발송은 메일 앱에서 진행합니다. SNS는 주소를 등록하면 푸터에 표시됩니다. |

## 직접 수정하기

1. 프로젝트 최상위 폴더에서 `python3 scripts/preview.py`를 실행합니다.
2. [로컬 홈](http://127.0.0.1:4173/)을 열고 [콘텐츠 파일](src/data/content.js)을 수정합니다. 저장하면 화면이 새로고침됩니다.
3. [Works](http://127.0.0.1:4173/?page=works)와 상세 화면을 확인합니다. 터미널에서 `Ctrl+C`를 누르면 서버가 종료됩니다.

**[콘텐츠 등록 가이드](docs/CONTENT.md)** · 소개 문구, 대표작, 이미지, 프로젝트 순서와 상세 목차 변경

**[배포 및 복구 가이드](docs/DEPLOYMENT.md)** · 공개 파일 선택, 배포 확인, 이전 버전 복구

## 기술과 폴더 구조

HTML, CSS, JavaScript로 화면을 구성합니다. Python은 로컬 미리보기에 사용하며 GitHub Actions가 운영 파일만 골라 GitHub Pages에 배포합니다.

| 위치 | 역할 |
|---|---|
| [index.html](index.html) | 모든 화면의 시작점 |
| [src/data](src/data/) · [src/js](src/js/) · [src/css](src/css/) | 콘텐츠, 동작, 화면 스타일 |
| [assets/projects](assets/projects/) | 프로젝트별 대표 이미지와 상세 이미지 |
| [design-system](design-system/) | 공통 스타일, 컴포넌트, 웹폰트와 라이선스 |
| [docs](docs/) | 기획·설계 문서와 사용 가이드, 화면 캡처 |
| [playground](playground/) · [scripts](scripts/) | 로컬 디자인 실험 도구와 미리보기 서버 |
| [.github/workflows](.github/workflows/) | 자동 배포 설정 |

[기획서](docs/PRD.md) · [기능명세서](docs/SRS.md) · [디자인 가이드](docs/DESIGN.md) · [AI 협업 규칙](AGENTS.md)

## 버전과 다음 작업

**v1.0.0**은 분야 필터, 상세 목차, 모티프 수집, 메일 앱 연동을 구현한 과제 제출 버전입니다. 이 태그에서는 미리보기 명령이 `python3 preview.py`입니다.

향후 실제 작업 콘텐츠를 등록하고, 목록으로 돌아올 때 이전 카드로 키보드 초점을 복원하는 기능과 CMS 기반 편집을 검토합니다.
