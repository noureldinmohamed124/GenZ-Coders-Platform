import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Sparkles, Calendar, ArrowRight, Code, ShieldCheck, Cpu } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/common/Container";
import { Section } from "@/components/common/Section";
import { Routes } from "@/constants/routes";

export const HeroSection: React.FC = () => {
  return (
    <Section padding="none" className="relative overflow-hidden bg-white pt-10 pb-20 sm:pt-16 sm:pb-28 lg:pt-20 lg:pb-32">
      {/* Decorative Subtle Background Grids */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#f0f0f0_1px,transparent_1px),linear-gradient(to_bottom,#f0f0f0_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-60 pointer-events-none" />

      {/* Subtle Glow Circle */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-light/40 rounded-full blur-3xl pointer-events-none -z-10" />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Headlines & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 space-y-6 text-center lg:text-left"
          >
            {/* Top Badge */}
            <div className="inline-flex items-center gap-2">
              <Badge variant="primary" size="md" icon={<Sparkles className="w-3.5 h-3.5" />}>
                From Consumer To Creator
              </Badge>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-text-primary tracking-tight leading-[1.1]">
              Don’t Just Use Technology.{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-red-600 to-rose-700">
                Build It.
              </span>
            </h1>

            {/* Supporting Description */}
            <p className="text-lg sm:text-xl text-text-secondary leading-relaxed max-w-2xl mx-auto lg:mx-0 font-normal">
              Gen Z Coders is Egypt’s leading project-based programming academy. We equip students aged 8 to university level with real engineering skills, 1-on-1 mentorship, and a Creator Mindset.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <Link to={Routes.Registration} className="w-full sm:w-auto">
                <Button
                  variant="primary"
                  size="lg"
                  fullWidth
                  rightIcon={<ArrowRight className="w-4 h-4" />}
                >
                  Register Now
                </Button>
              </Link>

              <Link to={Routes.Consultation} className="w-full sm:w-auto">
                <Button
                  variant="secondary"
                  size="lg"
                  fullWidth
                  leftIcon={<Calendar className="w-4 h-4 text-primary" />}
                >
                  Book Free Consultation
                </Button>
              </Link>
            </div>

            {/* Trust Badges Bar */}
            <div className="pt-8 border-t border-gray-100 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs text-text-secondary font-medium">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>1-on-1 Creator Coaching</span>
              </div>
              <div className="flex items-center gap-2">
                <Code className="w-4 h-4 text-primary" />
                <span>100% Project-Based</span>
              </div>
              <div className="flex items-center gap-2">
                <Cpu className="w-4 h-4 text-blue-600" />
                <span>Verified Creator Card</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Premium Interactive Mockup Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Outer Card Wrapper */}
              <div className="bg-white rounded-2xl border border-border shadow-2xl p-6 sm:p-8 space-y-6 relative overflow-hidden">
                {/* Visual Header */}
                <div className="flex items-center justify-between border-b border-gray-100 pb-4">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-red-400" />
                    <span className="w-3 h-3 rounded-full bg-yellow-400" />
                    <span className="w-3 h-3 rounded-full bg-green-400" />
                    <span className="text-xs font-mono text-text-secondary ml-2">
                      creator_mindset.py
                    </span>
                  </div>
                  <Badge variant="success" size="sm">
                    LIVE DEMO
                  </Badge>
                </div>

                {/* Code Snippet Card */}
                <div className="bg-zinc-900 rounded-xl p-4 font-mono text-xs sm:text-sm text-zinc-200 leading-relaxed shadow-inner">
                  <div className="text-zinc-500"># Gen Z Coders Mindset Transformation</div>
                  <div><span className="text-purple-400">class</span> <span className="text-yellow-300">Student</span>:</div>
                  <div className="pl-4"><span className="text-purple-400">def</span> <span className="text-blue-400">__init__</span>(self):</div>
                  <div className="pl-8 text-emerald-400">self.mindset = <span className="text-amber-300">"CREATOR"</span></div>
                  <div className="pl-8 text-emerald-400">self.projects_built = <span className="text-rose-400">12</span></div>
                  <div className="pl-4"><span className="text-purple-400">def</span> <span className="text-blue-400">launch</span>(self):</div>
                  <div className="pl-8 text-emerald-300">return <span className="text-amber-300">"From Consumer to Tech Creator 🚀"</span></div>
                </div>

                {/* Stat Badge Card */}
                <div className="bg-surface rounded-xl p-4 border border-border flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-primary-light flex items-center justify-center text-primary font-bold">
                      98%
                    </div>
                    <div>
                      <div className="text-xs text-text-secondary font-medium">Practical Outcome Rate</div>
                      <div className="text-sm font-bold text-text-primary">Real Deployed Projects</div>
                    </div>
                  </div>
                  <div className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                    Verified
                  </div>
                </div>
              </div>

              {/* Floating Accent Badge 1 */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                className="absolute -top-4 -right-4 bg-white border border-border shadow-lg rounded-xl p-3 flex items-center gap-3 hidden sm:flex"
              >
                <div className="w-8 h-8 rounded-lg bg-emerald-500 text-white flex items-center justify-center text-xs font-bold">
                  ✓
                </div>
                <div className="text-xs">
                  <div className="font-bold text-text-primary">Creator Card</div>
                  <div className="text-text-secondary">Skills Verified</div>
                </div>
              </motion.div>

              {/* Floating Accent Badge 2 */}
              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
                className="absolute -bottom-4 -left-4 bg-white border border-border shadow-lg rounded-xl p-3 flex items-center gap-3 hidden sm:flex"
              >
                <div className="w-8 h-8 rounded-lg bg-primary text-white flex items-center justify-center text-xs font-bold">
                  1:1
                </div>
                <div className="text-xs">
                  <div className="font-bold text-text-primary">Creator Coaching</div>
                  <div className="text-text-secondary">Engineering Mentorship</div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </Container>
    </Section>
  );
};

export default HeroSection;
