"use client";

import { useEffect, useState } from "react";

export type ContactLocalTimeProps = {
  /** IANA time zone, such as "Europe/Lisbon". */
  timeZone: string;
  /** Office hours in that zone, 24h, [open, close). Omit to show the time only. */
  hours?: [number, number];
};

function snapshot(timeZone: string) {
  const now = new Date();
  const time = new Intl.DateTimeFormat("en-US", {
    timeZone,
    hour: "numeric",
    minute: "2-digit",
  }).format(now);
  const hour = Number(
    new Intl.DateTimeFormat("en-US", {
      timeZone,
      hour: "numeric",
      hourCycle: "h23",
    }).format(now)
  );
  const weekday = new Intl.DateTimeFormat("en-US", {
    timeZone,
    weekday: "short",
  }).format(now);
  return { time, hour, weekend: weekday === "Sat" || weekday === "Sun" };
}

/**
 * The office's current time and whether the team is in. Rendered after
 * mount so server and client markup match.
 */
export function ContactLocalTime({ timeZone, hours }: ContactLocalTimeProps) {
  const [now, setNow] = useState<ReturnType<typeof snapshot> | null>(null);

  useEffect(() => {
    const update = () => setNow(snapshot(timeZone));
    update();
    const timer = window.setInterval(update, 30_000);
    return () => window.clearInterval(timer);
  }, [timeZone]);

  if (!hours) {
    return <span className="tabular-nums">{now ? now.time : "--:--"} local time</span>;
  }

  const open = now !== null && !now.weekend && now.hour >= hours[0] && now.hour < hours[1];

  return (
    <span className="tabular-nums">
      {now ? now.time : "--:--"} · {now ? (open ? "the team is in" : "away right now") : "checking"}
    </span>
  );
}
