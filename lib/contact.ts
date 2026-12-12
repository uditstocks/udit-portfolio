/** Opens the "let's talk" panel (components/chrome/contact-dialog.tsx) from anywhere. */
export const OPEN_CONTACT_EVENT = "open-contact";

export function openContact() {
  window.dispatchEvent(new Event(OPEN_CONTACT_EVENT));
}
