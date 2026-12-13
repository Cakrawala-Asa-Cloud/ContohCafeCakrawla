/** Label kecil di atas judul section. */
export function Eyebrow({ children, dot = false, light = false, className = "" }) {
  return (
    <p className={`eyebrow${light ? " eyebrow--light" : ""}${className ? ` ${className}` : ""}`}>
      {dot ? <span className="eyebrow-dot" aria-hidden="true" /> : null}
      {children}
    </p>
  );
}
