import { describe, expect, it } from "vitest";

import getDueStatus from "./dueDate";
import { formatDate, formatDisplayDate } from "./dueDate";

describe("formatDate", () => {
  it("formats a local date as YYYY-MM-DD", () => {
    expect(formatDate(new Date("2026-01-05T12:00:00"))).toBe("2026-01-05");
  });
});

describe("formatDisplayDate", () => {
  it("formats a date as DD.MM.YYYY", () => {
    expect(formatDisplayDate("2026-01-05")).toBe("05.01.2026");
  });
});

describe("getDueStatus", () => {
  it.each([
    {
      name: "returns none when dueDate is null",
      dueDate: null,
      today: "2026-12-22",
      isDone: false,
      expected: "none",
    },
    {
      name: "returns today when dueDate is today",
      dueDate: "2026-12-22",
      today: "2026-12-22",
      isDone: false,
      expected: "today",
    },
    {
      name: "returns overdue when dueDate is yesterday",
      dueDate: "2026-12-21",
      today: "2026-12-22",
      isDone: false,
      expected: "overdue",
    },
    {
      name: "returns upcoming when dueDate is tomorrow",
      dueDate: "2026-12-23",
      today: "2026-12-22",
      isDone: false,
      expected: "upcoming",
    },
    {
      name: "returns none for an overdue card in Done",
      dueDate: "2026-12-21",
      today: "2026-12-22",
      isDone: true,
      expected: "none",
    },
  ])("$name", ({ dueDate, today, isDone, expected }) => {
    expect(getDueStatus(dueDate, today, isDone)).toBe(expected);
  });
});
