import React, { useState } from "react";
import "./Calendar.css";

type CalendarProps = {
  date?: string; // DD/MM/YYYY
};

const DAYS_OF_WEEK = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const DEFAULT_DATE = "01/01/2026";

function parseDate(value: string): Date | null {
  const [dd, mm, yyyy] = value.split("/").map(Number);
  if (!dd || !mm || !yyyy) return null;

  const parsed = new Date(yyyy, mm - 1, dd);

  if (
    parsed.getFullYear() !== yyyy ||
    parsed.getMonth() !== mm - 1 ||
    parsed.getDate() !== dd
  ) {
    return null;
  }

  return parsed;
}

export const Calendar: React.FC<CalendarProps> = ({
  date = DEFAULT_DATE,
}) => {
  const [inputValue, setInputValue] = useState(date);

  const parsedDate = parseDate(inputValue) ?? parseDate(DEFAULT_DATE)!;

  const year = parsedDate.getFullYear();
  const month = parsedDate.getMonth();
  const selectedDay = parsedDate.getDate();

  const firstDayOfMonth = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const cells: (number | null)[] = [];

  for (let i = 0; i < firstDayOfMonth; i++) {
    cells.push(null);
  }

  for (let day = 1; day <= daysInMonth; day++) {
    cells.push(day);
  }

  return (
    <div className="calendar">
      <input
        type="text"
        className="calendar-input"
        value={inputValue}
        placeholder="DD/MM/YYYY"
        onChange={(e) => setInputValue(e.target.value)}
      />

      <div className="calendar-header">
        {parsedDate.toLocaleString("default", { month: "long" })} {year}
      </div>

      <div className="calendar-grid">
        {DAYS_OF_WEEK.map((day) => (
          <div key={day} className="calendar-day-header">
            {day}
          </div>
        ))}

        {cells.map((day, index) => (
          <div
            key={index}
            className={`calendar-cell ${
              day === selectedDay ? "selected" : ""
            }`}
          >
            {day ?? ""}
          </div>
        ))}
      </div>
    </div>
  );
};
