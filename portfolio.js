const { owner, projects, featured } = portfolioContent;
const main = document.querySelector("#main");
const headerTitle = document.querySelector(".site-project-title");
const footerWorks = document.querySelector(".detail-footer-works");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const narrowWorkFilters = window.matchMedia("(width < 744px)");
const homePath = window.location.pathname;
const menuLinks = document.querySelectorAll("[data-page-link]");
const detailSections = [
  { id: "overview", title: "개요" },
  { id: "challenge", title: "과제" },
  { id: "approach", title: "접근" },
  { id: "result", title: "결과" },
];

function element(tag, className, ...children) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  node.append(...children);
  return node;
}

function link(href, className, ...children) {
  const node = element("a", className, ...children);
  node.href = href;
  return node;
}

function routeLink(href, className, ...children) {
  const node = link(href, className, ...children);
  node.dataset.route = "";
  return node;
}

function arrow(symbol) {
  const icon = element("span", "arrow", symbol);
  icon.setAttribute("aria-hidden", "true");
  return icon;
}

function worksHref({ fields = [], badgeLayout } = {}) {
  const query = new URLSearchParams({ page: "works" });
  for (const field of fields) query.append("field", field);
  if (badgeLayout === "overlay") query.set("badges", badgeLayout);
  return homePath + "?" + query;
}

function projectFields(project) {
  const fields = Array.isArray(project.field) ? project.field : [project.field];
  return [...new Set(fields.map(field => field?.trim()).filter(Boolean))];
}

function representativeFields(project) {
  return projectFields(project).slice(0, 2);
}

function availableWorkFields() {
  return [...new Set(projects.flatMap(representativeFields))];
}

function readRoute(url = new URL(location.href)) {
  const id = url.searchParams.get("project");
  const requestedPage = url.searchParams.get("page");
  if (id !== null) return { page: "detail", id };
  if (requestedPage === "works") {
    const requestedFields = url.searchParams.getAll("field").filter(Boolean);
    const availableFields = new Set(availableWorkFields());
    const fields = [...new Set(requestedFields)].filter(field => availableFields.has(field));
    return { page: "works", fields, badgeLayout: url.searchParams.get("badges") };
  }
  if (requestedPage === "about") return { page: "about" };
  return { page: "home" };
}

function picture(image, label, className, { eager = false, placeholder = element("span", "media-label", label) } = {}) {
  const frame = element("div", "media " + className);
  if (!image?.src) {
    frame.append(placeholder);
    return frame;
  }

  const img = document.createElement("img");
  img.alt = image.alt || label;
  img.decoding = "async";
  img.loading = eager ? "eager" : "lazy";
  img.addEventListener("error", () => img.replaceWith(placeholder), { once: true });
  img.src = image.src;
  frame.append(img);
  return frame;
}

function projectLink(project, className, preview, ...children) {
  const node = routeLink(homePath + "?project=" + encodeURIComponent(project.id), className, ...children);
  preview.dataset.cover = "";
  return node;
}

function fieldTags(project) {
  return element("div", "field-tags project-badges",
    ...representativeFields(project).map(field => element("span", "project-badge", field)));
}

function addHoverPreview(preview, src) {
  if (!src) return;
  const source = element("source", "");
  source.media = "(min-width: 1280px) and (hover: hover) and (pointer: fine)";
  source.srcset = src;
  const alternate = element("img", "");
  alternate.alt = "";
  alternate.loading = "lazy";
  alternate.decoding = "async";
  const layer = element("picture", "project-hover-image", source, alternate);
  layer.setAttribute("aria-hidden", "true");
  alternate.addEventListener("load", () => { layer.dataset.ready = ""; });
  preview.append(layer);
}

function featuredProject(project) {
  const preview = picture(project.cover, "대표 이미지", "media--featured", { eager: true });
  addHoverPreview(preview, project.hoverCover);
  const title = element("h2", "featured-title", project.title);
  const entry = projectLink(project, "featured-link", preview, preview,
    element("div", "project-intro", title, fieldTags(project),
      element("p", "project-summary", [project.summary, project.role].filter(Boolean).join(" · "))),
    element("span", "text-link", "프로젝트 보기", arrow("→")));
  return element("section", "featured", element("p", "label", "대표 작업"), entry);
}

