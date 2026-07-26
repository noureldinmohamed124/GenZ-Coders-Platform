import React from "react";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/utils/cn";

export interface SectionTitleProps extends React.HTMLAttributes<HTMLDivElement> {
  badge?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center" | "right";
  theme?: "light" | "dark";
}

export const SectionTitle: React.FC<SectionTitleProps> = ({
  className,
  badge,
  title,
  subtitle,
  align = "center",
  theme = "light",
  ...props
}) => {
  const alignments = {
    left: "text-left items-start",
    center: "text-center items-center mx-auto",
    right: "text-right items-end ml-auto",
  };

  const titleColors = {
    light: "text-text-primary",
    dark: "text-white",
  };

  const subtitleColors = {
    light: "text-text-secondary",
    dark: "text-zinc-300",
  };

  return (
    <div
      className={cn("flex flex-col max-w-3xl mb-12 sm:mb-16", alignments[align], className)}
      {...props}
    >
      {badge && (
        <Badge variant={theme === "dark" ? "neutral" : "primary"} className="mb-4">
          {badge}
        </Badge>
      )}
      <h2
        className={cn(
          "text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight",
          titleColors[theme]
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            "mt-4 text-base sm:text-lg leading-relaxed max-w-2xl font-normal",
            subtitleColors[theme]
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default SectionTitle;
