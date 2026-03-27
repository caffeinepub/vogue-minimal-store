import { createContext, useContext, useEffect, useRef, useState } from "react";

const STORAGE_KEY = "aura-editor-state";

const DEFAULT_SECTION_ORDER = [
  "hero",
  "collections",
  "arrivals",
  "offers",
  "contact",
];

interface EditorState {
  sectionOrder: string[];
  editedTexts: Record<string, string>;
}

interface EditModeContextValue {
  isEditing: boolean;
  sectionOrder: string[];
  editedTexts: Record<string, string>;
  toggleEditing: () => void;
  reorderSections: (from: number, to: number) => void;
  updateText: (key: string, value: string) => void;
  saveChanges: () => void;
  cancelChanges: () => void;
}

const EditModeContext = createContext<EditModeContextValue | null>(null);

export function useEditMode() {
  const ctx = useContext(EditModeContext);
  if (!ctx) throw new Error("useEditMode must be used within EditModeProvider");
  return ctx;
}

function loadFromStorage(): EditorState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore
  }
  return { sectionOrder: DEFAULT_SECTION_ORDER, editedTexts: {} };
}

function saveToStorage(state: EditorState) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore
  }
}

export function EditModeProvider({ children }: { children: React.ReactNode }) {
  const [isEditing, setIsEditing] = useState(false);
  const [state, setState] = useState<EditorState>(loadFromStorage);
  const snapshot = useRef<EditorState>(state);

  // Keep storage in sync with saved state
  useEffect(() => {
    if (!isEditing) saveToStorage(state);
  }, [state, isEditing]);

  function toggleEditing() {
    if (!isEditing) {
      snapshot.current = state;
    }
    setIsEditing((v) => !v);
  }

  function reorderSections(from: number, to: number) {
    setState((prev) => {
      const order = [...prev.sectionOrder];
      const [moved] = order.splice(from, 1);
      order.splice(to, 0, moved);
      return { ...prev, sectionOrder: order };
    });
  }

  function updateText(key: string, value: string) {
    setState((prev) => ({
      ...prev,
      editedTexts: { ...prev.editedTexts, [key]: value },
    }));
  }

  function saveChanges() {
    saveToStorage(state);
    setIsEditing(false);
  }

  function cancelChanges() {
    setState(snapshot.current);
    setIsEditing(false);
  }

  return (
    <EditModeContext.Provider
      value={{
        isEditing,
        sectionOrder: state.sectionOrder,
        editedTexts: state.editedTexts,
        toggleEditing,
        reorderSections,
        updateText,
        saveChanges,
        cancelChanges,
      }}
    >
      {children}
    </EditModeContext.Provider>
  );
}
