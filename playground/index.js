import {layoutSamples} from "./tools/spacing.js";
import {ratioSamples} from "./tools/ratio.js";
import {typographySamples} from "./tools/typography.js";
import {backgroundSamples} from "./tools/background.js";
import {responsiveLab, responsiveStory} from "./tools/responsive.js";

const {element, link} = DesignUI;
const main = document.querySelector("#main");
const headerTitle = document.querySelector(".site-project-title");
const siteTitle = document.title;
const page = new URLSearchParams(location.search).get("page");
main.dataset.page = page;
switch (page) {
  case "responsive":
    document.title = "반응형 비교 | " + siteTitle;
    main.replaceChildren(responsiveLab());
    break;
  case "sample":
    document.title = "테라 브루 | " + siteTitle;
    headerTitle.hidden = false;
    main.replaceChildren(responsiveStory());
    break;
  case "background":
  case "type": {
    const toolTitle = page === "type" ? "타이포그래피 조절" : "배경 조절";
    document.title = toolTitle + " | " + siteTitle;
    if (new URLSearchParams(location.search).get("mobile") === "1") {
      const frame = element("iframe", "phone-frame");
      frame.src = "?page=" + page;
      frame.title = "모바일 " + toolTitle;
      const size = element("select", "");
      size.setAttribute("aria-label", "모바일 화면 너비");
      for (const px of [360,390,430]) size.add(new Option(px + "px", px));
      size.value = "390";
      size.onchange = () => { frame.style.width = size.value + "px"; };
      main.replaceChildren(element("div", "phone-nav", link("?page=" + page, "", "기본 화면"), size), frame);
    } else {
      headerTitle.hidden = false;
      main.replaceChildren(page === "type" ? typographySamples() : backgroundSamples());
    }
    break;
  }
  case "ratio":
  case "layout":
    document.title = (page === "ratio" ? "이미지 비율 비교" : "간격 조절") + " | " + siteTitle;
    headerTitle.textContent = "6열 그리드";
    headerTitle.hidden = false;
    main.replaceChildren(page === "ratio" ? ratioSamples() : layoutSamples());
    break;
}
