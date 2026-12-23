import {
  calculateVat,
  formatCurrency,
  parseAmount,
  AmountValidationError,
} from "./calculator.js";

const form = document.querySelector("#calculator-form");
const amountInput = document.querySelector("#amount");
const amountError = document.querySelector("#amount-error");
const rateSelect = document.querySelector("#rate");
const vatOutput = document.querySelector("#vat-result");
const totalOutput = document.querySelector("#total-result");
const status = document.querySelector("#status");

const fileMenuButton = document.querySelector("#file-menu-button");
const fileMenu = document.querySelector("#file-menu");
const helpMenuButton = document.querySelector("#help-menu-button");
const helpMenu = document.querySelector("#help-menu");
const aboutDialog = document.querySelector("#about-dialog");

function resetResults() {
  vatOutput.value = "0,00 ₽";
  totalOutput.value = "0,00 ₽";
  vatOutput.textContent = "0,00 ₽";
  totalOutput.textContent = "0,00 ₽";
}

function setStatus(message, kind = "normal") {
  status.textContent = message;
  status.classList.toggle("is-error", kind === "error");
  status.classList.toggle("is-success", kind === "success");
}

function showAmountError(message) {
  amountError.textContent = message;
  amountInput.classList.add("is-invalid");
  amountInput.setAttribute("aria-invalid", "true");
  resetResults();
  setStatus("Ошибка: " + message, "error");
}

function clearAmountError() {
  amountError.textContent = "";
  amountInput.classList.remove("is-invalid");
  amountInput.removeAttribute("aria-invalid");
}

function calculate(event) {
  event.preventDefault();
  clearAmountError();

  try {
    const amount = parseAmount(amountInput.value);
    const rate = Number(rateSelect.value);
    const result = calculateVat(amount, rate);
    const vatText = formatCurrency(result.vat);
    const totalText = formatCurrency(result.total);

    vatOutput.value = vatText;
    totalOutput.value = totalText;
    vatOutput.textContent = vatText;
    totalOutput.textContent = totalText;
    setStatus(`Расчет выполнен: НДС ${rate}%`, "success");
  } catch (error) {
    if (error instanceof AmountValidationError) {
      showAmountError(error.message);
      return;
    }

    showAmountError("Не удалось выполнить расчет");
  }
}

function toggleMenu(button, menu) {
  const willOpen = menu.hidden;
  closeMenus();

  if (willOpen) {
    menu.hidden = false;
    button.setAttribute("aria-expanded", "true");
  }
}

function closeMenus() {
  fileMenu.hidden = true;
  helpMenu.hidden = true;
  fileMenuButton.setAttribute("aria-expanded", "false");
  helpMenuButton.setAttribute("aria-expanded", "false");
}

form.addEventListener("submit", calculate);
amountInput.addEventListener("input", () => {
  if (amountInput.classList.contains("is-invalid")) {
    clearAmountError();
    setStatus("Готово");
  }
});

fileMenuButton.addEventListener("click", () => toggleMenu(fileMenuButton, fileMenu));
helpMenuButton.addEventListener("click", () => toggleMenu(helpMenuButton, helpMenu));

document.querySelector("#exit-button").addEventListener("click", () => {
  closeMenus();
  setStatus("Для завершения работы закройте окно");
  window.close();
});

document.querySelector("#about-button").addEventListener("click", () => {
  closeMenus();
  aboutDialog.showModal();
});

document.querySelector("#close-about-button").addEventListener("click", () => {
  aboutDialog.close();
});

document.addEventListener("click", (event) => {
  if (!event.target.closest(".menu")) {
    closeMenus();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && aboutDialog.open) {
    aboutDialog.close();
  } else if (event.key === "Escape") {
    closeMenus();
  }
});
