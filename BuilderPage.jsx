import { useState, useEffect } from "react";
import axios from "axios";
import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
  arrayMove,
} from "@dnd-kit/sortable";
import FieldPalette from "../components/FieldPalette";
import FormCanvas from "../components/FormCanvas";
import FieldSettings from "../components/FieldSettings";
import SavedForms from "../components/SavedForms";
import PreviewForm from "../components/PreviewForm";

function BuilderPage() {
  const [fields, setFields] = useState([]);
  const [selectedFieldId, setSelectedFieldId] = useState(null);
  const [formTitle, setFormTitle] = useState("");
  const [savedForms, setSavedForms] = useState([]);
  const [previewMode, setPreviewMode] = useState(false);

  // Require 8px movement before a dnd-kit drag starts — short clicks still fire onClick
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 8 },
    })
  );

  function handleDragEnd(event) {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    setFields((items) => {
      const oldIndex = items.findIndex((item) => item.id === active.id);
      const newIndex = items.findIndex((item) => item.id === over.id);
      return arrayMove(items, oldIndex, newIndex);
    });
  }

  async function fetchForms() {
    try {
      const response = await axios.get("http://localhost:5001/api/forms");
      setSavedForms(response.data);
    } catch (error) {
      console.error("Failed to fetch forms", error);
    }
  }

  useEffect(() => {
    fetchForms();
  }, []);

  function handleDrop(fieldData) {
    const newField = {
      id: crypto.randomUUID(),
      type: fieldData.type,
      label: fieldData.label,
      placeholder: "",
      required: false,
      options: ["dropdown", "radio", "checkbox"].includes(fieldData.type)
        ? ["Option 1", "Option 2"]
        : [],
    };
    setFields((prev) => [...prev, newField]);
  }

  function updateField(fieldId, updatedValues) {
    setFields((prev) =>
      prev.map((field) =>
        field.id === fieldId ? { ...field, ...updatedValues } : field
      )
    );
  }

  function deleteField(fieldId) {
    setFields((prev) => prev.filter((field) => field.id !== fieldId));
    if (selectedFieldId === fieldId) setSelectedFieldId(null);
  }

  function clearForm() {
    if (!window.confirm("Clear entire form? This cannot be undone.")) return;
    setFields([]);
    setFormTitle("");
    setSelectedFieldId(null);
  }

  function loadForm(form) {
    setFormTitle(form.title);
    setFields(form.fields);
    setSelectedFieldId(null);
    setPreviewMode(false);
  }

  async function saveForm() {
    if (!formTitle.trim()) {
      alert("Please enter a form title");
      return;
    }
    if (fields.length === 0) {
      alert("Please add at least one field");
      return;
    }
    try {
      const response = await axios.post("http://localhost:5001/api/forms", {
        title: formTitle,
        fields,
      });
      console.log(response.data);
      alert("Form saved successfully!");
      fetchForms();
    } catch (error) {
      console.error(error);
      alert("Failed to save form");
    }
  }

  const selectedField = fields.find((field) => field.id === selectedFieldId);

  return (
    <div className="min-h-screen px-8 py-6" style={{ background: "#F8FAFC" }}>

      {/* ── Header ── */}
      <div className="mb-8">
        <div className="flex items-center gap-4">
          <div
            className="w-14 h-14 rounded-2xl flex items-center justify-center text-white text-2xl shadow-lg flex-shrink-0"
            style={{ background: "linear-gradient(135deg, #2563EB, #4F46E5)" }}
          >
            📝
          </div>
          <div>
            <h1 className="text-3xl font-bold tracking-tight" style={{ color: "#0F172A" }}>
              Dynamic Form Builder
            </h1>
            <p className="mt-1 text-sm" style={{ color: "#64748B" }}>
              Build beautiful forms with drag-and-drop simplicity.
            </p>
          </div>
        </div>
      </div>

      {/* ── Title + Action Bar ── */}
      <div
        className="flex items-center gap-3 p-5 mb-6 rounded-2xl border"
        style={{ background: "#FFFFFF", borderColor: "#E2E8F0", boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}
      >
        <input
          type="text"
          placeholder="Untitled Form"
          value={formTitle}
          onChange={(e) => setFormTitle(e.target.value)}
          disabled={previewMode}
          style={{ borderColor: "#CBD5E1", color: "#0F172A" }}
          className="flex-1 h-12 px-4 border rounded-xl text-base outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        />

        {/* Preview / Back */}
        <button
          onClick={() => setPreviewMode(!previewMode)}
          className="h-12 px-6 rounded-xl font-semibold text-white shadow-sm transition-all"
          style={{ background: previewMode ? "#64748B" : "#10B981" }}
        >
          {previewMode ? "← Builder" : "Preview"}
        </button>

        {/* Clear — ghost danger */}
        {!previewMode && (
          <button
            onClick={clearForm}
            className="h-12 px-6 rounded-xl font-semibold border transition-all"
            style={{ color: "#EF4444", borderColor: "#FECACA", background: "#FFF5F5" }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "#FEE2E2")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "#FFF5F5")}
          >
            Clear
          </button>
        )}

        {/* Save — primary */}
        <button
          onClick={saveForm}
          className="h-12 px-6 rounded-xl font-semibold text-white shadow-sm transition-all"
          style={{ background: "#2563EB" }}
          onMouseEnter={(e) => (e.currentTarget.style.background = "#1D4ED8")}
          onMouseLeave={(e) => (e.currentTarget.style.background = "#2563EB")}
        >
          Save Form
        </button>
      </div>

      {/* ── Three-column layout ── */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-6">

        {/* Left sidebar */}
        {!previewMode && (
          <div className="md:col-span-1 space-y-5">
            <FieldPalette />
            <SavedForms forms={savedForms} loadForm={loadForm} />
          </div>
        )}

        {/* Canvas / Preview */}
        <div className={previewMode ? "md:col-span-4" : "md:col-span-3"}>
          {previewMode ? (
            <PreviewForm fields={fields} />
          ) : (
            <DndContext
              sensors={sensors}
              collisionDetection={closestCenter}
              onDragEnd={handleDragEnd}
            >
              <SortableContext
                items={fields.map((f) => f.id)}
                strategy={verticalListSortingStrategy}
              >
                <FormCanvas
                  fields={fields}
                  onDropField={handleDrop}
                  selectedFieldId={selectedFieldId}
                  onSelectField={setSelectedFieldId}
                  deleteField={deleteField}
                />
              </SortableContext>
            </DndContext>
          )}
        </div>

        {/* Right sidebar — Properties */}
        {!previewMode && (
          <div className="md:col-span-1">
            <FieldSettings field={selectedField} updateField={updateField} />
          </div>
        )}

      </div>
    </div>
  );
}

export default BuilderPage;