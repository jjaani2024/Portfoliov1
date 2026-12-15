import {mobileScreen} from "../screen.js";
const {element, link, picture} = DesignUI;
const {projects} = portfolioContent;

export function layoutSamples() {
  const controls = element("div", "spacing-controls");
  const reset = element("button", "", "초기화");
  reset.type = "button";
  const title = element("div", "spacing-heading", element("h1", "", "간격 조절"), reset);
  const bar = element("div", "spacing-bar", title, controls);
  const samples = element("div", "spacing-samples");
  const fields = [
    ["gutter", "시리즈 가로·세로", 48],
    ["block", "이미지 블록", 96],
    ["caption", "사진과 캡션", 48],
    ["body", "이미지와 본문", 96],
    ["heading", "제목과 본문", 48],
    ["text", "본문 블록", 96],
    ["section", "섹션 사이", 160],
  ];
  const modes = element("div", "spacing-mode");
  modes.append(link("?page=type", "ratio-link", "타이포그래피"), link("?page=ratio", "ratio-link", "이미지 비율 비교"));
  bar.insertBefore(modes, controls);
  let mode = new URLSearchParams(location.search).get("mobile") === "1" ? "phone" : "desktop";
  const setters = fields.map(([key, name, max]) => {
    const input = element("input");
    input.type = "range";
    input.min = 0;
    input.max = max;
    input.setAttribute("aria-label", name);
    const value = element("span", "");
    const set = number => {
      input.value = number;
      value.textContent = input.value + "px";
      input.setAttribute("aria-valuetext", value.textContent);
      samples.style.setProperty("--sample-" + key, value.textContent);
    };
    input.addEventListener("input", () => set(input.value));

    controls.append(element("label", "", name, value, input));
    return set;
  });
  function applyMode(next) {
    mode = next;
    samples.toggleAttribute("data-phone", mode !== "desktop");
    for (const button of modes.querySelectorAll("button")) {
      button.setAttribute("aria-pressed", String(button.value === mode));
    }
    const root = getComputedStyle(document.documentElement);
    const alternatives = {
      same: { text: "--space-7", section: "--space-8" },
      compact: { text: "--space-6", section: "--space-7" }
    };
    fields.forEach(([key], i) => {
      const token = alternatives[mode]?.[key] || "--detail-gap-" + key;
      const length = root.getPropertyValue(token).trim();
      setters[i](Math.round(parseFloat(length) * (length.endsWith("rem") ? parseFloat(root.fontSize) : 1)));
    });
  }
  for (const [key, label] of [["desktop", "화면에 맞춤"], ["phone", "모바일 기본 · 32 / 64"], ["same", "모바일 A · 48 / 64"], ["compact", "모바일 B · 32 / 48"]]) {
    const button = element("button", "", label);
    button.type = "button";
    button.value = key;
    button.onclick = () => applyMode(key);
    modes.append(button);
  }
  mobileScreen.addEventListener("change", () => {
    if (mode === "desktop") applyMode(mode);
  });
  applyMode(mode);
  reset.onclick = () => applyMode(mode);

  const cover = id => projects.find(project => project.id === id)?.cover;
  const tea = cover("terra-brew");
  function photo(source = tea, position) {
    const frame = picture(source, "테라 브루", "spacing-photo", { eager: true });
    if (position) frame.style.setProperty("--crop", position);
    return frame;
  }
  function figure(images, caption) {
    return element("figure", "", images, element("figcaption", "", caption));
  }
  function copy(heading, short, long) {
    return element("div", "spacing-copy", element("h3", "", heading),
      element("p", "short-copy", short), element("p", "long-copy", long));
  }
  const series = element("div", "spacing-series",
    ...["0% 60%", "34% 35%", "68% 60%", "100% 50%"].map(pos => photo(tea, pos)));
  const intro = element("header", "spacing-copy",
    element("p", "sample-label", "Branding　/　가상 프로젝트"),
    element("h2", "", "테라 브루"),
    element("p", "", "카카오 껍질을 우려 만든 스파클링 티"));
  const concept = copy("카카오를 차갑게 마신다면",
    "짙은 카카오 향과 가벼운 탄산이 한 잔에 담긴다.",
    "카카오라고 하면 진한 갈색과 따뜻한 초콜릿을 먼저 떠올린다. 테라 브루는 그 익숙한 온도를 바꿔 보는 데서 출발했다. 카카오 껍질을 볶아 우린 차에 탄산을 더하면, 첫 모금은 가볍고 마지막에는 은은한 향이 남는다. 이 두 가지 감각을 한 장의 사진 안에서 어떻게 보여줄 수 있을까?");
  const detail = copy("유리잔 안의 작은 풍경",
    "잔을 가까이 당기면 얼음과 과일 사이로 작은 기포가 보인다.",
    "멀리서 보면 네 잔의 음료는 하나의 노란 풍경을 이룬다. 가까이 다가가면 잔마다 다른 장면이 펼쳐진다. 얇게 썬 과일의 단면, 얼음에 굴절된 빛, 잔 가장자리에 맺힌 물방울이 차례로 눈에 들어온다. 한 장의 사진에서 서로 다른 부분을 잘라 같은 크기로 나란히 놓았다.");
  const story = copy("빛을 담는 배경",
    "배경의 노란빛이 투명한 잔을 지나 음료의 색에 스며든다.",
    "유리잔은 뒤에 놓인 색을 고스란히 받아들인다. 같은 잔도 밝은 배경에서는 윤곽이 가볍게 풀리고, 어두운 배경에서는 빛이 닿은 가장자리만 또렷하게 남는다. 두 장면을 이어 놓고 시선이 색에서 형태로 옮겨 가는 순간을 살펴봤다.");
  const end = copy("마지막 한 모금", "얼음이 녹고 난 자리에도 빛은 남는다.",
    "잔이 비어 갈수록 처음에는 보이지 않던 것들이 드러난다. 바닥에 남은 과일 한 조각과 테이블에 맺힌 둥근 물자국처럼, 마시는 시간이 지난 뒤에도 기억에 남는 작은 장면으로 이야기를 마무리한다.");
  samples.append(
    element("section", "", intro, figure(series, "01–04　한 장의 사진에서 골라낸 네 가지 디테일"), concept),
    element("section", "spacing-side", figure(photo(), "테라 브루 · 전체 장면"), detail),
    element("section", "",
      figure(element("div", "spacing-stack", photo(), photo(cover("memoire-bistro"))),
        "빛과 그림자 · 서로 다른 두 이미지 블록"),
      element("div", "spacing-texts", story, end))
  );
  const length = element("select", "");
  length.setAttribute("aria-label", "본문 길이");
  for (const [key, label] of [["mixed", "짧은 글 + 긴 글"], ["short", "짧은 글"], ["long", "긴 글"]]) {
    length.add(new Option(label, key));
  }
  length.onchange = () => { samples.dataset.length = length.value; };
  const toggle = element("button", "", "접기");
  toggle.type = "button";
  toggle.setAttribute("aria-expanded", "true");
  toggle.onclick = () => {
    controls.hidden = !controls.hidden;
    toggle.textContent = controls.hidden ? "펼치기" : "접기";
    toggle.setAttribute("aria-expanded", String(!controls.hidden));
  };
  title.insertBefore(length, reset);
  title.append(toggle);
  return element("div", "spacing-lab", bar, samples);
}
