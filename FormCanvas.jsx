import RenderField from "./RenderField";
import SortableField from "./SortableField";

function FormCanvas({
  fields,
  onDropField,
  selectedFieldId,
  onSelectField,
  deleteField,
}) {
  function handleDrop(e) {
    e.preventDefault();
    const data = e.dataTransfer.getData("text/plain");
    if (!data) return;
    onDropField(JSON.parse(data));
  }

  function handleDragOver(e) {
    e.preventDefault();
  }

  return (
    <div
      className="rounded-2xl border p-6"
      style={{
        background: "#FFFFFF",
        borderColor: "#E2E8F0",
        boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
        minHeight: "560px",
      }}
    >
      {/* Panel header */}
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-base font-semibold" style={{ color: "#0F172A" }}>
            Builder Canvas
          </h2>
          <p className="text-xs mt-0.5" style={{ color: "#94A3B8" }}>
            {fields.length === 0
              ? "Drop components here to build your form"
              : `${fields.length} field${fields.length !== 1 ? "s" : ""} — drag ⠿ to reorder`}
          </p>
        </div>
      </div>

      {/* Native HTML5 drop zone (for palette → canvas) */}
      <div
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        className="rounded-xl border-2 border-dashed transition-colors"
        style={{
          borderColor: "#CBD5E1",
          minHeight: "440px",
          padding: fields.length === 0 ? "0" : "20px 20px 20px 36px",
        }}
      >
        {fields.length === 0 ? (
          <div
            className="h-full flex flex-col justify-center items-center"
            style={{ minHeight: "440px" }}
          >
            <div className="text-6xl mb-4">🧩</div>
            <h3 className="text-lg font-semibold mb-1" style={{ color: "#475569" }}>
              Start Building
            </h3>
            <p className="text-sm text-center" style={{ color: "#94A3B8" }}>
              Drag components from the left panel
              <br />
              to create your form
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {fields.map((field) => (
              <SortableField key={field.id} field={field}>
                <div
                  onClick={() => onSelectField(field.id)}
                  className="rounded-xl border-2 p-4 cursor-pointer transition-all"
                  style={{
                    borderColor:
                      selectedFieldId === field.id ? "#2563EB" : "#E2E8F0",
                    background:
                      selectedFieldId === field.id ? "#EFF6FF" : "#FAFAFA",
                    boxShadow:
                      selectedFieldId === field.id
                        ? "0 0 0 3px rgba(37,99,235,0.1)"
                        : "none",
                  }}
                >
                  {/* Label row */}
                  <div className="flex items-center justify-between mb-3">
                    <label
                      className="text-sm font-semibold cursor-pointer"
                      style={{ color: "#334155" }}
                    >
                      {field.label}
                      {field.required && (
                        <span className="ml-1" style={{ color: "#EF4444" }}>
                          *
                        </span>
                      )}
                    </label>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteField(field.id);
                      }}
                      className="text-xs font-medium px-3 py-1 rounded-lg border transition-all"
                      style={{
                        color: "#EF4444",
                        borderColor: "#FECACA",
                        background: "#FFF5F5",
                      }}
                      onMouseEnter={(e) =>
                        (e.currentTarget.style.background = "#FEE2E2")
                      }
                      onMouseLeave={(e) =>
                        (e.currentTarget.style.background = "#FFF5F5")
                      }
                    >
                      Delete
                    </button>
                  </div>

                  <RenderField field={field} />
                </div>
              </SortableField>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default FormCanvas;