import { useEditMode } from "@/context/EditModeContext";
import { cn } from "@/lib/utils";
import type { JSX } from "react";

interface EditableTextProps {
  textKey: string;
  defaultValue: string;
  className?: string;
  tag?: keyof JSX.IntrinsicElements;
}

export default function EditableText({
  textKey,
  defaultValue,
  className,
  tag: Tag = "span",
}: EditableTextProps) {
  const { isEditing, editedTexts, updateText } = useEditMode();
  const value = editedTexts[textKey] ?? defaultValue;

  if (!isEditing) {
    return <Tag className={className}>{value}</Tag>;
  }

  return (
    <Tag
      className={cn(
        className,
        "ring-1 ring-primary/40 rounded-sm px-0.5 cursor-text outline-none focus:ring-2 focus:ring-primary/70 transition-shadow",
      )}
      contentEditable
      suppressContentEditableWarning
      onBlur={(e) => {
        const el = e.currentTarget as HTMLElement;
        updateText(textKey, el.innerText);
      }}
    >
      {value}
    </Tag>
  );
}
