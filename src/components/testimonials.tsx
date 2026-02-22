
"use client";

import React from "react";
import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Card, CardContent } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Quote } from "lucide-react";

const testimonials = [
  {
    quote: "ApexCloud transformed our deployment pipeline. We saw a 40% reduction in infrastructure costs within the first quarter.",
    author: "Sarah Jenkins",
    role: "CTO at TechCorp",
    logoId: "logo-techcorp",
  },
  {
    quote: "The reliability and global presence of ApexCloud allowed us to expand into three new markets with zero infrastructure lag.",
    author: "Michael Chen",
    role: "Head of Infrastructure, Global Logistics",
    logoId: "logo-global",
  },
  {
    quote: "Security is non-negotiable for us. ApexCloud's compliance certifications made the audit process seamless and stress-free.",
    author: "Elena Rodriguez",
    role: "Security Lead, FinSafe",
    logoId: "logo-finsafe",
  },
  {
    quote: "Scaling our AI training models on ApexCloud was effortless. The GPU performance is significantly better than our previous provider.",
    author: "David Wu",
    role: "Founder, EcoStream",
    logoId: "logo-ecostream",
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="bg-muted py-24">
      <div className="container mx-auto px-4 text-center">
        <h2 className="font-headline text-3xl font-bold tracking-tight mb-16">
          Trusted by Industry Leaders
        </h2>
        <div className="mx-auto max-w-5xl px-8">
          <Carousel className="w-full">
            <CarouselContent>
              {testimonials.map((t, idx) => {
                const logo = PlaceHolderImages.find(img => img.id === t.logoId);
                return (
                  <CarouselItem key={idx}>
                    <Card className="border-none bg-transparent shadow-none">
                      <CardContent className="flex flex-col items-center p-6 text-center">
                        <Quote className="mb-6 h-10 w-10 text-primary/20" />
                        <p className="mb-8 font-headline text-2xl font-medium italic leading-relaxed text-foreground/90 lg:text-3xl">
                          "{t.quote}"
                        </p>
                        <div className="mb-6 flex h-16 w-32 items-center justify-center grayscale transition-all hover:grayscale-0">
                          {logo && (
                            <Image
                              src={logo.imageUrl}
                              alt={logo.description}
                              width={128}
                              height={64}
                              className="object-contain"
                              data-ai-hint={logo.imageHint}
                            />
                          )}
                        </div>
                        <div className="space-y-1">
                          <p className="font-bold">{t.author}</p>
                          <p className="text-sm text-muted-foreground">{t.role}</p>
                        </div>
                      </CardContent>
                    </Card>
                  </CarouselItem>
                );
              })}
            </CarouselContent>
            <CarouselPrevious className="-left-12" />
            <CarouselNext className="-right-12" />
          </Carousel>
        </div>
      </div>
    </section>
  );
}
