import React from "react";
import { motion } from "framer-motion";
import { Compass, Layers, BookOpen, Cpu, UserCheck, Award, Rocket } from "lucide-react";
import { Container } from "@/components/common/Container";
import { Section } from "@/components/common/Section";
import { SectionTitle } from "@/components/common/SectionTitle";
import { JOURNEY_STEPS } from "../constants/landingData";

const journeyIconMap: Record<string, React.ReactNode> = {
  Compass: <Compass className="w-5 h-5 text-primary" />,
  Layers: <Layers className="w-5 h-5 text-primary" />,
  BookOpen: <BookOpen className="w-5 h-5 text-primary" />,
  Cpu: <Cpu className="w-5 h-5 text-primary" />,
  UserCheck: <UserCheck className="w-5 h-5 text-primary" />,
  Award: <Award className="w-5 h-5 text-primary" />,
  Rocket: <Rocket className="w-5 h-5 text-primary" />,
};

export const LearningJourneySection: React.FC = () => {
  return (
    <Section id="journey" variant="surface">
      <Container>
        <SectionTitle
          badge="Step-by-Step Experience"
          title="The Creator Learning Journey"
          subtitle="From your first skill assessment to publishing live capstone projects, every milestone is structured for growth."
          align="center"
        />

        <div className="relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden lg:block absolute top-12 left-8 right-8 h-0.5 bg-gradient-to-r from-primary/20 via-primary to-primary/20 -z-0" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-6 relative z-10">
            {JOURNEY_STEPS.map((step, index) => (
              <motion.div
                key={step.stepNumber}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.07 }}
                className="flex flex-col items-center text-center group"
              >
                {/* Step Circle */}
                <div className="w-14 h-14 rounded-2xl bg-white border-2 border-primary text-primary font-extrabold flex items-center justify-center shadow-subtle group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all duration-300 mb-4 relative">
                  {journeyIconMap[step.iconName]}
                  <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-primary text-white text-xs font-black flex items-center justify-center border-2 border-white">
                    {step.stepNumber}
                  </span>
                </div>

                <h3 className="text-base font-bold text-text-primary mb-1">
                  {step.title}
                </h3>
                <p className="text-xs text-text-secondary leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
};

export default LearningJourneySection;
