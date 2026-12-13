import { useEffect, useState } from "react";

/**
 * Status buka/tutup real-time berdasarkan WIB.
 * Mengembalikan string siap tampil, mis. "Buka sekarang · tutup 22.00".
 */
export function useOpenStatus() {
  const [status, setStatus] = useState("Buka setiap hari · 07.00–22.00");

  useEffect(() => {
    const update = () => {
      try {
        const parts = new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Jakarta",
          weekday: "short",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).formatToParts(new Date());

        const get = (type) => parts.find((part) => part.type === type)?.value;
        const day = get("weekday");
        const hour = Number(get("hour"));
        const minute = Number(get("minute"));
        const now = hour + minute / 60;

        const isSunday = day === "Sun";
        const isWeekend = day === "Fri" || day === "Sat";
        const open = isSunday ? 8 : 7;
        const close = isWeekend ? 23 : 22;
        const pad = (value) => String(value).padStart(2, "0");

        if (now >= open && now < close) {
          setStatus(`Buka sekarang · tutup ${pad(close)}.00`);
        } else if (now < open) {
          setStatus(`Tutup · buka ${pad(open)}.00`);
        } else {
          setStatus(`Tutup · buka besok ${pad(open)}.00`);
        }
      } catch {
        setStatus("Buka setiap hari · 07.00–22.00");
      }
    };

    update();
    const timer = window.setInterval(update, 60 * 1000);
    return () => window.clearInterval(timer);
  }, []);

  return status;
}
