import { MAX_CARD_LABELS } from "./card";

export const ERROR_MESSAGES = {
  LOAD_BOARD: "Failed to load board",
  LOAD_CARD: "Failed to load card",
  LOAD_USERS: "Failed to load users",
  CREATE_CARD: "Failed to create card",
  UPDATE_CARD: "Failed to update card",
  DELETE_CARD: "Failed to delete card",
  MOVE_CARD: "Failed to move card",
  TOGGLE_SUBTASK: "Failed to update checklist item",
} as const;

export const ERROR_DETAILS = {
  NETWORK: "Network error",
  DELETE: "Delete failed",
  INTERNAL_SERVER: "Internal Server Error",
} as const;

export const CARD_ERROR_MESSAGES = {
  TITLE_REQUIRED: "Title is required",
  DESCRIPTION_MIN_LENGTH: "Description must be at least 5 characters",
  DUE_DATE_INVALID: "Due date must use the YYYY-MM-DD format",
  LABEL_INVALID: "Label is not supported",
  LABELS_MAX: `A card can have at most ${MAX_CARD_LABELS} labels`,
} as const;

export const API_ERROR_MESSAGES = {
  INTERNAL_SERVER: "API error: 500",
  NOT_FOUND: "API error: 404",
} as const;