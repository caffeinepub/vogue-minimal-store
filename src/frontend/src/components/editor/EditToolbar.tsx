import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useEditMode } from "@/context/EditModeContext";
import { Check, Pencil, X } from "lucide-react";

export default function EditToolbar() {
  const { isEditing, toggleEditing, saveChanges, cancelChanges } =
    useEditMode();

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-50 bg-background border-t border-border shadow-lg py-3 px-6 flex items-center justify-center gap-4"
      data-ocid="editor.panel"
    >
      {isEditing ? (
        <>
          <Badge
            variant="outline"
            className="font-sans text-xs tracking-[0.15em] uppercase"
          >
            Editing
          </Badge>
          <p className="hidden sm:block font-sans text-xs text-muted-foreground">
            Drag sections to reorder · Click text to edit
          </p>
          <div className="flex items-center gap-2 ml-auto sm:ml-0">
            <Button
              variant="ghost"
              size="sm"
              onClick={cancelChanges}
              className="font-sans text-xs tracking-[0.1em] uppercase"
              data-ocid="editor.cancel_button"
            >
              <X size={14} className="mr-1.5" />
              Cancel
            </Button>
            <Button
              size="sm"
              onClick={saveChanges}
              className="font-sans text-xs tracking-[0.1em] uppercase"
              data-ocid="editor.save_button"
            >
              <Check size={14} className="mr-1.5" />
              Save Changes
            </Button>
          </div>
        </>
      ) : (
        <Button
          variant="outline"
          size="sm"
          onClick={toggleEditing}
          className="font-sans text-xs tracking-[0.1em] uppercase"
          data-ocid="editor.open_modal_button"
        >
          <Pencil size={13} className="mr-1.5" />
          Edit Page
        </Button>
      )}
    </div>
  );
}
