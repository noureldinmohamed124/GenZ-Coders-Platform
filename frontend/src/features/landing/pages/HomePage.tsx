import React from "react";
import { Helmet } from "react-helmet-async";
import HeroSection from "../components/HeroSection";
import PartnersSection from "../components/PartnersSection";
import ProgramsOverviewSection from "../components/ProgramsOverviewSection";
import WhyGenZCodersSection from "../components/WhyGenZCodersSection";
import CreatorMindsetSection from "../components/CreatorMindsetSection";
import LearningJourneySection from "../components/LearningJourneySection";
import CreatorCoachingSection from "../components/CreatorCoachingSection";
import StudentProjectsSection from "../components/StudentProjectsSection";
import TestimonialsSection from "../components/TestimonialsSection";
import FAQSection from "../components/FAQSection";
import CTASection from "../components/CTASection";

export const HomePage: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>Gen Z Coders | From Consumer To Creator | Project-Based Programming Academy</title>
        <meta
          name="description"
          content="Gen Z Coders is Egypt's leading project-based programming academy. We equip students aged 8 to university level with real engineering skills, 1-on-1 Creator Coaching, and a Creator Mindset."
        />
        <meta
          name="keywords"
          content="Gen Z Coders, programming for kids, Egyptian Baccalaureate programming, software engineering academy, creator mindset, coding bootcamp Egypt"
        />

        {/* Open Graph Tags */}
        <meta property="og:title" content="Gen Z Coders | From Consumer To Creator" />
        <meta
          property="og:description"
          content="Transforming students into technology creators through structured learning journeys, engineering mentorship, and real projects."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://genzcoders.edu.eg/" />

        {/* Twitter Card Tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Gen Z Coders | From Consumer To Creator" />
        <meta
          name="twitter:description"
          content="Project-based programming education, 1-on-1 Creator Coaching, and verified skill cards."
        />
      </Helmet>

      <div className="space-y-0">
        {/* 1. Hero */}
        <HeroSection />

        {/* 2. Partners */}
        <PartnersSection />

        {/* 3. Programs Overview */}
        <ProgramsOverviewSection />

        {/* 4. Why Gen Z Coders */}
        <WhyGenZCodersSection />

        {/* 5. Creator Mindset */}
        <CreatorMindsetSection />

        {/* 6. Learning Journey */}
        <LearningJourneySection />

        {/* 7. Creator Coaching */}
        <CreatorCoachingSection />

        {/* 8. Student Projects */}
        <StudentProjectsSection />

        {/* 9. Testimonials */}
        <TestimonialsSection />

        {/* 10. FAQ */}
        <FAQSection />

        {/* 11. CTA */}
        <CTASection />
      </div>
    </>
  );
};

export default HomePage;
