"use client";

import { useEffect, useState } from "react";
import { IconSparkle } from "./Icons";

const EAT_OFFSET_MS = 3 * 60 * 60 * 1000; // East Africa Time, UTC+3
const DAY_MS = 24 * 60 * 60 * 1000;

type BirthdayState = {
  isBirthday: boolean;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

function getBirthdayState(now: Date): BirthdayState {
  // Shift the clock so UTC getters read as East Africa Time.
  const eat = new Date(now.getTime() + EAT_OFFSET_MS);
  const year = eat.getUTCFullYear();
  const birthdayStart = Date.UTC(year, 11, 24) - EAT_OFFSET_MS;
  const birthdayEnd = birthdayStart + DAY_MS;

  const isBirthday = now.getTime() >= birthdayStart && now.getTime() < birthdayEnd;

  let target = birthdayStart;
  if (isBirthday) {
    target = Date.UTC(year + 1, 11, 24) - EAT_OFFSET_MS;
  } else if (now.getTime() >= birthdayEnd) {
    target = Date.UTC(year + 1, 11, 24) - EAT_OFFSET_MS;
  }

  const diff = Math.max(0, target - now.getTime());
  return {
    isBirthday,
    days: Math.floor(diff / DAY_MS),
    hours: Math.floor((diff % DAY_MS) / (60 * 60 * 1000)),
    minutes: Math.floor((diff % (60 * 60 * 1000)) / (60 * 1000)),
    seconds: Math.floor((diff % (60 * 1000)) / 1000),
  };
}

function pad(value: number): string {
  return value.toString().padStart(2, "0");
}

export function Countdown() {
  const [state, setState] = useState<BirthdayState | null>(null);

  useEffect(() => {
    const update = () => setState(getBirthdayState(new Date()));
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, []);

  if (state?.isBirthday) {
    return (
      <div className="countdown countdown--today" role="status">
        <span className="countdown__burst" aria-hidden="true">
          <IconSparkle width={20} height={20} />
        </span>
        <span className="countdown__today-copy">
          <strong>Today is the day!</strong>
          <small>December 24 · Let the celebration begin</small>
        </span>
      </div>
    );
  }

  const cells: { value: string; unit: string; long: string }[] = state
    ? [
        { value: pad(state.days), unit: "Days", long: "days" },
        { value: pad(state.hours), unit: "Hrs", long: "hours" },
        { value: pad(state.minutes), unit: "Min", long: "minutes" },
        { value: pad(state.seconds), unit: "Sec", long: "seconds" },
      ]
    : [
        { value: "--", unit: "Days", long: "days" },
        { value: "--", unit: "Hrs", long: "hours" },
        { value: "--", unit: "Min", long: "minutes" },
        { value: "--", unit: "Sec", long: "seconds" },
      ];

  const ariaLabel = state
    ? `${state.days} days, ${state.hours} hours, ${state.minutes} minutes and ${state.seconds} seconds until Sharifa's birthday`
    : "Counting down to Sharifa's birthday on December 24";

  const label =
    state && state.days === 0
      ? "Almost time — counting down to December 24"
      : "Counting down to December 24";

  return (
    <div className="countdown" role="timer" aria-label={ariaLabel}>
      <span className="countdown__label">
        <span className="countdown__ping" aria-hidden="true" />
        {label}
      </span>
      <div className="countdown__grid" aria-hidden="true">
        {cells.map((cell) => (
          <div className="countdown__cell" key={cell.unit}>
            <span className="countdown__num">{cell.value}</span>
            <span className="countdown__unit">{cell.unit}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
