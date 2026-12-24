import type { cardSchema } from "@/schemas/cardSchema";
import { z } from "zod";

export interface User {
  id: number;
  name: string;
  color: string;
}

export interface Column {
  id: number;
  title: string;
  order: number;
  limit: number | null;
}
export interface ChecklistItem {
  id: number;
  text: string;
  done: boolean;
}

export const LABELS = ["bug", "feature", "urgent", "design"] as const;
export type Label = (typeof LABELS)[number];

export interface Card {
  id: number;
  title: string;
  description: string;
  columnId: Column["id"];
  order: number;
  assigneeId: User["id"] | null;
  dueDate?: string | null;
  labels?: Label[];
  createdAt: string;
  checklist: ChecklistItem[];
}

export type NewCard = Omit<Card, "id" | "createdAt">;

export type CardForm = z.output<typeof cardSchema>;
