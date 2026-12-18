// 사이트 소개와 프로젝트를 이 파일에서 관리합니다. 작성 예시는 docs/CONTENT.md를 참고하세요.
const portfolioContent = {
  workFields: ["Branding", "Digital", "Graphic", "Editorial"],
  owner: {
    name: "Hong Jian", // 헤더 왼쪽과 브라우저 탭에 표시할 이름
    headline: "명확한 논리 위에 작은 즐거움을 설계합니다.",// 홈에서 가장 크게 보이는 소개 문장
    introduction: "안녕하세요. BX 디자이너 홍지안입니다. 브랜드의 복잡한 이야기를 정리하고, 오래 기억할 수 있는 시각적 경험으로 만듭니다.", // 제목 아래에 보이는 짧은 자기소개
    email: "bonahong23@gmail.com", // 기존 사이트에 표시된 메일 주소
    instagram: "", // 공개 프로필 전체 주소. 예시 "https://www.instagram.com/내계정/"
    discord: "", // 공개 프로필 또는 초대 링크 전체 주소
    updated: "", // 작업을 마지막으로 갱신한 날짜. 예시 "2026.12.10"
    about: {
      introduction: "[홈 소개에 이어 어떤 디자인을 하고 어떻게 일하는지 소개]",
      interests: "[관심사나 취미와 나에게 어떤 의미가 있는지 소개]",
      portrait: { src: "", alt: "" }, // 자기소개 옆 이미지
      interestImage: { src: "", alt: "" }, // 관심사 옆 이미지
    },
  },
  featured: "dangyeonhee", // 홈에서 크게 보여줄 프로젝트의 id를 그대로 입력
  // 새 작업은 프로젝트 항목 하나를 복사해 추가합니다. 나머지 작업은 이 배열 순서대로 표시됩니다.
  projects: [
    // fields는 1차 분야 목록이며 첫 항목이 대표 분야입니다. services는 카드와 소개에 표시할 세부 작업입니다.
    // 기간(period), 역할(role), 도구(tools), 협업자(collaborators)는 실제 정보가 있을 때 입력합니다.
    // Works 화면과 배지 배치를 확인하기 위한 가상 프로젝트입니다.
    {
      id: "featured-project",
      title: "KINO-LOG 키노로그",
      summary: "독립 영화 큐레이션 및 감상 기록 플랫폼",
      detailSummary: "독립영화 개봉관 상영 스케줄 확인, GV(관객과의 대화) 기록, 씬 단위 감상 메모를 한곳에서 관리하는 시네필(Cinephile)용 모바일 앱·웹 플랫폼 콘셉트입니다. (가상으로 만든 프로젝트입니다)",
      fields: ["Digital"],
      services: ["UXUI", "프로덕트"],
      cover: {
        src: "./assets/projects/kino-log/cover.png",
        alt: "어두운 영화관 중앙 통로 양옆으로 늘어선 붉은 좌석",
      },
      hoverCover: "./assets/projects/kino-log/hover.jpg", // PC 홈과 Works에서 사용할 호버 이미지
      blocks: [
        { section: "challenge", text: "상업 OTT 위주의 추천 알고리즘과 달리, 독립영화 관객은 상영관·시간표·GV 일정·개별 회차별 감상을 파편화된 채널(인스타그램, 커뮤니티, 메모장 등)에서 따로 관리하며 탐색과 기록에 피로도를 겪습니다." },
        { section: "approach", text: "극장 환경과 기록 습관을 고려해 저조도 환경에서 눈부심을 줄이는 다크 모드 컬러 토큰을 설계했습니다. 날짜·극장·GV 유무를 빠르게 비교할 수 있도록 캘린더 뷰와 리스트 뷰를 전환하는 탐색 구조를 만들고, 영화 관람 중과 직후의 기록 흐름을 분리해 씬(Scene) 태그와 짧은 감상 카드를 빠르게 남길 수 있도록 프로토타이핑했습니다." },
        { section: "result", text: "상영 일정 탐색부터 감상 기록·공유까지의 핵심 유저 플로우(IA, 와이어프레임, 인터랙티브 프로토타입)와 재사용 가능한 컴포넌트·컬러·타이포그래피 디자인 시스템을 정립했습니다." },
      ],
    },
    {
      id: "terra-brew",
      // 상세 화면에서만 사용하는 가상 프로젝트 예시. 목록 필터와 분리한다.
      story: {
        title: "테라 브루 Terra Brew",
        lead: "카카오 껍질을 우려 만든 스파클링 티",
        note: "가상 프로젝트",
        info: [
          { label: "Timeline", value: "2026. 03 – 04" },
          { label: "Role", value: "Brand Designer" },
          { label: "Tools", value: "Figma, Illustrator, Photoshop", tabletValue: "Figma\nIllustrator\nPhotoshop" },
          { label: "Collaborators", value: "개인 작업" },
        ],
        keyVisual: { caption: "Fig. 01　과일과 얼음 사이로 비치는 차의 색" },
        sections: [{
          id: "concept", menu: "콘셉트", number: "01　/　CONCEPT", title: "카카오를 차갑게 마신다면",
          blocks: [
            { type: "text", heading: "색이 먼저 전하는 맛",
              text: "멀리서 보면 네 잔은 하나의 노란 풍경처럼 보인다. 한 걸음 다가서면 붉은 과육과 초록 잎, 얇게 저민 레몬 껍질이 보인다. 각 잔의 색이 서로 다른 맛을 먼저 이야기하도록, 나란히 놓았을 때의 순서까지 바꿔 보았다." },
            { type: "text", text: "투명한 유리잔은 배경의 색을 그대로 받아들인다. 잔의 가장자리를 따라 맺힌 빛과 각진 얼음 사이를 지나며 굴절되는 색을 가까이에서 관찰했다." },
            { type: "image", span: 6, height: "short", caption: "Fig. 02　빛을 담는 유리" },
          ],
        }, {
          id: "details", menu: "디테일", number: "02　/　DETAILS", title: "유리잔과 과일의 디테일",
          blocks: [
            { type: "grid", split: "3:3", height: "short", caption: "Fig. 03–06　유리잔과 과일의 디테일",
              images: [
                { src: "./assets/projects/terra-brew/01.png", alt: "유리잔 옆에 세운 라임 단면" },
                { src: "./assets/projects/terra-brew/02.png", alt: "붉은 음료와 블루베리를 넣은 음료" },
                { src: "./assets/projects/terra-brew/03.png", alt: "라임과 수박 조각" },
                { src: "./assets/projects/terra-brew/04.png", alt: "유리잔 아래 놓인 포도와 라임" },
              ] },
            { type: "statement", text: "A little fizz, a slow finish." },
          ],
        }],
      },
      title: "테라 브루",
      summary: "업사이클링 카카오 껍질 스파클링 티",
      detailSummary: "초콜릿 제조 과정에서 발생하는 카카오 허스크(껍질)를 로스팅해 추출한 논알코올 스파클링 티 브랜드의 론칭 프로젝트입니다. (가상으로 만든 프로젝트입니다)",
      fields: ["Branding"],
      services: ["Brand Identity", "Package Design"],
      cover: {
        src: "./assets/projects/terra-brew/cover.png",
        alt: "노란 배경 앞에 과일과 함께 놓인 탄산음료 네 잔",
      },
      blocks: [
        { section: "challenge", text: "'업사이클링·친환경' 음료가 자칫 밋밋하거나 투박한 이미지로 소비되는 한계를 극복하고, 스파클링 티 특유의 가볍고 청량한 음용 경험과 카카오 원재료의 깊이를 동시에 전달해야 했습니다." },
        { section: "approach", text: "로스팅된 카카오 껍질의 거친 질감과 탄산 기포의 경쾌한 리듬을 대비시켜 브랜드 시각 언어를 잡았습니다. 캔과 라벨 패키지(3종)에는 맛 노트와 원료 스토리를 계층화해 배치했으며, 실제 진열·음용 상황을 가정한 룩북과 POP 그래픽으로 브랜드 톤앤매너를 확장했습니다." },
        { section: "result", text: "로고·워드마크, 3종 패키지 라인업, 브랜드 가이드라인, 론칭 캠페인 룩북 및 POP 그래픽으로 이어지는 일관된 브랜드 아이덴티티(BX) 패키지를 완성했습니다." },
      ],
    },
    {
      id: "dangyeonhee",
      title: "카페 당연희",
      summary: "당류와 맛을 한눈에 살펴보고 고르는 카페 브랜드 제안",
      fields: ["Branding"],
      services: ["브랜드 전략", "메뉴 디자인"],
      cover: {
        src: "./assets/projects/dangyeonhee/03-personality.png",
        alt: "카페 당연희 브랜드 카드와 테이크아웃 컵. 당은 덜고, 기쁨을 담다.",
      },
      story: {
        title: "카페 당연희",
        lead: "한 잔의 당류와 맛을 주문 전에 알 수 있다면 어떨까요?",
        note: "가상 프로젝트",
        keyVisual: { ratio: "3:2", caption: "Fig. 01　당은 덜고, 기쁨을 담다." },
        sections: [
          {
            id: "research", menu: "리서치", number: "01　/　RESEARCH",
            title: "주문 앞에서 망설이는 두 가지 이유",
            blocks: [
              { type: "text", text: "‘이 숫자는 한 잔 기준일까?’ ‘덜 달면 어떤 맛일까?’ 메뉴판을 보는 손님의 입장에서 두 질문을 가정했습니다. 당류를 비교할 기준과 맛을 짐작할 단서가 각각 어디에 필요한지 살펴봤습니다." },
              { type: "image", ratio: "3:2", image: { src: "./assets/projects/dangyeonhee/01-research.png", alt: "한 잔 기준인지, 어떤 맛인지 묻는 두 장의 메모" }, caption: "Fig. 02　당류 표기와 맛에 관한 질문" },
            ],
          },
          {
            id: "concept", menu: "콘셉트", number: "02　/　CONCEPT",
            title: "당신을 생각한 한 잔",
            blocks: [
              { type: "text", text: "카페 당연희의 첫인사를 ‘오늘은 어떤 기쁨을 담아드릴까요?’로 정했습니다. 손님이 좋아하는 맛부터 떠올릴 수 있도록 메뉴 이름 곁에는 향을 묘사하는 짧은 문장을 두었습니다." },
              { type: "image", ratio: "3:2", image: { src: "./assets/projects/dangyeonhee/02-concept.png", alt: "햇빛이 드는 나무 테이블에 놓인 라테와 ‘당신을 생각한 한 잔’ 카드" }, caption: "Fig. 03　테이블 위에서 만나는 브랜드 문장" },
            ],
          },
          {
            id: "ordering", menu: "주문 경험", number: "03　/　ORDERING",
            title: "맛을 고르고, 한 잔의 정보를 확인하기",
            blocks: [
              { type: "text", text: "메뉴판에서는 ‘부드러운 바닐라 향’과 ‘산뜻한 레몬 향’을 그림과 함께 비교합니다. 음료를 고른 다음에는 옆 카드에서 한 잔 기준 당류, 감미료, 원재료를 차례로 확인할 수 있도록 구성했습니다." },
              { type: "image", ratio: "3:2", image: { src: "./assets/projects/dangyeonhee/04-ordering.png", alt: "바닐라 라테와 레몬 티 메뉴판, 당류와 원재료 정보 카드 시안" }, caption: "Fig. 04　메뉴판과 음료별 안내 카드 시안 · 실제 수치 미기재" },
            ],
          },
        ],
      },
    },
    {
      id: "verdant-archive",
      title: "버던트 아카이브",
      summary: "도심 속 소형 식물·조경 스튜디오 웹사이트",
      detailSummary: "원룸·오피스 등 비교적 작은 공간에 맞춘 식물 스타일링과 정기 관리 구독 서비스를 제공하는 스튜디오의 반응형 웹사이트입니다. (가상으로 만든 프로젝트입니다)",
      fields: ["Digital", "Editorial"],
      services: ["웹 디자인", "에디토리얼 디자인"],
      cover: {
        src: "./assets/projects/verdant-archive/cover.png",
        alt: "햇빛이 들어오는 실내 선반 위의 작은 화분들",
      },
      blocks: [
        { section: "challenge", text: "초보 반려식물 고객은 예쁜 사진만으로는 채광·통풍·관리 난이도를 가늠하기 어렵고, 공간 스타일링 의뢰 고객은 실제 시공 사례와 관리 방식을 한눈에 파악하기 어려웠습니다." },
        { section: "approach", text: "식물별 광량·습도·관리 난이도 조건으로 탐색할 수 있는 필터 구조와, 공간별 스타일링 사례를 화보처럼 보여주는 에디토리얼 그리드를 결합했습니다. 복잡한 관리 정보를 직관적으로 전달하기 위해 식물 케어 아이콘 세트를 제작하고, 데스크톱과 모바일 환경에 맞춘 화면 전환·스크롤 인터랙션을 설계했습니다." },
        { section: "result", text: "메인·상세·구독 신청 플로우 웹 UI, 공간 아카이브 그리드 시스템, 식물 케어 아이콘 세트, 반응형 인터랙션 가이드를 구축했습니다." },
      ],
    },
    {
      id: "pulse-run-club",
      title: "PULSE RUN CLUB 펄스 런 클럽",
      summary: "야간 러닝 크루 시즌 캠페인 및 굿즈",
      detailSummary: "도심 야간 러닝 크루의 가을·겨울 시즌 모집을 위한 그래픽 캠페인과 멤버십 굿즈 시리즈입니다. (가상으로 만든 프로젝트입니다)",
      fields: ["Graphic"],
      services: ["캠페인 그래픽", "MD 디자인"],
      cover: {
        src: "./assets/projects/pulse-run-club/cover.png",
        alt: "벽을 배경으로 달리는 사람을 담은 흑백 사진",
      },
      blocks: [
        { section: "challenge", text: "야간 도심 러닝이라는 활동 특성상 어두운 환경에서의 시인성과 역동적인 움직임을 그래픽으로 구현하는 동시에, 크루원들이 일상과 러닝 현장에서 모두 착용하고 싶어 할 만한 굿즈 완성도를 확보해야 했습니다." },
        { section: "approach", text: "러닝의 보폭과 리듬감을 살린 가변 폭 타이포그래피와 대비가 강한 그래픽 시스템을 구성했습니다. 야간 시인성을 고려해 반사 소재(리플렉티브) 디테일과 포인트 컬러 적용 기준을 잡고, 러닝 캡·윈드브레이커·리플렉티브 밴드·웰컴 키트까지 동일한 그래픽 규칙으로 확장했습니다." },
        { section: "result", text: "시즌 키비주얼 포스터, SNS 홍보 템플릿, 어패럴·액세서리 굿즈 그래픽, 크루 웰컴 키트 구성안을 포함한 시즌 캠페인 그래픽 시스템을 완성했습니다." },
      ],
    },
    {
      id: "memoire-bistro",
      title: "메무아르 비스트로",
      summary: "와인 페어링 다이닝 메뉴 및 브랜드 경험",
      detailSummary: "계절 식재료와 내추럴 와인 페어링을 선보이는 소규모 비스트로의 온·오프라인 접점 디자인 프로젝트입니다. (가상으로 만든 프로젝트입니다)",
      fields: ["Editorial", "Graphic"],
      services: ["그래픽 디자인", "편집 디자인"],
      cover: {
        src: "./assets/projects/memoire-bistro/cover.png",
        alt: "검은 커튼 앞 테이블에 놓인 와인 두 잔과 포도",
      },
      blocks: [
        { section: "challenge", text: "계절과 재고에 따라 메뉴와 와인 리스트가 자주 바뀌는 다이닝 환경에서, 매번 새로 인쇄하는 비효율을 줄이면서도 매장 분위기에 어울리는 차분하고 세련된 인상을 유지해야 했습니다." },
        { section: "approach", text: "교체 가능한 속지와 내구성 있는 커버·바인딩 구조를 고려해 메뉴북과 와인 리스트 포맷을 설계하고, 손끝에 닿는 종이 질감과 여백의 리듬을 조율했습니다. 이어 테이블 넘버, 코스터, 빌 폴더, 명함, 매장 내·외부 사이니지까지 통일된 타이포그래피와 레이아웃 규칙을 적용했습니다." },
        { section: "result", text: "시즌 메뉴북·와인 리스트 편집물, 인쇄물 라인업, 매장 사이니지 디자인을 통해 다이닝 경험 전반에 일관된 브랜드 무드를 구축했습니다." },
      ],
    },
  ],
};
