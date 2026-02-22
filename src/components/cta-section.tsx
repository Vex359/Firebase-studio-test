"use client";

import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Calendar } from "lucide-react";

export function CTASection() {
  return (
    <section className="relative overflow-hidden py-24">
      <div className="container mx-auto px-4 text-center">
        <div className="relative z-10 mx-auto max-w-4xl rounded-3xl bg-primary px-8 py-16 text-primary-foreground shadow-2xl lg:py-24">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_right,rgba(191,0,255,0.3),transparent)]" />
          <h2 className="mb-6 font-headline text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl text-white">
            Ready to Accelerate Your Enterprise?
          </h2>
          <p className="mx-auto mb-10 max-w-2xl text-lg text-primary-foreground/90 lg:text-xl">
            Join thousands of businesses that trust ApexCloud for their mission-critical infrastructure. Book a strategy session with our cloud architects today.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link href="/consultation">
              <Button size="lg" variant="secondary" className="h-16 px-10 text-lg font-bold shadow-xl">
                <Calendar className="mr-2 h-5 w-5" />
                Request a Consultation
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="h-16 border-white/30 bg-white/10 px-10 text-lg font-bold text-white hover:bg-white/20">
              Talk to Sales
            </Button>
          </div>
          <p className="mt-8 text-sm font-medium text-primary-foreground/70">
            No credit card required. Free architecture review included.
          </p>
        </div>
      </div>
    </section>
  );
}
