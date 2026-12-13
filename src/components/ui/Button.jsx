import { ArrowIcon } from "./Icons";

/**
 * CTA serbaguna. Render <a> jika ada href, selain itu <button>.
 * variant: "dark" | "cream" | "ghost"
 */
export function Button({
  href,
  variant = "dark",
  icon = true,
  className = "",
  children,
  ...rest
}) {
  const classes = `btn btn--${variant}${className ? ` ${className}` : ""}`;
  const content = (
    <>
      <span>{children}</span>
      {icon ? (
        <span className="btn-icon" aria-hidden="true">
          <ArrowIcon />
        </span>
      ) : null}
    </>
  );

  if (href) {
    const external = href.startsWith("http");
    return (
      <a
        className={classes}
        href={href}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...rest}
      >
        {content}
      </a>
    );
  }

  return (
    <button className={classes} type={rest.type ?? "button"} {...rest}>
      {content}
    </button>
  );
}
