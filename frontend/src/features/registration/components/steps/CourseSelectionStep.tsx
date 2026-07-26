import React from "react";
import { useFormContext } from "react-hook-form";
import { Card } from "@/components/ui/Card";
import { Select } from "@/components/ui/Select";
import type { RegistrationFormData } from "../../types/registration.types";
import { useAcademyPrograms, useCoursesByProgram } from "../../hooks/useRegistrationQueries";
import { RegistrationCourseCard } from "../RegistrationCourseCard";

export const CourseSelectionStep: React.FC = () => {
  const {
    watch,
    setValue,
    formState: { errors },
  } = useFormContext<RegistrationFormData>();

  const programId = watch("programId");
  const courseId = watch("courseId");

  const { data: programs = [], isLoading: isProgramsLoading } = useAcademyPrograms();
  const { data: courses = [], isLoading: isCoursesLoading } = useCoursesByProgram(programId);

  const handleProgramChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const nextProgramId = Number(event.target.value);
    setValue("programId", nextProgramId, { shouldDirty: true, shouldValidate: true });
    setValue("courseId", 0, { shouldDirty: true, shouldValidate: true });
  };

  return (
    <Card>
      <div className="space-y-6">
        <div>
          <h2 className="text-xl font-bold text-text-primary">Choose your program and course</h2>
          <p className="mt-2 text-sm text-text-secondary">
            Select the learning path that fits the student&apos;s goals. You can review everything
            before submitting.
          </p>
        </div>

        <Select
          label="Academy Program"
          required
          placeholder="Select a program"
          options={programs.map((program) => ({
            value: String(program.id),
            label: program.name,
          }))}
          value={programId ? String(programId) : ""}
          onChange={handleProgramChange}
          disabled={isProgramsLoading}
          error={errors.programId?.message}
        />

        {programId > 0 && (
          <div className="space-y-4">
            <div>
              <h3 className="text-sm font-medium text-text-primary">
                Available Courses<span className="ml-1 text-primary">*</span>
              </h3>
              {errors.courseId?.message && (
                <p className="mt-1.5 text-xs text-error" role="alert">
                  {errors.courseId.message}
                </p>
              )}
            </div>

            {isCoursesLoading ? (
              <div className="grid gap-4">
                {[1, 2].map((item) => (
                  <div
                    key={item}
                    className="h-48 animate-pulse rounded-2xl border border-border bg-surface"
                  />
                ))}
              </div>
            ) : courses.length > 0 ? (
              <div className="grid gap-4">
                {courses.map((course) => (
                  <RegistrationCourseCard
                    key={course.id}
                    course={course}
                    isSelected={courseId === course.id}
                    onSelect={() =>
                      setValue("courseId", course.id, {
                        shouldDirty: true,
                        shouldValidate: true,
                      })
                    }
                  />
                ))}
              </div>
            ) : (
              <p className="rounded-2xl border border-border bg-surface px-4 py-6 text-sm text-text-secondary">
                No courses are available for this program yet.
              </p>
            )}
          </div>
        )}
      </div>
    </Card>
  );
};

export default CourseSelectionStep;
