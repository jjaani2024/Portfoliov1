// 일반 script와 file://에서도 사용할 수 있는 공통 DOM 도우미.
const DesignUI = (() => {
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

  return { element, link, picture };
})();
