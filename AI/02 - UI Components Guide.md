# UI Components Guide

This document defines the reusable UI components used throughout the Gen Z Coders frontend.

The goal is consistency, reusability, and maintainability.

Every feature should use these components whenever possible instead of creating new variations.

---

# Design Principles

Every component should be:

- Reusable
- Responsive
- Accessible
- Highly configurable
- Easy to maintain
- Visually consistent with the design system

Avoid creating page-specific components unless they truly belong to only one feature.

---

# Buttons

## Primary Button

Purpose

Primary Call-To-Action.

Examples

- Register Now
- Start Learning
- Submit
- Save

Style

- Filled Primary Red
- White text
- Medium shadow
- Rounded 16px

Variants

- Default
- Loading
- Disabled
- Full Width
- Icon Left
- Icon Right

---

## Secondary Button

Purpose

Secondary actions.

Examples

- Learn More
- View Programs
- Cancel

Style

- White background
- Gray border
- Dark text

---

## Ghost Button

Purpose

Low emphasis actions.

Examples

- Back
- Skip
- View Details

No background.

---

# Inputs

Shared properties

- Label
- Placeholder
- Helper Text
- Error Message
- Required indicator
- Disabled state

Variants

- Text
- Email
- Password
- Number
- Phone
- Search

---

# TextArea

Supports

- Label
- Character count
- Validation
- Error state

---

# Select

Supports

- Placeholder
- Search (optional)
- Validation
- Disabled state

---

# Checkbox

Supports

- Label
- Description
- Error state

---

# Radio Group

Supports

- Horizontal
- Vertical
- Validation

---

# Toggle Switch

Used for simple boolean settings.

---

# Cards

Cards should share one visual language.

Default

- White background
- Rounded 16px
- Soft shadow
- Thin border
- Comfortable spacing

Card Variants

- Program Card
- Feature Card
- Testimonial Card
- Instructor Card
- Project Card
- Statistics Card

---

# Section Title

Every landing page section should use the same title component.

Contains

- Small label (optional)
- Heading
- Supporting paragraph

---

# Badges

Used for

- New
- Popular
- Beginner
- Advanced

Variants

- Primary
- Success
- Warning
- Neutral

---

# Accordion

Used in

- FAQ

Behavior

Only one panel expanded at a time.

---

# Modal

Standard modal used across the application.

Supports

- Header
- Body
- Footer
- Close Button

---

# Drawer

Mobile-first side drawer.

Used for

- Mobile navigation
- Filters

---

# Stepper

Used mainly inside Registration.

Features

- Current step
- Completed steps
- Upcoming steps

---

# Progress Indicator

Used during registration.

Show

- Current Step
- Total Steps
- Percentage

---

# Empty State

Every empty state should include

- Illustration
- Title
- Description
- CTA

Never leave blank pages.

---

# Loading State

Prefer

- Skeleton loaders

Avoid

- Large centered spinners

---

# Error State

Always include

- Friendly title
- Explanation
- Retry button

---

# Toast Notifications

Success

Green

Warning

Orange

Error

Red

Info

Blue

Use concise messages.

---

# Navigation

Desktop

Top Navigation Bar

Mobile

Hamburger Drawer

---

# Footer

Shared across all public pages.

Contains

- Logo
- Description
- Navigation
- Programs
- Contact
- Social Links
- Copyright

---

# Icons

Use Lucide React only.

Keep icon sizes consistent.

Prefer

16

20

24

32

Avoid random icon sizes.

---

# Spacing

Follow an 8px spacing system.

Examples

8

16

24

32

40

48

64

Avoid arbitrary spacing values.

---

# Border Radius

Standard

16px

Small Elements

12px

Chips

9999px

---

# Shadows

Use subtle shadows only.

Never use heavy floating cards.

---

# Animations

Purpose

Improve usability.

Preferred

- Fade
- Slide
- Scale
- Stagger

Avoid

- Bounce
- Spin
- Long transitions

---

# Naming Convention

Reusable components belong in

components/ui

Business-specific reusable components belong in

components/common

Feature-specific components belong inside

features/<feature>/components

Avoid duplicating components.

If a component is reused more than once, promote it into the shared component library.