# 포트폴리오 웹사이트

`index.html`을 브라우저에서 열면 홈을 볼 수 있습니다. 대표 이미지나 **프로젝트 보기**를 누르면 상세가 열립니다.

## 자동 새로고침 미리보기

프로젝트 폴더에서 `python3 preview.py`를 실행하고 [로컬 미리보기](http://127.0.0.1:4173/)를 엽니다. Codex에서 `styles.css`를 수정해 저장하면 미리보기가 자동으로 새로고침됩니다. `index.html`, `content.js`, `portfolio.js`도 같은 방식으로 반영됩니다. 대표 이미지에서 상세로 이어지는 전환은 화면 전환을 지원하는 브라우저에서 확인할 수 있습니다.

## GitHub Pages와 팀 공유 링크

- 코드와 작업 문서는 공개 GitHub 저장소의 `main` 브랜치에서 관리합니다. [GitHub 저장소](https://github.com/jjaani2024/Portfoliov1)
- 공유용 포트폴리오는 GitHub Pages가 `main`의 최상위 폴더(`/(root)`)에서 배포합니다. 기존 Sites 주소의 공개 접근은 종료했습니다. [포트폴리오 공유 링크](https://jjaani2024.github.io/Portfoliov1/)

### 수정한 내용을 공유 링크에 반영하기

1. 파일을 수정하고 저장한 뒤 로컬 미리보기에서 확인합니다.
2. 수정 사항을 커밋하고 GitHub의 `main`에 푸시합니다. 파일을 저장하거나 로컬에서 커밋하는 단계까지는 공유 화면에 반영되지 않습니다.
3. GitHub Pages가 새 커밋을 자동으로 배포합니다. Actions의 `pages build and deployment` 작업이 성공하면 같은 공유 링크에 새 버전이 표시됩니다.
4. 공유 링크에서 수정한 부분과 홈·Works·프로젝트 상세를 확인합니다. [GitHub Actions 배포 기록](https://github.com/jjaani2024/Portfoliov1/actions)

## 새 프로젝트 추가

1. 이미지 파일을 프로젝트 폴더의 `assets` 안에 넣습니다.
2. [content.js](./content.js)의 `projects`에 기존 프로젝트를 복제하고 제목, 소개, 역할, 기간을 채웁니다. 각 작업에 서로 다른 `id`를 정하세요.
3. `cover`의 `src`에 `./assets/my-project.jpg`처럼 경로를 쓰고, `alt`에 이미지에 무엇이 보이는지 적습니다.
4. 아래 예시에서 필요한 배치만 골라 `blocks`에 순서대로 넣습니다. 홈과 상세는 이 정보를 함께 사용합니다.

| 원하는 배치 | `blocks`에 넣는 예시 |
| --- | --- |
| 이미지 한 장 크게 | `{ layout: "이미지 한 장", image: { src: "./assets/a.jpg", alt: "이미지 설명" } }` |
| 대표 이미지를 상세에도 크게 | `{ layout: "이미지 한 장", cover: true }` |
| 이미지 두 장 | `{ layout: "이미지 두 장", images: [{ src: "./assets/a.jpg", alt: "첫 번째 설명" }, { src: "./assets/b.jpg", alt: "두 번째 설명" }] }` |
| 이미지와 설명 | `{ layout: "이미지와 설명", image: { src: "./assets/a.jpg", alt: "이미지 설명" }, heading: "접근", text: "이 디자인을 선택한 이유" }` |
| 텍스트만 | `{ heading: "결과", text: "공개할 수 있는 작업 결과" }` |

`featured` 값에 홈에서 크게 보여줄 프로젝트의 `id`를 적습니다. 나머지는 파일에 적힌 순서대로 홈의 **다른 프로젝트**에 표시됩니다. 이름, 소개, 이메일은 같은 파일 상단의 `owner`에서 수정합니다.


### 콘텐츠 등록 지침

- **분야**는 프로젝트의 `field`에 적으세요. 앞의 최대 2개가 작업 카드의 캡션과 Works 필터에 표시됩니다. 전체 분야는 프로젝트 상세의 제목 아래에서 볼 수 있습니다.
- 예를 들어 `field: ["BX", "패키지 디자인", "그래픽 디자인"],`이면 앞의 두 태그가 이 프로젝트를 분류하고, 상세에는 세 분야가 모두 표시됩니다. 같은 분야 이름은 같은 표기를 사용하세요.
- 상세 정보는 `period`(Timeline), `role`(Role), `tools`(Tools), `collaborators`(Collaborators)에 입력하세요. 비워둔 항목에는 `[내용 필요]`가 표시됩니다.
- Works의 **필터**에서 분야를 고르면 선택한 분야가 버튼 옆에 표시됩니다. 창을 닫아도 선택은 유지됩니다. 분야 옆 **×**로 해당 분야를 해제하고, 창 안의 **전체 해제**로 **All**을 선택할 수 있습니다.
