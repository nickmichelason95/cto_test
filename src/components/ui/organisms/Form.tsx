"use client";

import React from "react";
import { cn } from "@/src/lib/utils";

type FormValidator<T> = (values: T) => Partial<Record<keyof T, string>>;

interface FormProps<T extends Record<string, string>> {
  onSubmit: (values: T) => void | Promise<void>;
  validate?: FormValidator<T>;
  initialValues?: Partial<T>;
  children: (props: {
    values: T;
    errors: Partial<Record<keyof T, string>>;
    touched: Partial<Record<keyof T, boolean>>;
    handleChange: (name: keyof T, value: string) => void;
    handleBlur: (name: keyof T) => void;
    handleSubmit: (e: React.FormEvent) => void;
    isSubmitting: boolean;
    isDirty: boolean;
  }) => React.ReactNode;
  className?: string;
}

function Form<T extends Record<string, string>>({
  onSubmit,
  validate,
  initialValues = {} as Partial<T>,
  children,
  className,
}: FormProps<T>) {
  const [values, setValues] = React.useState<T>(initialValues as T);
  const [errors, setErrors] = React.useState<Partial<Record<keyof T, string>>>({});
  const [touched, setTouched] = React.useState<Partial<Record<keyof T, boolean>>>({});
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const isDirty = React.useMemo(
    () => Object.keys(touched).length > 0,
    [touched]
  );

  const handleChange = React.useCallback((name: keyof T, value: string) => {
    setValues((prev) => ({ ...prev, [name]: value }));
    // Clear error on change
    setErrors((prev) => {
      const next = { ...prev };
      delete next[name];
      return next;
    });
  }, []);

  const handleBlur = React.useCallback(
    (name: keyof T) => {
      setTouched((prev) => ({ ...prev, [name]: true }));
      if (validate) {
        const validationErrors = validate(values);
        if (validationErrors[name]) {
          setErrors((prev) => ({ ...prev, [name]: validationErrors[name] }));
        }
      }
    },
    [validate, values]
  );

  const handleSubmit = React.useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();

      // Mark all fields as touched
      const allTouched = Object.keys(values).reduce(
        (acc, key) => ({ ...acc, [key]: true }),
        {} as Partial<Record<keyof T, boolean>>
      );
      setTouched(allTouched);

      // Validate all fields
      if (validate) {
        const validationErrors = validate(values);
        setErrors(validationErrors);
        if (Object.keys(validationErrors).length > 0) return;
      }

      setIsSubmitting(true);
      try {
        await onSubmit(values);
      } finally {
        setIsSubmitting(false);
      }
    },
    [values, validate, onSubmit]
  );

  return (
    <form onSubmit={handleSubmit} className={cn("space-y-4", className)} noValidate>
      {children({
        values,
        errors,
        touched,
        handleChange,
        handleBlur,
        handleSubmit,
        isSubmitting,
        isDirty,
      })}
    </form>
  );
}

export { Form };
export type { FormProps, FormValidator };
