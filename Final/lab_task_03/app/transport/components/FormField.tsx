
import React from "react";

interface FormFieldProps {
  label: string;
  error?: string;
  valid?: boolean;
  children: React.ReactNode;
}

export default function FormField({
  label,
  error,
  valid,
  children,
}: FormFieldProps) {
  return (
    <div className="mb-4">
      <label className="mb-2 block text-sm font-semibold text-gray-700">
        {label}
      </label>

      {children}

      {error && (
        <p className="mt-1 text-sm text-red-600">
          {error}
        </p>
      )}

      {!error && valid && (
        <p className="mt-1 text-sm text-green-600">
          Looks good!
        </p>
      )}
    </div>
  );
}
