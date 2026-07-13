"use client";

import React from "react";
import { cn } from "@/src/lib/utils";
import { Label } from "../atoms/Label";
import { Input } from "../atoms/Input";

interface FormFieldProps {
  label?: string;
  name: string;
  error?: string;
  required?: boolean;
  children?: React.ReactNode;
  className?: string;
}

function FormField({
  label,
  name,
  error,
  required,
  children,
  className,
}: FormFieldProps) {
  return (
    <div className={cn("space-y-1", className)}>
      {label && (
        <Label htmlFor={name} required={required}>
          {label}
        </Label>
      )}
      {children ? (
        children
      ) : (
        <Input
          id={name}
          name={name}
          error={error}
          aria-describedby={error ? `${name}-error` : undefined}
        />
      )}
      {error && (
        <p id={`${name}-error`} className="text-sm text-red-600" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export { FormField };
export type { FormFieldProps };
