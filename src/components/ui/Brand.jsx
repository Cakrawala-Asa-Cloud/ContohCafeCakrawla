import { site } from "@/config/site";

/** Logo biji kopi khas Kopi Cakrawala. */
export function BrandMark({ light = false, className = "brand-mark" }) {
  return (
    <span className={`${className}${light ? " brand-mark--light" : ""}`} aria-hidden="true">
      <svg viewBox="0 0 40 40" fill="none">
        <circle cx="20" cy="20" r="18.5" stroke="currentColor" strokeWidth="1.2" />
        <path
          d="M20 6.5c-5.6 4.8-7.6 9-7.6 13.5s2 8.7 7.6 13.5c5.6-4.8 7.6-9 7.6-13.5S25.6 11.3 20 6.5Z"
          fill="currentColor"
        />
        <path
          d="M20 8.5c-2 4.9 2.2 7.6 0 11.5s2.2 6.6 0 11.5"
          stroke={light ? "#1e140d" : "#f3ecdf"}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}

/** Brand lengkap: mark + wordmark. */
export function BrandLockup({ light = false }) {
  return (
    <>
      <BrandMark light={light} />
      <span className="brand-type">
        <span className="brand-name">{site.name}</span>
        <span className="brand-sub">{site.tagline}</span>
      </span>
    </>
  );
}
