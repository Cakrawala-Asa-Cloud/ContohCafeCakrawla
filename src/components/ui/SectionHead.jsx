import { Reveal } from "./Reveal";
import { Eyebrow } from "./Eyebrow";

/** Judul section dengan eyebrow + aside opsional. */
export function SectionHead({ eyebrow, title, aside, light = false, className = "", id }) {
  const classes = ["section-head", aside ? "section-head--split" : "", className]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classes}>
      <div>
        <Reveal>
          <Eyebrow light={light}>{eyebrow}</Eyebrow>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="section-title" id={id}>
            {title}
          </h2>
        </Reveal>
      </div>
      {aside ? (
        <Reveal className="section-aside" delay={0.14}>
          {aside}
        </Reveal>
      ) : null}
    </div>
  );
}
