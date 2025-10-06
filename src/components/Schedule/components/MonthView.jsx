"use client";
import { useState } from "react";
import { getMonthDays, formatDateKey, isToday } from "@/utils/dateHelpers";
import EventDetailDialog from "./EventDetailDialog";

export default function MonthView({ year, month, events }) {
  const [selectedEvent, setSelectedEvent] = useState(null);
  const days = getMonthDays(year, month);
  const weekdays = ["日", "一", "二", "三", "四", "五", "六"];

  return (
    <div className="mx-auto w-full max-w-5xl rounded-2xl shadow-sm overflow-hidden">
      {/* Header */}
      <div className="grid grid-cols-7 bg-white text-center text-base font-medium text-gray-500 py-1 border-b">
        {weekdays.map((d) => (
          <div key={d}>{d}</div>
        ))}
      </div>

      {/* Month grid */}
      <div
        className="grid grid-cols-7 border border-gray-200 rounded-b-2xl
        [&>div]:border-b [&>div]:border-r [&>div]:border-gray-200
        [&>div:nth-child(7n)]:border-r-0
        [&>div:nth-last-child(-n+7)]:border-b-0"
      >
        {days.map((day, i) => {
          const dateKey = formatDateKey(day);

          return (
            <div key={i} className="h-28 bg-white p-1 text-xs relative">
              <div
                className={`mb-1 w-fit text-left px-1 font-medium ${
                  isToday(day)
                    ? "border border-[#292929] rounded-full"
                    : "text-gray-700"
                }`}
              >
                {day ? day.getDate() : ""}
              </div>

              <div className="flex flex-col gap-1 pl-1 overflow-hidden">
                {dateKey &&
                  events[dateKey]?.map((ev, idx) => (
                    <div
                      key={idx}
                      className="truncate rounded bg-blue-50 px-1 py-[2px] text-[11px] text-blue-800 cursor-pointer hover:bg-blue-100"
                      onClick={() => setSelectedEvent({ ...ev, date: dateKey })}
                    >
                      <span className="font-medium">{ev.time}</span> {ev.title}
                    </div>
                  ))}
              </div>
            </div>
          );
        })}
      </div>

      <EventDetailDialog
        open={!!selectedEvent}
        onClose={() => setSelectedEvent(null)}
        event={selectedEvent}
      />
    </div>
  );
}
