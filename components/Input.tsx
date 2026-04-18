import React from "react";

function Input({
  placeholder,
  label,
}: {
  placeholder?: string;
  label?: string;
}) {
  return (
    <div className="space-y-3">
      {label && (
        <label htmlFor=" " className="block">
          {label}
        </label>
      )}
      <input
        type="text"
        className="bg-primary px-4 py-2 w-full rounded-md"
        placeholder={placeholder}
      />
    </div>
  );
}

export default Input;
