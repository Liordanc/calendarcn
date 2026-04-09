"use client";

import * as React from "react";
import { format, isSameDay, isToday, isSameMonth, startOfMonth, startOfWeek, endOfMonth, endOfWeek, eachDayOfInterval, addDays } from "date-fns";
import { he } from "date-fns/locale";
import { cn } from "@/lib/utils";
import { calculateAllDayEventRows } from "@/lib/event-utils";
import { AllDayEventItem } from "./calendar-event-item";
import type { CalendarEvent } from "./week-view-types";
import { eventColorStyles } from "./calendar-event-item";

export interface MonthViewGridProps {
  currentDate: Date;
  events?: CalendarEvent[];
  onEventClick?: (event: CalendarEvent) => void;
  onDateChange?: (date: Date) => void;
}

function chunkArray<T>(array: T[], size: number): T[][] {
  const result: T[][] = [];
  for (let i = 0; i < array.length; i += size) {
    result.push(array.slice(i, i + size));
  }
  return result;
}

export function MonthViewGrid({
  currentDate,
  events = [],
  onEventClick,
  onDateChange,
}: MonthViewGridProps) {
  const monthStart = startOfMonth(currentDate);
  const calendarStart = startOfWeek(monthStart, { weekStartsOn: 0 });
  const monthEnd = endOfMonth(currentDate);
  const calendarEnd = endOfWeek(monthEnd, { weekStartsOn: 0 });

  const days = React.useMemo(() => {
    return eachDayOfInterval({ start: calendarStart, end: calendarEnd }).map(date => ({
      date,
      dayName: format(date, "EEE", { locale: he }),
      dayNumber: date.getDate(),
      isToday: isToday(date),
      isCurrentMonth: isSameMonth(date, currentDate)
    }));
  }, [calendarStart, calendarEnd, currentDate]);

  const weeks = React.useMemo(() => chunkArray(days, 7), [days]);

  return (
    <div className="flex h-full flex-col flex-1 bg-background select-none overflow-hidden">
      {/* Days of week header */}
      <div className="flex border-b border-border shrink-0">
        {weeks[0].map((day, i) => (
          <div key={i} className="flex-1 text-center py-2 text-xs font-medium text-muted-foreground uppercase">
            {format(day.date, "EEEE", { locale: he })}
          </div>
        ))}
      </div>

      {/* Weeks grid */}
      <div className="flex flex-col flex-1 overflow-y-auto">
        {weeks.map((week, weekIdx) => {
          // Prepare events for this week
          const weekEvents = events.filter(e => {
            const eStart = e.start;
            const eEnd = e.end;
            const wStart = week[0].date;
            const wEnd = addDays(week[6].date, 1); // exclusive end for intersection
            return eStart < wEnd && eEnd > wStart;
          });

          // Sort: all day first, then chronological
          weekEvents.sort((a, b) => {
            if (a.isAllDay && !b.isAllDay) return -1;
            if (!a.isAllDay && b.isAllDay) return 1;
            return a.start.getTime() - b.start.getTime();
          });

          const eventRows = calculateAllDayEventRows(weekEvents, week);
          const maxRow = eventRows.length > 0 ? Math.max(...eventRows.map(r => r.row)) + 1 : 0;
          const rowsHeight = maxRow * 26 + 30; // 24px height + 2px gap + bottom padding

          return (
            <div key={weekIdx} className="flex-1 border-b border-border flex flex-col min-h-[100px] relative">
              {/* Background cells & Date numbers */}
              <div className="absolute inset-0 grid grid-cols-7">
                {week.map((day, dayIdx) => (
                  <div
                    key={dayIdx}
                    className={cn(
                      "border-e border-border p-1 hover:bg-muted/10 transition-colors cursor-pointer flex flex-col items-center",
                      !day.isCurrentMonth && "bg-muted/30"
                    )}
                    onClick={() => {
                      onDateChange?.(day.date);
                    }}
                  >
                    <div
                      className={cn(
                        "text-xs font-semibold mt-1 mb-1 size-6 flex items-center justify-center rounded-full leading-none",
                        day.isToday ? "bg-primary text-primary-foreground" : (day.isCurrentMonth ? "text-foreground" : "text-muted-foreground")
                      )}
                    >
                      {day.dayNumber === 1 ? format(day.date, "MMM d") : day.dayNumber}
                    </div>
                  </div>
                ))}
              </div>

              {/* Events Layer */}
              <div className="relative flex-1 mt-8 pointer-events-none" style={{ minHeight: `${rowsHeight}px` }}>
                {eventRows.map(({ event, startColumn, endColumn, row }) => {
                  const left = (startColumn / 7) * 100;
                  const rightGap = 100 / 7 * 0.05;
                  const width = ((endColumn - startColumn + 1) / 7) * 100 - rightGap;
                  const top = row * 26;

                  const isTimed = !event.isAllDay;

                  return (
                    <div
                      key={`${event.id}-${weekIdx}`}
                      className="absolute pointer-events-auto"
                      style={{
                        insetInlineStart: `${left}%`,
                        width: `${width}%`,
                        top: `${top}px`,
                        paddingInlineStart: "2px",
                        paddingInlineEnd: "2px",
                      }}
                      onClick={(e) => {
                        e.stopPropagation();
                        onEventClick?.(event);
                      }}
                    >
                      {isTimed ? (
                        <div className={cn(
                          "flex items-center gap-1.5 px-1 py-0.5 rounded-sm cursor-pointer overflow-hidden transition-colors",
                          eventColorStyles[event.color ?? "blue"].bgHover
                        )}>
                          <div className={cn("size-2 rounded-full shrink-0", eventColorStyles[event.color ?? "blue"].bg)} />
                          <span className="text-[10px] font-medium leading-none text-muted-foreground whitespace-nowrap">
                            {format(event.start, "HH:mm")}
                          </span>
                          <span className="text-[11px] font-medium leading-tight truncate">
                            {event.title}
                          </span>
                        </div>
                      ) : (
                        <AllDayEventItem
                          event={event}
                          spanStart={isSameDay(event.start, week[startColumn].date)}
                          spanEnd={isSameDay(event.end, week[endColumn].date)}
                          onClick={() => onEventClick?.(event)}
                        />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
