# GenZ Coders - API Contract

- **Base URL:** `http://genz-coders.runasp.net/api`
- **API Version:** `v1`
- **Format:** `JSON`
- **Owner:** `Backend Team`

## Headers

- `Authorization: Bearer {token}`
- `Content-Type: application/json`
- `Accept: application/json`

## Naming Conventions

- Use `camelCase` for JSON fields.
- Keep request/response shapes exactly aligned with the backend.
- Do not invent fields that are not returned by the API.

---

# Endpoints

## `GET` — Get All Academy Programs

- **Title:** Get All Academy Programs
- **Description:** Public endpoint that returns all academy programs available in GenZ Coders, including their basic details, age range, thumbnail image, and number of courses in each program.
- **Controller:** AcademyPrograms
- **Status:** Backend Done
- **HTTP Method:** `GET`
- **Last Updated:** 2026-07-12
- **URL / Path / Route:** `/academyprograms`

**Request Shape / Schema**

```json
null
```

**Response Shape / Schema**

```json
{
  "success": true,
  "message": null,
  "data": {
    "academyPrograms": [
      {
        "id": 1,
        "name": "Professional Career Program",
        "description": "Professional diploma programs designed to prepare students for careers in software development.",
        "thumbnailUrl": "/images/programs/professional-career.jpg",
        "ageFrom": 18,
        "ageTo": 40,
        "coursesCount": 3
      },
      {
        "id": 2,
        "name": "Secondary Schools Program",
        "description": "Programming and computer science courses aligned with secondary school curriculum.",
        "thumbnailUrl": "/images/programs/secondary-school.jpg",
        "ageFrom": 15,
        "ageTo": 18,
        "coursesCount": 2
      },
      {
        "id": 3,
        "name": "Programming for Kids",
        "description": "Fun and interactive programming courses for children to develop logical thinking and creativity.",
        "thumbnailUrl": "/images/programs/programming-kids.jpg",
        "ageFrom": 8,
        "ageTo": 15,
        "coursesCount": 3
      }
    ]
  }
}
```

---

## `GET` — Get All Courses By Program Id

- **Title:** Get All Courses By Program Id
- **Description:** Public endpoint that returns all courses belonging to a specific academy program, including course details, pricing, duration, session count, laptop requirement, and age range.
- **Controller:** AcademyPrograms
- **Status:** Backend Done
- **HTTP Method:** `GET`
- **Last Updated:** 2026-07-12
- **URL / Path / Route:** `/academyprograms/{programId}/courses`

**Request Shape / Schema**

```json
null
```

**Response Shape / Schema**

```json
{
  "success": true,
  "message": null,
  "data": {
    "courses": [
      {
        "id": 1,
        "title": "Backend Diploma",
        "description": "Comprehensive backend development using C#, ASP.NET Core, SQL Server, Entity Framework, APIs, and clean architecture.",
        "finalPrice": 10800,
        "thumbnailUrl": "/images/courses/backend.jpg",
        "durationInWeeks": 16,
        "sessionsCount": 48,
        "requiresLaptop": true,
        "minimumAge": 18,
        "maximumAge": 40
      },
      {
        "id": 2,
        "title": "Frontend Diploma",
        "description": "Learn HTML, CSS, JavaScript, TypeScript, Angular, responsive design, and frontend best practices.",
        "finalPrice": 9900,
        "thumbnailUrl": "/images/courses/frontend.jpg",
        "durationInWeeks": 16,
        "sessionsCount": 48,
        "requiresLaptop": true,
        "minimumAge": 18,
        "maximumAge": 40
      },
      {
        "id": 3,
        "title": "Full Stack .NET Diploma",
        "description": "Complete full stack development covering backend APIs, Angular frontend, databases, authentication, and deployment.",
        "finalPrice": 15300,
        "thumbnailUrl": "/images/courses/fullstack.jpg",
        "durationInWeeks": 24,
        "sessionsCount": 72,
        "requiresLaptop": true,
        "minimumAge": 18,
        "maximumAge": 40
      }
    ]
  }
}
```

---

## `POST` — Create Enrollment Application

- **Title:** Create Enrollment Application
- **Description:** Public endpoint used by the registration form to submit a new enrollment application for a selected program and course, along with student details, parent details, assessment data, laptop confirmation, and payment screenshot.
- **Controller:** EnrollmentApplications
- **Status:** Backend Done
- **HTTP Method:** `POST`
- **Last Updated:** 2026-07-10
- **URL / Path / Route:** `/enrollmentapplications`

**Request Shape / Schema**

```json
{
  "programId": 1,
  "courseId": 1,
  "hasLaptopConfirmation": true,
  "student": {
    "firstName": "Ahmed",
    "lastName": "Ali",
    "dateOfBirth": "2008-05-12",
    "city": "Cairo",
    "educationLevel": "Secondary",
    "institutionName": "Elsewedy International School",
    "currentLevel": "Grade 11",
    "faculty": null,
    "graduationStatus": "NotGraduated",
    "studentPhone": "01000000000",
    "studentEmail": "ahmed@example.com"
  },
  "parent": {
    "name": "Ali Ahmed",
    "phone": "01111111111",
    "email": "parent@example.com"
  },
  "assessment": {
    "hasProgrammingExperience": true,
    "programmingExperienceLevel": "Beginner",
    "participatedInCompetitions": false,
    "programmingTools": "Scratch, HTML",
    "primaryGoal": "Learn backend development"
  },
  "paymentScreenshot": "<file upload>"
}
```

**Response Shape / Schema**

```json
{
  "success": true,
  "message": "Your enrollment application has been submitted successfully.",
  "data": {
    "enrollmentApplicationId": 123
  }
}
```

---
