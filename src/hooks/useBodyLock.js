import { useEffect } from "react";

/** Kunci scroll body saat mobile menu terbuka. */
export function useBodyLock(locked) {
  useEffect(() => {
    document.body.classList.toggle("menu-open", locked);
    return () => document.body.classList.remove("menu-open");
  }, [locked]);
}
