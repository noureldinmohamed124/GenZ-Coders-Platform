import React from "react";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/common/Container";
import { Section } from "@/components/common/Section";
import { SectionTitle } from "@/components/common/SectionTitle";
import { TESTIMONIALS_DATA } from "../constants/landingData";

export const TestimonialsSection: React.FC = () => {
  return (
    <Section id="testimonials" variant="default">
      <Container>
        <SectionTitle
          badge="Community Voices"
          title="Loved By Students. Trusted By Parents."
          subtitle="Read honest feedback from parents and students experiencing the transformation from consumer to creator."
          align="center"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS_DATA.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="flex"
            >
              <Card hoverable padded className="flex flex-col justify-between w-full bg-surface border-border">
                <div className="space-y-4">
                  {/* Rating & Quote Icon */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1">
                      {Array.from({ length: item.rating }).map((_, rIdx) => (
                        <Star key={rIdx} className="w-4 h-4 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <Quote className="w-8 h-8 text-primary/20" />
                  </div>

                  {/* Quote Body */}
                  <p className="text-sm text-text-primary leading-relaxed italic font-normal">
                    "{item.quote}"
                  </p>
                </div>

                {/* Author Info */}
                <div className="pt-6 mt-6 border-t border-gray-200 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary text-white flex items-center justify-center font-bold text-sm shadow-subtle shrink-0">
                    {item.avatarText}
                  </div>
                  <div>
                    <div className="text-sm font-bold text-text-primary">{item.name}</div>
                    <div className="flex items-center gap-2 text-xs text-text-secondary">
                      <Badge variant="neutral" size="sm" className="px-2 py-0">
                        {item.role}
                      </Badge>
                      <span>•</span>
                      <span>{item.program}</span>
                    </div>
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

export default TestimonialsSection;
