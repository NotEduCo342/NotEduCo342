"use client";

import { useState, type CSSProperties, type RefObject } from "react";
import { WEXUN_MEMBERS } from "@/data/portfolio";

interface StudioConstellationProps {
  sectionRef: RefObject<HTMLElement | null>;
}

export function StudioConstellation({ sectionRef }: StudioConstellationProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [previewIndex, setPreviewIndex] = useState<number | null>(null);

  const activeMember =
    previewIndex !== null
      ? WEXUN_MEMBERS[previewIndex]
      : selectedIndex !== null
        ? WEXUN_MEMBERS[selectedIndex]
        : null;

  return (
    <section className="studio" ref={sectionRef} aria-label="Affiliation">
      <div
        className="sky"
        role="group"
        aria-label="The six members of WeXuN"
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            setSelectedIndex(null);
            setPreviewIndex(null);
          }
        }}
      >
        <svg
          className="map"
          viewBox="0 0 1000 300"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            className="trace"
            pathLength={1}
            d="M70 84 L230 225 L400 126 L560 207 L720 63 L930 117"
          />
        </svg>
        {WEXUN_MEMBERS.map((member, index) => {
          const style = {
            "--x": member.x,
            "--y": member.y,
            "--lag": member.lag,
          } as CSSProperties;

          return (
            <button
              key={member.name}
              type="button"
              className="star"
              style={style}
              aria-label={`${member.name}, ${member.role}`}
              aria-pressed={selectedIndex === index}
              aria-controls="member"
              onPointerEnter={(event) => {
                if (event.pointerType === "mouse") setPreviewIndex(index);
              }}
              onPointerLeave={() => setPreviewIndex(null)}
              onFocus={() => setPreviewIndex(index)}
              onBlur={() => setPreviewIndex(null)}
              onClick={() =>
                setSelectedIndex((current) =>
                  current === index ? null : index,
                )
              }
            >
              <svg viewBox="-25 -25 50 50" aria-hidden="true">
                <path d="M0 -24 Q1 -1 18 0 Q1 1 0 24 Q-1 1 -18 0 Q-1 -1 0 -24Z" />
              </svg>
            </button>
          );
        })}
      </div>
      <div id="member" aria-live="polite" aria-atomic="true">
        {activeMember ? (
          <>
            {activeMember.name}
            <small>{activeMember.role}</small>
          </>
        ) : null}
      </div>
      <h2>
        <a href="https://wexun.ir/en#team" target="_blank" rel="noopener">
          WeXuN
        </a>
      </h2>
      <p>
        I build the backend and run the infrastructure behind the sites we make
        together.
      </p>
    </section>
  );
}