function projectCard(project, { overlayBadges = false, hoverPreview = false } = {}) {
  const message = project.cover?.src ? "이미지를 불러오지 못했어요." : "등록된 대표 이미지가 없어요.";
  const placeholder = element("span", "media-label project-image-fallback",
    element("span", "", message),
    element("span", "text-link", "프로젝트 상세 보기", arrow("→")));
  const preview = picture(project.cover, "대표 이미지", "media--card", { placeholder });
  if (hoverPreview) addHoverPreview(preview, project.hoverCover);
  const title = element("h3", "", project.title);
  const card = element("article", "project-card",
    projectLink(project, "project-card-link", preview, preview, title),
    fieldTags(project));
  card.classList.toggle("project-card--overlay", overlayBadges);
  return card;
}

function home() {
  const intro = element("section", "home-intro",
    element("h1", "", owner.headline || "[나를 소개하는 한 문장]"),
    element("p", "lead", owner.introduction || "[내용 필요]"));
  intro.id = "about";
  const work = element("section", "work");
  work.id = "work";
  if (!projects.length) return [intro, work];

  const selected = projects.find(project => project.id === featured) || projects[0];
  const others = projects.filter(project => project !== selected).slice(0, 4);
  work.append(featuredProject(selected));
  if (others.length) {
    work.append(element("section", "other-projects", element("h2", "", "다른 프로젝트"),
      element("div", "project-grid home-grid", ...others.map(project => projectCard(project)))));
  }
  work.append(routeLink(worksHref(), "text-link view-all", "View All Works", arrow("→")));
  return [intro, work];
}

function about() {
  const profile = owner.about || {};
  const contact = element("button", "text-link about-contact", "Contact를 기다립니다.", arrow("↗"));
  contact.type = "button";
  contact.dataset.contact = "";
  contact.hidden = !owner.email;

  return [element("article", "inner-page about-page",
    element("h1", "", "About"),
    element("section", "about-row",
      picture(profile.portrait, "소개 이미지", "media--about"),
      element("p", "", profile.introduction || "[자기소개]")),
    element("section", "about-row",
      picture(profile.interestImage, "관심사 이미지", "media--about"),
      element("div", "project-copy", element("h2", "", "관심사"),
        element("p", "", profile.interests || "[관심사 또는 취미]"))),
    contact)];
}

