export type DueStatus = "none" | "upcoming" | "today" | "overdue";

const MONTH_INDEX_OFFSET = 1;

export const formatDate = (date: Date): string =>
  [
    String(date.getFullYear()),
    String(date.getMonth() + MONTH_INDEX_OFFSET).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0"),
  ].join("-");

export const formatDisplayDate = (date: string): string => {
  const [year, month, day] = date.split("-");

  return `${day}.${month}.${year}`;
};

export const toDateValue = (date: string): number | null => {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date);

  if (!match) {
    return null;
  }

  const [, year, month, day] = match;
  const value = Date.UTC(
    Number(year),
    Number(month) - MONTH_INDEX_OFFSET,
    Number(day),
  );
  const parsed = new Date(value);

  if (
    parsed.getUTCFullYear() !== Number(year) ||
    parsed.getUTCMonth() !== Number(month) - 1 ||
    parsed.getUTCDate() !== Number(day)
  ) {
    return null;
  }

  return value;
};

const getDueStatus = (
  dueDate: string | null,
  today: string,
  isDone: boolean,
): DueStatus => {
  if (!dueDate || isDone) {
    return "none";
  }

  const dueValue = toDateValue(dueDate);
  const todayValue = toDateValue(today);

  if (dueValue === null || todayValue === null) {
    return "none";
  }

  if (dueValue < todayValue) {
    return "overdue";
  }

  if (dueValue === todayValue) {
    return "today";
  }

  return "upcoming";
};
export default getDueStatus;