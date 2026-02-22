"use client";

import React from "react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, Code2, Presentation, ShieldCheck, Newspaper, Terminal } from "lucide-react";
import Link from "next/link";

const resources = [
  {
    title: "Documentation",
    description: "Get started with our comprehensive guides and setup walkthroughs for every service.",
    icon: BookOpen,
    link: "#",
    category: "Guides",
  },
  {
    title: "API Reference",
    description: "Full endpoint specifications and SDK documentation for automated infrastructure management.",
    icon: Code2,
    link: "#",
    category: "Development",
  },
  {
    title: "Case Studies",
    description: "Learn how Fortune 500 companies use ApexCloud to power their mission-critical apps.",
    icon: Presentation,
    link: "#",
    category: "Enterprise",
  },
  {
    title: "Trust Center",
    description: "Real-time system status, security certifications, and compliance documentation.",
    icon: ShieldCheck,
    link: "#",
    category: "Security",
  },
  {
    title: "Engineering Blog",
    description: "Deep dives into cloud architecture, performance tuning, and the future of distributed systems.",
    icon: Newspaper,
    link: "#",
    category: "News",
  },
  {
    title: "CLI & Tooling",
    description: "Download our command-line interface and infrastructure-as-code plugins.",
    icon: Terminal,
    link: "#",
    category: "Development",
  },
];

export default function ResourcesPage() {
  return (
    <div className="flex min-h-screen flex-col font-body">
      <Navbar />
      <main className="flex-1 py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mb-16">
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl mb-6">
              Empowering <span className="text-primary">Innovation</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Explore our technical resources, enterprise insights, and development tools designed to help your team build faster and more securely on ApexCloud.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 mb-24">
            {resources.map((item) => (
              <Card key={item.title} className="group border-border/50 bg-card/30 backdrop-blur-sm transition-all hover:shadow-xl hover:-translate-y-1">
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-primary uppercase tracking-widest">{item.category}</span>
                    <item.icon className="h-6 w-6 text-primary/60 group-hover:text-primary transition-colors" />
                  </div>
                  <CardTitle className="text-xl font-bold">{item.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-6 line-clamp-2">
                    {item.description}
                  </p>
                  <Link href={item.link} className="text-sm font-bold text-primary hover:underline">
                    Access Resource &rarr;
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>

          <section className="rounded-3xl bg-gradient-to-br from-primary/10 via-background to-accent/10 p-8 lg:p-16 border border-border/50">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <h2 className="text-3xl font-bold tracking-tight lg:text-4xl">Weekly Architecture Webinar</h2>
                <p className="text-lg text-muted-foreground">
                  Join our principal architects every Thursday for a deep dive into scalable patterns, security best practices, and live Q&A.
                </p>
                <Link href="/consultation">
                  <button className="mt-4 rounded-md bg-foreground px-6 py-3 font-bold text-background transition-colors hover:bg-foreground/90">
                    Register for Next Session
                  </button>
                </Link>
              </div>
              <div className="relative aspect-video rounded-xl overflow-hidden border border-white/10 shadow-2xl">
                <div className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm">
                  <div className="h-16 w-16 rounded-full bg-primary flex items-center justify-center cursor-pointer hover:scale-110 transition-transform">
                    <div className="ml-1 w-0 h-0 border-t-[10px] border-t-transparent border-l-[18px] border-l-primary-foreground border-b-[10px] border-b-transparent" />
                  </div>
                </div>
                <img 
                  src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=1080" 
                  alt="Webinar preview" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