function works({ fields: selectedFields, badgeLayout }) {
  const fields = availableWorkFields();
  const results = selectedFields.length
    ? projects.filter(project => representativeFields(project).some(field => selectedFields.includes(field)))
    : projects;
  const filters = element("nav", "field-tags work-filters");
  filters.setAttribute("aria-label", "작업 분야 필터");
  const allHref = worksHref({ badgeLayout });
  const all = routeLink(allHref, "field-tag", "All");
  all.dataset.workFilter = "";
  all.toggleAttribute("data-selected", !selectedFields.length);
  all.setAttribute("aria-label", selectedFields.length ? "All, 전체 작업 보기" : "All, 선택됨");
  filters.append(all);

  for (const field of fields) {
    const selected = selectedFields.includes(field);
    const nextFields = selected ? selectedFields.filter(name => name !== field) : [...selectedFields, field];
    const filter = routeLink(worksHref({ fields: nextFields, badgeLayout }), "field-tag", field);
    filter.dataset.workFilter = field;
    filter.toggleAttribute("data-selected", selected);
    filter.setAttribute("aria-label", field + (selected ? ", 선택됨, 선택 해제" : ", 선택"));
    filters.append(filter);
  }
  const close = element("button", "work-filter-close", "×");
  close.type = "button";
  close.dataset.filterClose = "";
  close.setAttribute("aria-label", "필터 닫기");
  const reset = routeLink(allHref, "field-tag work-filter-reset", "전체 해제");
  reset.dataset.filterReset = "";
  const actions = element("div", "work-filter-actions", reset, close);
  const panel = element("div", "work-filter-panel", actions, filters);
  panel.id = "works-filters";
  panel.hidden = true;

  const toggle = element("button", "field-tag work-filter-toggle", "필터");
  toggle.type = "button";
  toggle.dataset.filterToggle = "";
  toggle.setAttribute("aria-controls", panel.id);
  toggle.setAttribute("aria-expanded", "false");
  const controls = element("div", "work-filter-controls", toggle);
  if (selectedFields.length) {
    const selection = element("div", "work-filter-selection");
    for (const field of selectedFields) {
      const remainingFields = selectedFields.filter(name => name !== field);
      const icon = element("span", "work-filter-remove-icon", "×");
      icon.setAttribute("aria-hidden", "true");
      const remove = routeLink(worksHref({ fields: remainingFields, badgeLayout }),
        "field-tag work-filter-remove", field, icon);
      remove.dataset.filterRemove = "";
      remove.setAttribute("aria-label", field + " 선택 해제");
      selection.append(remove);
    }
    const more = element("button", "field-tag work-filter-more", "…");
    more.type = "button";
    more.hidden = true;
    more.dataset.filterMore = "";
    more.setAttribute("aria-controls", panel.id);
    more.setAttribute("aria-expanded", "false");
    selection.append(more);
    controls.append(selection);
  }
  const heading = element("header", "works-heading", element("h1", "", "Works"), controls, panel);
  const page = element("section", "inner-page works-page", heading);
  if (results.length) {
    page.append(element("div", "project-grid works-grid", ...results.map(project => projectCard(project, { overlayBadges: badgeLayout === "overlay", hoverPreview: true }))));
  } else {
    const noMatches = projects.length > 0 && selectedFields.length > 0;
    const message = noMatches
      ? "선택한 분야에 해당하는 작업이 없어요."
      : "현재 공개된 작업이 없어요. About에서 디자이너 소개를 볼 수 있어요.";
    const action = noMatches
      ? routeLink(allHref, "text-link", "전체 작업 보기", arrow("→"))
      : routeLink(homePath + "?page=about", "text-link", "소개 보기", arrow("→"));
    page.append(element("div", "work-empty", element("p", "project-summary", message), action));
  }
  return [page];
}

function projectCopy(block, sectionTitle, className) {
  const copy = element("div", className, element("p", "", block.text || "[내용 필요]"));
  if (block.heading && block.heading !== sectionTitle) {
    copy.prepend(element("h3", "", block.heading));
  }
  return copy;
}

function renderBlock(block, project, sectionTitle) {
  switch (block.layout) {
    case "이미지 한 장": {
      const image = picture(block.cover ? project.cover : block.image, "대표 이미지", "media--wide", { eager: Boolean(block.cover) });
      return image;
    }
    case "이미지 두 장":
      return element("div", "detail-pair",
        picture(block.images?.[0], "상세 이미지 1", "media--detail"),
        picture(block.images?.[1], "상세 이미지 2", "media--detail"));
    case "이미지와 설명":
      return element("div", "detail-pair",
        picture(block.image, "설명과 연결되는 이미지", "media--detail"),
        projectCopy(block, sectionTitle, "image-copy"));
    default:
      return projectCopy(block, sectionTitle, "project-copy");
  }
}

function detailContent(project) {
  const sections = new Map(detailSections.map(({ id }) => [id, []]));
  let section = "overview";
  for (const block of project.blocks || []) {
    const next = detailSections.find(({ id, title }) => block.section === id || block.heading === title);
    if (next) section = next.id;
    sections.get(section).push(block);
  }
  return sections;
}

function detailOverview(project, heading) {
  const facts = [
    ["Timeline", project.period],
    ["Role", project.role],
    ["Tools", project.tools],
    ["Collaborators", project.collaborators],
  ];
  const metadata = element("dl", "project-facts", ...facts.map(([label, value]) => {
    const term = element("dt", "label", label);
    term.lang = "en";
    return element("div", "", term, element("dd", "", value || "[내용 필요]"));
  }));
  const title = element("div", "detail-title", element("h1", "", project.title));
  const fields = projectFields(project);
  if (fields.length) title.append(element("p", "detail-fields", fields.join(" · ")));
  const summary = element("div", "detail-overview-copy", heading,
    element("p", "lead", project.detailSummary || project.summary || "[내용 필요]"));
  return element("div", "detail-intro", title, metadata, summary);
}

