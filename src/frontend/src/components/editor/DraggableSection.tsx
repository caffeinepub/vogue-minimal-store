import { useEditMode } from "@/context/EditModeContext";
import { GripVertical } from "lucide-react";
import { type ReactNode, useRef, useState } from "react";

const SECTION_NAMES: Record<string, string> = {
  hero: "Hero",
  collections: "Collections",
  arrivals: "New Arrivals",
  offers: "Special Offers",
  contact: "Contact",
};

interface DraggableSectionProps {
  id: string;
  index: number;
  children: ReactNode;
}

export default function DraggableSection({
  id,
  index,
  children,
}: DraggableSectionProps) {
  const { isEditing, reorderSections } = useEditMode();
  const [isDragging, setIsDragging] = useState(false);
  const [isDragOver, setIsDragOver] = useState(false);
  const dragIndexRef = useRef<number | null>(null);

  if (!isEditing) return <>{children}</>;

  return (
    <div
      className={`relative transition-opacity duration-200 ${
        isDragging ? "opacity-50" : "opacity-100"
      } ${
        isDragOver
          ? "outline-2 outline-dashed outline-primary/50 outline-offset-[-2px]"
          : ""
      }`}
      onDragOver={(e) => {
        e.preventDefault();
        setIsDragOver(true);
      }}
      onDragLeave={() => setIsDragOver(false)}
      onDrop={(e) => {
        e.preventDefault();
        setIsDragOver(false);
        const from = dragIndexRef.current;
        if (from !== null && from !== index) {
          reorderSections(from, index);
        }
        dragIndexRef.current = null;
      }}
    >
      {/* Drag handle bar */}
      <div
        className="sticky top-16 z-40 flex items-center gap-3 px-4 py-1.5 bg-foreground/90 text-primary-foreground select-none cursor-grab active:cursor-grabbing"
        draggable
        onDragStart={(e) => {
          dragIndexRef.current = index;
          setIsDragging(true);
          e.dataTransfer.effectAllowed = "move";
        }}
        onDragEnd={() => {
          setIsDragging(false);
          dragIndexRef.current = null;
        }}
        data-ocid="editor.drag_handle"
      >
        <GripVertical size={14} className="opacity-60 flex-shrink-0" />
        <span className="font-sans text-xs font-medium tracking-[0.1em] uppercase">
          {SECTION_NAMES[id] ?? id}
        </span>
        <span className="font-sans text-xs opacity-40 ml-auto hidden sm:block">
          Drag to reorder
        </span>
      </div>
      {children}
    </div>
  );
}
