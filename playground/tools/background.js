import {sampleStory} from "../story.js";
import {mobileScreen} from "../screen.js";
const {element, link} = DesignUI;

export function backgroundSamples() {
  const { article } = sampleStory();
  article.classList.add("bg-story");
  article.dataset.span = "4";
  article.querySelectorAll("[data-long]").forEach(node => node.textContent = node.dataset.long);
  const [intro, concept, detail] = article.children;
  // 앞뒤의 기본 배경과 비교할 수 있도록 콘셉트만 먼저 강조한다.
  concept.append(intro.querySelector("figure"));
  const panel = element("div", "spacing-bar type-panel bg-panel");
  const fields = element("div", "bg-fields");
  const status = element("span", "bg-status");
  status.setAttribute("role", "status");
  function action(label, handler) {
    const button = element("button", "", label);
    button.type = "button";
    button.onclick = handler;
    return button;
  }
  const fold = action("접기", () => {
    fields.hidden = !fields.hidden;
    fold.textContent = fields.hidden ? "펼치기" : "접기";
    fold.setAttribute("aria-expanded", String(!fields.hidden));
  });
  fold.setAttribute("aria-expanded", "true");
  const defaults = {
    color: getComputedStyle(document.documentElement).getPropertyValue("--color-bg-default").trim().toLowerCase(),
    ink: matchMedia("(prefers-color-scheme: dark)").matches ? "white" : "800",
    target: "concept"
  };
  const storage = "portfolio.background.v3." + (mobileScreen.matches ? "mobile" : "wide");
  let state = {...defaults};
  try { Object.assign(state, JSON.parse(localStorage.getItem(storage))); } catch {}
  const inputs = {};
  function control(key, name, options) {
    const field = element("select", "");
    for (const [value, title] of options) field.add(new Option(title, value));
    field.setAttribute("aria-label", name);
    fields.append(element("label", "", name, field));
    inputs[key] = field;
    field.oninput = () => { state[key] = field.value; draw(); };
  }
  const picker = element("input", "");
  picker.type = "color";
  picker.setAttribute("aria-label","배경색 선택");
  const hex = element("input", "");
  hex.setAttribute("aria-label","배경색 코드");
  hex.maxLength = 7;
  picker.oninput = () => { state.color = picker.value; draw(); };
  hex.oninput = () => {
    if (/^#?[0-9a-f]{6}$/i.test(hex.value)) {
      state.color = "#" + hex.value.slice(-6).toLowerCase();
      draw();
    }
  };
  hex.onblur = () => { hex.value = state.color; };
  const palette = element("div","bg-palette");
  for (const [name,color] of [["기본","#fdfdfd"],["보조","#f7f7f5"],["크림","#fff0ce"],["블루","#5ca0d3"],["차콜","#2e2e2c"]]) {
    const swatch = action("", () => { state.color = color; draw(); });
    swatch.title = name;
    swatch.setAttribute("aria-label", name + " 배경");
    swatch.style.backgroundColor = color;
    palette.append(swatch);
  }
  fields.append(element("div","bg-color", "배경색", element("div","",picker,hex), palette));
  control("target","적용 섹션",[["concept","01 콘셉트"],["detail","02 디테일"],["all","전체 프로젝트"]]);
  control("ink","기본 글자색",[["800","800 · 차콜"],["900","900 · 블랙"],["white","화이트"],["auto","자동"]]);
  const colors = getComputedStyle(document.documentElement);
  const neutral = key => colors.getPropertyValue("--color-neutral-" + key).trim();
  function luminance(color) {
    const channels = color.slice(1).match(/../g).map(pair => {
      const v = parseInt(pair,16)/255;
      return v <= .04045 ? v/12.92 : ((v+.055)/1.055)**2.4;
    });
    return .2126*channels[0]+.7152*channels[1]+.0722*channels[2];
  }
  let report = "";
  function draw() {
    picker.value = hex.value = state.color;
    for (const [key,field] of Object.entries(inputs)) field.value = state[key];
    const bg = luminance(state.color);
    function contrast(color) {
      const fg = luminance(color);
      return (Math.max(bg,fg)+.05)/(Math.min(bg,fg)+.05);
    }
    const white = neutral(0);
    const dark = neutral(800);
    const ink = state.ink === "auto" ? [dark,neutral(900),white].find(c=>contrast(c)>=4.5)
      : state.ink === "white" ? white : neutral(state.ink);
    const secondary = neutral(ink === white ? 400 : 600);
    const low = Math.min(contrast(ink),contrast(secondary)) < 4.5;
    status.textContent = "본문 " + contrast(ink).toFixed(1) + ":1 · 보조 " + contrast(secondary).toFixed(1) + ":1" + (low ? " · 대비 낮음" : "");
    article.style.setProperty("--preview-ink",ink);
    article.style.setProperty("--preview-secondary",secondary);
    article.style.setProperty("--preview-bg",state.color === defaults.color ? "transparent" : state.color);
    article.dataset.target = state.target;
    article.classList.toggle("bg-painted",state.target==="all");
    concept.classList.toggle("bg-painted",state.target==="concept");
    detail.classList.toggle("bg-painted",state.target==="detail");
    report = [innerWidth+"px",state.color,ink,...Object.values(inputs).map(field=>field.getAttribute("aria-label")+" "+field.selectedOptions[0].text),status.textContent].join("\n");
    try { localStorage.setItem(storage, JSON.stringify(state)); } catch {}
  }
  const reset = action("초기화",()=>{state={...defaults};draw();});
  const copy = action("조절값 복사",async()=>{
    try {
      await navigator.clipboard.writeText(report);
      copy.textContent="복사 완료";
      setTimeout(()=>{copy.textContent="조절값 복사";},1400);
    } catch { window.prompt("조절값 복사",report); }
  });
  const jump = action("영역 보기", () => {
    const target = article.querySelector(".bg-painted") || article;
    window.scrollBy({top:target.getBoundingClientRect().top - panel.getBoundingClientRect().bottom - 12});
  });
  const top = element("div","type-top",element("h1","","배경 조절"),jump,reset,copy,fold);
  if (window === window.top) top.append(link("?page=background&mobile=1","", "모바일"));
  panel.append(top,fields,status);
  draw();
  return element("div","bg-lab",panel,article);
}
