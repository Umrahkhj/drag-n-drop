function RenderField({ field }) {
  const inputBase = "w-full border rounded-lg p-2.5 bg-gray-50 text-sm";

  switch (field.type) {
    case "text":
    case "email":
    case "number":
    case "date":
      return (
        <input
          type={field.type}
          placeholder={field.placeholder || field.label}
          className={inputBase}
          disabled
        />
      );

    case "textarea":
      return (
        <textarea
          placeholder={field.placeholder || field.label}
          className={inputBase}
          rows={3}
          disabled
        />
      );

    case "dropdown":
      return (
        <select
          className={inputBase}
          defaultValue=""
          onClick={(e) => e.stopPropagation()}
        >
          <option value="" disabled>Select an option</option>
          {field.options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      );

    case "radio":
      return (
        <div className="space-y-2 pt-1">
          {field.options.map((option) => (
            <label key={option} className="flex items-center gap-2.5 text-sm cursor-default" style={{ color: "#334155" }}>
              <input type="radio" disabled className="accent-blue-600" />
              {option}
            </label>
          ))}
        </div>
      );

    case "checkbox":
      return (
        <div className="space-y-2 pt-1">
          {field.options.map((option) => (
            <label key={option} className="flex items-center gap-2.5 text-sm cursor-default" style={{ color: "#334155" }}>
              <input type="checkbox" disabled className="accent-blue-600 rounded" />
              {option}
            </label>
          ))}
        </div>
      );

    default:
      return null;
  }
}

export default RenderField;