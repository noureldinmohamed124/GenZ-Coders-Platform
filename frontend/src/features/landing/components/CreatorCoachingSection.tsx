import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { UserCheck, ShieldCheck, HeartHandshake, TrendingUp, Sparkles } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/common/Container";
import { Section } from "@/components/common/Section";
import { Routes } from "@/constants/routes";


export const CreatorCoachingSection: React.FC = () => {
  const coachingPillars = [
    {
      icon: <UserCheck className="w-6 h-6 text-primary" />,
      title: "1-on-1 Engineering Support",
      description: "Direct access to experienced software engineers who review pull requests and clarify complex code concepts.",
    },
    {
      icon: <TrendingUp className="w-6 h-6 text-primary" />,
      title: "Continuous Progress Tracking",
      description: "Milestones are measured through tangible project deliverables rather than arbitrary test scores.",
    },
    {
      icon: <HeartHandshake className="w-6 h-6 text-primary" />,
      title: "Confidence & Problem Solving",
      description: "We help students navigate bugs and roadblocks independently, turning frustration into creative resilience.",
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-primary" />,
      title: "Parental Insights & Reports",
      description: "Transparent, actionable update reports showing parents exactly what skills their children are mastering.",
    },
  ];

  return (
    <Section id="coaching" variant="default">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column Text */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6 space-y-6"
          >
            <Badge variant="primary" size="md" icon={<Sparkles className="w-3.5 h-3.5" />}>
              1-on-1 Mentorship Layer
            </Badge>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-text-primary tracking-tight leading-tight">
              Personalized <span className="text-primary">Creator Coaching</span> For Every Student
            </h2>

            <p className="text-base sm:text-lg text-text-secondary leading-relaxed font-normal">
              Self-paced tutorials fail because students get stuck and lose confidence. Creator Coaching bridges the gap with live 1-on-1 engineering guidance tailored to each student’s pace.
            </p>

            <div className="pt-2">
              <Link to={Routes.Consultation}>
                <Button variant="primary" size="lg">
                  Book A Mentorship Consultation
                </Button>
              </Link>
            </div>
          </motion.div>

          {/* Right Column Pillars Grid */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            {coachingPillars.map((pillar, idx) => (
              <Card key={idx} hoverable padded className="space-y-3 bg-surface border-border">
                <div className="w-12 h-12 rounded-2xl bg-white border border-border flex items-center justify-center shadow-subtle">
                  {pillar.icon}
                </div>
                <h3 className="text-lg font-bold text-text-primary">
                  {pillar.title}
                </h3>
                <p className="text-xs text-text-secondary leading-relaxed">
                  {pillar.description}
                </p>
              </Card>
            ))}
          </motion.div>
        </div>
      </Container>
    </Section>
  );
};

export default CreatorCoachingSection;
