import { CARD_ERROR_MESSAGES } from "@/constants/error-messages";
import { MAX_CARD_LABELS } from "@/constants/card";
import { LABELS } from "@/types";
import { toDateValue } from "@/utils/dueDate";
import { z } from "zod";

export const cardSchema = z.object({
  title: z.string().trim().min(1, CARD_ERROR_MESSAGES.TITLE_REQUIRED),

  description: z
    .string()
    .trim()
    .min(5, CARD_ERROR_MESSAGES.DESCRIPTION_MIN_LENGTH),

  assignee: z.string(),

  dueDate: z
    .string()
    .refine(
      (value) => value === "" || toDateValue(value) !== null,
      CARD_ERROR_MESSAGES.DUE_DATE_INVALID,
    )
    .nullable()
    .optional(),

  labels: z
    .array(
      z.enum(LABELS, {
        error: CARD_ERROR_MESSAGES.LABEL_INVALID,
      }),
    )
    .max(MAX_CARD_LABELS, CARD_ERROR_MESSAGES.LABELS_MAX)
    .optional(),
});
