// 한 프로젝트의 상세 본문. 페이지 이동과 목차는 사이트에서 관리한다.
function projectStory(story, cover) {
  const { element, picture } = DesignUI;
  const article = element("article", "type-story project-story");
  const text = (role, value, tag = "p") => element(tag, "type-" + role, value);
  const group = () => element("div", "type-group");
  let seriesIndex = 0;

  function media(block, hero = false) {
    const figure = element("figure", "story-media");
    const images = block.images || [block.image || cover];
    const gallery = images.length > 1;
    const track = element("div", "story-track");
    figure.append(track);
    figure.dataset.height = block.height || "medium";
    const spans = { "4:2": [4, 2], "3:3": [3, 3], "2:2:2": [2, 2, 2] };
    const split = spans[block.split] || [3, 3];
    if (!gallery) figure.dataset.single = "";
    if (!gallery && block.ratio === "3:2") figure.dataset.ratio = block.ratio;
    images.forEach((image, i) => {
      const shot = picture(image, "프로젝트 이미지", "story-shot", { eager: hero });
      const span = gallery ? split[i % split.length] : block.span;
      shot.style.setProperty("--span", [2, 3, 4, 6].includes(span) ? span : 6);
      if (hero) shot.dataset.detailCover = "";
      track.append(shot);
    });
    if (gallery) {
      figure.dataset.mobile = block.mobile || "carousel";
      figure.dataset.tablet = block.tablet || (split.length === 3 ? "carousel" : "grid");
      if (block.type === "carousel") figure.dataset.carousel = "";
      addSeriesControls(track, seriesIndex++);
    }
    if (block.caption) figure.append(text("caption", block.caption, "figcaption"));
    return figure;
  }

  const intro = group();
  intro.append(text("title", story.title, "h1"));
  if (story.lead) intro.append(text("lead", story.lead));
  if (story.label) intro.append(text("label", story.label));
  const overview = element("section", "", intro);
  overview.id = "detail-overview";
  const facts = element("dl", "type-facts");
  for (const item of story.info || []) {
    if (item.visible === false) continue;
    const value = text("value", item.value || "[내용 필요]", "dd");
    if (item.tabletValue) {
      value.replaceChildren(element("span", "fact-default", value.textContent),
        element("span", "fact-tablet", item.tabletValue));
    }
    facts.append(element("div", "", text("meta", item.label, "dt"), value));
  }
  if (facts.childElementCount) {
    facts.style.setProperty("--facts", facts.childElementCount);
    overview.append(facts);
  }
  if (story.keyVisual) overview.append(media(story.keyVisual, true));
  article.append(overview);

  for (const section of story.sections) {
    const part = element("section", "");
    part.id = "detail-" + section.id;
    const title = group();
    if (section.number) title.append(text("number", section.number));
    title.append(text("section", section.title, "h2"));
    part.append(title);
    for (const block of section.blocks) {
      if (block.type === "text") {
        const copy = group();
        copy.classList.add("story-copy");
        if (block.heading) copy.append(text("sub", block.heading, "h3"));
        copy.append(text("body", block.text));
        part.append(copy);
      } else if (block.type === "statement") {
        part.append(text("statement", block.text));
      } else if (["image", "grid", "carousel"].includes(block.type)) {
        part.append(media(block));
      }
    }
    article.append(part);
  }
  return article;
}