function details(project, origin) {
  const blocks = detailContent(project);
  const body = element("article", "detail-body");
  const panel = element("aside", "detail-indicator");
  const menu = element("nav", "detail-section-menu");
  menu.setAttribute("aria-label", "프로젝트 목차");
  const overviewCover = blocks.get("overview").find(block => block.layout === "이미지 한 장" && block.cover);
  for (const { id, title } of detailSections) {
    const sectionId = "detail-" + id;
    const heading = id === "overview" ? element("h2", "detail-overview-label", title) : element("h2", "", title);
    const section = element("section", "detail-section");
    section.id = sectionId;
    const items = blocks.get(id);
    if (id === "overview") {
      const cover = overviewCover
        ? renderBlock(overviewCover, project, title)
        : picture(project.cover, "프로젝트 대표 이미지", "media--wide", { eager: true });
      cover.dataset.detailCover = "";
      section.append(cover);
      section.append(detailOverview(project, heading));
    } else {
      section.append(heading);
    }
    for (const block of items) {
      if (block === overviewCover) continue;
      section.append(renderBlock(block, project, title));
    }
    if (id !== "overview" && !items.length) section.append(element("p", "project-summary", "[내용 필요]"));
    body.append(section);
    const entry = link("#" + sectionId, "", title);
    entry.dataset.sectionLink = sectionId;
    menu.append(entry);
  }
  menu.firstElementChild.setAttribute("aria-current", "location");
  const returns = element("div", "detail-return");
  if (origin?.page === "home") {
    returns.append(routeLink(homePath, "text-link", arrow("←"), "홈으로 돌아가기"));
  }
  const originFields = origin?.fields ?? (origin?.field ? [origin.field] : []);
  if (origin?.page === "works" && originFields.length) {
    returns.append(routeLink(worksHref({ fields: originFields, badgeLayout: origin.badgeLayout }), "text-link", arrow("←"),
      originFields.join(" · ") + " 목록으로 돌아가기"));
  }
  if (returns.firstElementChild) returns.firstElementChild.dataset.returnToOrigin = "";
  const fromAllWorks = origin?.page === "works" && !originFields.length;
  const all = routeLink(worksHref({ badgeLayout: origin?.badgeLayout }), "text-link", arrow("←"),
    fromAllWorks ? "전체 작업 목록으로 돌아가기" : "전체 작업 보기");
  if (fromAllWorks) all.dataset.returnToOrigin = "";
  returns.append(all);
  panel.append(menu, returns);
  return [element("div", "detail-layout", panel, body)];
}

let detailAnchor;

function updateIndicator() {
  const entries = [...main.querySelectorAll("[data-section-link]")];
  if (!entries.length) return;
  const doc = document.documentElement;
  const scrollPadding = parseFloat(getComputedStyle(doc).scrollPaddingTop) || 0;
  const threshold = Math.max(window.innerHeight * .28, scrollPadding + 1);
  let active = entries[0];
  for (const entry of entries) {
    const section = document.getElementById(entry.dataset.sectionLink);
    if (section.getBoundingClientRect().top <= threshold) active = entry;
  }
  const maximumScroll = Math.max(0, doc.scrollHeight - window.innerHeight);
  if (window.scrollY > 0 && window.scrollY >= maximumScroll - 2) active = entries.at(-1);

  // Two nearby headings can share the last reachable scroll position.
  if (detailAnchor) {
    const entry = entries.find(item => item.dataset.sectionLink === detailAnchor);
    const section = entry && document.getElementById(detailAnchor);
    const targetScroll = section
      ? Math.max(0, Math.min(maximumScroll, window.scrollY + section.getBoundingClientRect().top - scrollPadding))
      : -10;
    if (entry && Math.abs(window.scrollY - targetScroll) < 2) active = entry;
    else detailAnchor = "";
  }
  for (const entry of entries) {
    if (entry === active) entry.setAttribute("aria-current", "location");
    else entry.removeAttribute("aria-current");
  }
}

function updateIndicatorFromHash() {
  detailAnchor = location.hash.slice(1);
  updateIndicator();
}

let renderedQuery;

