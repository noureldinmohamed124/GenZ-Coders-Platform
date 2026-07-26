import React from "react";
import { Calendar, Laptop, Users } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { cn } from "@/utils/cn";
import type { Course } from "../types/registration.types";
import { formatDuration, formatPrice } from "../utils/formatters";

interface RegistrationCourseCardProps {
  course: Course;
  isSelected: boolean;
  onSelect: () => void;
}

export const RegistrationCourseCard: React.FC<RegistrationCourseCardProps> = ({
  course,
  isSelected,
  onSelect,
}) => {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={cn(
        "w-full text-left transition-all focus:outline-none focus:ring-2 focus:ring-primary/30 focus:ring-offset-2 rounded-2xl",
        isSelected && "ring-2 ring-primary ring-offset-2"
      )}
      aria-pressed={isSelected}
    >
      <Card
        hoverable
        className={cn(
          "h-full",
          isSelected && "border-primary/40 bg-primary-light/20 shadow-subtle-hover"
        )}
      >
        <div className="flex flex-col gap-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="text-lg font-bold text-text-primary">{course.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                {course.description}
              </p>
            </div>
            {isSelected && <Badge variant="primary">Selected</Badge>}
          </div>

          <div className="flex flex-wrap gap-2">
            <Badge variant="neutral" icon={<Calendar className="h-3.5 w-3.5" />}>
              {formatDuration(course.durationInWeeks, course.sessionsCount)}
            </Badge>
            <Badge variant="neutral" icon={<Users className="h-3.5 w-3.5" />}>
              Ages {course.minimumAge}–{course.maximumAge}
            </Badge>
            {course.requiresLaptop && (
              <Badge variant="warning" icon={<Laptop className="h-3.5 w-3.5" />}>
                Laptop required
              </Badge>
            )}
          </div>

          <div className="border-t border-border pt-4">
            <p className="text-xs font-medium uppercase tracking-wide text-text-secondary">
              Course Fee
            </p>
            <p className="mt-1 text-2xl font-extrabold text-text-primary">
              {formatPrice(course.finalPrice)}
            </p>
          </div>
        </div>
      </Card>
    </button>
  );
};

export default RegistrationCourseCard;
