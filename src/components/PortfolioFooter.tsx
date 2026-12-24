/* eslint-disable @next/next/no-img-element */
"use client";

import { useEffect, useState, type RefObject } from "react";
import { PROFILE_LINKS } from "@/data/portfolio";

interface PortfolioFooterProps {
  signatureRef: RefObject<HTMLDivElement | null>;
  onPlayEclipse: () => void;
  onTehran342: (day: string) => void;
}

const TEHRAN_CLOCK = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Tehran",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hourCycle: "h23",
});

const TEHRAN_YEAR = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Tehran",
  year: "numeric",
});

const TEHRAN_DAY = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Asia/Tehran",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

export function PortfolioFooter({
  signatureRef,
  onPlayEclipse,
  onTehran342,
}: PortfolioFooterProps) {
  const [clock, setClock] = useState("UTC+03:30");
  const [dateTime, setDateTime] = useState<string | undefined>(undefined);
  const [year, setYear] = useState("2026");

  useEffect(() => {
    function tick() {
      const now = new Date();
      const formatted = TEHRAN_CLOCK.format(now);
      setClock(formatted);
      setDateTime(now.toISOString());
      setYear(TEHRAN_YEAR.format(now));
      if (formatted.startsWith("03:42:") && !document.hidden) {
        onTehran342(TEHRAN_DAY.format(now));
      }
    }

    tick();
    window.addEventListener("load", tick);
    const interval = window.setInterval(tick, 1000);
    return () => {
      window.removeEventListener("load", tick);
      window.clearInterval(interval);
    };
  }, [onTehran342]);

  return (
    <footer>
      <div className="signature" ref={signatureRef}>
        <a
          className="sign"
          href="#beginning"
          aria-label="Return to the beginning"
        >
          <img
            className="centre"
            src="/mark.webp"
            width={1672}
            height={941}
            alt=""
          />
        </a>
        <h2>NotEduCo342</h2>
        <p>Mahan .F</p>
        <a className="address" href="mailto:noteduco342@gmail.com">
          noteduco342@gmail.com
        </a>
      </div>
      <nav aria-label="Profiles and team">
        {PROFILE_LINKS.map((link) => (
          <a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noopener"
          >
            {link.label}
          </a>
        ))}
      </nav>
      <div className="baseline">
        <span>
          © <span id="year">{year}</span> NotEduCo342
        </span>
        <a href="#beginning">Back to the beginning</a>
        <button
          id="tehran"
          type="button"
          onClick={onPlayEclipse}
          aria-label="Tehran time. Play the 03:42 interlude."
        >
          Tehran{" "}
          <time id="clock" dateTime={dateTime} aria-live="off">
            {clock}
          </time>
        </button>
      </div>
    </footer>
  );
}
