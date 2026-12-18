# Portfolio Design System

개인 포트폴리오 사이트의 디자인 시스템이다. 이 사이트의 화면이나 코드를 만들 때는 이 문서의 토큰만 사용한다.
여기에 없는 색, 크기, 간격을 새로 만들지 않는다. 필요한 값이 없으면 임의로 정하지 말고 먼저 물어본다.

- Figma 파일: 261209-Portfolio.v1 → Foundations 페이지 (Variables, 텍스트 스타일, 그리드 프레임)
- 토큰 이름은 Figma Variables 이름과 같다. CSS 변수 이름은 `/`를 `-`로 바꾸고 앞에 `--`를 붙인다.
  예: `color/text/primary` → `var(--color-text-primary)`

## 핵심 원칙

1. 작업물이 주인공이다. UI는 무채색 위주로, 메인 색은 포인트로만 쓴다.
2. 모든 글자 크기는 `rem` 기반으로 한다. `:root`의 `font-size`를 px로 고정하지 않는다 (사용자의 글자 크기 설정을 막기 때문).
3. 큰 글자와 큰 여백은 `clamp()`로 화면 너비(375px → 1280px)에 따라 부드럽게 바뀐다.
4. 모든 색 조합은 WCAG AA를 지킨다: 본문 4.5:1 이상, 큰 글자와 UI 요소 3:1 이상.
5. 라이트/다크 모드를 모두 지원한다. 색은 항상 시맨틱 토큰(`color/...`)으로 쓰고, 기본 팔레트를 직접 쓰지 않는다.

---

## 1. 컬러

### 1-1. 기본 팔레트 (Primitives)

직접 쓰지 않는다. 시맨틱 토큰이 이 값을 참조한다.

| 토큰 | 값 | 비고 |
|---|---|---|
| `color/brand/main` | `#5CA0D3` | 메인 색. 흰 배경 위 글자로 쓰면 대비 부족(2.83:1) |
| `color/brand/main-strong` | `#2C73A8` | 메인 색의 진한 버전. 흰 배경 위 5.09:1 |
| `color/neutral/0` | `#FFFFFF` | |
| `color/neutral/paper` | #FDFDFD | 페이지 배경용 오프화이트 |
| `color/neutral/50` | `#F7F7F5` | |
| `color/neutral/100` | `#EDEDEA` | |
| `color/neutral/200` | `#DCDCD8` | |
| `color/neutral/400` | `#A3A3A0` | |
| `color/neutral/600` | `#6B6B68` | |
| `color/neutral/800` | `#2E2E2C` | |
| `color/neutral/900` | `#121212` | |

### 1-2. 시맨틱 컬러 (Light / Dark)

| 토큰 | Light | Dark | 쓰는 곳 |
|---|---|---|---|
| `color/bg/default` | neutral/paper | neutral/900 | 페이지 전체 배경 |
| `color/bg/subtle` | neutral/50 | neutral/800 | 섹션 구분 배경, 카드 |
| `color/text/primary` | neutral/900 | neutral/50 | 제목, 본문 |
| `color/text/secondary` | neutral/600 | neutral/400 | 날짜, 캡션, 부가 설명 |
| `color/text/inverse` | neutral/0 | neutral/900 | 반대 톤 배경 위 글자 |
| `color/border/default` | neutral/200 | neutral/600 | 카드 테두리, 구분선 |
| `color/link/default` | brand/main-strong | brand/main | 링크, 텍스트 버튼 |
| `color/link/hover` | neutral/900 | neutral/0 | 링크 hover |
| `color/accent` | brand/main | brand/main | 태그·하이라이트의 **배경**. 위 글자는 text/primary(검정) |
| `color/overlay/glass` | 흰색 50% | #121212 50% | 이미지 위 반투명 버튼 배경 |
| `color/icon/on-glass` | neutral/900 | neutral/0 | 반투명 버튼 위 아이콘 |

### 1-3. 컬러 사용 규칙

