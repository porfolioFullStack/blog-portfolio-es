import { qs } from "../utils/dom.js";

const toggleModal = (modal, isOpen) => {
  if (!modal) return;
  modal.classList.toggle("is-open", isOpen);
  modal.setAttribute("aria-hidden", String(!isOpen));
};

export const initModal = () => {
  const modal = qs(".modal");
  if (!modal) return;

  const closeBtn = modal.querySelector("[data-modal-close]");
  const overlay = modal;

  const close = () => toggleModal(modal, false);

  closeBtn?.addEventListener("click", close);
  overlay.addEventListener("click", (event) => {
    if (event.target === overlay) close();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") close();
  });
};
