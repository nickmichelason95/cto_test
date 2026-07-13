"use client";

import React from "react";
import { cn } from "@/src/lib/utils";
import { Label } from "../atoms/Label";

const countryCodes = [
  { code: "+1", label: "US +1" },
  { code: "+44", label: "UK +44" },
  { code: "+91", label: "IN +91" },
  { code: "+61", label: "AU +61" },
  { code: "+86", label: "CN +86" },
  { code: "+49", label: "DE +49" },
  { code: "+33", label: "FR +33" },
  { code: "+81", label: "JP +81" },
  { code: "+7", label: "RU +7" },
  { code: "+55", label: "BR +55" },
];

interface PhoneInputProps {
  name: string;
  value?: string;
  onChange?: (phone: string) => void;
  error?: string;
  label?: string;
  required?: boolean;
  disabled?: boolean;
  placeholder?: string;
  className?: string;
}

function PhoneInput({
  name,
  value = "",
  onChange,
  error,
  label,
  required,
  disabled,
  placeholder = "Phone number",
  className,
}: PhoneInputProps) {
  const [countryCode, setCountryCode] = React.useState("+1");
  const [phoneNumber, setPhoneNumber] = React.useState("");

  React.useEffect(() => {
    if (value) {
      const match = value.match(/^(\+\d+)?(.+)?$/);
      if (match) {
        if (match[1]) setCountryCode(match[1]);
        if (match[2]) setPhoneNumber(match[2]);
      }
    }
  }, [value]);

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const digits = e.target.value.replace(/\D/g, "");
    setPhoneNumber(digits);
    onChange?.(`${countryCode}${digits}`);
  };

  const handleCodeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newCode = e.target.value;
    setCountryCode(newCode);
    onChange?.(`${newCode}${phoneNumber}`);
  };

  return (
    <div className={cn("space-y-1", className)}>
      {label && (
        <Label htmlFor={`${name}-phone`} required={required}>
          {label}
        </Label>
      )}
      <div className="flex gap-2">
        <select
          value={countryCode}
          onChange={handleCodeChange}
          disabled={disabled}
          aria-label="Country code"
          className={cn(
            "rounded-lg border border-gray-300 bg-white px-2 py-2 text-sm",
            "focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500",
            "disabled:cursor-not-allowed disabled:bg-gray-50",
            error && "border-red-500"
          )}
        >
          {countryCodes.map((cc) => (
            <option key={cc.code} value={cc.code}>
              {cc.label}
            </option>
          ))}
        </select>
        <input
          id={`${name}-phone`}
          name={name}
          type="tel"
          value={phoneNumber}
          onChange={handlePhoneChange}
          disabled={disabled}
          placeholder={placeholder}
          aria-invalid={error ? "true" : undefined}
          aria-describedby={error ? `${name}-error` : undefined}
          className={cn(
            "flex-1 rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm",
            "placeholder:text-gray-400",
            "focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500",
            "disabled:cursor-not-allowed disabled:bg-gray-50",
            error && "border-red-500"
          )}
        />
      </div>
      {error && (
        <p id={`${name}-error`} className="text-sm text-red-600" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export { PhoneInput };
export type { PhoneInputProps };
