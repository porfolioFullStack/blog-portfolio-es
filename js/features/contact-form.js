import { qs } from "../utils/dom.js";
import { isEmail, isEmpty } from "../utils/validate.js";

const setError = (field, message) => {
  const wrapper = field.closest(".input");
  if (!wrapper) return;
  wrapper.classList.add("is-error");

  let error = wrapper.querySelector(".input-error");
  if (!error) {
    error = document.createElement("span");
    error.className = "input-error";
    wrapper.appendChild(error);
  }
  error.textContent = message;
};

const clearError = (field) => {
  const wrapper = field.closest(".input");
  if (!wrapper) return;
  wrapper.classList.remove("is-error");
  const error = wrapper.querySelector(".input-error");
  if (error) error.remove();
};

export const initContactForm = () => {
  const form = qs(".contact-form");
  if (!form) return;

  const fields = Array.from(form.querySelectorAll("input, textarea"));

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    let hasError = false;

    fields.forEach((field) => {
      clearError(field);
      if (isEmpty(field.value)) {
        setError(field, "Este campo es obligatorio.");
        hasError = true;
        return;
      }

      if (field.type === "email" && !isEmail(field.value)) {
        setError(field, "Ingresá un email válido.");
        hasError = true;
      }
    });

    if (!hasError) {
      form.reset();
      alert("¡Gracias! Tu mensaje se envió correctamente.");
    }
  });
};
