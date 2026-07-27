"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardFooter, CardHeader } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { ExternalLink, Github } from "lucide-react";
import Link from "next/link";

const projects = [
  {
    title: "Premium Portfolio Website",
    description: "A premium personal portfolio website built with modern web technologies to showcase professional experience, skills, and projects.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    github: "https://github.com/Scorpionops",
    live: "#",
    gradient: "from-blue-500/20 to-purple-500/20"
  },
  {
    title: "AI Chatbot",
    description: "Intelligent chatbot application leveraging advanced AI models for natural language processing and automated responses. (Description placeholder)",
    tags: ["AI", "Prompt Engineering", "Python"],
    github: "https://github.com/Scorpionops",
    live: "#",
    gradient: "from-emerald-500/20 to-teal-500/20"
  },
  {
    title: "ARIX Campus",
    description: "Comprehensive campus management and educational technology solution. (Description placeholder)",
    tags: ["Web App", "Management System"],
    github: "https://github.com/Scorpionops",
    live: "#",
    gradient: "from-orange-500/20 to-red-500/20"
  },
  {
    title: "AWS Learning Labs",
    description: "Cloud computing infrastructure projects demonstrating proficiency with AWS EC2, IAM, S3, and VPC configurations. (Description placeholder)",
    tags: ["AWS", "Cloud Infrastructure"],
    github: "https://github.com/Scorpionops",
    live: "#",
    gradient: "from-pink-500/20 to-rose-500/20"
  },
  {
    title: "Cybersecurity Practice Labs",
    description: "Security assessment and penetration testing projects utilizing tools like Burp Suite to identify and mitigate vulnerabilities like XSS. (Description placeholder)",
    tags: ["Cybersecurity", "OWASP", "Burp Suite"],
    github: "https://github.com/Scorpionops",
    live: "#",
    gradient: "from-indigo-500/20 to-cyan-500/20"
  }
];

export function Projects() {
  return (
    <section id="projects" className="py-24 bg-zinc-950/50 border-y border-white/5">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold tracking-tighter mb-4">Featured Projects</h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full mb-6" />
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            A selection of my recent work. I build things that are fast, accessible, and designed to solve real problems.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <Card className="h-full flex flex-col overflow-hidden bg-white/5 border-white/10 hover:border-white/20 transition-all duration-300 group hover:-translate-y-2">
                {/* Simulated Image Area with Gradient */}
                <div className={`h-48 w-full bg-gradient-to-br ${project.gradient} relative overflow-hidden flex items-center justify-center`}>
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors z-10" />
                  <span className="text-white/30 font-mono text-xl z-0">{project.title} Preview</span>
                </div>

                <CardHeader>
                  <h3 className="text-2xl font-bold group-hover:text-primary transition-colors">{project.title}</h3>
                </CardHeader>
                <CardContent className="flex-1">
                  <p className="text-muted-foreground mb-6">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, tagIdx) => (
                      <Badge key={tagIdx} variant="outline" className="bg-white/5 border-white/10">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
                <CardFooter className="gap-4 pt-4 border-t border-white/5">
                  <Button asChild variant="outline" size="sm" className="flex-1 border-white/10 hover:bg-white/10">
                    <Link href={project.github} target="_blank">
                      <Github className="mr-2 h-4 w-4" /> Code
                    </Link>
                  </Button>
                  <Button asChild size="sm" className="flex-1 bg-primary/20 text-primary hover:bg-primary hover:text-primary-foreground border border-primary/50">
                    <Link href={project.live} target="_blank">
                      <ExternalLink className="mr-2 h-4 w-4" /> Live Demo
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
