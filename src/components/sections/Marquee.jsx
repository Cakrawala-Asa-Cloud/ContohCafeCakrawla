import { Fragment } from "react";

const words = [
  "Single Origin",
  "Manual Brew",
  "House Pastry",
  "Slow Mornings",
  "Local Beans",
  "Good Stories",
];

/** Marquee berjalan tanpa henti. */
export function Marquee() {
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {[0, 1].map((group) => (
          <div className="marquee-group" key={group}>
            {words.map((word) => (
              <Fragment key={`${group}-${word}`}>
                <span>{word}</span>
                <i>✳</i>
              </Fragment>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
