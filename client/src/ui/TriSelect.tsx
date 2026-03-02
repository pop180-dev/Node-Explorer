import React from "react";

export default function TriSelect({ label, value, onChange, options }) {
  return (
    <div className="field">
      <div className="field-label">{label}</div>
      <div className="tri">
        {options.map((opt) => (
          <button
            type="button"
            key={opt.value}
            className={`tri-btn ${value === opt.value ? "tri-active" : ""}`}
            onClick={() => onChange(opt.value)}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  );
}