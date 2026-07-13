import React from "react";
import { cn } from "@/src/lib/utils";
import { Card } from "../molecules/Card";
import { Heading, Text } from "../atoms/Typography";

interface AuthFormLayoutProps {
  title: string;
  subtitle?: string;
  logo?: React.ReactNode;
  children: React.ReactNode;
  footer?: React.ReactNode;
  className?: string;
}

function AuthFormLayout({
  title,
  subtitle,
  logo,
  children,
  footer,
  className,
}: AuthFormLayoutProps) {
  return (
    <div
      className={cn(
        "flex min-h-screen items-center justify-center bg-gray-50 px-4 py-12",
        className
      )}
    >
      <div className="w-full max-w-sm">
        <Card padding="lg">
          <div className="text-center mb-6">
            {logo && <div className="mb-4 flex justify-center">{logo}</div>}
            <Heading level={2}>{title}</Heading>
            {subtitle && (
              <Text variant="caption" className="mt-1">
                {subtitle}
              </Text>
            )}
          </div>
          {children}
        </Card>
        {footer && (
          <div className="mt-4 text-center text-sm text-gray-500">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}

export { AuthFormLayout };
export type { AuthFormLayoutProps };
