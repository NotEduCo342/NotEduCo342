/* eslint-disable @next/next/no-img-element */
import type { RefObject } from "react";

interface HeroEngravingProps {
  headerRef: RefObject<HTMLElement | null>;
  markRef: RefObject<HTMLImageElement | null>;
}

export function HeroEngraving({ headerRef, markRef }: HeroEngravingProps) {
  return (
    <header id="beginning" ref={headerRef}>
      <h1 className="sr">342</h1>
      <div className="engraving" aria-hidden="true">
        <img
          ref={markRef}
          className="centre"
          fetchPriority="high"
          src="/mark.webp"
          width={1672}
          height={941}
          alt=""
        />
        <img
          className="centre shine"
          src="/mark.webp"
          width={1672}
          height={941}
          alt=""
        />
        <svg
          className="palm upper"
          width={1672}
          height={941}
          viewBox="0 0 1672 941"
          focusable="false"
        >
          <defs>
            <clipPath id="wrist-left">
              <path d="M0 0 H605 V186 L534 200 L505 231 L493 255 L524 350 V438 H0 Z" />
            </clipPath>
            <clipPath id="tip-left">
              <path d="M495 208 L526 182 L606 272 V358 H550 L495 244 Z" />
            </clipPath>
          </defs>
          <g className="reach">
            <image
              href="/mark.webp"
              width={1672}
              height={941}
              clipPath="url(#wrist-left)"
            />
            <image
              className="digit"
              href="/mark.webp"
              width={1672}
              height={941}
              clipPath="url(#tip-left)"
            />
          </g>
        </svg>
        <svg
          className="palm lower"
          width={1672}
          height={941}
          viewBox="0 0 1672 941"
          focusable="false"
        >
          <defs>
            <clipPath id="wrist-right">
              <path d="M1142 456 H1672 V941 H1200 V760 H1038 V562 L1092 581 L1123 557 L1142 555 Z" />
            </clipPath>
            <clipPath id="tip-right">
              <path d="M1046 510 H1110 L1140 565 L1110 600 L1046 547 Z" />
            </clipPath>
          </defs>
          <g className="reach">
            <image
              href="/mark.webp"
              width={1672}
              height={941}
              clipPath="url(#wrist-right)"
            />
            <image
              className="digit"
              href="/mark.webp"
              width={1672}
              height={941}
              clipPath="url(#tip-right)"
            />
          </g>
        </svg>
        <div className="shadow" />
      </div>
      <a className="strand" href="#beneath" aria-label="Follow the thread">
        <svg viewBox="0 0 48 94" aria-hidden="true">
          <path
            d="M24 0v92M14 66Q24 68 24 88Q24 68 34 66"
            fill="none"
            stroke="currentColor"
            strokeWidth=".85"
          />
          <path d="M24 56l2 10-2 9-2-9Z" fill="currentColor" />
        </svg>
      </a>
    </header>
  );
}
