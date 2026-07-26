import { useCallback, useMemo } from "react";
import { Helmet } from "react-helmet-async";
import { FormProvider } from "react-hook-form";
import { useSearchParams } from "react-router-dom";
import toast from "react-hot-toast";

import { useRegistrationWizard } from "../hooks/useRegistrationWizard";
import {
    useAcademyPrograms,
    useCoursesByProgram,
    useCreateEnrollmentApplication,
} from "../hooks/useRegistrationQueries";
import { RegistrationLayout } from "../components/RegistrationLayout";
import { RegistrationNavigation } from "../components/RegistrationNavigation";
import { CourseSelectionStep } from "../components/steps/CourseSelectionStep";
import { StudentInfoStep } from "../components/steps/StudentInfoStep";
import { EducationInfoStep } from "../components/steps/EducationInfoStep";
import { ProgrammingBackgroundStep } from "../components/steps/ProgrammingBackgroundStep";
import { ParentInfoStep } from "../components/steps/ParentInfoStep";
import { PaymentUploadStep } from "../components/steps/PaymentUploadStep";
import { ReviewStep } from "../components/steps/ReviewStep";
import { SuccessStep } from "../components/steps/SuccessStep";
import { requiresParentInfo } from "../utils/age";
import type { RegistrationStepId } from "../types/registration.types";
import { paymentUploadSchema } from "../schemas/registrationSchemas";

const STEP_SUBTITLES: Record<RegistrationStepId, string> = {
    "course-selection":
        "Start by choosing the program and course that fits the student's goals.",
    "student-info":
        "Basic details help us personalize the learning experience.",
    "education-info":
        "Tell us about the student's current school or university context.",
    "programming-background":
        "Share experience level and goals — no prior coding required.",
    "parent-info":
        "We need a parent or guardian contact for students under 18.",
    "payment-upload":
        "Upload your payment proof so we can confirm your enrollment.",
    review: "Review everything carefully before submitting your application.",
    success: "Your application has been received.",
};

export default function RegistrationPage() {
    const [searchParams] = useSearchParams();
    const initialProgramId =
        Number(searchParams.get("programId") ?? 0) || undefined;
    const initialCourseId =
        Number(searchParams.get("courseId") ?? 0) || undefined;

    const {
        form: wizardForm,
        currentStepIndex,
        currentStep,
        activeSteps,
        isSuccessStep,
        goToNextStep,
        goToPreviousStep,
        goToStep,
        markSubmitted,
        validateCurrentStep,
    } = useRegistrationWizard({ initialProgramId, initialCourseId });

    const programId = wizardForm.watch("programId");
    const courseId = wizardForm.watch("courseId");
    const dateOfBirth = wizardForm.watch("student.dateOfBirth");

    const { data: programs = [] } = useAcademyPrograms();
    const { data: courses = [] } = useCoursesByProgram(programId);
    const createEnrollment = useCreateEnrollmentApplication();

    const selectedCourse = useMemo(
        () => courses.find((course) => course.id === courseId),
        [courses, courseId],
    );

    const selectedProgram = useMemo(
        () => programs.find((program) => program.id === programId),
        [programs, programId],
    );

    const requiresLaptop = selectedCourse?.requiresLaptop ?? false;
    const showParentSection = requiresParentInfo(dateOfBirth);

    console.log("programs:", programs);

    const handleNext = useCallback(async () => {
        if (currentStep?.id === "payment-upload") {
            const values = wizardForm.getValues();
            const result = paymentUploadSchema.safeParse({
                paymentScreenshot: values.paymentScreenshot,
                hasLaptopConfirmation: values.hasLaptopConfirmation,
                requiresLaptop,
            });

            if (!result.success) {
                result.error.issues.forEach((issue) => {
                    const field = issue.path[0];
                    if (field === "paymentScreenshot") {
                        wizardForm.setError("paymentScreenshot", {
                            message: issue.message,
                        });
                    }
                    if (field === "hasLaptopConfirmation") {
                        wizardForm.setError("hasLaptopConfirmation", {
                            message: issue.message,
                        });
                    }
                });
                return;
            }
        }

        if (currentStep?.id === "review") {
            const isValid = await validateCurrentStep();
            if (!isValid) return;

            try {
                await createEnrollment.mutateAsync(wizardForm.getValues());
                markSubmitted();
                toast.success(
                    "Your enrollment application has been submitted successfully.",
                );
            } catch {
                toast.error(
                    "Something went wrong while submitting your application. Please try again.",
                );
            }
            return;
        }

        if (currentStep?.id === "course-selection") {
            const values = wizardForm.getValues();
            let isValid = true;

            if (values.programId <= 0) {
                wizardForm.setError("programId", {
                    message: "Please select a program",
                });
                isValid = false;
            }
            if (values.courseId <= 0) {
                wizardForm.setError("courseId", {
                    message: "Please select a course",
                });
                isValid = false;
            }
            if (!isValid) return;
        }

        await goToNextStep();
    }, [
        createEnrollment,
        currentStep?.id,
        goToNextStep,
        markSubmitted,
        requiresLaptop,
        validateCurrentStep,
        wizardForm,
    ]);

    const renderStep = () => {
        if (isSuccessStep) {
            return <SuccessStep />;
        }

        switch (currentStep?.id) {
            case "course-selection":
                return <CourseSelectionStep />;
            case "student-info":
                return <StudentInfoStep />;
            case "education-info":
                return <EducationInfoStep />;
            case "programming-background":
                return <ProgrammingBackgroundStep />;
            case "parent-info":
                return <ParentInfoStep />;
            case "payment-upload":
                return <PaymentUploadStep requiresLaptop={requiresLaptop} />;
            case "review":
                return (
                    <ReviewStep
                        selectedCourse={selectedCourse}
                        programName={selectedProgram?.name}
                        onEdit={goToStep}
                        showParentSection={showParentSection}
                    />
                );
            default:
                return null;
        }
    };

    if (isSuccessStep) {
        return (
            <>
                <Helmet>
                    <title>Application Submitted | Gen Z Coders</title>
                    <meta
                        name="description"
                        content="Your Gen Z Coders enrollment application has been submitted successfully."
                    />
                </Helmet>
                <section className="bg-surface py-10 sm:py-16">
                    <div className="mx-auto w-full max-w-3xl px-4 sm:px-6 lg:px-8">
                        <SuccessStep />
                    </div>
                </section>
            </>
        );
    }

    return (
        <>
            <Helmet>
                <title>Register | Gen Z Coders</title>
                <meta
                    name="description"
                    content="Apply to Gen Z Coders — Egypt's project-based programming academy. Complete your enrollment in a few guided steps."
                />
            </Helmet>

            <FormProvider {...wizardForm}>
                <RegistrationLayout
                    steps={activeSteps}
                    currentStepIndex={currentStepIndex}
                    title={currentStep?.label ?? "Registration"}
                    subtitle={
                        currentStep ? STEP_SUBTITLES[currentStep.id] : undefined
                    }
                >
                    {renderStep()}

                    <RegistrationNavigation
                        showBack={currentStepIndex > 0}
                        onBack={goToPreviousStep}
                        onNext={handleNext}
                        nextLabel={
                            currentStep?.id === "review"
                                ? "Submit Application"
                                : "Continue"
                        }
                        isNextLoading={createEnrollment.isPending}
                    />
                </RegistrationLayout>
            </FormProvider>
        </>
    );
}
