import React from "react";
import { cn } from "@/src/lib/utils";

type HeadingLevel = "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
type TextVariant = "body" | "caption" | "small";

interface HeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
  as?: HeadingLevel;
  level?: 1 | 2 | 3 | 4 | 5 | 6;
}

interface TextProps extends React.HTMLAttributes<HTMLParagraphElement> {
  variant?: TextVariant;
  as?: "p" | "span" | "div";
}

interface CaptionProps extends React.HTMLAttributes<HTMLSpanElement> {}

const headingStyles: Record<number, string> = {
  1: "text-4xl font-bold tracking-tight",
  2: "text-3xl font-semibold tracking-tight",
  3: "text-2xl font-semibold",
  4: "text-xl font-medium",
  5: "text-lg font-medium",
  6: "text-base font-medium",
};

function Heading({ as, level = 1, className, children, ...props }: HeadingProps) {
  const Tag = as ?? (`h${level}` as HeadingLevel);
  return (
    <Tag className={cn(headingStyles[level], className)} {...props}>
      {children}
    </Tag>
  );
}

const textStyles: Record<TextVariant, string> = {
  body: "text-base leading-relaxed",
  caption: "text-sm leading-relaxed text-muted-foreground",
  small: "text-xs leading-relaxed text-muted-foreground",
};

function Text({ variant = "body", as = "p", className, children, ...props }: TextProps) {
  const Tag = as;
  return (
    <Tag className={cn(textStyles[variant], className)} {...props}>
      {children}
    </Tag>
  );
}

function Caption({ className, children, ...props }: CaptionProps) {
  return (
    <span className={cn("text-sm text-gray-500", className)} {...props}>
      {children}
    </span>
  );
}

export { Heading, Text, Caption };
