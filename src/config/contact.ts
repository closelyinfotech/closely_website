// International digits for WhatsApp, profile handle for Instagram.
export const contact = {
  whatsapp: "919080014428",
  email: "closelyinfotech@gmail.com",
  instagram: "closely_info_tech",
  location: "India",
};
export function enquiry(topic: string) {
  const message =
    "Hi Closely Info Tech, I'm interested in creating a website" +
    (topic ? " (" + topic + ")" : "") +
    ". Could you please share more details?";
  const body = encodeURIComponent(message);
  return {
    message,
    whatsapp: /^[1-9]\d{6,14}$/.test(contact.whatsapp)
      ? "https://wa.me/" + contact.whatsapp + "?text=" + body
      : "",
    email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.email)
      ? "mailto:" + contact.email + "?subject=Website%20enquiry&body=" + body
      : "",
    instagram: /^[\w.]+$/.test(contact.instagram)
      ? "https://www.instagram.com/" + contact.instagram + "/"
      : "",
  };
}
