"use client";
import { useState } from "react";
import MonthView from "./components/MonthView";
import WeekView from "./components/WeekView";
import EventDetailDialog from "./components/EventDetailDialog";

// Utilities
function getMonthDays(year, month) {
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const days = [];

  // Fill blanks before start of month
  for (let i = 0; i < firstDay.getDay(); i++) {
    days.push(null);
  }

  // Add each day
  for (let d = 1; d <= lastDay.getDate(); d++) {
    days.push(new Date(year, month, d));
  }

  return days;
}

export default function Schedule({ view, year, month }) {
  const [selectedEvent, setSelectedEvent] = useState(null);

  const days = getMonthDays(year, month);
  const weekdays = ["日", "一", "二", "三", "四", "五", "六"];

  // Example mock events
  const events = {
    "2025-10-06": [
      { time: "7:00", title: "班別名冊", location: ["場館名稱", "場館名稱"] },
      { time: "10:00", title: "人員安排", location: ["場館名稱", "場館名稱"] },
    ],
    "2025-10-07": [
      { time: "5:00", title: "變更紀錄", location: ["場館名稱", "場館名稱"] },
      { time: "7:00", title: "班別到場", location: ["場館名稱", "場館名稱"] },
    ],
  };

  return (
    <div className="w-full">
      {view === "月" && <MonthView year={year} month={month} events={events} />}
      {view === "週" && <WeekView year={year} month={month} events={events} />}
    </div>
  );
}
