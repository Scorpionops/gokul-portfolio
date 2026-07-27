"use client";

import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";

const experiences = [
  {
    role: "Teaching & Research Assistant (TRA) – Career Development Coordinator",
    company: "Arifa Institute of Technology",
    period: "July 2026 - Present",
    description: "Coordinating career development initiatives, assisting in research, and guiding students in technology and career paths."
  },
  {
    role: "Personal Assistant to Director",
    company: "ARV Group of Companies",
    period: "April 2025 - July 2026",
    description: "Provided comprehensive executive support to the Director, managing scheduling, correspondence, and strategic administrative tasks."
  },
  {
    role: "Personal Assistant to Managing Director & System Administrator",
    company: "LEEDS HR SOLUTIONS",
    period: "June 2024 - February 2025",
    description: "Managed IT infrastructure and system administration while providing direct executive support to the Managing Director."
  },
  {
    role: "System Administrator",
    company: "ARV Group of Companies",
    period: "July 2020 - April 2024",
    description: "Administered Windows and Linux servers, managed Active Directory, VMware environments, and ensured robust networking and cybersecurity protocols."
  }
];

export function Experience() {
  return (
    <section id="experience" className="py-24 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 md:w-1/3"
        >
          <h2 className="text-3xl md:text-5xl font-bold tracking-tighter mb-4">Experience</h2>
          <div className="w-20 h-1 bg-primary rounded-full mb-6" />
          <p className="text-muted-foreground text-lg">
            My professional journey and the companies I&apos;ve had the pleasure to work with.
          </p>
        </motion.div>

        <div className="md:w-2/3 md:ml-auto relative">
          {/* Vertical Line */}
          <div className="absolute left-[19px] md:left-[39px] top-0 bottom-0 w-[2px] bg-white/10" />

          <div className="space-y-12">
            {experiences.map((exp, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="relative pl-12 md:pl-24"
              >
                {/* Timeline Dot */}
                <div className="absolute left-0 md:left-5 top-1.5 w-10 h-10 rounded-full bg-background border-2 border-primary flex items-center justify-center z-10">
                  <Briefcase className="h-4 w-4 text-primary" />
                </div>

                <div className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-colors">
                  <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-2">
                    <div>
                      <h3 className="text-xl font-bold">{exp.role}</h3>
                      <p className="text-primary font-medium">{exp.company}</p>
                    </div>
                    <span className="text-sm text-muted-foreground font-mono bg-white/5 px-3 py-1 rounded-full w-fit">
                      {exp.period}
                    </span>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    {exp.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
