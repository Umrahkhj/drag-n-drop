const FIELD_TYPES = [
  { type: "text",     label: "Short Text",      icon: "📝" },
  { type: "textarea", label: "Paragraph",        icon: "📄" },
  { type: "number",   label: "Number",           icon: "🔢" },
  { type: "email",    label: "Email",            icon: "📧" },
  { type: "date",     label: "Date",             icon: "📅" },
  { type: "dropdown", label: "Dropdown",         icon: "🔽" },
  { type: "radio",    label: "Multiple Choice",  icon: "🔘" },
  { type: "checkbox", label: "Checkboxes",       icon: "☑️" },
];

function FieldPalette() {
  function handleDragStart(e, field) {
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/plain", JSON.stringify(field));
  }

  return (
    <div
      className="rounded-2xl border p-5"
      style={{ background: "#FFFFFF", borderColor: "#E2E8F0", boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}
    >
      <h2 className="text-base font-semibold mb-1" style={{ color: "#0F172A" }}>
        Components
      </h2>
      <p className="text-xs mb-4" style={{ color: "#94A3B8" }}>
        Drag to add fields
      </p>

      <div className="space-y-2">
        {FIELD_TYPES.map((field) => (
          <div
            key={field.type}
            draggable
            onDragStart={(e) => handleDragStart(e, field)}
            className="flex items-center gap-3 w-full px-3 py-3 rounded-xl border cursor-grab transition-all select-none"
            style={{ borderColor: "#E2E8F0", background: "#FAFAFA" }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "#2563EB";
              e.currentTarget.style.background = "#EFF6FF";
              e.currentTarget.style.boxShadow = "0 2px 8px rgba(37,99,235,0.12)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "#E2E8F0";
              e.currentTarget.style.background = "#FAFAFA";
              e.currentTarget.style.boxShadow = "none";
            }}
          >
            <span className="text-base">{field.icon}</span>
            <span className="text-sm font-medium" style={{ color: "#334155" }}>
              {field.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default FieldPalette;