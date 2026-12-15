import {sampleStory} from "../story.js";
import {mobileScreen} from "../screen.js";
const {element, link} = DesignUI;

export function typographySamples() {
  const {article, category} = sampleStory();
  const roles = {
    title: "프로젝트 제목", lead: "소개 문장", category: "헤더 분류", label: "세부 작업", meta: "작업 정보 항목", value: "작업 정보 내용",
    number: "섹션 번호", section: "섹션 제목", sub: "소제목", body: "본문",
    caption: "사진 캡션", statement: "강조 문구"
  };
  const panel = element("div", "spacing-bar type-panel");
  const controls = element("div", "type-controls");
  const top = element("div", "type-top");
  const lab = element("div", "type-lab", panel, article);
  let storageKey, tweaks;
  function loadSettings() {
    storageKey = mobileScreen.matches ? "portfolio.type-lab.mobile.v1" : "portfolio.type-lab.v1";
    tweaks = {};
    try { tweaks = JSON.parse(localStorage.getItem(storageKey)) || {}; } catch {}
  }
  loadSettings();
  function save() {
    try { localStorage.setItem(storageKey, JSON.stringify(tweaks)); } catch {}
  }
  const nodes = key => key === "category" ? [category] : article.querySelectorAll('[data-type="' + key + '"]');
  function menu(name, options) {
    const select = element("select", "");
    select.setAttribute("aria-label", name);
    for (const [key, label] of Object.entries(options)) select.add(new Option(label, key));
    return select;
  }
  const role = menu("조절할 스타일", roles);
  role.value = "title";
  const length = menu("글 길이", {mixed:"혼합", short:"짧은 글", long:"긴 글"});
  function button(label) {
    const node = element("button", "", label);
    node.type = "button";
    return node;
  }
  const compare = button("기본값 보기");
  const reset = button("선택 초기화");
  const fold = button("접기");
  top.append(role, length, compare, reset, fold);
  const span = menu("이미지 옆 본문 폭", {2:"본문 2칸",4:"본문 4칸"});
  span.onchange = () => { article.dataset.span = span.value; };
  const blocks = menu("본문 묶음 간격", {auto:"본문 묶음 · 기본", small:"본문 묶음 32px", large:"본문 묶음 48px"});
  const sections = menu("섹션 간격", {auto:"섹션 · 기본",small:"섹션 48px",large:"섹션 64px",xl:"섹션 80px"});
  function gap(select, prop, values) {
    select.onchange = () => article.style.setProperty(prop, values[select.value] || "");
  }
  gap(blocks, "--detail-gap-text", {small:"32px",large:"48px"});
  gap(sections, "--detail-gap-section", {small:"48px",large:"64px",xl:"80px"});
  const copy = button("조절값 복사");
  copy.onclick = async () => {
    const report = Object.entries(tweaks).map(([key, style]) => roles[key] + " " + JSON.stringify(style));
    const values = [innerWidth + "px", ...report, ...[span,blocks,sections].filter(s => !s.hidden).map(s=>s.selectedOptions[0].text)].join("\n");
    try {
      await navigator.clipboard.writeText(values);
      copy.textContent = "복사 완료";
      setTimeout(() => { copy.textContent = "조절값 복사"; }, 1500);
    } catch { window.prompt("조절값을 복사해 주세요", values); }
  };
  const layout = element("div", "type-options", span, blocks, sections, copy);
  function layoutDefaults() {
    const mobile = mobileScreen.matches;
    span.hidden = mobile;
    span.value = "4";
    span.onchange();
    blocks.value = "auto";
    sections.value = "auto";
    blocks.onchange();
    sections.onchange();
  }
  layoutDefaults();
  if (window === window.top) layout.append(link("?page=type&mobile=1", "type-phone-link", "모바일 비교"));
  panel.append(top, controls, layout);
  let original = false;
  function paint() {
    for (const key of Object.keys(roles)) {
      for (const node of nodes(key)) {
        node.removeAttribute("style");
        if (!original) Object.assign(node.style, tweaks[key]);
      }
    }
  }
  function refresh() {
    const key = role.value;
    const css = getComputedStyle(nodes(key)[0]);
    const size = parseFloat(css.fontSize);
    controls.replaceChildren();
    controls.inert = original;
    function update(prop, value) {
      tweaks[key] ??= {};
      tweaks[key][prop] = value;
      save();
      paint();
    }
    function slider(name, prop, min, max, step, initial, unit, suffix = unit) {
      const range = element("input");
      Object.assign(range, {type:"range", min, max, step, value:initial});
      range.setAttribute("aria-label", name);
      const output = element("span", "", range.value + suffix);
      range.oninput = () => {
        output.textContent = range.value + suffix;
        update(prop, range.value + unit);
      };
      controls.append(element("label", "", name, output, range));
    }
    slider("크기", "fontSize", 10, 88, 0.5, size, "px");
    slider("굵기", "fontWeight", 100, 900, 50, css.fontWeight, "");
    slider("행간", "lineHeight", 0.95, 2.4, 0.05, parseFloat(css.lineHeight)/size, "", "배");
    slider("자간", "letterSpacing", -0.08, 0.12, 0.005, parseFloat(css.letterSpacing)/size || 0, "em");
    slider("최대 폭", "maxWidth", 180, 1160, 10, parseFloat(css.maxWidth) || 1160, "px");
    function option(name, prop, options, value) {
      const select = menu(name, options);
      select.value = value;
      select.onchange = () => update(prop, select.value);
      controls.append(element("label", "", name, select));
    }
    option("영문 서체", "fontFamily", {"var(--font-body)":"Pretendard","var(--font-accent), Pretendard":"Oswald"},
      css.fontFamily.includes("Oswald") ? "var(--font-accent), Pretendard" : "var(--font-body)");
    option("글자색", "color", {"var(--color-text-primary)":"기본","var(--color-text-secondary)":"보조","var(--color-link-default)":"파랑"},
      (!original && tweaks[key]?.color) || (["category","label","caption","value","meta","number"].includes(key) ? "var(--color-text-secondary)" : "var(--color-text-primary)"));
    option("줄바꿈", "wordBreak", {"keep-all":"단어 단위", normal:"글자 단위"}, css.wordBreak);
  }
  function selectRole(key, scroll) {
    role.value = key;
    refresh();
    if (scroll && key !== "category") {
      const node = nodes(key)[0];
      window.scrollBy({top:node.getBoundingClientRect().top - panel.getBoundingClientRect().bottom - 24});
    }
  }
  category.onclick = () => selectRole("category", false);
  role.onchange = () => selectRole(role.value, true);
  article.onclick = event => {
    const key = event.target.dataset.type;
    if (key) selectRole(key, false);
  };
  length.onchange = () => article.querySelectorAll("[data-long]").forEach((node, i) => {
    const version = length.value === "mixed" ? (i === 1 ? "short" : "long") : length.value;
    node.textContent = node.dataset[version];
  });
  length.onchange();
  compare.onclick = () => {
    original = !original;
    compare.textContent = original ? "조절값 보기" : "기본값 보기";
    reset.disabled = original;
    paint();
    refresh();
  };
  reset.onclick = () => { delete tweaks[role.value]; save(); paint(); refresh(); };
  fold.setAttribute("aria-expanded", "true");
  fold.onclick = () => {
    layout.hidden = controls.hidden = !controls.hidden;
    fold.textContent = controls.hidden ? "펼치기" : "접기";
    fold.setAttribute("aria-expanded", String(!controls.hidden));
  };
  paint();
  const observer = new ResizeObserver(() => {
    if (!lab.isConnected) observer.disconnect();
    else if (lab.clientWidth !== Number(lab.dataset.width)) {
      if (span.hidden !== mobileScreen.matches) {
        loadSettings();
        layoutDefaults();
        paint();
      }
      lab.dataset.width = lab.clientWidth;
      refresh();
    }
  });
  observer.observe(lab);
  return lab;
}
