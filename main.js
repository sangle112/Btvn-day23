const $ = (id) => document.getElementById(id);
const cError = $("cError");

const submitBtn = $("submitBtn");
const success = $("success");

function checkEmail(val) {
  return /^[\w-.]+@[\w-]+\.[a-z]{2,}$/i.test(val);
}

function makeCheckIcon(valid) {
  if (!valid) return "";
  return `
<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#16a34a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="inline-block">
<path d="M20 6L9 17l-5-5"></path>
</svg>`;
}
function updateStatuses() {
  const uValid = username.value.trim().length >= 5;
  const eValid = checkEmail(email.value.trim());
  const pValid = password.value.length >= 6;
  const cValid = confirm.value === password.value && pValid;

  uStatus.innerHTML = makeCheckIcon(uValid);
  eStatus.innerHTML = makeCheckIcon(eValid);
  pStatus.innerHTML = makeCheckIcon(pValid);
  cStatus.innerHTML = makeCheckIcon(cValid);

  uError.classList.toggle("hidden", uValid);
  eError.classList.toggle("hidden", eValid);
  pError.classList.toggle("hidden", pValid);
  cError.classList.toggle("hidden", cValid);
  submitBtn.disabled = !(uValid && eValid && pValid && cValid);
}

[username, email, password, confirm].forEach((el) => {
  el.addEventListener("input", () => {
    success.classList.add("hidden");
    updateStatuses();
  });

  el.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      if (!submitBtn.disabled) submitBtn.click();
    }
  });
});

document
  .getElementById("registerForm")
  .addEventListener("submit", function (e) {
    e.preventDefault();

    updateStatuses();
    if (submitBtn.disabled) return;

    success.classList.remove("hidden");
  });

updateStatuses();
