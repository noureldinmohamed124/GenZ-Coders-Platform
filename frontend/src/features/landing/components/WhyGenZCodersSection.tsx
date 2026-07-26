import React from "react";
import { motion } from "framer-motion";
import { Code2, FolderGit2, UserCheck, CreditCard, Terminal, Briefcase } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/common/Container";
import { Section } from "@/components/common/Section";
import { SectionTitle } from "@/components/common/SectionTitle";
import { DIFFERENTIATORS_DATA } from "../constants/landingData";

const iconMap: Record<string, React.ReactNode> = {
  Code2: <Code2 className="w-6 h-6 text-primary" />,
  FolderGit2: <FolderGit2 className="w-6 h-6 text-primary" />,
  UserCheck: <UserCheck className="w-6 h-6 text-primary" />,
  CreditCard: <CreditCard className="w-6 h-6 text-primary" />,
  Terminal: <Terminal className="w-6 h-6 text-primary" />,
  Briefcase: <Briefcase className="w-6 h-6 text-primary" />,
};

export const WhyGenZCodersSection: React.FC = () => {
  return (
    <Section id="why-us" variant="surface">
      <Container>
        <SectionTitle
          badge="Why Choose Us"
          title="Built Differently Than Generic Coding Centers"
          subtitle="We don't teach students to memorize syntax. We train them to think like software engineers, solve complex problems, and build real products."
          align="center"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {DIFFERENTIATORS_DATA.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
            >
              <Card hoverable padded className="h-full space-y-4 bg-white">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-2xl bg-primary-light flex items-center justify-center shadow-subtle">
                    {iconMap[item.iconName]}
                  </div>
                  {item.highlight && (
                    <Badge variant="neutral" size="sm">
                      {item.highlight}
                    </Badge>
                  )}
                </div>

                <h3 className="text-xl font-bold text-text-primary tracking-tight">
                  {item.title}
                </h3>

                <p className="text-sm text-text-secondary leading-relaxed">
                  {item.description}
                </p>
              </Card>
            </motion.div>
          ))}
        </div>
      </Container>
    </Section>
  );
};

export default WhyGenZCodersSection;
