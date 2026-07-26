import React from "react";
import { Container } from "@/components/common/Container";
import { Section } from "@/components/common/Section";
import { SectionTitle } from "@/components/common/SectionTitle";
import { Accordion } from "@/components/ui/Accordion";
import { FAQ_DATA } from "../constants/landingData";

export const FAQSection: React.FC = () => {
  const accordionItems = FAQ_DATA.map((item) => ({
    id: item.id,
    title: item.question,
    content: item.answer,
  }));

  return (
    <Section id="faq" variant="surface">
      <Container size="md">
        <SectionTitle
          badge="Clear Answers"
          title="Frequently Asked Questions"
          subtitle="Everything you need to know about our programs, teaching philosophy, mentorship, and enrollment."
          align="center"
        />

        <Accordion items={accordionItems} defaultOpenId="faq-1" />
      </Container>
    </Section>
  );
};

export default FAQSection;
