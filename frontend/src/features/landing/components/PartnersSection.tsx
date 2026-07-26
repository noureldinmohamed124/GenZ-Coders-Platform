import React from "react";
import { Container } from "@/components/common/Container";
import { PARTNERS_DATA } from "../constants/landingData";
import { ShieldCheck, Award } from "lucide-react";

export const PartnersSection: React.FC = () => {
  return (
    <section className="bg-surface border-y border-border py-10">
      <Container>
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 md:gap-12">
          {/* Label */}
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-text-secondary shrink-0">
            <ShieldCheck className="w-4 h-4 text-primary" />
            <span>Trusted Industry & Educational Partners</span>
          </div>

          {/* Logos Display Grid */}
          <div className="flex flex-wrap items-center justify-center md:justify-end gap-8 md:gap-16 w-full">
            {PARTNERS_DATA.map((partner) => (
              <div
                key={partner.id}
                className="flex items-center gap-3 grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all duration-300 group cursor-pointer"
              >
                <div className="w-9 h-9 rounded-xl bg-white border border-border flex items-center justify-center text-primary font-black shadow-subtle group-hover:scale-105 transition-transform">
                  <Award className="w-5 h-5 text-primary" />
                </div>
                <div className="flex flex-col">
                  <span className="font-extrabold text-base tracking-wider text-text-primary">
                    {partner.logoText}
                  </span>
                  <span className="text-[10px] text-text-secondary font-medium">
                    {partner.name}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};

export default PartnersSection;
