import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

function SortableField({ field, children }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: field.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.4 : 1,
    position: "relative",
    zIndex: isDragging ? 10 : "auto",
  };

  return (
    <div ref={setNodeRef} style={style}>
      {/* Drag handle — only this triggers the sort drag */}
      <div
        {...attributes}
        {...listeners}
        title="Drag to reorder"
        style={{
          position: "absolute",
          top: "50%",
          left: "-22px",
          transform: "translateY(-50%)",
          cursor: isDragging ? "grabbing" : "grab",
          color: "#CBD5E1",
          fontSize: "18px",
          userSelect: "none",
          lineHeight: 1,
          padding: "4px 2px",
        }}
      >
        ⠿
      </div>
      {children}
    </div>
  );
}

export default SortableField;
