function FieldSettings({ field, updateField }) {
  const inputClass =
    "w-full h-11 px-3 border rounded-xl text-sm outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all";
  const inputStyle = { borderColor: "#CBD5E1", color: "#0F172A" };

  const hasOptions = field && ["dropdown", "radio", "checkbox"].includes(field.type);

  if (!field) {
    return (
      <div
        className="rounded-2xl border p-5 h-full flex flex-col"
        style={{ background: "#FFFFFF", borderColor: "#E2E8F0", boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}
      >
        <h2 className="text-base font-semibold mb-1" style={{ color: "#0F172A" }}>
          Properties
        </h2>
        <p className="text-xs mb-6" style={{ color: "#94A3B8" }}>
          Customize selected field
        </p>

        <div className="flex-1 flex flex-col items-center justify-center text-center">
          <div className="text-4xl mb-3">⚙️</div>
          <p className="text-sm font-medium" style={{ color: "#475569" }}>
            No field selected
          </p>
          <p className="text-xs mt-1" style={{ color: "#94A3B8" }}>
            Click any field on the canvas to edit its properties
          </p>
        </div>
      </div>
    );
  }

  function updateOption(index, value) {
    const updated = [...field.options];
    updated[index] = value;
    updateField(field.id, { options: updated });
  }

  function deleteOption(index) {
    const updated = field.options.filter((_, i) => i !== index);
    updateField(field.id, { options: updated });
  }

  function addOption() {
    updateField(field.id, {
      options: [...field.options, `Option ${field.options.length + 1}`],
    });
  }

  return (
    <div
      className="rounded-2xl border p-5"
      style={{ background: "#FFFFFF", borderColor: "#E2E8F0", boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}
    >
      <h2 className="text-base font-semibold mb-1" style={{ color: "#0F172A" }}>
        Properties
      </h2>
      <p className="text-xs mb-5" style={{ color: "#94A3B8" }}>
        Customize selected field
      </p>

      {/* Field type badge */}
      <div className="mb-5">
        <span
          className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold"
          style={{ background: "#EFF6FF", color: "#2563EB" }}
        >
          {field.type.charAt(0).toUpperCase() + field.type.slice(1)} Field
        </span>
      </div>

      <div className="space-y-4">

        {/* Label */}
        <div>
          <label className="block text-xs font-semibold mb-1.5 uppercase tracking-wide" style={{ color: "#64748B" }}>
            Label
          </label>
          <input
            type="text"
            value={field.label}
            onChange={(e) => updateField(field.id, { label: e.target.value })}
            className={inputClass}
            style={inputStyle}
          />
        </div>

        {/* Placeholder — only for non-choice fields */}
        {!hasOptions && (
          <div>
            <label className="block text-xs font-semibold mb-1.5 uppercase tracking-wide" style={{ color: "#64748B" }}>
              Placeholder
            </label>
            <input
              type="text"
              value={field.placeholder || ""}
              onChange={(e) => updateField(field.id, { placeholder: e.target.value })}
              className={inputClass}
              style={inputStyle}
            />
          </div>
        )}

        {/* ── Options editor (dropdown / radio / checkbox only) ── */}
        {hasOptions && (
          <div>
            <label className="block text-xs font-semibold mb-2 uppercase tracking-wide" style={{ color: "#64748B" }}>
              Options
            </label>

            <div className="space-y-2">
              {field.options.map((option, index) => (
                <div key={index} className="flex items-center gap-2">
                  {/* drag handle visual hint */}
                  <span className="text-xs select-none" style={{ color: "#CBD5E1" }}>⠿</span>

                  <input
                    type="text"
                    value={option}
                    onChange={(e) => updateOption(index, e.target.value)}
                    className="flex-1 h-9 px-3 border rounded-lg text-sm outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all"
                    style={{ borderColor: "#CBD5E1", color: "#0F172A" }}
                  />

                  <button
                    onClick={() => deleteOption(index)}
                    title="Remove option"
                    className="w-8 h-9 flex items-center justify-center rounded-lg border text-base font-bold transition-all flex-shrink-0"
                    style={{ color: "#EF4444", borderColor: "#FECACA", background: "#FFF5F5" }}
                    onMouseEnter={(e) => (e.currentTarget.style.background = "#FEE2E2")}
                    onMouseLeave={(e) => (e.currentTarget.style.background = "#FFF5F5")}
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>

            {/* Add option button */}
            <button
              onClick={addOption}
              className="w-full mt-3 py-2 rounded-xl text-sm font-semibold border transition-all"
              style={{ color: "#2563EB", borderColor: "#BFDBFE", background: "#EFF6FF" }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "#DBEAFE")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "#EFF6FF")}
            >
              + Add Option
            </button>
          </div>
        )}

        {/* Required toggle */}
        <div
          className="flex items-center justify-between p-3 rounded-xl border"
          style={{ borderColor: "#E2E8F0", background: "#F8FAFC" }}
        >
          <div>
            <p className="text-sm font-medium" style={{ color: "#334155" }}>Required</p>
            <p className="text-xs" style={{ color: "#94A3B8" }}>Mark this field as mandatory</p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={field.required}
              onChange={(e) => updateField(field.id, { required: e.target.checked })}
              className="sr-only peer"
            />
            <div
              className="w-10 h-6 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all"
              style={{ background: field.required ? "#2563EB" : "#CBD5E1" }}
            />
          </label>
        </div>

      </div>
    </div>
  );
}

export default FieldSettings;