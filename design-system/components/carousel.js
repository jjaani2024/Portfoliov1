// track의 직계 자식이 슬라이드다. --series-view: flex인 구간에서만 순환한다.
function addSeriesControls(track, index = 0) {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  function element(tag, className, ...children) {
    const node = document.createElement(tag);
    node.className = className;
    node.append(...children);
    return node;
  }
  const count = track.children.length;
  if (count < 2) return;
  const twoDigits = n => String(n).padStart(2, "0");
  const status = element("span", "");
  status.setAttribute("aria-live", "polite");
  const prev = element("button", "series-prev");
  const next = element("button", "series-next");
  track.id ||= "series-" + index;
  track.setAttribute("role", "group");
  track.setAttribute("aria-label", "사진 묶음 " + (index + 1));
  for (const [button, label] of [[prev,"이전 사진"],[next,"다음 사진"]]) {
    button.type = "button";
    button.setAttribute("aria-label", label);
    button.setAttribute("aria-controls", track.id);
  }
  const controls = element("div", "series-nav", prev, status, next);
  const group = element("div", "device-series");
  track.classList.add("series-track");
  track.replaceWith(group);
  group.append(track, controls);
  // [마지막 복제본] [원본 1 … N] [첫 복제본] 순으로 이어 붙인다.
  function duplicate(slide) {
    const copy = slide.cloneNode(true);
    copy.classList.add("series-copy");
    copy.setAttribute("aria-hidden", "true");
    copy.inert = true;
    return copy;
  }
  const before = duplicate(track.lastElementChild);
  const after = duplicate(track.firstElementChild);
  track.prepend(before);
  track.append(after);

  let selected = 0;
  let active = false;
  let moving = false;
  let pending = 0;
  let timer;
  const step = () => track.getBoundingClientRect().width + (parseFloat(getComputedStyle(track).columnGap) || 0);
  function announce() {
    const label = twoDigits(selected + 1) + " / " + twoDigits(count);
    if (status.textContent !== label) status.textContent = label;
  }
  function align() {
    clearTimeout(timer);
    moving = false;
    pending = 0;
    active = controls.offsetHeight > 0;
    track.tabIndex = active ? 0 : -1;
    before.hidden = after.hidden = !active;
    if (active) track.scrollTo({left:(selected + 1) * step(), behavior:"instant"});
    announce();
  }
  function settle() {
    // 그리드로 전환될 때 위치가 0으로 초기화돼도 마지막 사진으로 처리하지 않는다.
    if (!active || !controls.offsetHeight) return;
    clearTimeout(timer);
    const distance = step();
    const slot = Math.round(track.scrollLeft / distance);
    selected = (slot - 1 + count) % count;
    // 옆 칸까지 이동이 끝나면 같은 사진의 원본으로 위치만 맞춘다.
    if (slot === 0 || slot === count + 1) {
      track.scrollTo({left:(selected + 1) * distance, behavior:"instant"});
    }
    moving = false;
    announce();
    if (pending) {
      const direction = Math.sign(pending);
      pending -= direction;
      move(direction);
    }
  }
  function move(delta) {
    if (!active) return;
    if (moving) {
      pending += delta;
      return;
    }
    moving = true;
    track.scrollTo({
      left:(selected + 1 + delta) * step(),
      behavior:reducedMotion.matches ? "instant" : "smooth"
    });
    if (reducedMotion.matches) settle();
  }
  // 스와이프 중에는 위치를 보정하지 않고 손을 뗀 뒤 스냅이 끝날 때까지 기다린다.
  if ("onscrollend" in track) track.addEventListener("scrollend", settle);
  else track.addEventListener("scroll", () => {
    clearTimeout(timer);
    timer = setTimeout(settle, 150);
  });
  track.addEventListener("series-reset", () => { selected = 0; align(); });
  // 사진 위 버튼에서 시작한 가로 제스처도 한 번만 처리한다.
  for (const button of [prev,next]) {
    let startX;
    let swiped = false;
    button.onpointerdown = event => {
      startX = event.clientX;
      swiped = false;
    };
    button.onpointercancel = () => { startX = undefined; };
    button.onpointerup = event => {
      if (startX === undefined) return;
      const distance = startX - event.clientX;
      startX = undefined;
      swiped = Math.abs(distance) > 30;
      if (swiped) move(Math.sign(distance));
    };
    button.onclick = event => {
      if (!swiped || event.detail === 0) move(button === prev ? -1 : 1);
    };
  }
  group.onkeydown = event => {
    if (!controls.offsetHeight || !["ArrowLeft","ArrowRight"].includes(event.key)) return;
    event.preventDefault();
    move(event.key === "ArrowLeft" ? -1 : 1);
  };
  track.onpointerdown = event => {
    if (event.pointerType !== "mouse" || event.button || !controls.offsetHeight) return;
    event.preventDefault();
    const start = event.clientX;
    track.setPointerCapture(event.pointerId);
    track.onpointerup = end => {
      const distance = start - end.clientX;
      if (Math.abs(distance) > 30) move(Math.sign(distance));
      track.onpointerup = null;
    };
  };
  const observer = new ResizeObserver(align);
  observer.observe(track);
  observer.observe(controls);
  announce();
}
