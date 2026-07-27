"use client";

import { motion } from "framer-motion";
import { Award } from "lucide-react";
import { Card, CardContent } from "./ui/card";

const certifications = [
  {
    issuer: "Microsoft Learn",
    items: [
      "Tooling, MCP and Agent Execution Environments",
      "Developing in Agentic AI Systems"
    ]
  },
  {
    issuer: "Google AI",
    items: [
      "AI for App Building",
      "AI for Research and Insights",
      "AI for Brainstorming and Planning",
      "AI for Writing and Communicating"
    ]
  }
];

export function Certifications() {
  return (
    <section id="certifications" className="py-24 relative bg-zinc-950/30">
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold tracking-tighter mb-4">Certifications</h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full mb-6" />
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Continuous learning and professional validations of my expertise.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {certifications.map((cert, idx) => (
            <motion.div
              key={cert.issuer}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
            >
              <Card className="bg-white/5 border-white/10 backdrop-blur-sm h-full hover:border-primary/50 transition-colors">
                <CardContent className="p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 bg-primary/20 rounded-lg text-primary">
                      <Award className="h-6 w-6" />
                    </div>
                    <h3 className="text-2xl font-bold">{cert.issuer}</h3>
                  </div>
                  <ul className="space-y-4">
                    {cert.items.map((item, itemIdx) => (
                      <li key={itemIdx} className="flex items-start gap-3">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                        <span className="text-muted-foreground">{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
