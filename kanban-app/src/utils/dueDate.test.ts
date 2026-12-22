import { describe, expect, it } from "vitest";

import { getDueStatus } from "./dueDate";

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
