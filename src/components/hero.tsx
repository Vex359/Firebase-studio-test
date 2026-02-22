"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { ArrowRight, ShieldCheck, Zap, Globe } from "lucide-react";

export function Hero() {
  const heroImg = PlaceHolderImages.find((img) => img.id === "hero-image");

  return (
    <section className="relative overflow-hidden bg-gradient-hero py-20 lg:py-32">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-sm font-semibold text-primary">
              <span className="mr-2">New</span> Enterprise Cloud Platform 2.0
            </div>
            <h1 className="font-headline text-5xl font-extrabold tracking-tight lg:text-7xl">
              Powering the Future of <span className="text-primary">Global Enterprise</span>
            </h1>
            <p className="max-w-xl text-lg text-muted-foreground lg:text-xl">
              ApexCloud provides high-performance, secure, and infinitely scalable cloud infrastructure designed specifically for the rigorous demands of modern enterprise workloads.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row">
              <Link href="/consultation">
                <Button size="lg" className="h-14 bg-accent px-8 text-lg font-bold hover:bg-accent/90 shadow-lg shadow-accent/20 w-full sm:w-auto">
                  Request a Consultation
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/#products">
                <Button size="lg" variant="outline" className="h-14 px-8 text-lg font-bold w-full sm:w-auto">
                  View Infrastructure
                </Button>
              </Link>
            </div>
            <div className="grid grid-cols-3 gap-4 pt-8 border-t border-border">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-primary" />
                <span className="text-sm font-medium">SOX Compliant</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="h-5 w-5 text-primary" />
                <span className="text-sm font-medium">99.99% Uptime</span>
              </div>
              <div className="flex items-center gap-2">
                <Globe className="h-5 w-5 text-primary" />
                <span className="text-sm font-medium">Global Regions</span>
              </div>
            </div>
          </div>
          <div className="relative aspect-video overflow-hidden rounded-2xl border bg-card shadow-2xl lg:aspect-square">
            {heroImg && (
              <Image
                src={heroImg.imageUrl}
                alt={heroImg.description}
                fill
                className="object-cover"
                data-ai-hint={heroImg.imageHint}
                priority
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 rounded-lg bg-background/90 p-4 backdrop-blur-md border border-white/20">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-primary uppercase">Active Infrastructure</p>
                  <p className="text-sm font-medium">London, Singapore, New York</p>
                </div>
                <div className="flex gap-1">
                  <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                  <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                  <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
