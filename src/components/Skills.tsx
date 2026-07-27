"use client";

import { motion } from "framer-motion";
import { Badge } from "./ui/badge";

const skillCategories = [
  {
    title: "Artificial Intelligence",
    skills: ["AI Chatbot Development", "Agentic AI", "MCP", "Prompt Engineering", "AI Automation"]
  },
  {
    title: "Cloud Computing",
    skills: ["AWS", "EC2", "IAM", "S3", "VPC"]
  },
  {
    title: "Programming",
    skills: ["JavaScript", "TypeScript", "Python", "React", "Next.js", "Tailwind CSS"]
  },
  {
    title: "System Administration",
    skills: ["Windows Server", "Linux", "Active Directory", "VMware", "Networking"]
  },
  {
    title: "Cybersecurity",
    skills: ["OWASP", "Burp Suite", "XSS", "Authentication Security"]
  },
  {
    title: "Executive Operations",
    skills: ["Executive & Personal Secretary", "Executive Support", "Calendar Management", "Business Correspondence", "Documentation", "Travel Coordination", "Stakeholder Communication", "Meeting Coordination"]
  }
];

export function Skills() {
  return (
    <section id="skills" className="py-24 bg-zinc-950/50 border-y border-white/5 relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.02),transparent_50%)] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold tracking-tighter mb-4">Core Competencies</h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full mb-6" />
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            A comprehensive overview of the technologies, disciplines, and skills I leverage to deliver comprehensive solutions.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:border-white/20 transition-all group"
            >
              <h3 className="text-2xl font-semibold mb-6 group-hover:text-primary transition-colors">{category.title}</h3>
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill, skillIdx) => (
                  <motion.div
                    key={skill}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: (idx * 0.1) + (skillIdx * 0.05) }}
                  >
                    <Badge variant="secondary" className="px-3 py-1.5 text-sm bg-white/5 hover:bg-white/10 text-white/90 border-white/10">
                      {skill}
                    </Badge>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
