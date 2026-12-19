"use strict";
const form = document.getElementById("contact-form");
if (form) {
  const topic = new URLSearchParams(location.search).get("product");
  const product = form.elements.namedItem("product");
  // Only accept the existing form options; unexpected or missing values stay on General inquiry.
  if (Array.from(product.options).some(({ value }) => value === topic))
    product.value = topic;
  const button = form.querySelector('button[type="submit"]');
  const status = document.getElementById("form-alert");
  const fields = ["name", "email", "product", "message"];
  let sending = false;
  function show(message, type) {
    status.dataset.state = type;
    status.replaceChildren(document.createTextNode(message));
    if (type === "error") {
      const email = document.createElement("a");
      email.href = "mailto:support@collectly.cloud";
      email.textContent = "support@collectly.cloud";
      status.append(" Email us at ", email, ".");
    }
  }
  for (const field of fields)
    form.elements.namedItem(field).addEventListener("input", (e) => {
      e.target.setCustomValidity("");
      e.target.removeAttribute("aria-invalid");
    });
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (sending) return;
    const payload = Object.fromEntries(
      fields.map((field) => [
        field,
        form.elements.namedItem(field).value.trim(),
      ]),
    );
    for (const [field, min] of [
      ["name", 2],
      ["message", 10],
    ]) {
      const input = form.elements.namedItem(field);
      input.setCustomValidity(
        payload[field].length < min ? `Enter at least ${min} characters.` : "",
      );
    }
    const invalid = form.querySelector(":invalid");
    if (invalid) {
      invalid.setAttribute("aria-invalid", "true");
      invalid.focus();
      invalid.reportValidity();
      show("", "");
      return;
    }
    sending = button.disabled = true;
    button.textContent = "Sending…";
    form.setAttribute("aria-busy", "true");
    show("", "");
    try {
      const response = await fetch(form.action, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!response.ok)
        throw Error(`Contact relay returned ${response.status}`);
      form.reset();
      show("Thanks! Your message has been sent.", "success");
    } catch {
      show(
        "Could not send your message. Try again, or email us directly.",
        "error",
      );
    } finally {
      sending = button.disabled = false;
      button.textContent = "Send message";
      form.removeAttribute("aria-busy");
    }
  });
  button.disabled = false;
}
const cookieButton = document.querySelector("[data-cookie-settings]");
const details = document.getElementById("preview-privacy-note");
if (cookieButton && details) {
  cookieButton.addEventListener("click", () => {
    details.hidden = false;
    details.focus();
  });
}
