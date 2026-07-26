import { useCallback, useMemo, useState } from "react";
import { useForm } from "react-hook-form";

import { REGISTRATION_STEPS } from "../constants/registrationSteps";
import {
    courseSelectionSchema,
    educationInfoSchema,
    parentInfoSchema,
    programmingBackgroundSchema,
    registrationDefaultValues,
    reviewSchema,
    studentInfoSchema,
} from "../schemas/registrationSchemas";
import type {
    RegistrationFormData,
    RegistrationStepId,
} from "../types/registration.types";
import { requiresParentInfo } from "../utils/age";

interface UseRegistrationWizardOptions {
    initialProgramId?: number;
    initialCourseId?: number;
}

export function useRegistrationWizard(
    options: UseRegistrationWizardOptions = {},
) {
    const [currentStepIndex, setCurrentStepIndex] = useState(0);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const form = useForm<RegistrationFormData>({
        defaultValues: {
            ...registrationDefaultValues,
            programId: options.initialProgramId ?? 0,
            courseId: options.initialCourseId ?? 0,
        },
        mode: "onTouched",
    });

    // eslint-disable-next-line react-hooks/incompatible-library
    const dateOfBirth = form.watch("student.dateOfBirth");

    const activeSteps = useMemo(() => {
        return REGISTRATION_STEPS.filter((step) => {
            if (step.id === "parent-info") {
                return requiresParentInfo(dateOfBirth);
            }
            return true;
        });
    }, [dateOfBirth]);

    const currentStep = activeSteps[currentStepIndex];
    const isSuccessStep = isSubmitted;

    const validateCurrentStep = useCallback(async () => {
        const values = form.getValues();

        switch (currentStep?.id) {
            case "course-selection":
                return (
                    (await form.trigger(["programId", "courseId"], {
                        shouldFocus: true,
                    })) && courseSelectionSchema.safeParse(values).success
                );

            case "student-info":
                return (
                    (await form.trigger(
                        [
                            "student.firstName",
                            "student.lastName",
                            "student.dateOfBirth",
                            "student.studentPhone",
                            "student.studentEmail",
                            "student.city",
                        ],
                        { shouldFocus: true },
                    )) && studentInfoSchema.safeParse(values).success
                );

            case "education-info":
                return (
                    (await form.trigger(
                        [
                            "student.educationLevel",
                            "student.institutionName",
                            "student.currentLevel",
                            "student.faculty",
                            "student.graduationStatus",
                        ],
                        { shouldFocus: true },
                    )) && educationInfoSchema.safeParse(values).success
                );

            case "programming-background":
                return (
                    (await form.trigger(
                        [
                            "assessment.hasProgrammingExperience",
                            "assessment.programmingExperienceLevel",
                            "assessment.participatedInCompetitions",
                            "assessment.programmingTools",
                            "assessment.primaryGoal",
                        ],
                        { shouldFocus: true },
                    )) && programmingBackgroundSchema.safeParse(values).success
                );

            case "parent-info":
                return (
                    (await form.trigger(
                        ["parent.name", "parent.phone", "parent.email"],
                        {
                            shouldFocus: true,
                        },
                    )) && parentInfoSchema.safeParse(values).success
                );

            case "review":
                return (
                    (await form.trigger(["termsConfirmed"], {
                        shouldFocus: true,
                    })) && reviewSchema.safeParse(values).success
                );

            default:
                return true;
        }
    }, [currentStep?.id, form]);

    const goToNextStep = useCallback(async () => {
        const isValid = await validateCurrentStep();
        if (!isValid) return false;

        if (currentStepIndex < activeSteps.length - 1) {
            setCurrentStepIndex((prev) => prev + 1);
            window.scrollTo({ top: 0, behavior: "smooth" });
        }

        return true;
    }, [activeSteps.length, currentStepIndex, validateCurrentStep]);

    const goToPreviousStep = useCallback(() => {
        if (currentStepIndex > 0) {
            setCurrentStepIndex((prev) => prev - 1);
            window.scrollTo({ top: 0, behavior: "smooth" });
        }
    }, [currentStepIndex]);

    const goToStep = useCallback(
        (stepId: RegistrationStepId) => {
            const targetIndex = activeSteps.findIndex(
                (step) => step.id === stepId,
            );
            if (targetIndex >= 0 && targetIndex <= currentStepIndex) {
                setCurrentStepIndex(targetIndex);
                window.scrollTo({ top: 0, behavior: "smooth" });
            }
        },
        [activeSteps, currentStepIndex],
    );

    const markSubmitted = useCallback(() => {
        setIsSubmitted(true);
        window.scrollTo({ top: 0, behavior: "smooth" });
    }, []);

    return {
        form,
        currentStepIndex,
        currentStep,
        activeSteps,
        isSuccessStep,
        goToNextStep,
        goToPreviousStep,
        goToStep,
        markSubmitted,
        validateCurrentStep,
    };
}
