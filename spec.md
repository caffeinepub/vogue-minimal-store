# AURA Clothing Store - Drag and Drop Editor

## Current State
Clothing store with sections: HeroSection, FeaturedCollections, NewArrivals, SpecialOffers, ContactSection rendered in fixed order in App.tsx.

## Requested Changes (Diff)

### Add
- EditModeContext: global state for editMode, section order, editable content
- EditToolbar: floating bar with Edit/Save/Cancel buttons
- DraggableSection: wraps each section with drag handle when editing
- EditableText: contentEditable text when editing, normal otherwise
- Section reordering via HTML5 drag-and-drop

### Modify
- App.tsx: wrap in EditModeProvider, render sections dynamically from ordered array
- HeroSection, SpecialOffers, FeaturedCollections: use EditableText for key copy
- Header: add Edit toggle button

### Remove
- Nothing

## Implementation Plan
1. Create EditModeContext.tsx
2. Create DraggableSection.tsx with HTML5 DnD
3. Create EditToolbar.tsx floating bar
4. Create EditableText.tsx
5. Update App.tsx dynamic section rendering
6. Update components with EditableText
7. Update Header with Edit button
