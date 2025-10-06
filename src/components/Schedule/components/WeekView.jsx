"use client";
import { useState, useMemo } from "react";
import EventDetailDialog from "./EventDetailDialog";

const weekdays = ["週一", "週二", "週三", "週四", "週五", "週六", "週日"];

// Helpers
function startOfWeek(date) {
  const d = new Date(date);
  const day = d.getDay();
  const diff = day === 0 ? -6 : 1 - day; // Monday-based week
  d.setDate(d.getDate() + diff);
  d.setHours(0, 0, 0, 0);
  return d;
}

function addDays(date, n) {
  const d = new Date(date);
  d.setDate(d.getDate() + n);
  return d;
}

function formatDateKey(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(
    2,
    "0"
  )}-${String(date.getDate()).padStart(2, "0")}`;
}

function parseHour(timeStr) {
  return parseInt(timeStr.split(":")[0], 10);
}

export default function WeekView({ year, month, events }) {
  const [selectedEvent, setSelectedEvent] = useState(null);
  const today = new Date();
  const anchor = useMemo(() => new Date(year, month), [year, month]);
  const weekStart = startOfWeek(anchor);
  const days = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));
  const hours = Array.from({ length: 16 }, (_, i) => i + 6); // 06:00 - 21:00

  return (
    <div className="w-full rounded-2xl bg-white">
      {/* === Header === */}
      <div className="grid grid-cols-[40px_repeat(6,122.86px)_129px] border-b text-sm font-medium text-gray-600">
        <div></div>
        {days.map((d, i) => {
          const isToday =
            d.getDate() === today.getDate() &&
            d.getMonth() === today.getMonth() &&
            d.getFullYear() === today.getFullYear();
          return (
            <div
              key={i}
              className={`flex justify-center items-center border-r py-1 border-gray-200 text-center ${
                isToday ? "text-blue-600 font-semibold" : ""
              } ${i === 6 ? "pr-2" : ""}`}
            >
              <div className="flex justify-center items-center text-[13px] w-[30px] h-[30px]">
                {d.getDate()}
              </div>
              <div>{weekdays[i]}</div>
            </div>
          );
        })}
      </div>

      {/* === Time Grid === */}
      <div className="grid grid-cols-[40px_repeat(7,122.86px)] relative">
        {/* Hour column */}
        <div className="flex flex-col text-xs text-gray-500">
          {hours.map((h) => (
            <div
              key={h}
              className="h-16 flex items-start justify-start pr-2 pt-1"
            >
              {h}:00
            </div>
          ))}
        </div>

        {/* Day columns */}
        {days.map((d, i) => {
          const key = formatDateKey(d);
          const dayEvents = events[key] || [];

          return (
            <div
              key={i}
              className="relative border-r border-gray-200 last:border-r-0"
            >
              {/* Background hour lines */}
              {hours.map((h) => (
                <div key={h} className="h-16 border-b border-gray-100" />
              ))}

              {/* Events */}
              {dayEvents.map((ev, idx) => {
                const startHour = parseHour(ev.time);
                const top = (startHour - 6) * 64; // 64px per hour slot

                return (
                  <div
                    key={idx}
                    onClick={() => setSelectedEvent({ ...ev, date: key })}
                    style={{
                      top,
                      height: 60,
                    }}
                    className="absolute left-1 right-1 rounded bg-blue-50 border border-blue-300 text-blue-800 text-[12px] px-2 py-1 overflow-hidden cursor-pointer hover:bg-blue-100"
                  >
                    <div className="font-semibold">{ev.time}</div>
                    <div className="truncate">{ev.title}</div>
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>

      {/* === Event Dialog === */}
      <EventDetailDialog
        open={!!selectedEvent}
        onClose={() => setSelectedEvent(null)}
        event={selectedEvent}
      />
    </div>
  );
}
