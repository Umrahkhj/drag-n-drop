function SavedForms({ forms, loadForm }) {
  return (
    <div
      className="rounded-2xl border p-5"
      style={{ background: "#FFFFFF", borderColor: "#E2E8F0", boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}
    >
      <h2 className="text-base font-semibold mb-1" style={{ color: "#0F172A" }}>
        Recent Forms
      </h2>
      <p className="text-xs mb-4" style={{ color: "#94A3B8" }}>
        {forms.length} saved form{forms.length !== 1 ? "s" : ""}
      </p>

      {forms.length === 0 ? (
        <div className="text-center py-6">
          <div className="text-3xl mb-2">📋</div>
          <p className="text-xs" style={{ color: "#94A3B8" }}>
            No forms yet. Save one to see it here.
          </p>
        </div>
      ) : (
        <div className="space-y-2">
          {forms.map((form) => (
            <div
              key={form.id}
              className="flex items-center justify-between p-3 rounded-xl border transition-all"
              style={{ borderColor: "#E2E8F0", background: "#FAFAFA" }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "#BFDBFE";
                e.currentTarget.style.background = "#EFF6FF";
                e.currentTarget.style.boxShadow = "0 2px 8px rgba(37,99,235,0.08)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "#E2E8F0";
                e.currentTarget.style.background = "#FAFAFA";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              <div className="min-w-0 flex-1 pr-2">
                <p className="text-sm font-medium truncate" style={{ color: "#334155" }}>
                  {form.title}
                </p>
                <p className="text-xs mt-0.5" style={{ color: "#94A3B8" }}>
                  {form.fields.length} field{form.fields.length !== 1 ? "s" : ""}
                </p>
              </div>

              <button
                onClick={() => loadForm(form)}
                className="flex-shrink-0 text-xs font-semibold px-3 py-1.5 rounded-lg border transition-all"
                style={{ color: "#2563EB", borderColor: "#BFDBFE", background: "#EFF6FF" }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "#2563EB";
                  e.currentTarget.style.color = "#FFFFFF";
                  e.currentTarget.style.borderColor = "#2563EB";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "#EFF6FF";
                  e.currentTarget.style.color = "#2563EB";
                  e.currentTarget.style.borderColor = "#BFDBFE";
                }}
              >
                Load
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default SavedForms;
