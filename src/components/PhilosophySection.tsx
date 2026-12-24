import { Fragment, type RefObject } from "react";
import {
  PHILOSOPHY_OVER,
  PHILOSOPHY_UNDER,
  TIDE_CURVES,
} from "@/data/portfolio";

interface PhilosophySectionProps {
  sectionRef: RefObject<HTMLElement | null>;
}

export function PhilosophySection({ sectionRef }: PhilosophySectionProps) {
  return (
    <section id="beneath" ref={sectionRef} aria-label="Philosophy">
      <div className="surface">
        <div className="tide" aria-hidden="true">
          <svg
            viewBox="0 0 1600 440"
            preserveAspectRatio="none"
            focusable="false"
          >
            {TIDE_CURVES.map((curve, index) => (
              <path key={index} d={curve.d} opacity={curve.opacity} />
            ))}
          </svg>
        </div>
        <h2>
          <span className="over">
            {PHILOSOPHY_OVER.map((word, index) => (
              <Fragment key={word}>
                {index > 0 ? " " : null}
                <span>{word}</span>
              </Fragment>
            ))}
          </span>
          <span className="under">
            {PHILOSOPHY_UNDER.map((word, index) => (
              <Fragment key={word}>
                {index > 0 ? " " : null}
                <span>{word}</span>
              </Fragment>
            ))}
          </span>
        </h2>
      </div>
    </section>
  );
}
