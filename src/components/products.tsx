
"use client";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Server, Database, BrainCircuit, Box, Shield, Network } from "lucide-react";

const products = [
  {
    title: "Apex Compute",
    description: "Elastic virtual machines with high memory and dedicated CPU options for heavy computational tasks.",
    price: "$0.008/hr",
    icon: Server,
    color: "text-blue-500",
  },
  {
    title: "Global DB",
    description: "Fully managed multi-region relational and NoSQL databases with zero-downtime failover.",
    price: "$12/mo",
    icon: Database,
    color: "text-purple-500",
  },
  {
    title: "Neural AI Engine",
    description: "Train and deploy machine learning models at scale with integrated GPU acceleration.",
    price: "From $0.45/hr",
    icon: BrainCircuit,
    color: "text-emerald-500",
  },
  {
    title: "Apex Storage",
    description: "Unified object, block, and file storage with enterprise-grade encryption and deduplication.",
    price: "$0.02/GB",
    icon: Box,
    color: "text-orange-500",
  },
  {
    title: "SafeShield",
    description: "Advanced DDoS protection, WAF, and identity management integrated into every layer.",
    price: "Custom",
    icon: Shield,
    color: "text-red-500",
  },
  {
    title: "Mesh Network",
    description: "Low-latency global private networking with automatic software-defined routing.",
    price: "Free tier available",
    icon: Network,
    color: "text-indigo-500",
  },
];

export function Products() {
  return (
    <section id="products" className="py-24 bg-background">
      <div className="container mx-auto px-4 text-center">
        <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl mb-4">
          Enterprise Solutions for Every Scale
        </h2>
        <p className="mx-auto max-w-2xl text-lg text-muted-foreground mb-16">
          Everything you need to build, deploy, and scale your applications on the most reliable global network.
        </p>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {products.map((product, idx) => (
            <Card key={idx} className="group flex flex-col items-start text-left transition-all hover:shadow-xl hover:-translate-y-1">
              <CardHeader className="w-full">
                <div className={`mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-muted transition-colors group-hover:bg-primary/10`}>
                  <product.icon className={`h-6 w-6 ${product.color}`} />
                </div>
                <CardTitle className="font-headline text-xl font-bold">{product.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex-1">
                <p className="text-muted-foreground leading-relaxed mb-4">{product.description}</p>
                <div className="inline-flex items-center rounded-md bg-muted px-2.5 py-0.5 text-xs font-semibold">
                  Starting at {product.price}
                </div>
              </CardContent>
              <CardFooter className="w-full">
                <Button variant="link" className="p-0 font-bold text-primary hover:no-underline">
                  Learn more &rarr;
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