function render() {
  renderedQuery = location.search;
  detailAnchor = "";
  const route = readRoute();
  const project = route.page === "detail" ? projects.find(entry => entry.id === route.id) : null;
  const siteTitle = (owner.name || "[이름]") + " Portfolio";
  headerTitle.textContent = project?.title || "";
  headerTitle.hidden = !project;
  footerWorks.hidden = !project;
  main.dataset.page = route.page;

  switch (route.page) {
    case "about":
      document.title = "About | " + siteTitle;
      main.replaceChildren(...about());
      break;
    case "works":
      document.title = [route.fields.join(" · "), "Works", siteTitle].filter(Boolean).join(" | ");
      main.replaceChildren(...works(route));
      fitWorkFilterSelection();
      break;
    case "detail":
      document.title = (project?.title || "프로젝트를 찾을 수 없음") + " | " + siteTitle;
      main.replaceChildren(...(project ? details(project, history.state?.projectOrigin) : [
        element("section", "inner-page", element("h1", "", "프로젝트를 찾을 수 없어요"),
          routeLink(worksHref(), "text-link", arrow("←"), "전체 작업 보기")),
      ]));
      break;
    default:
      document.title = siteTitle;
      main.replaceChildren(...home());
  }

  const activePage = route.page === "detail" ? "works" : route.page;
  for (const entry of menuLinks) {
    if (entry.dataset.pageLink === activePage) entry.setAttribute("aria-current", "page");
    else entry.removeAttribute("aria-current");
  }
}

function scrollToHash() {
  const target = document.getElementById(location.hash.slice(1));
  if (!target) return false;
  target.scrollIntoView({ behavior: "instant" });
  return true;
}

function fitWorkFilterSelection() {
  const selection = main.querySelector(".work-filter-selection");
  if (!selection) return;

  const chips = [...selection.querySelectorAll("[data-filter-remove]")];
  const more = selection.querySelector("[data-filter-more]");
  for (const chip of chips) chip.hidden = false;
  more.hidden = true;
  if (!narrowWorkFilters.matches) return;

  const gap = parseFloat(getComputedStyle(selection).columnGap) || 0;
  const widths = chips.map(chip => chip.getBoundingClientRect().width + gap);
  if (widths.reduce((total, width) => total + width, 0) - gap <= selection.clientWidth) return;

  more.hidden = false;
  let space = selection.clientWidth - more.getBoundingClientRect().width;
  let hiddenCount = 0;
  for (const [index, width] of widths.entries()) {
    space -= width;
    if (space < 0) {
      chips[index].hidden = true;
      hiddenCount++;
    }
  }
  more.setAttribute("aria-label", "선택한 분야 " + hiddenCount + "개 더 보기");
}

function setWorkFiltersOpen(open) {
  const panel = main.querySelector("#works-filters");
  const toggle = main.querySelector("[data-filter-toggle]");
  panel.hidden = !open;
  toggle.setAttribute("aria-expanded", String(open));
  main.querySelector("[data-filter-more]")?.setAttribute("aria-expanded", String(open));
  return toggle;
}

function openRoute(url, state, returnScroll, sourceControl) {
  const changedPage = url.search !== location.search;
  if (url.href !== location.href) history.pushState(state, "", url.href);
  if (changedPage) {
    render();
    if (sourceControl?.matches("[data-work-filter], [data-filter-reset]")) setWorkFiltersOpen(true);
  }
  if (!scrollToHash()) window.scrollTo({ top: returnScroll ?? 0, behavior: "instant" });
  if (changedPage) {
    let control = [...main.querySelectorAll("[data-work-filter]")]
      .find(entry => entry.dataset.workFilter === sourceControl?.dataset.workFilter);
    if (sourceControl?.hasAttribute("data-filter-reset")) {
      control = main.querySelector("[data-filter-reset]");
    }
    if (sourceControl?.hasAttribute("data-filter-remove")) {
      control = main.querySelector("[data-filter-remove]:not([hidden]), [data-filter-more]:not([hidden])")
        || main.querySelector("[data-filter-toggle]");
    }
    const focusTarget = control || main.querySelector("h1");
    if (!control) focusTarget.tabIndex = -1;
    focusTarget.focus({ preventScroll: true });
  }
  updateIndicator();
}

const ownerLink = document.querySelector("[data-owner]");
ownerLink.textContent = owner.name || "[이름]";
ownerLink.href = homePath;
document.querySelector(".nav-email").hidden = !owner.email;
if (owner.updated) {
  document.querySelector(".site-nav").append(element("p", "site-updated", "Updated. " + owner.updated));
}

