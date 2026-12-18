# 콘텐츠 등록 가이드

[README](../README.md) · [콘텐츠 파일 열기](../src/data/content.js) · [배포 및 복구](DEPLOYMENT.md)

## 1. 홈 소개와 대표 작업 바꾸기

프로젝트 최상위 폴더에서 `python3 scripts/preview.py`를 실행하고 [홈](http://127.0.0.1:4173/)을 엽니다. 아래 항목은 모두 `src/data/content.js`에 있습니다. 문구를 수정할 때 따옴표와 줄 끝의 쉼표를 유지하세요.

| 바꾸고 싶은 부분 | 찾을 항목 |
|---|---|
| 홈의 큰 제목 | `owner.headline` |
| 제목 아래 소개 | `owner.introduction` |
| About 소개와 관심사 | `owner.about.introduction`, `owner.about.interests` |
| Contact 문의 주소 | `owner.email` |
| 푸터 SNS | `owner.instagram`, `owner.discord`에 `https://`로 시작하는 전체 주소를 넣습니다. 빈 값은 숨깁니다. |
| 홈 대표 작업 | `featured` |
| 전체 목록 순서 | `projects` 배열에 적힌 순서 |

예를 들어 대표작을 테라 브루로 바꾸려면 아래 한 줄만 수정합니다.

```js
featured: "terra-brew",
```

당연희는 `dangyeonhee`, 키노로그는 `featured-project`입니다. 기존 프로젝트의 `id`는 공유 주소에도 쓰이므로 그대로 두세요. 일치하는 ID가 없으면 첫 작업이 표시됩니다. 홈에는 대표작을 뺀 앞 4개가 나오고 Works 순서는 유지됩니다.

## 2. 프로젝트 한 건 추가하기

1. `assets/projects/` 안에 영문 소문자와 하이픈으로 폴더를 만듭니다. 예를 들어 `my-project/cover.png`를 넣습니다.
2. `projects: [` 아래 원하는 위치에 다음 예시를 추가합니다. 기존 항목과 쉼표로 구분하고, 공개 전 제목·문구·이미지 설명을 교체하세요.
3. [배포 목록](../.github/workflows/pages.yml)의 `files=(` 아래에도 이미지 경로를 한 줄씩 추가합니다. 로컬에서 보이는 파일도 이 목록에서 빠지면 배포되지 않습니다.

```js
{
  id: "my-project",
  title: "[내용 필요]",
  summary: "[내용 필요]",
  fields: ["Branding", "Graphic"],
  services: ["브랜드 전략", "패키지 디자인"],
  cover: {
    src: "./assets/projects/my-project/cover.png",
    alt: "[내용 필요]",
  },
  blocks: [
    { section: "challenge", text: "[내용 필요]" },
    { section: "approach", text: "[내용 필요]" },
    { section: "result", text: "[내용 필요]" },
  ],
},
```

| 항목 | 작성 기준 |
|---|---|
| `id` | 다른 작업과 겹치지 않는 고유 이름. 등록 후 `?project=my-project`로 열어 확인합니다. |
| `fields` | Branding, Digital, Graphic, Editorial 중 하나 이상. 첫 항목이 대표 분야이며 모든 지정 분야로 필터링됩니다. |
| `services` | 실제로 한 세부 작업. 카드에는 앞의 두 항목까지 표시됩니다. |
| `summary` / `detailSummary` | 짧은 소개와 기본 상세 개요. 상세 소개를 생략하면 짧은 소개를 씁니다. |
| `period`, `role`, `tools`, `collaborators` | 기본 상세의 기간, 역할, 도구, 협업자. 확인한 사실만 기록합니다. |
| `cover.alt` | 이미지에 나타난 내용을 짧게 설명합니다. |
| `hoverCover` | 선택 사항. 예를 들어 `hoverCover: "./assets/projects/my-project/hover.jpg",`를 추가합니다. 1280px 이상에서 정밀 포인터와 호버를 지원할 때 사용합니다. |

이미지 경로는 최상위 `index.html` 기준입니다. 배포 목록에는 앞의 `./`를 빼고 `assets/projects/my-project/cover.png`로 적습니다. 대소문자와 확장자를 실제 파일에 맞추세요.

## 3. 상세 내용 구성하기

**목차 규칙** — 소개를 제외하고 본문 구간을 최소 2개 등록합니다. 구간이 부족하면 개발자 콘솔에 경고가 표시되며 저장이나 공개를 막지는 않습니다. 소개의 둥근 점은 본문 구간에 따라 변하고 마지막 구간에서 완성됩니다.

**기본형**은 키노로그를 참고하세요. 개요 다음에 과제, 접근, 결과가 이어집니다. 각 블록에 `section`을 지정하면 구간을 명확하게 나눌 수 있습니다. 다음은 `blocks`에 넣을 수 있는 예시입니다.

```js
{ section: "approach", layout: "이미지 한 장", cover: true },
{ section: "approach", layout: "이미지와 설명",
  image: { src: "./assets/projects/my-project/cover.png", alt: "[내용 필요]" },
  heading: "[내용 필요]", text: "[내용 필요]" },
```

**맞춤형**은 당연희의 `story`를 복제하면 편합니다. 작업 정보는 `story.info`, 목차와 내용은 `story.sections`에서 바꿉니다. 각 구간의 `id`는 고유하게, `menu`는 짧은 목차명으로, `title`은 본문 제목으로 씁니다. 소개 영역은 자동으로 만들어지며 목차에 들어가지 않습니다. `overview`는 소개용으로 남겨 두세요. 갤러리는 테라 브루의 구성을 참고하세요. `story`가 있으면 상세는 그 안의 구성을 우선합니다.

## 4. 저장 후 확인하기

- 홈과 Works에서 이미지, 제목, 작업 순서와 필터 결과를 확인합니다.
- 상세 목차를 누르고 푸터에서 원래 목록으로 돌아갑니다. 좁은 화면에서도 이미지와 문구가 잘리지 않는지 봅니다.
- 저장 후 내용이 사라지면 마지막에 수정한 따옴표, 쉼표, 괄호를 확인합니다. Node.js가 설치되어 있다면 `node --check src/data/content.js`로 문법을 확인할 수 있습니다.
- 이미지가 로컬에서만 보이면 배포 목록과 Git에 추가된 파일을 확인합니다. [배포 점검 순서](DEPLOYMENT.md)를 따라 공개 주소에서도 확인합니다.