- `brand/main`(#5CA0D3)은 글자색으로 쓰지 않는다. 배경으로 쓰고 위에는 검정 글자(6.62:1)를 올린다.
- 흰 글자를 올리는 버튼은 `brand/main-strong` 배경을 쓴다.
- `bg/subtle` 위 링크는 Light 모드에서 대비가 부족할 수 있으므로 `text/primary` + 밑줄로 표시한다.
- 확인된 대비 (Light): text/primary on bg/default 17.79:1, text/secondary on bg/default 5.08:1, link/default on bg/default 4.84:1
- 확인된 대비 (Dark): text/primary 17.46:1, text/secondary 7.41:1, link/default 6.62:1

---

## 2. 타이포그래피

### 2-1. 폰트

| 토큰 | 값 | 규칙 |
|---|---|---|
| `font/heading` | Pretendard | 제목 |
| `font/body` | Pretendard | 본문 |
| `font/accent` | Oswald | **영문 대문자와 숫자 전용** (WORK, ABOUT, 2026). 한글 글리프가 없으므로 한글에 쓰지 않는다 |

### 2-2. 텍스트 스타일

크기 단위 px. 행간은 배수, 자간은 %.

| 스타일 | 폰트 | 모바일 | 태블릿 | 데스크톱 | 굵기 | 행간 | 자간 | 쓰는 곳 |
|---|---|---|---|---|---|---|---|---|
| `text/display` | heading | 40 | 54 | 72 | 700 | 1.1 | -2% | 첫 화면 이름·한 줄 소개 |
| `text/h1` | heading | 32 | 38 | 48 | 700 | 1.2 | -1% | 프로젝트 상세 제목 |
| `text/h2` | heading | 24 | 28 | 32 | 600 | 1.3 | -1% | 섹션 제목 |
| `text/h3` | heading | 20 | 20 | 22 | 600 | 1.4 | 0% | 프로젝트 카드 제목 |
| `text/body-lg` | body | 18 | 18 | 20 | 400 | 1.6 | 0% | 소개 문단, 리드 문장 |
| `text/body` | body | 16 | 16 | 16 | 400 | 1.6 | 0% | 일반 본문 |
| `text/caption` | body | 13 | 13 | 13 | 400 | 1.4 | 0% | 이미지 설명, 날짜 |
| `text/label` | accent | 12 | 12 | 12 | 500 | 1.3 | 4% | 태그, 메뉴, 카테고리 (대문자) |

### 2-3. 코드에서의 글자 크기 (반응형)

375px에서 모바일 값, 1280px에서 데스크톱 값이 되도록 계산한 값이다. 태블릿 열은 이 공식을 744px에 넣은 결과라 따로 지정하지 않는다.

| 스타일 | CSS |
|---|---|
| `text/display` | `clamp(2.5rem, 1.67rem + 3.54vw, 4.5rem)` |
| `text/h1` | `clamp(2rem, 1.59rem + 1.77vw, 3rem)` |
| `text/h2` | `clamp(1.5rem, 1.29rem + 0.884vw, 2rem)` |
| `text/h3` | `clamp(1.25rem, 1.2rem + 0.221vw, 1.375rem)` |
| `text/body-lg` | `clamp(1.125rem, 1.07rem + 0.221vw, 1.25rem)` |
| `text/body` | `1rem` |
| `text/caption` | `0.8125rem` |
| `text/label` | `0.75rem` |

---

## 3. 스페이싱

| 토큰 | px | 쓰는 곳 |
|---|---|---|
| `space/1` | 4 | 아이콘과 글자 사이 |
| `space/2` | 8 | 태그 안쪽 여백 |
| `space/3` | 12 | 제목과 캡션 사이 |
| `space/4` | 16 | 문단 사이, 버튼 안쪽 여백 |
| `space/5` | 24 | 카드 안쪽 여백 |
| `space/6` | 32 | 카드와 카드 사이 |
| `space/7` | 48 | 섹션 안 덩어리 사이 |
| `space/8` | 64 | 모바일 섹션 사이 |
| `space/9` | 96 | 데스크톱 섹션 사이 |
| `space/10` | 128 | 첫 화면 위아래 큰 여백 |

### 반응형 여백

| 토큰 | 모바일 | 태블릿 | 데스크톱 | CSS |
|---|---|---|---|---|
| `section/gap` | 64 | 76 | 96 | `clamp(4rem, 3.17rem + 3.54vw, 6rem)` |
| `section/hero` | 96 | 108 | 128 | `clamp(6rem, 5.17rem + 3.54vw, 8rem)` |
| `grid/margin` | 20 | 32 | 40 | `clamp(1.25rem, 0.732rem + 2.21vw, 2.5rem)` |
| `grid/gutter` | 16 | 20 | 24 | `clamp(1rem, 0.793rem + 0.884vw, 1.5rem)` |

---

## 4. 레이아웃

### 4-1. 브레이크포인트

| 이름 | 범위 | 포함 기기 |
|---|---|---|
| Mobile | 743px 이하 | 휴대폰, 폴드 접힘 |
| Tablet | 744px – 1279px | 아이패드 미니 세로(744), 아이패드 세로, 갤럭시 폴드 펼침(약 984) |
| Desktop | 1280px 이상 | 노트북, 모니터 |

갤럭시 폴드 펼침 화면은 거의 정사각형(약 984 × 1092)이므로 세로로 긴 레이아웃 확인이 필요하다.

### 4-2. 그리드와 폭

| 토큰 | 모바일 | 태블릿 | 데스크톱 | 설명 |
|---|---|---|---|---|
| `grid/columns` | 4 | 8 | 12 | 그리드 칸 수 |
| `layout/max-width` | — | — | 1440 | 콘텐츠 최대 폭. 넘으면 가운데 정렬 |
| `layout/text-width` | 화면 폭 | 680 | 680 | 긴 글 문단 최대 폭 (한글 약 48–52자) |
| `work/columns` | 1 | 2 | 3 | 작업물 목록 한 줄 개수 |

- 배경은 화면 끝까지 채우고, 안쪽 콘텐츠만 `layout/max-width` 안에 둔다.
- 작업물 목록 맨 위 대표 작업(featured)은 한 줄 전체를 쓴다: `grid-column: 1 / -1;`
- 대표 이미지 등 일부 이미지는 예외적으로 화면 끝까지 꽉 채울 수 있다(풀블리드).

---

## 5. 모서리와 선

| 토큰 | px | 쓰는 곳 |
|---|---|---|
| `radius/none` | 0 | 각진 이미지 |
| `radius/sm` | 4 | 태그 |
| `radius/md` | 8 | 버튼, 작은 카드 |
| `radius/lg` | 16 | 프로젝트 썸네일, 큰 카드 |
| `radius/full` | 999 | 동그란 버튼, 알약형 태그, 세로로 긴 알약 버튼 |
| `border/width` | 1 | 테두리, 구분선 |

---

## 6. 이미지 비율

| 토큰 | 비율 | 쓰는 곳 |
|---|---|---|
| `ratio/thumbnail` | 3:2 | 작업물 목록 썸네일 |
| `ratio/featured` | 2:1 | 목록 맨 위 대표 작업 (모바일에서는 3:2) |
| `ratio/hero` | 16:9 | 프로젝트 상세 맨 위 대표 이미지 |
| `ratio/portrait` | 2:3 | 세로 이미지: 모바일 화면 캡처, 포스터, 패키지 |
| `ratio/profile` | 1:1 | About 프로필 사진 |

3:2와 2:3은 서로 다른 토큰이다. 이미지를 회전시키지 말고 맞는 비율 토큰을 쓴다.

---

## 7. 모션

| 토큰 | 값 | 쓰는 곳 |
|---|---|---|
| `motion/fast` | 150ms | 링크·버튼 hover |
| `motion/normal` | 300ms | 카드 hover, 메뉴 열림 |
| `motion/slow` | 600ms | 페이지 진입, 스크롤 등장 효과 |
| `motion/easing` | ease-out | 기본 가속 곡선 |

`prefers-reduced-motion: reduce`일 때는 이동·확대 애니메이션을 끄고, 색 변화만 짧게 남긴다.

---

## 8. 효과 (이미지 위 반투명 버튼)

캐러셀 화살표처럼 이미지 위에 올라가는 납작한 유리 느낌 버튼에 쓴다.

| 토큰 | 값 |
|---|---|
| 배경 | `color/overlay/glass` |
| `blur/glass` | 20px (`backdrop-filter: blur(20px)`) |
| 아이콘 | `color/icon/on-glass` |
| 모양 | `radius/full`, 그림자·테두리 없음 |

아이콘이 뒤 이미지와 3:1 이상 대비를 유지해야 한다. 묻혀 보이면 overlay 투명도를 60%까지 올린다.

---

## 9. CSS 토큰 (`:root`)

```css
:root {
  /* Primitives */
  --color-brand-main: #5CA0D3;
  --color-brand-main-strong: #2C73A8;
  --color-neutral-0: #FFFFFF;
  --color-neutral-paper: #FDFDFD;
  --color-neutral-50: #F7F7F5;
  --color-neutral-100: #EDEDEA;
  --color-neutral-200: #DCDCD8;
  --color-neutral-400: #A3A3A0;
  --color-neutral-600: #6B6B68;
  --color-neutral-800: #2E2E2C;
  --color-neutral-900: #121212;

  /* Semantic — Light */
  --color-bg-default: var(--color-neutral-paper);
  --color-bg-subtle: var(--color-neutral-50);
  --color-text-primary: var(--color-neutral-900);
  --color-text-secondary: var(--color-neutral-600);
  --color-text-inverse: var(--color-neutral-0);
  --color-border-default: var(--color-neutral-200);
  --color-link-default: var(--color-brand-main-strong);
  --color-link-hover: var(--color-neutral-900);
  --color-accent: var(--color-brand-main);
  --color-overlay-glass: rgba(255, 255, 255, 0.5);
  --color-icon-on-glass: var(--color-neutral-900);

  /* Typography */
  --font-heading: "Pretendard", system-ui, sans-serif;
  --font-body: "Pretendard", system-ui, sans-serif;
  --font-accent: "Oswald", sans-serif;
  --font-size-display: clamp(2.5rem, 1.67rem + 3.54vw, 4.5rem);
  --font-size-h1: clamp(2rem, 1.59rem + 1.77vw, 3rem);
  --font-size-h2: clamp(1.5rem, 1.29rem + 0.884vw, 2rem);
  --font-size-h3: clamp(1.25rem, 1.2rem + 0.221vw, 1.375rem);
  --font-size-body-lg: clamp(1.125rem, 1.07rem + 0.221vw, 1.25rem);
  --font-size-body: 1rem;
  --font-size-caption: 0.8125rem;
  --font-size-label: 0.75rem;

  /* Spacing */
  --space-1: 0.25rem;
  --space-2: 0.5rem;
  --space-3: 0.75rem;
  --space-4: 1rem;
  --space-5: 1.5rem;
  --space-6: 2rem;
  --space-7: 3rem;
  --space-8: 4rem;
  --space-9: 6rem;
  --space-10: 8rem;
  --section-gap: clamp(4rem, 3.17rem + 3.54vw, 6rem);
  --section-hero: clamp(6rem, 5.17rem + 3.54vw, 8rem);

  /* Layout */
  --grid-margin: clamp(1.25rem, 0.732rem + 2.21vw, 2.5rem);
  --grid-gutter: clamp(1rem, 0.793rem + 0.884vw, 1.5rem);
  --layout-max-width: 1440px;
  --layout-text-width: 680px;

  /* Radius & border */
  --radius-none: 0;
  --radius-sm: 4px;
  --radius-md: 8px;
  --radius-lg: 16px;
  --radius-full: 999px;
  --border-width: 1px;

  /* Motion & effects */
  --motion-fast: 150ms;
  --motion-normal: 300ms;
  --motion-slow: 600ms;
  --motion-easing: ease-out;
  --blur-glass: 20px;
}

/* Semantic — Dark */
@media (prefers-color-scheme: dark) {
  :root {
    --color-bg-default: var(--color-neutral-900);
    --color-bg-subtle: var(--color-neutral-800);
    --color-text-primary: var(--color-neutral-50);
    --color-text-secondary: var(--color-neutral-400);
    --color-text-inverse: var(--color-neutral-900);
    --color-border-default: var(--color-neutral-600);
    --color-link-default: var(--color-brand-main);
    --color-link-hover: var(--color-neutral-0);
    --color-overlay-glass: rgba(18, 18, 18, 0.5);
    --color-icon-on-glass: var(--color-neutral-0);
  }
}

/* Grid columns by breakpoint */
.grid { display: grid; gap: var(--grid-gutter); grid-template-columns: repeat(4, 1fr); }
@media (min-width: 744px)  { .grid { grid-template-columns: repeat(8, 1fr); } }
@media (min-width: 1280px) { .grid { grid-template-columns: repeat(12, 1fr); } }

@media (prefers-reduced-motion: reduce) {
  * { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; }
}
```
