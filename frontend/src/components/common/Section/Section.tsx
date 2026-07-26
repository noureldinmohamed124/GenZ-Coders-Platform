import React from "react";
import { cn } from "@/utils/cn";

export interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  variant?: "default" | "surface" | "primary" | "dark";
  padding?: "none" | "sm" | "md" | "lg";
}

export const Section: React.FC<SectionProps> = ({
  className,
  variant = "default",
  padding = "md",
  children,
  id,
  ...props
}) => {
  const bgVariants = {
    default: "bg-white text-text-primary",
    surface: "bg-surface text-text-primary",
    primary: "bg-primary text-white",
    dark: "bg-zinc-900 text-white",
  };

  const paddingVariants = {
    none: "py-0",
    sm: "py-10 sm:py-14",
    md: "py-16 sm:py-20 lg:py-24",
    lg: "py-20 sm:py-28 lg:py-32",
  };

  return (
    <section
      id={id}
      className={cn(bgVariants[variant], paddingVariants[padding], className)}
      {...props}
    >
      {children}
    </section>
  );
};

export default Section;
