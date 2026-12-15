const {element, link, picture} = DesignUI;
const {projects} = portfolioContent;

export function ratioSamples() {
  const controls = element("div", "ratio-controls");
  function choice(label, items, initial) {
    const select = element("select", "");
    select.setAttribute("aria-label", label);
    for (const [value, text] of items) select.add(new Option(text, value));
    select.value = initial;
    controls.append(element("label", "", label, select));
    return select;
  }
  const photos = projects.filter(p => p.cover?.src);
  const photo = choice("예시 사진", photos.map((p, i) => [i, p.title]), photos.length > 1 ? 1 : 0);
  const width = choice("너비", [[6,"전체 · 6칸"],[4,"⅔ · 4칸"],[3,"절반 · 3칸"],[2,"⅓ · 2칸"]], 4);
  const heights = [[2,"Short · 2칸"],[3,"Medium · 3칸"]];
  const height = choice("높이", heights, 3);
  const fit = choice("표시 방식", [["cover","채우기"],["contain","전체 보기"]], "cover");
  const align = choice("프레임 정렬", [["left","왼쪽"],["center","가운데"],["right","오른쪽"]], "left");
  const button = element("button", "", "접기");
  button.type = "button";
  button.setAttribute("aria-expanded", "true");
  button.onclick = () => {
    controls.hidden = !controls.hidden;
    button.textContent = controls.hidden ? "펼치기" : "접기";
    button.setAttribute("aria-expanded", String(!controls.hidden));
  };
  const heading = element("div", "spacing-heading", element("h1", "", "이미지 비율 비교"),
    link("?page=layout", "", "간격 조절"), button);
  const stage = element("div", "ratio-stage");
  const bar = element("div", "spacing-bar ratio-bar", heading, controls);
  if (!photos.length) return element("p", "", "예시 사진이 필요해요.");
  const sizes = new ResizeObserver(entries => {
    for (const {target, contentRect: {width, height}} of entries) {
      const size = scale => Math.round(width * scale) + " × " + Math.round(height * scale);
      target.closest("figure").querySelector("figcaption").textContent =
        "화면 " + size(1) + " px　·　2배 제작 " + size(2) + " px";
    }
  });
  function draw() {
    sizes.disconnect();
    const w = Number(width.value), h = Number(height.value);
    align.disabled = w === 6;
    const first = Number(photo.value);
    function grid(rows, spans, single = false) {
      const line = element("div", "ratio-grid");
      line.style.gridTemplateRows = "calc((100cqw + var(--detail-gap-gutter)) * " + rows + " / 6 - var(--detail-gap-gutter))";
      spans.forEach((span, i) => {
        const frame = picture(photos[(first + i) % photos.length].cover, "작업 사진", "ratio-frame", { eager: true });
        frame.style.gridColumn = "span " + span;
        if (single) {
          frame.style.gridColumn = "1 / -1";
          frame.style.width = "calc((100% + var(--detail-gap-gutter)) * " + span + " / 6 - var(--detail-gap-gutter))";
          frame.style.justifySelf = align.value;
        }
        const img = frame.querySelector("img");
        img.style.objectFit = fit.value;
        line.append(frame);
      });
      return line;
    }
    function sample(rows) {
      const line = grid(rows, [w], true);
      const note = element("figcaption", "");
      const figure = element("figure", "", line, note);
      sizes.observe(line.firstChild);
      return figure;
    }
    stage.replaceChildren(sample(h),
      element("p", "ratio-note", "현재 화면의 프레임을 기준으로 반올림한 크기예요. 2배 제작은 피그마에서 내보낼 때의 참고값이에요."),
      element("h2", "", "여러 장을 나란히 놓으면"),
      element("p", "ratio-note", "사진 사이 4px을 포함해 같은 행의 높이를 맞췄어요."),
      grid(h, [4,2]), grid(h, [3,3]), grid(h, [2,2,2]),
      element("h2", "", "같은 너비로 높이 비교"));
    for (const [rows, title] of heights) {
      stage.append(element("h3", "", title + (rows === h ? " · 선택됨" : "")), sample(rows));
    }
  }
  controls.onchange = draw;
  draw();
  return element("div", "ratio-lab", bar, stage);
}