const dialog = document.querySelector(".contact-dialog");
const contactStatus = dialog.querySelector(".contact-status");
const contactAddress = dialog.querySelector("#email");
contactAddress.textContent = owner.email || "";
dialog.querySelector(".contact-close").addEventListener("click", () => dialog.close());
dialog.querySelector(".copy-email").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(owner.email);
    contactStatus.textContent = "이메일 주소를 복사했어요.";
  } catch {
    const selection = window.getSelection();
    selection.selectAllChildren(contactAddress);
    contactStatus.textContent = "선택된 주소를 직접 복사할 수 있어요.";
  }
});
dialog.querySelector(".contact-form").addEventListener("submit", event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const subject = encodeURIComponent("포트폴리오 문의");
  const body = encodeURIComponent(data.get("message").trim() + "\n\n답장 받을 이메일: " + data.get("reply").trim());
  window.location.href = "mailto:" + owner.email + "?subject=" + subject + "&body=" + body;
});

render();
if (location.hash) requestAnimationFrame(() => {
  scrollToHash();
  updateIndicatorFromHash();
});
window.addEventListener("scroll", updateIndicator, { passive: true });
window.addEventListener("hashchange", updateIndicatorFromHash);
window.addEventListener("resize", () => {
  updateIndicator();
  fitWorkFilterSelection();
});
document.fonts.ready.then(fitWorkFilterSelection);
let activeTransition;

document.addEventListener("click", async event => {
  const panel = main.querySelector("#works-filters");
  if (panel) {
    if (event.target.closest("[data-filter-toggle]")) {
      setWorkFiltersOpen(panel.hidden);
      return;
    }
    if (event.target.closest("[data-filter-more]")) {
      setWorkFiltersOpen(true);
      return;
    }
    if (event.target.closest("[data-filter-close]")) {
      setWorkFiltersOpen(false).focus();
      return;
    }
    if (!panel.hidden && !panel.contains(event.target)) setWorkFiltersOpen(false);
  }

  if (event.target.closest("[data-contact]") && owner.email) {
    contactStatus.textContent = "";
    dialog.showModal();
    return;
  }

  if (event.target.closest("[data-section-link]")) {
    requestAnimationFrame(updateIndicatorFromHash);
    return;
  }

  const entry = event.target.closest("a[data-route]");
  if (!entry || event.defaultPrevented || event.button !== 0 || event.metaKey
      || event.ctrlKey || event.shiftKey || event.altKey || location.protocol === "file:") return;

  event.preventDefault();
  const url = new URL(entry.href);
  if (activeTransition) {
    activeTransition.skipTransition();
    await activeTransition.updateCallbackDone;
  }

  const cover = entry.querySelector("[data-cover]");
  const source = readRoute();
  const state = cover ? { projectOrigin: { ...source, scroll: window.scrollY } } : null;
  const returnScroll = entry.hasAttribute("data-return-to-origin") ? history.state?.projectOrigin?.scroll : 0;
  if (!cover || cover.querySelector(".project-image-fallback") || reducedMotion.matches || !document.startViewTransition) {
    openRoute(url, state, returnScroll, entry);
    return;
  }

  cover.style.viewTransitionName = "project-cover";
  let destination;
  const transition = document.startViewTransition(() => {
    openRoute(url, state, returnScroll);
    destination = main.querySelector("[data-detail-cover]");
    if (destination) destination.style.viewTransitionName = "project-cover";
  });
  activeTransition = transition;
  const clearTransition = () => {
    cover.style.viewTransitionName = "";
    if (destination) destination.style.viewTransitionName = "";
    if (activeTransition === transition) activeTransition = undefined;
  };
  transition.finished.then(clearTransition, clearTransition);
});

document.addEventListener("keydown", event => {
  if (event.key !== "Escape" || event.defaultPrevented) return;
  const panel = main.querySelector("#works-filters");
  if (!panel || panel.hidden) return;
  event.preventDefault();
  setWorkFiltersOpen(false).focus();
});

window.addEventListener("popstate", () => {
  activeTransition?.skipTransition();
  if (renderedQuery !== location.search) render();
  requestAnimationFrame(updateIndicator);
});

