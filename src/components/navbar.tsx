"use client";

import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Cloud } from "lucide-react";

export function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <Link href="/" className="flex items-center space-x-2">
            <Cloud className="h-8 w-8 text-primary" />
            <span className="font-headline text-2xl font-bold tracking-tight text-foreground">
              Apex<span className="text-primary">Cloud</span>
            </span>
          </Link>
        </div>
        <div className="hidden md:flex items-center space-x-8">
          <Link href="/#products" className="text-sm font-medium hover:text-primary transition-colors">Products</Link>
          <Link href="/#testimonials" className="text-sm font-medium hover:text-primary transition-colors">Customers</Link>
          <Link href="/pricing" className="text-sm font-medium hover:text-primary transition-colors">Pricing</Link>
          <Link href="/resources" className="text-sm font-medium hover:text-primary transition-colors">Resources</Link>
        </div>
        <div className="flex items-center gap-4">
          <Button variant="ghost" className="hidden sm:inline-flex">Log In</Button>
          <Link href="/consultation">
            <Button variant="default" className="bg-primary text-white hover:bg-primary/90">Get Started</Button>
          </Link>
        </div>
      </div>
    </nav>
  );
}
