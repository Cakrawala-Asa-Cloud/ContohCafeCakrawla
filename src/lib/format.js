/** Helper tanggal untuk form reservasi. */

/** Tanggal hari ini dalam format YYYY-MM-DD (zona lokal). */
export function todayISO() {
  const now = new Date();
  const offset = now.getTimezoneOffset();
  return new Date(now.getTime() - offset * 60 * 1000).toISOString().split("T")[0];
}

/** Format tanggal panjang bahasa Indonesia, mis. "Sabtu, 13 Desember 2026". */
export function formatDateID(value) {
  if (!value) return "-";
  const date = new Date(`${value}T00:00:00`);
  if (Number.isNaN(date.getTime())) return value;

  return new Intl.DateTimeFormat("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}
