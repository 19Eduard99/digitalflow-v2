(function () {
  const root = document.querySelector(".faq-section");
  if (!root) return;

  root.addEventListener("click", (event) => {
    const trigger = event.target.closest(".faq-section__trigger");
    if (!trigger || !root.contains(trigger)) return;

    const item = trigger.closest(".faq-section__item");
    if (!item) return;

    const panel = item.querySelector(".faq-section__panel");
    if (!panel) return;

    const isOpen = item.classList.contains("faq-section__item--open");
    const nextOpen = !isOpen;

    item.classList.toggle("faq-section__item--open", nextOpen);
    trigger.setAttribute("aria-expanded", String(nextOpen));
    panel.setAttribute("aria-hidden", String(!nextOpen));
  });
})();
