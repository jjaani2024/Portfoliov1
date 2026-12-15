import {sampleStory} from "../story.js";
import {addSeriesControls} from "../../design-system/components/carousel.js";
const {element} = DesignUI;

export function responsiveStory() {
  const {article} = sampleStory();
  article.classList.add("bg-story", "device-story");
  article.dataset.span = "4";
  article.querySelectorAll("[data-long]").forEach(node => node.textContent = node.dataset.long);
  const stack = article.querySelector(".type-stack");
  const trio = element("div", "type-pair device-trio");
  for (const position of ["0% 45%", "48% 50%", "95% 45%"]) {
    const item = stack.lastElementChild.cloneNode(true);
    item.style.setProperty("--focus", position);
    trio.append(item);
  }
  stack.append(trio);
  article.dataset.mobile = "carousel";
  article.dataset.tabletPhotos = "carousel";
  stack.querySelectorAll(".type-pair").forEach(addSeriesControls);
  article.querySelector(".type-stack + figcaption").textContent = "Fig. 02–07　유리잔과 과일의 디테일 · Glass, light and texture";
  return article;
}

export function responsiveLab() {
  const lab = element("div", "device-lab");
  const board = element("div", "device-board");
  const devices = [
    ["데스크톱", [1280, 1440, 1512, 1920], 1512],
    ["태블릿", [744, 768, 820, 1024, 1180], 820],
    ["모바일", [320, 360, 375, 390, 430, 743], 390]
  ];
  const sections = [
    ["처음", "header"], ["작업 정보", ".type-facts"], ["대표 이미지", "figure"],
    ["본문", ".type-number"], ["이미지와 글", ".type-split"], ["사진 배열", ".type-stack"],
    ["본문 묶음", ".type-paragraphs"], ["끝", "footer"]
  ];
  function select(name, options) {
    const field = element("select", "");
    field.setAttribute("aria-label", name);
    for (const [label,value] of options) field.add(new Option(label,value));
    return field;
  }
  function button(label, action) {
    const node = element("button", "", label);
    node.type = "button";
    node.onclick = action;
    return node;
  }
  const tabs = element("div", "device-tabs");
  const jump = select("비교 위치", sections);
  if (new URLSearchParams(location.search).has("gallery")) jump.value = ".type-stack";
  const tablet = select("태블릿 배치", [["1:1 배치","row"],["세로 배치","stack"]]);
  const tabletPhotos = select("태블릿 사진", [["캐러셀","carousel"],["2열","grid"]]);
  const mobile = select("모바일 사진", [["캐러셀","carousel"],["세로 배치","stack"]]);
  const prose = select("본문 길이", [["긴 글","long"],["짧은 글","short"]]);
  const controls = element("div", "device-options");
  for (const field of [jump, tablet, tabletPhotos, mobile, prose]) {
    controls.append(element("label", "", field.getAttribute("aria-label"), field));
  }
  const zoom = button("실제 크기", () => {
    actual = !actual;
    fit();
    update();
  });
  const reset = button("초기화", () => {
    for (const input of [jump,tablet,tabletPhotos,mobile,prose]) input.selectedIndex = 0;
    cards.forEach(({size},i) => {size.value = devices[i][2];});
    cards.forEach(({frame}) => frame.contentDocument?.querySelectorAll(".type-pair").forEach(track => track.dispatchEvent(new Event("series-reset"))));
    show(-1);
    update();
  });
  controls.append(button("같은 위치로", update), reset);
  const bar = element("div","device-toolbar",
    element("div","device-head",element("h1","","반응형 비교"),tabs,zoom), controls);
  const note = element("p","device-note","태블릿과 모바일 사진은 좌우로 쓸거나 화살표로 넘겨 보세요. 두 장과 세 장 묶음 사이의 단독 사진은 그대로 유지됩니다.");
  lab.append(bar,note,board);
  let active = -1, actual = false;
  function position(frame) {
    const doc = frame.contentDocument;
    const story = doc?.querySelector(".device-story");
    if (!story) return;
    story.dataset.tablet = tablet.value;
    story.dataset.tabletPhotos = tabletPhotos.value;
    story.dataset.mobile = mobile.value;
    story.querySelectorAll("[data-long]").forEach(node => node.textContent = node.dataset[prose.value]);
    const view = frame.contentWindow;
    // 비교할 지점 아래가 짧아도 각 기기에서 그 지점을 위로 맞춘다.
    doc.body.style.paddingBottom = "";
    const anchor = doc.querySelector(jump.value);
    const offset = parseFloat(view.getComputedStyle(doc.documentElement).scrollPaddingTop) || 0;
    const top = jump.selectedIndex ? anchor.getBoundingClientRect().top + view.scrollY - offset : 0;
    if (jump.value !== "footer") {
      const extra = Math.ceil(top + view.innerHeight - doc.documentElement.scrollHeight);
      if (extra > 0) doc.body.style.paddingBottom = extra + "px";
    }
    view.scrollTo({top, behavior:"instant"});
  }
  function update() {
    for (const {frame} of cards) position(frame);
  }
  function fit() {
    zoom.hidden = active < 0;
    zoom.textContent = actual ? "화면에 맞춤" : "실제 크기";
    for (const {pane,frame,size,ratio} of cards) {
      if (!pane.clientWidth) continue;
      const width = Number(size.value);
      const scale = actual ? 1 : Math.min(1,pane.clientWidth/width);
      frame.style.width = width+"px";
      frame.style.height = Math.floor(pane.clientHeight/scale)+"px";
      frame.style.transform = "scale("+scale+")";
      frame.style.marginLeft = Math.max(0,(pane.clientWidth-width*scale)/2)+"px";
      ratio.textContent = Math.round(scale*100)+"%";
      pane.style.overflow = actual ? "auto" : "clip";
      if (!actual) pane.scrollLeft = 0;
    }
  }
  function show(index) {
    active = index;
    actual = false;
    board.classList.toggle("solo",index >= 0);
    cards.forEach(({card},i) => { card.hidden = index >= 0 && index !== i; });
    [...tabs.children].forEach((tab,i) => tab.setAttribute("aria-pressed", i === index + 1));
    fit();
    update();
  }
  tabs.append(button("함께 보기",()=>show(-1)));
  const cards = devices.map(([name,widths,initial],index) => {
    tabs.append(button(name,()=>show(index)));
    const size = select(name+" 너비",widths.map(n=>[n+"px",n]));
    size.value = initial;
    const ratio = element("span","");
    const frame = element("iframe","");
    frame.title = name+" 상세 시안";
    frame.onload = () => {
      const doc = frame.contentDocument;
      if (!doc?.querySelector(".device-story")) return;
      doc.fonts.ready.then(()=>position(frame));
      doc.addEventListener("click",event=>{
        const link = event.target.closest("a[data-route]");
        if (!link) return;
        event.preventDefault();
        event.stopPropagation();
        window.location.assign(link.href);
      },true);
    };
    frame.src = "?page=sample";
    const pane = element("div","device-pane",frame);
    const card = element("section","device-card",element("div","device-title",
      button(name,()=>show(index)),size,ratio),pane);
    board.append(card);
    size.onchange = () => { fit();position(frame); };
    return {frame,pane,card,size,ratio};
  });
  for (const input of [jump,tablet,tabletPhotos,mobile,prose]) input.onchange = () => {
    if (input === tablet) jump.value = ".type-split";
    if (input === mobile || input === tabletPhotos) jump.value = ".type-stack";
    update();
  };
  show(-1);
  const observer = new ResizeObserver(()=>{
    if (!lab.isConnected) observer.disconnect();
    else fit();
  });
  cards.forEach(({pane})=>observer.observe(pane));
  return lab;
}
