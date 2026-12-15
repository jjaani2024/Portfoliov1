// 포트폴리오와 로컬 미리보기가 함께 쓰는 헤더와 연락처.
(() => {
  const { owner } = portfolioContent;
  const ownerLink = document.querySelector("[data-owner]");
  ownerLink.textContent = owner.name || "[이름]";
  ownerLink.href = window.location.pathname;
  document.querySelector(".nav-email").hidden = !owner.email;
  if (owner.updated) {
    document.querySelector(".site-nav").append(DesignUI.element("p", "site-updated", "Updated. " + owner.updated));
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
  document.addEventListener("click", event => {
    if (event.target.closest("[data-contact]") && owner.email) {
      contactStatus.textContent = "";
      dialog.showModal();
    }
  });
})();
