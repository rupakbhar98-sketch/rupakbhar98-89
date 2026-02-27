"use strict";

// Floating label support when users type values.
document.querySelectorAll(".input-group input").forEach((input) => {
  const setState = () => {
    input.classList.toggle("has-value", input.value.trim().length > 0);
  };

  input.addEventListener("input", setState);
  input.addEventListener("blur", setState);
  setState();
});
