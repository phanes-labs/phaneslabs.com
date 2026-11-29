const form = document.querySelector("#support-form");
const status = document.querySelector("#email-status");
const fallback = document.querySelector("#manual-copy");
const emailText = document.querySelector("#email-text");
const product = new URLSearchParams(window.location.search).get("product") ?? form.dataset.product;

if (["Kratos", "Deskwork"].includes(product)) {
  form.elements.product.value = product;
}

function composeEmail() {
  const data = new FormData(form);
  const subject = `Phanes Labs support: ${data.get("product")} — ${data.get("topic")}`;
  const body = [
    "Hello Phanes Labs,",
    "",
    `Product: ${data.get("product")}`,
    `Topic: ${data.get("topic")}`,
    `Device and app version: ${data.get("device").trim() || "Not provided"}`,
    "",
    data.get("message").trim(),
    "",
    "Thank you.",
  ].join("\r\n");
  return { subject, body };
}

function validateMessage() {
  form.elements.message.setCustomValidity(
    form.elements.message.value.trim() ? "" : "Please describe your question or issue.",
  );
  return form.reportValidity();
}

form.elements.message.addEventListener("input", () => {
  form.elements.message.setCustomValidity("");
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!validateMessage()) return;
  const { subject, body } = composeEmail();
  status.textContent = "Continue in your mail app to review and send the email. If no draft opens, use Copy email text and email info@phaneslabs.com.";
  window.location.href = `mailto:info@phaneslabs.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});

document.querySelector("#copy-message").addEventListener("click", async () => {
  if (!validateMessage()) return;
  const { subject, body } = composeEmail();
  const text = `To: info@phaneslabs.com\r\nSubject: ${subject}\r\n\r\n${body}`;
  try {
    await navigator.clipboard.writeText(text);
    fallback.hidden = true;
    status.textContent = "Email text copied. Paste it into your mail app and send it to info@phaneslabs.com.";
  } catch {
    fallback.hidden = false;
    emailText.value = text;
    emailText.focus();
    emailText.select();
    status.textContent = "Copy the selected text below, then paste it into an email to info@phaneslabs.com.";
  }
});

form.hidden = false;
