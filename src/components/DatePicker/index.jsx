"use client";
import { useState } from "react";
import ChevronLeft from "../Icons/ChevronLeft";
import ChevronRight from "../Icons/ChevronRight";

function getCalendarDays(year, month) {
  const start = new Date(year, month, 1);
  const end = new Date(year, month + 1, 0);
  const days = [];

  // Fill empty slots before the 1st day
  for (let i = 0; i < start.getDay(); i++) {
    days.push(null);
  }

  // Fill actual days
  for (let d = 1; d <= end.getDate(); d++) {
    days.push(new Date(year, month, d));
  }

  return days;
}

export default function DatePicker() {
  const today = new Date();
  const [selected, setSelected] = useState(null);
  const [month, setMonth] = useState(today.getMonth());
  const [year, setYear] = useState(today.getFullYear());

  const days = getCalendarDays(year, month);
  const weekdays = ["日", "一", "二", "三", "四", "五", "六"];

  const nextMonth = () => {
    if (month === 11) {
      setMonth(0);
      setYear((y) => y + 1);
    } else {
      setMonth((m) => m + 1);
    }
  };

  const prevMonth = () => {
    if (month === 0) {
      setMonth(11);
      setYear((y) => y - 1);
    } else {
      setMonth((m) => m - 1);
    }
  };

  return (
    <div className="w-72 p-4 font-[Noto_Sans_TC]">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <button
          onClick={prevMonth}
          className="text-gray-500 hover:text-gray-700 w-6 h-6"
        >
          <ChevronLeft />
        </button>
        <div className="text-base font-semibold text-gray-800">
          {year}年 {month + 1}月
        </div>
        <button
          onClick={nextMonth}
          className="text-gray-500 hover:text-gray-700 w-6 h-6"
        >
          <ChevronRight />
        </button>
      </div>

      {/* Weekdays */}
      <div className="grid grid-cols-7 text-center text-sm text-gray-500 mb-1">
        {weekdays.map((d) => (
          <div key={d}>{d}</div>
        ))}
      </div>

      {/* Days */}
      <div className="grid grid-cols-7 text-center text-sm">
        {days.map((day, i) => {
          const isToday =
            day &&
            day.getDate() === today.getDate() &&
            day.getMonth() === today.getMonth() &&
            day.getFullYear() === today.getFullYear();

          const isSelected =
            day && selected && day.toDateString() === selected.toDateString();

          return (
            <button
              key={i}
              disabled={!day}
              onClick={() => day && setSelected(day)}
              className={`aspect-square mx-auto flex h-8 w-8 items-center justify-center rounded-full transition 
                ${
                  !day
                    ? "cursor-default"
                    : isSelected
                    ? "border border-gray-800 text-gray-900 font-medium"
                    : isToday
                    ? "text-blue-600 font-medium"
                    : "text-gray-700 hover:bg-gray-200"
                }`}
            >
              {day ? day.getDate() : ""}
            </button>
          );
        })}
      </div>
    </div>
  );
}
