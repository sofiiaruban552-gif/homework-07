import type { Label } from "@/types";

interface LabelChipProps {
  label: Label;
}

const LabelChip = ({ label }: LabelChipProps) => (
  <span className={`label-chip label-chip--${label}`}>{label}</span>
);

export default LabelChip;
