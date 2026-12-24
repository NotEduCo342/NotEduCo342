import type { RefObject } from "react";
import { DISCIPLINES } from "@/data/portfolio";

interface DisciplinesAtlasProps {
  sectionRef: RefObject<HTMLElement | null>;
}

export function DisciplinesAtlas({ sectionRef }: DisciplinesAtlasProps) {
  return (
    <section className="atlas" ref={sectionRef} aria-label="Disciplines">
      <div className="still" aria-hidden="true">
        {DISCIPLINES.map((discipline) => (
          <div key={discipline.plate} className={`print ${discipline.plate}`} />
        ))}
      </div>
      <div className="leaves">
        {DISCIPLINES.map((discipline) => (
          <article key={discipline.title}>
            <div className={`print ${discipline.plate}`} aria-hidden="true" />
            <div className="copy">
              <h2>{discipline.title}</h2>
              <p>{discipline.body}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
