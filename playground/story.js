const {element, picture} = DesignUI;
const {projects} = portfolioContent;
const headerTitle = document.querySelector(".site-project-title");

export function sampleStory() {
  const article = element("article", "type-story");
  const text = (role, value, tag = "p") => {
    const node = element(tag, "type-" + role, value);
    node.dataset.type = role;
    return node;
  };
  const group = (...items) => element("div", "type-group", ...items);
  const tea = projects.find(p => p.id === "terra-brew")?.cover;
  function shot(position) {
    const node = picture(tea, "테라 브루", "type-shot", { eager: true });
    if (position) node.style.setProperty("--focus", position);
    return node;
  }
  const body = (short, long) => {
    const node = text("body", short);
    node.dataset.short = short;
    node.dataset.long = long;
    return node;
  };
  const projectName = "테라 브루 Terra Brew";
  const category = text("category", "BRANDING / " + projectName, "span");
  headerTitle.replaceChildren(category);
  article.append(
    element("section", "",
      group(text("title", projectName, "h1"),
        text("lead", "카카오 껍질을 우려 만든 스파클링 티"), text("label", "Brand Identity　·　Package Design")),
      element("dl", "type-facts",
        ...[["Timeline","2026. 03 – 04"], ["Role","Brand Designer"], ["Tools","Figma, Illustrator, Photoshop"], ["Collaborators","개인 작업"]]
          .map(([label, value]) => element("div", "", text("meta", label, "dt"), text("value", value, "dd")))),
      element("figure", "", shot(), text("caption", "Fig. 01　과일과 얼음 사이로 비치는 차의 색", "figcaption"))),
    element("section", "",
      group(text("number", "01　/　CONCEPT"), text("section", "카카오를 차갑게 마신다면", "h2"),
        body("첫 모금은 가볍고, 끝에는 볶은 카카오의 향이 남는다.",
          "카카오라는 말을 들으면 어떤 색이 떠오를까? 진한 갈색의 초콜릿과 따뜻한 코코아를 떠올리며, 그 익숙한 온도를 바꿔 보기로 했다. 볶은 카카오 껍질을 우린 차에 탄산을 더하면 첫 모금은 가볍고 마지막에는 은은한 향이 남는다. 테라 브루의 첫 장면에는 차가운 유리잔과 따뜻한 노란빛을 함께 담았다.")),
      text("statement", "A little fizz, a slow finish.", "blockquote")),
    element("section", "",
      group(text("number", "02　/　DETAIL"), text("section", "잔 안의 작은 풍경", "h2")),
      element("div", "type-split", shot("28% 45%"),
        group(text("sub", "빛을 담는 유리", "h3"),
          body("잔의 윤곽을 따라 빛이 얇게 맺힌다.",
            "투명한 유리잔은 배경의 색을 그대로 받아들인다. 잔의 가장자리를 따라 맺힌 빛과 각진 얼음 사이를 지나며 굴절되는 색을 가까이에서 관찰했다. 화면을 좁혀 보니 작은 기포가 유리 표면을 따라 올라가는 모습까지 눈에 들어왔다."))),
      element("figure", "", element("div", "type-stack",
        element("div", "type-pair", shot("0% 60%"), shot("100% 50%")), shot("50% 85%")),
        text("caption", "Fig. 02–04　유리잔과 과일의 디테일 · Glass, light and texture", "figcaption")),
      element("div", "type-paragraphs",
        group(text("sub", "색이 먼저 전하는 맛", "h3"),
          body("잘 익은 과일의 색에서 각 음료의 첫인상을 찾았다.",
            "멀리서 보면 네 잔은 하나의 노란 풍경처럼 보인다. 한 걸음 다가서면 붉은 과육과 초록 잎, 얇게 저민 레몬 껍질이 보인다. 각 잔의 색이 서로 다른 맛을 먼저 이야기하도록, 나란히 놓았을 때의 순서까지 바꿔 보았다.")),
        group(text("sub", "마지막 한 모금", "h3"), text("body", "얼음이 녹고 난 자리에도 빛은 남는다."))))
  );

  return {article, category};
}
