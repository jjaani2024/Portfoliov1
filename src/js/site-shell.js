// 포트폴리오와 로컬 미리보기가 함께 쓰는 헤더와 연락처.
(() => {
  if (typeof portfolioContent === "undefined" || !portfolioContent?.owner) return;
  const { owner } = portfolioContent;
  const email = document.querySelector(".nav-email");
  if (owner.email) email.href = "mailto:" + owner.email;
  const ownerLink = document.querySelector("[data-owner]");
  ownerLink.textContent = owner.name || "[이름]";
  ownerLink.href = window.location.pathname;
  email.hidden = !owner.email;
  if (owner.updated) {
    document.querySelector(".site-nav").append(DesignUI.element("p", "site-updated", "Updated. " + owner.updated));
  }

  const social = document.createElement("div");
  social.className = "footer-social";
  for (const name of ["Instagram", "Discord"]) {
    const url = owner[name.toLowerCase()]?.trim();
    if (!url?.startsWith("https://")) continue;
    const link = document.createElement("a");
    link.href = url;
    link.lang = "en";
    link.textContent = name + " ↗";
    social.append(link);
  }
  if (social.childElementCount) document.querySelector(".site-footer")?.append(social);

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
  const message = dialog.querySelector("textarea");
  message.addEventListener("input", () => message.setCustomValidity(""));
  dialog.querySelector(".contact-form").addEventListener("submit", event => {
    event.preventDefault();
    if (!message.value.trim()) {
      message.setCustomValidity("공백 외에 문의 내용을 입력해 주세요.");
      message.reportValidity();
      return;
    }
    const data = new FormData(event.currentTarget);
    const subject = encodeURIComponent("포트폴리오 문의");
    const body = encodeURIComponent(data.get("message").trim() + "\n\n답장 받을 이메일: " + data.get("reply").trim());
    window.location.href = "mailto:" + owner.email + "?subject=" + subject + "&body=" + body;
  });
  document.addEventListener("click", event => {
    if (event.target.closest("[data-contact]") && owner.email && dialog.showModal) {
      event.preventDefault();
      contactStatus.textContent = "";
      dialog.showModal();
    }
  });
})();
