/** Signals that the student has felt the app's value (quiz or offline pack). */
export const INSTALL_VALUE_EVENT = "9rayti:install-value";
const VALUE_KEY = "9rayti:install-value-at";

/** Ask the install modal to open, the first time only, after real value. */
export function notifyInstallValue(): void {
  if (typeof window === "undefined") return;
  try {
    if (localStorage.getItem(VALUE_KEY)) return;
    localStorage.setItem(VALUE_KEY, String(Date.now()));
  } catch {
    /* storage blocked: still dispatch so the modal can open once this visit */
  }
  window.dispatchEvent(new Event(INSTALL_VALUE_EVENT));
}
