"use client";
import { useEffect, useState } from "react";

export default function WhatsAppButton() {
  const phone = "+212619460032"; // primary number
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    // simple show/hide on small devices if needed
    setVisible(true);
  }, []);

  if (!visible) return null;

  return (
    <a
      href={`https://wa.me/${phone.replace(/[^0-9]/g, "")}`}
      target="_blank"
      rel="noreferrer"
      className="fixed right-4 bottom-6 z-50 bg-green-500 text-white w-14 h-14 rounded-full flex items-center justify-center shadow-lg"
      aria-label="WhatsApp"
    >
      <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden>
        <path d="M20.52 3.48A11.9 11.9 0 0012.06.25c-6.56 0-11.9 5.33-11.9 11.9 0 2.1.55 4.15 1.6 5.94L.25 23.75l6.88-3.64A11.88 11.88 0 0012.06 24c6.56 0 11.9-5.33 11.9-11.9 0-3.18-1.24-6.17-3.34-8.62zM12.06 21.5c-1.7 0-3.36-.44-4.78-1.28l-.34-.2-4.08 2.16 1.12-3.34-.21-.35A9.61 9.61 0 012.46 12.15c0-5.2 4.24-9.44 9.44-9.44 5.2 0 9.44 4.24 9.44 9.44 0 5.2-4.24 9.41-9.44 9.41z" />
        <path d="M17.3 14.2c-.3-.15-1.74-.86-2-.96-.26-.1-.45-.15-.64.15-.18.3-.7.96-.86 1.16-.16.2-.32.22-.6.07-.28-.15-1.18-.44-2.25-1.4-.83-.74-1.39-1.66-1.55-1.94-.16-.28-.02-.43.12-.57.12-.12.28-.3.42-.45.14-.15.18-.25.28-.42.1-.18.04-.33-.02-.48-.06-.15-.64-1.55-.88-2.13-.23-.55-.47-.48-.64-.48-.16 0-.34 0-.52 0-.17 0-.45.07-.69.33-.24.26-.92.9-.92 2.2s.94 2.55 1.07 2.72c.12.18 1.84 2.86 4.46 3.9 2.12.86 2.86.96 3.88.8.63-.1 1.95-.8 2.23-1.56.28-.77.28-1.43.2-1.56-.08-.13-.3-.2-.6-.35z" />
      </svg>
    </a>
  );
}

