# 04 - Registration PRD

## Objective

Build a modern, premium, multi-step registration experience that guides students or parents through the enrollment process with minimal friction.

The experience should feel simple, trustworthy, and encouraging while collecting all information required by the backend.

The registration flow is one of the platform's primary conversion funnels and should prioritize clarity, usability, and completion rate.

---

# Business Goal

Convert interested visitors into Enrollment Applications.

Increase completion rate.

Reduce confusion.

Build trust.

Reduce drop-off by breaking the process into clear, guided steps.

---

# Target Users

Primary:

- Parents

Secondary:

- University students
- High school students
- Adult learners

The flow should feel appropriate for both parent-led and self-led registration.

---

# Registration Flow

The registration process should be implemented as a multi-step wizard.

Suggested steps:

1. Course Selection
2. Student Information
3. Educational Information
4. Programming Background
5. Parent Information (when applicable)
6. Payment Upload
7. Review & Submit
8. Success Page

The flow should support starting from a selected program or course when the user enters from a program page or CTA button.

---

# Step 1 — Course Selection

Purpose:
Let the user choose the program and course they want to register for.

Collect:

- Selected Program
- Selected Course

Display:

- Course title
- Description
- Duration
- Price
- Discount
- Final Price
- Requires Laptop
- Suitable Age

Requirements:

- The user cannot continue without selecting a course.
- If the user came from a program or course CTA, the relevant values may be preselected.
- The selected course should be clearly highlighted.

---

# Step 2 — Student Information

Purpose:
Collect the student’s basic identity and contact details.

Collect:

- First Name
- Last Name
- Date of Birth
- Student Phone
- Student Email
- City

Requirements:

- Automatically calculate age where appropriate.
- Validate email and phone formats clearly.
- Keep the form simple and short.

---

# Step 3 — Educational Information

Purpose:
Collect the student’s current educational context.

Collect:

- Education Level
- Institution Name
- Current Level
- Faculty (if applicable)
- Graduation Status (if applicable)

Requirements:

- Display only relevant fields based on the selected Education Level.
- Keep the form adaptive and avoid showing unnecessary fields.
- The wording should support school students, university students, and graduates naturally.

---

# Step 4 — Programming Background

Purpose:
Understand the student’s current experience and goals.

Collect:

- Previous programming experience
- Experience level
- Programming tools used
- Participated in competitions
- Primary learning goal

Requirements:

- Show conditional fields only when needed.
- Keep input types simple and easy to complete.
- Free text can be used where it reduces unnecessary complexity.
- The step should help the academy review the student, not slow them down.

---

# Step 5 — Parent Information

Purpose:
Collect parent details when parental contact is relevant.

Display only when the student's age requires parental information.

Collect:

- Parent Name
- Parent Phone
- Parent Email

Requirements:

- Skip this step automatically for adult learners.
- Keep the parent step visually consistent with the rest of the wizard.
- Do not force irrelevant fields on university students or adult learners.

---

# Step 6 — Payment Upload

Purpose:
Collect payment proof and explain what happens next.

Display:

- Payment instructions
- Accepted payment method
- Important notes
- Verification notice

Collect:

- Payment screenshot

Requirements:

- The upload area should feel easy and trustworthy.
- The user should understand that the payment will be reviewed.
- If the selected course requires a laptop, this step may also show a confirmation checkbox that the student has access to one.
- Keep instructions short and clear.

---

# Step 7 — Review & Submit

Purpose:
Let the user review all entered information before submission.

Display:

- All collected information
- Selected course
- Student information
- Educational information
- Programming background
- Parent information (if applicable)
- Payment upload details

Requirements:

- Allow editing previous steps.
- Require confirmation before submission.
- Make the final submit button visually clear.
- Prevent accidental submission.

---

# Step 8 — Success Page

Purpose:
Confirm submission and explain what happens next.

Display:

- Enrollment submitted successfully
- Payment verification notice
- Application review notice
- Contact timeline

Provide:

- A button back to the Home page

Requirements:

- The success state should feel reassuring.
- Explain next steps clearly.
- Avoid generic or overly formal wording.

---

# Progress Indicator

Every step should display:

- Current step
- Total steps
- Progress percentage

Requirements:

- The progress indicator should be visible throughout the wizard.
- It should feel lightweight and not distract from the content.

---

# Navigation

Provide:

- Previous
- Next

Requirements:

- Save current progress in local state while navigating.
- Prevent losing data when moving between steps.
- Keep step transitions smooth and intuitive.

---

# Validation

Validate each step independently.

Requirements:

- Prevent progression until the current step is valid.
- Display friendly validation messages.
- Never overwhelm users with errors.
- Keep the validation style consistent across all steps.

---

# UX Principles

The process should feel:

- Simple
- Fast
- Guided
- Encouraging
- Trustworthy
- Clear

It should never feel:

- Intimidating
- Long and exhausting
- Like a generic form
- Like a spreadsheet or government application

---

# Technical Requirements

Use:

- React Hook Form
- Zod
- TanStack Query
- Reusable form components
- Feature-based architecture
- Strong TypeScript typing

The implementation should match the backend DTOs and the registration business logic already defined for Gen Z Coders.

---

# Suggested Folder Structure

features/
└── registration/
├── components/
├── pages/
├── hooks/
├── services/
├── schemas/
├── types/
├── constants/
├── utils/
└── index.ts

---

# Suggested Components

- RegistrationStepper
- RegistrationLayout
- ProgressIndicator
- CourseCard
- StudentForm
- EducationForm
- ExperienceForm
- ParentForm
- PaymentUploader
- ReviewCard
- SuccessCard

Reuse existing shared UI components whenever possible before creating new ones.

---

# Acceptance Criteria

The feature is complete when:

- All steps are implemented
- The wizard is fully responsive
- Validation works correctly
- Conditional fields behave correctly
- Data structure matches the backend DTOs
- Components are reusable
- The implementation follows the Frontend Foundation
- The experience feels premium, modern, and trustworthy
- The flow is clear for both parents and adult learners
