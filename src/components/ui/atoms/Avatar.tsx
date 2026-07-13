"use client";

import React from "react";
import { cn } from "@/src/lib/utils";

type AvatarSize = "sm" | "md" | "lg" | "xl";

interface AvatarProps extends React.HTMLAttributes<HTMLDivElement> {
  src?: string;
  alt?: string;
  size?: AvatarSize;
  fallback?: string;
}

const sizeStyles: Record<AvatarSize, string> = {
  sm: "h-8 w-8 text-xs",
  md: "h-10 w-10 text-sm",
  lg: "h-12 w-12 text-base",
  xl: "h-16 w-16 text-lg",
};

function getInitials(name: string): string {
  return name
    .split(" ")
    .map((part) => part.charAt(0))
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

function Avatar({
  src,
  alt = "",
  size = "md",
  fallback,
  className,
  ...props
}: AvatarProps) {
  const [imgError, setImgError] = React.useState(false);
  const showImage = src && !imgError;
  const initials = fallback ? getInitials(fallback) : null;

  return (
    <div
      role="img"
      aria-label={alt || fallback || "Avatar"}
      className={cn(
        "relative inline-flex items-center justify-center rounded-full overflow-hidden",
        "bg-gray-200 text-gray-600 font-medium",
        sizeStyles[size],
        className
      )}
      {...props}
    >
      {showImage ? (
        <img
          src={src}
          alt={alt}
          className="h-full w-full object-cover"
          onError={() => setImgError(true)}
        />
      ) : (
        <span aria-hidden="true">
          {initials || <UserIcon />}
        </span>
      )}
    </div>
  );
}

function UserIcon() {
  return (
    <svg
      className="h-2/3 w-2/3 text-gray-400"
      fill="currentColor"
      viewBox="0 0 20 20"
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"
        clipRule="evenodd"
      />
    </svg>
  );
}

export { Avatar };
export type { AvatarProps, AvatarSize };
