const whatsappUrl =
  "https://wa.me/2348135618486?text=Hello%20Cedars%20Special%20Needs%20Consult%2C%20I%20would%20like%20to%20make%20an%20enquiry.";

export function WhatsAppFloat() {
  return (
    <a
      aria-label="Chat with Cedars on WhatsApp"
      className="whatsapp-float"
      href={whatsappUrl}
      rel="noreferrer"
      target="_blank"
    >
      <span aria-hidden="true">↗</span>
      <span>WhatsApp</span>
    </a>
  );
}

