"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "./ui/card";
import { Code2, Globe, Laptop, Rocket } from "lucide-react";

const stats = [
  { label: "Years Experience", value: "5+", icon: <Code2 className="h-5 w-5" /> },
  { label: "Projects Completed", value: "50+", icon: <Rocket className="h-5 w-5" /> },
  { label: "Happy Clients", value: "30+", icon: <Globe className="h-5 w-5" /> },
  { label: "Technologies", value: "15+", icon: <Laptop className="h-5 w-5" /> },
];

export function About() {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold tracking-tighter mb-4">About Me</h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h3 className="text-2xl font-semibold">AI Chatbot Developer & System Administrator</h3>
            <p className="text-muted-foreground text-lg leading-relaxed">
              I am an AI Chatbot Developer, System Administrator, and Executive & Personal Secretary with professional experience supporting senior leadership, managing IT infrastructure, and developing modern technology solutions.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed">
              My expertise combines Artificial Intelligence, Agentic AI, MCP, Cloud Computing, System Administration, Executive Operations, and Business Process Management.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed">
              I enjoy building intelligent AI applications, secure IT systems, cloud-based solutions, and modern web applications while continuously learning emerging technologies.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <Card className="bg-white/5 border-white/10 backdrop-blur-md hover:bg-white/10 transition-colors">
                  <CardContent className="p-6 flex flex-col items-center text-center space-y-2">
                    <div className="p-3 bg-primary/20 rounded-full text-primary mb-2">
                      {stat.icon}
                    </div>
                    <h4 className="text-3xl font-bold">{stat.value}</h4>
                    <p className="text-sm text-muted-foreground font-medium">{stat.label}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
