import React from "react";

export default function Toggle({ value, onChange, onLabel="ON", offLabel="OFF" }) {
  return (
    <button
      type="button"
      className={`toggle ${value ? "toggle-on" : "toggle-off"}`}
      onClick={() => onChange(!value)}
    >
      {value ? onLabel : offLabel}
    </button>
  );
}