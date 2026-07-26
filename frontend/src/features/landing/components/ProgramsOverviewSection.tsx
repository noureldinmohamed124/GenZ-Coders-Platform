import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Users, Target } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/common/Container";
import { Section } from "@/components/common/Section";
import { SectionTitle } from "@/components/common/SectionTitle";
import { PROGRAMS_DATA } from "../constants/landingData";
import { Routes } from "@/constants/routes";

export const ProgramsOverviewSection: React.FC = () => {
  return (
    <Section id="programs" variant="default">
      <Container>
        <SectionTitle
          badge="Learning Paths"
          title="Programs Designed For Every Stage"
          subtitle="Structured, project-based learning tracks tailored for young minds, school students, and future software engineers."
          align="center"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROGRAMS_DATA.map((program, index) => (
            <motion.div
              key={program.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="flex"
            >
              <Card hoverable padded className="flex flex-col justify-between w-full relative">
                <div className="space-y-6">
                  {/* Top Badge & Age */}
                  <div className="flex items-center justify-between">
                    <Badge variant={index === 1 ? "primary" : "neutral"} size="md">
                      {program.badge}
                    </Badge>
                    <span className="text-xs font-semibold text-text-secondary">
                      {program.ageGroup}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <div>
                    <h3 className="text-2xl font-bold text-text-primary tracking-tight mb-2">
                      {program.name}
                    </h3>
                    <p className="text-sm text-text-secondary leading-relaxed">
                      {program.description}
                    </p>
                  </div>

                  {/* Target Audience */}
                  <div className="p-3 bg-surface rounded-xl border border-border space-y-1">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-text-primary">
                      <Users className="w-3.5 h-3.5 text-primary" />
                      <span>Target Audience</span>
                    </div>
                    <p className="text-xs text-text-secondary">{program.targetAudience}</p>
                  </div>

                  {/* Main Outcome */}
                  <div className="p-3 bg-primary-light/40 rounded-xl border border-primary/20 space-y-1">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-primary">
                      <Target className="w-3.5 h-3.5" />
                      <span>Main Learning Outcome</span>
                    </div>
                    <p className="text-xs text-text-primary font-medium">{program.mainOutcome}</p>
                  </div>

                  {/* Key Feature Bullets */}
                  <div className="space-y-2 pt-2">
                    <div className="text-xs font-bold uppercase tracking-wider text-text-secondary">
                      Key Highlights
                    </div>
                    <ul className="space-y-2">
                      {program.features.map((feat, fIdx) => (
                        <li key={fIdx} className="flex items-center gap-2 text-xs font-medium text-text-primary">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Explore CTA */}
                <div className="pt-8 mt-6 border-t border-gray-100">
                  <Link to={Routes.Programs}>
                    <Button
                      variant={index === 1 ? "primary" : "secondary"}
                      fullWidth
                      size="md"
                      rightIcon={<ArrowRight className="w-4 h-4" />}
                    >
                      {program.ctaText}
                    </Button>
                  </Link>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </Container>
    </Section>
  );
};

export default ProgramsOverviewSection;
