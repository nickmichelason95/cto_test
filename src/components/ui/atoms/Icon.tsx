import React from "react";
import { cn } from "@/src/lib/utils";

type IconSize = "sm" | "md" | "lg" | "xl";

interface IconProps extends React.SVGAttributes<SVGSVGElement> {
  icon: React.ComponentType<React.SVGAttributes<SVGSVGElement>>;
  size?: IconSize;
}

const sizeMap: Record<IconSize, number> = {
  sm: 16,
  md: 20,
  lg: 24,
  xl: 32,
};

function Icon({ icon: IconComponent, size = "md", className, ...props }: IconProps) {
  const dimension = sizeMap[size];
  return (
    <IconComponent
      width={dimension}
      height={dimension}
      className={cn("inline-block shrink-0", className)}
      aria-hidden="true"
      {...props}
    />
  );
}

export { Icon };
export type { IconProps, IconSize };
