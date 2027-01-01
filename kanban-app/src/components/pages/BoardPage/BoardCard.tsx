import { useState } from "react";
import type { MouseEvent, PointerEvent, TransitionEvent } from "react";
import clsx from "clsx";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Pencil, Trash2 } from "lucide-react";

import type { Card, User } from "@/types";

import Button from "@/components/shared/Button";
import CardModal from "@/components/shared/CardModal";
import LabelChip from "@/components/shared/LabelChip";

import useModal from "@/hooks/useModal";
import useBoardStore from "@/store/useBoardStore";

import { getChecklistProgress } from "@/utils/checklist";
import Avatar from "@/components/shared/Avatar";
import getDueStatus, {
  formatDate,
  formatDisplayDate,
} from "@/utils/dueDate";

interface BoardCardProps {
  card: Card;
  assignee?: User;
  isOverlay?: boolean;
}

const BoardCard = ({ card, assignee, isOverlay = false }: BoardCardProps) => {
  const { isOpen, open, close } = useModal();

  const removeCard = useBoardStore((state) => state.removeCard);

  const [isRemoving, setIsRemoving] = useState(false);

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: `card-${card.id}`,
    disabled: isOverlay,
  });

  const { total, done, percent } = getChecklistProgress(card.checklist);
  const today = formatDate(new Date());
  const dueStatus = getDueStatus(card.dueDate ?? null, today, false);
  const dueStatusLabel = {
    overdue: "Overdue",
    today: "Due today",
    upcoming: "Upcoming",
    none: "",
  }[dueStatus];

  const handleOpenEdit = (event: MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    open();
  };

  const handleDelete = (event: MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    setIsRemoving(true);
  };

  const handleButtonPointerDown = (event: PointerEvent<HTMLButtonElement>) => {
    event.stopPropagation();
  };

  const handleTransitionEnd = (event: TransitionEvent<HTMLElement>) => {
    if (
      isRemoving &&
      event.target === event.currentTarget &&
      event.propertyName === "opacity"
    ) {
      void removeCard(card.id);
    }
  };

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : undefined,
    cursor: isDragging ? "grabbing" : "grab",
  };

  return (
    <>
      <article
        ref={isOverlay ? undefined : setNodeRef}
        {...(!isOverlay ? attributes : {})}
        style={isOverlay ? undefined : style}
        onTransitionEnd={isOverlay ? undefined : handleTransitionEnd}
        className={clsx("card", {
          "card--removing": isRemoving,
        })}
      >
        <div className="card__header" {...(!isOverlay ? listeners : {})}>
          <h3 className="card__title">{card.title}</h3>

          {!isOverlay && (
            <div className="card__actions">
              <Button
                type="button"
                variant="secondary"
                small
                className="card__edit"
                onPointerDown={handleButtonPointerDown}
                onClick={handleOpenEdit}
              >
                <Pencil size={14} />
              </Button>

              <Button
                type="button"
                variant="secondary"
                small
                className="card__delete"
                onPointerDown={handleButtonPointerDown}
                onClick={handleDelete}
              >
                <Trash2 size={14} />
              </Button>
            </div>
          )}
        </div>

        <div className="card__content" {...(!isOverlay ? listeners : {})}>
          <p className="card__description">{card.description}</p>

          {(card.labels?.length ?? 0) > 0 && (
            <div className="card__labels">
              {card.labels?.map((label) => (
                <LabelChip key={label} label={label} />
              ))}
            </div>
          )}

          {card.dueDate && (
            <time
              className={clsx("card__due-date", {
                "card__due-date--overdue": dueStatus === "overdue",
                "card__due-date--today": dueStatus === "today",
              })}
              dateTime={card.dueDate}
            >
              Due {formatDisplayDate(card.dueDate)}
              <span className="card__due-status">{dueStatusLabel}</span>
            </time>
          )}

          {total > 0 && (
            <div className="card__progress-row">
              <div className="card__progress-bar">
                <div
                  className="card__progress-fill"
                  style={{ width: `${percent}%` }}
                />
              </div>

              <span className="card__progress-text">
                {done}/{total}
              </span>
            </div>
          )}

          <footer className="card__footer">
            <span>#{card.order}</span>

            {assignee && <Avatar user={assignee} className="card__avatar" />}
          </footer>
        </div>
      </article>

      {!isOverlay && (
        <CardModal id={card.id} open={isOpen} onClose={close} isEdit />
      )}
    </>
  );
};

export default BoardCard;
