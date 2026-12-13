import { StarIcon } from "./Icons";

/** Deretan bintang rating. */
export function Stars({ dark = false, label = "Rating 4,9 dari 5" }) {
  return (
    <div className={`stars${dark ? " stars--dark" : ""}`} aria-label={label}>
      {Array.from({ length: 5 }).map((_, index) => (
        <StarIcon key={index} />
      ))}
    </div>
  );
}
