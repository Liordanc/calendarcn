"use client";

import * as React from "react";

import { cn } from "@/lib/utils";
import type { WeekViewTimeIndicatorProps } from "./week-view-types";

/**
 * Current time indicator showing time badge and horizontal lines
 * - Time badge with current time (e.g., "5:48PM") on the left
 * - Thick line on today's column
 * - Thin line on other day columns
 * Updates position every minute
 */
export function WeekViewTimeIndicator({
  days,
  hourHeight,
  scrollDays,
  scrollStyle,
  behindSelection,
  className,
}: WeekViewTimeIndicatorProps) {
  const [currentTime, setCurrentTime] = React.useState(() => new Date());

  // Check if today is visible in the current week
  const todayIndex = days.findIndex((day) => day.isToday);
  const isTodayVisible = todayIndex !== -1;

  // Update time every minute
  React.useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000);

    return () => clearInterval(interval);
  }, []);

  if (!isTodayVisible) {
    return null;
  }

  // Calculate position based on current time
  const minutesSinceMidnight =
    currentTime.getHours() * 60 + currentTime.getMinutes();
  const totalMinutesInDay = 24 * 60;
  const totalGridHeight = hourHeight * 24;
  const topPosition =
    (minutesSinceMidnight / totalMinutesInDay) * totalGridHeight;

  const lineDays = scrollDays ?? days;
  const lineTodayIndex = lineDays.findIndex((d) => d.isToday);

  const linesContent = (
    <div className="flex items-center h-4">
      {lineDays.map((day, index) => (
        <div key={day.date.toISOString()} className="relative flex-1 flex items-center h-px">
          {index === lineTodayIndex && (
            <div className="absolute -start-[5px] -top-[4px] z-10 size-2.5 rounded-full bg-primary pulse-dot" />
          )}
          <div
            className={cn(
              "w-full bg-primary",
              day.isToday ? "h-[2px]" : "h-[0.5px] opacity-40"
            )}
          />
        </div>
      ))}
    </div>
  );

  return (
    <div
      className={cn("pointer-events-none absolute start-0 end-0", behindSelection ? "z-10" : "z-20", className)}
      style={{ top: topPosition }}
    >
      <div className="flex -translate-y-1/2 items-center">
        {/* Placeholder for the time axis column so the grid aligns correctly */}
        <div className="flex w-16 flex-shrink-0" />

        {/* Horizontal lines across day columns -- avoid vertical clipping! */}
        {scrollStyle ? (
          <div className="flex-1 overflow-x-hidden overflow-y-visible">
            <div style={scrollStyle}>{linesContent}</div>
          </div>
        ) : (
          linesContent
        )}
      </div>
    </div>
  );
}
