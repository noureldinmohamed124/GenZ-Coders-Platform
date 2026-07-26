import React from "react";
import { Link } from "react-router-dom";
import { Sparkles, Calendar, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/common/Container";
import { Section } from "@/components/common/Section";
import { Routes } from "@/constants/routes";


export const CTASection: React.FC = () => {
  return (
    <Section variant="default" className="py-20 lg:py-28 relative overflow-hidden">
      <Container>
        <div className="relative rounded-3xl bg-gradient-to-br from-primary via-red-600 to-rose-700 text-white p-8 sm:p-14 lg:p-20 overflow-hidden shadow-2xl">
          {/* Subtle Grid Accent */}
          <div className="absolute inset-0 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:24px_24px] opacity-15 pointer-events-none" />

          <div className="relative z-10 max-w-3xl mx-auto text-center space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md text-xs font-extrabold uppercase tracking-wider text-white border border-white/20">
              <Sparkles className="w-4 h-4" />
              <span>Start Your Journey Today</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight text-white">
              Ready To Transform From Consumer To Creator?
            </h2>

            <p className="text-base sm:text-lg text-white/90 leading-relaxed font-normal">
              Join hundreds of students mastering practical engineering skills, building real-world portfolios, and earning their verified Creator Card.
            </p>

            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to={Routes.Registration} className="w-full sm:w-auto">
                <Button
                  variant="secondary"
                  size="lg"
                  fullWidth
                  className="bg-white text-primary border-none hover:bg-gray-100 shadow-xl"
                  rightIcon={<ArrowRight className="w-4 h-4" />}
                >
                  Register Now
                </Button>
              </Link>

              <Link to={Routes.Consultation} className="w-full sm:w-auto">
                <Button
                  variant="ghost"
                  size="lg"
                  fullWidth
                  className="text-white hover:bg-white/10 hover:text-white border border-white/30"
                  leftIcon={<Calendar className="w-4 h-4" />}
                >
                  Book Free Consultation
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
};

export default CTASection;
