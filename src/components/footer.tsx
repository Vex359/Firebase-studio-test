
"use client";

import React from "react";
import Link from "next/link";
import { Cloud, Twitter, Linkedin, Github } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t bg-background py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Link href="/" className="flex items-center space-x-2">
              <Cloud className="h-6 w-6 text-primary" />
              <span className="font-headline text-xl font-bold tracking-tight">ApexCloud</span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed">
              The next-generation cloud infrastructure platform built for enterprise reliability and innovation.
            </p>
            <div className="flex space-x-4">
              <Twitter className="h-5 w-5 cursor-pointer text-muted-foreground hover:text-primary" />
              <Linkedin className="h-5 w-5 cursor-pointer text-muted-foreground hover:text-primary" />
              <Github className="h-5 w-5 cursor-pointer text-muted-foreground hover:text-primary" />
            </div>
          </div>
          <div>
            <h3 className="mb-4 font-bold">Products</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/#products" className="hover:text-primary">Compute Engine</Link></li>
              <li><Link href="/#products" className="hover:text-primary">Global Storage</Link></li>
              <li><Link href="/#products" className="hover:text-primary">Managed Databases</Link></li>
              <li><Link href="/#products" className="hover:text-primary">AI & Analytics</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="mb-4 font-bold">Resources</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/resources" className="hover:text-primary">Documentation</Link></li>
              <li><Link href="/resources" className="hover:text-primary">API Reference</Link></li>
              <li><Link href="/pricing" className="hover:text-primary">Pricing Calculator</Link></li>
              <li><Link href="/resources" className="hover:text-primary">Case Studies</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="mb-4 font-bold">Legal</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="#" className="hover:text-primary">Privacy Policy</Link></li>
              <li><Link href="#" className="hover:text-primary">Terms of Service</Link></li>
              <li><Link href="#" className="hover:text-primary">Compliance</Link></li>
              <li><Link href="#" className="hover:text-primary">Trust Center</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-16 border-t pt-8 text-center text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} ApexCloud Infrastructure Inc. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
