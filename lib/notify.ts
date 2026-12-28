/** Shows a short message at the bottom of the screen. */
export function notify(message: string) {
  window.dispatchEvent(new CustomEvent("tcrm:notice", { detail: message }));
}
