import React from "react";
import { motion } from "framer-motion";
import { Award } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/common/Container";
import { Section } from "@/components/common/Section";
import { SectionTitle } from "@/components/common/SectionTitle";
import { STUDENT_PROJECTS } from "../constants/landingData";


export const StudentProjectsSection: React.FC = () => {
  return (
    <Section id="projects" variant="surface">
      <Container>
        <SectionTitle
          badge="Proof of Learning"
          title="Real Projects Built By Real Students"
          subtitle="Explore capstone software, web applications, and games designed, coded, and launched by Gen Z Coders students."
          align="center"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {STUDENT_PROJECTS.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="flex"
            >
              <Card hoverable padded={false} className="flex flex-col justify-between w-full bg-white">
                {/* Visual Banner Header */}
                <div className={`h-48 w-full bg-gradient-to-br ${project.gradient} p-6 flex flex-col justify-between relative overflow-hidden`}>
                  {/* Subtle Background Pattern */}
                  <div className="absolute inset-0 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px] opacity-20 pointer-events-none" />

                  <div className="flex items-center justify-between relative z-10">
                    <Badge variant="neutral" size="sm" className="bg-white/90 text-text-primary backdrop-blur-sm border-none">
                      {project.badge}
                    </Badge>
                    <span className="text-xs font-mono text-white/90 bg-black/30 px-2.5 py-1 rounded-md backdrop-blur-sm">
                      {project.program}
                    </span>
                  </div>

                  <div className="relative z-10 space-y-1">
                    <h4 className="text-xl font-bold text-white tracking-tight drop-shadow-sm">
                      {project.title}
                    </h4>
                    <p className="text-xs text-white/80 font-medium">
                      By {project.studentName} ({project.studentAge})
                    </p>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 sm:p-8 space-y-5 flex-grow flex flex-col justify-between">
                  <p className="text-sm text-text-secondary leading-relaxed">
                    {project.description}
                  </p>

                  {/* Outcome Highlight */}
                  <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 flex items-start gap-2.5">
                    <Award className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <div className="text-xs text-emerald-900 font-semibold">
                      <span className="font-bold">Outcome:</span> {project.outcome}
                    </div>
                  </div>

                  {/* Tech Tools Tags */}
                  <div className="pt-2 border-t border-gray-100 flex flex-wrap items-center gap-1.5">
                    {project.tools.map((tool, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2.5 py-1 rounded-lg bg-surface text-text-primary text-[11px] font-mono font-semibold border border-border"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </Container>
    </Section>
  );
};

export default StudentProjectsSection;
