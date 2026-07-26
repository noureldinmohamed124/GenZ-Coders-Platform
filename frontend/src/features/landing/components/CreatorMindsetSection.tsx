import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Sparkles, ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/common/Container";
import { Section } from "@/components/common/Section";
import { Routes } from "@/constants/routes";

export const CreatorMindsetSection: React.FC = () => {
  return (
    <Section id="mindset" variant="default" className="py-20 lg:py-28">
      <Container>
        <div className="relative rounded-3xl bg-zinc-900 text-white overflow-hidden shadow-2xl p-8 sm:p-12 lg:p-16 border border-zinc-800">
          {/* Subtle Decorative Glow */}
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/20 rounded-full blur-3xl pointer-events-none -z-0" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-7 space-y-6"
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zinc-800 border border-zinc-700 text-xs font-semibold text-primary">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Core Philosophy</span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-white">
                Programming Is Not The Product. <br />
                <span className="text-primary">Creator Mindset Is.</span>
              </h2>

              <p className="text-base sm:text-lg text-zinc-300 leading-relaxed font-normal">
                We believe code is simply the canvas. The real superpower is developing the ability to analyze problems, architect solutions, fail fast, iterate, and build real-world products.
              </p>

              {/* Comparison list */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-2xl bg-zinc-800/80 border border-zinc-700 space-y-2">
                  <div className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                    Traditional Coding Centers
                  </div>
                  <ul className="space-y-1.5 text-xs text-zinc-300">
                    <li className="flex items-center gap-2">
                      <span className="text-rose-400 font-bold">✕</span> Memorizing syntax definitions
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-rose-400 font-bold">✕</span> Passive video lectures
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-rose-400 font-bold">✕</span> Isolated multiple-choice quizzes
                    </li>
                  </ul>
                </div>

                <div className="p-4 rounded-2xl bg-primary/10 border border-primary/30 space-y-2">
                  <div className="text-xs font-bold uppercase tracking-wider text-primary">
                    Gen Z Creator Approach
                  </div>
                  <ul className="space-y-1.5 text-xs text-white">
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-emerald-400" /> Building deployed products
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-emerald-400" /> 1-on-1 Engineering Mentorship
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-emerald-400" /> Verified Creator Card Passport
                    </li>
                  </ul>
                </div>
              </div>

              <div className="pt-4 flex flex-wrap items-center gap-4">
                <Link to={Routes.Registration}>
                  <Button variant="primary" size="lg" rightIcon={<ArrowRight className="w-4 h-4" />}>
                    Start Your Creator Journey
                  </Button>
                </Link>
              </div>
            </motion.div>

            {/* Right Graphic Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="lg:col-span-5"
            >
              <div className="bg-zinc-800/90 rounded-2xl border border-zinc-700 p-6 sm:p-8 space-y-6 shadow-2xl">
                <div className="text-xs font-bold uppercase tracking-widest text-zinc-400 border-b border-zinc-700 pb-3">
                  The Creator Equation
                </div>

                <div className="space-y-4 font-mono text-sm text-zinc-200">
                  <div className="p-3 rounded-xl bg-zinc-900 border border-zinc-700/80 flex items-center justify-between">
                    <span className="text-zinc-400">INPUT:</span>
                    <span className="text-blue-400 font-bold">Structured Logic + Mentorship</span>
                  </div>
                  <div className="p-3 rounded-xl bg-zinc-900 border border-zinc-700/80 flex items-center justify-between">
                    <span className="text-zinc-400">PROCESS:</span>
                    <span className="text-amber-300 font-bold">70% Hands-on Building</span>
                  </div>
                  <div className="p-4 rounded-xl bg-primary/20 border border-primary/40 flex items-center justify-between">
                    <span className="text-primary font-bold">OUTCOME:</span>
                    <span className="text-emerald-300 font-extrabold text-base">CREATOR MINDSET</span>
                  </div>
                </div>

                <div className="text-center text-xs text-zinc-400 italic">
                  "From consumer of tech to creator of products."
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </Container>
    </Section>
  );
};

export default CreatorMindsetSection;
