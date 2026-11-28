const PHONE = '251900000000';

export default function WhatsAppButton() {
  const text = encodeURIComponent('Hi IronPeak, I want to join the gym.');
  return (
    <a
      className="whatsapp"
      href={`https://wa.me/${PHONE}?text=${text}`}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
    >
      💬
    </a>
  );
}