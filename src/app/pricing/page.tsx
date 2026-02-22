"use client";

import React from "react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Check, Info } from "lucide-react";
import Link from "next/link";

const tiers = [
  {
    name: "Startup",
    price: "$0",
    description: "Perfect for prototyping and early-stage development.",
    features: [
      "Shared CPU cores",
      "5GB SSD Storage",
      "Global Edge Network",
      "Community Support",
      "Basic Analytics",
    ],
    cta: "Start for Free",
    variant: "outline" as const,
  },
  {
    name: "Professional",
    price: "$49",
    period: "/mo",
    description: "Built for scaling applications with consistent traffic.",
    features: [
      "Dedicated CPU cores",
      "50GB NVMe Storage",
      "Priority Global Routing",
      "24/7 Email Support",
      "Advanced AI Engine access",
      "Custom Domains",
    ],
    cta: "Get Started",
    variant: "default" as const,
    highlight: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "Advanced controls and security for global organizations.",
    features: [
      "Infinite Scalability",
      "Isolated Infrastructure",
      "Direct Architect Access",
      "99.999% Uptime SLA",
      "SSO & Advanced Security",
      "Custom Compliance (HIPAA/GDPR)",
    ],
    cta: "Contact Sales",
    variant: "secondary" as const,
  },
];

export default function PricingPage() {
  return (
    <div className="flex min-h-screen flex-col font-body">
      <Navbar />
      <main className="flex-1 bg-gradient-hero py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 space-y-4">
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl">
              Transparent Pricing for <span className="text-primary">Global Scale</span>
            </h1>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Predictable costs with no hidden fees. Scale your infrastructure as you grow with our flexible billing tiers.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {tiers.map((tier) => (
              <Card 
                key={tier.name} 
                className={`relative flex flex-col border-border/50 bg-card/50 backdrop-blur-sm transition-all hover:border-primary/50 ${
                  tier.highlight ? "ring-2 ring-primary border-primary shadow-2xl shadow-primary/10" : ""
                }`}
              >
                {tier.highlight && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-primary px-4 py-1 text-xs font-bold text-primary-foreground">
                    MOST POPULAR
                  </div>
                )}
                <CardHeader>
                  <CardTitle className="text-2xl font-bold">{tier.name}</CardTitle>
                  <div className="flex items-baseline gap-1 pt-2">
                    <span className="text-4xl font-extrabold">{tier.price}</span>
                    {tier.period && <span className="text-muted-foreground">{tier.period}</span>}
                  </div>
                  <p className="text-sm text-muted-foreground pt-4 leading-relaxed">
                    {tier.description}
                  </p>
                </CardHeader>
                <CardContent className="flex-1">
                  <ul className="space-y-4 pt-4">
                    {tier.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3 text-sm">
                        <Check className="h-5 w-5 shrink-0 text-primary" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter className="pt-8">
                  <Link href="/consultation" className="w-full">
                    <Button variant={tier.variant} className="w-full h-12 font-bold text-base">
                      {tier.cta}
                    </Button>
                  </Link>
                </CardFooter>
              </Card>
            ))}
          </div>

          <div className="mt-24 rounded-2xl bg-muted/30 p-8 border border-border/50 max-w-4xl mx-auto">
            <div className="flex items-center gap-3 mb-6">
              <Info className="h-6 w-6 text-primary" />
              <h3 className="text-xl font-bold text-foreground">Usage-Based Pricing</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <p className="font-bold">Egress Traffic</p>
                <p className="text-sm text-muted-foreground">First 100GB free globally, then $0.08 per GB.</p>
              </div>
              <div className="space-y-2">
                <p className="font-bold">Managed Databases</p>
                <p className="text-sm text-muted-foreground">Instances starting at $0.012 per hour, prorated to the second.</p>
              </div>
              <div className="space-y-2">
                <p className="font-bold">AI Compute</p>
                <p className="text-sm text-muted-foreground">GPU-accelerated instances starting at $0.45 per node/hr.</p>
              </div>
              <div className="space-y-2">
                <p className="font-bold">Storage Snapshots</p>
                <p className="text-sm text-muted-foreground">$0.05 per GB-month for automated backups.</p>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
