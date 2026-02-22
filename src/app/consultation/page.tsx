"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { CheckCircle2, Cloud, Shield, Zap } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function ConsultationPage() {
  const { toast } = useToast();
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    setIsSubmitted(true);
    toast({
      title: "Request Received",
      description: "Our enterprise architect team will contact you within 24 hours.",
    });
  };

  return (
    <div className="flex min-h-screen flex-col font-body">
      <Navbar />
      <main className="flex-1 bg-gradient-hero py-20 lg:py-32">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div className="space-y-8">
              <h1 className="text-5xl font-extrabold tracking-tight lg:text-7xl">
                Elevate Your <span className="text-primary">Infrastructure</span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-lg">
                Book a strategy session with an ApexCloud Solutions Architect to discuss your requirements, optimize costs, and plan your migration.
              </p>

              <div className="space-y-6 pt-8">
                {[
                  { icon: Zap, title: "Architecture Review", desc: "Expert assessment of your current stack." },
                  { icon: Shield, title: "Security Audit", desc: "Compliance and vulnerability strategy." },
                  { icon: Cloud, title: "Cost Optimization", desc: "Identify and eliminate cloud waste." },
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-4">
                    <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                      <item.icon className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg">{item.title}</h3>
                      <p className="text-muted-foreground">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <Card className="border-border/50 shadow-2xl bg-card/50 backdrop-blur-md">
              <CardHeader className="p-8">
                <CardTitle className="text-2xl font-bold">Request a Consultation</CardTitle>
                <CardDescription>
                  Tell us about your project and we'll connect you with the right specialist.
                </CardDescription>
              </CardHeader>
              <CardContent className="p-8 pt-0">
                {isSubmitted ? (
                  <div className="py-12 text-center space-y-4 animate-in fade-in zoom-in duration-500">
                    <CheckCircle2 className="h-16 w-16 text-primary mx-auto" />
                    <h2 className="text-2xl font-bold tracking-tight">Success!</h2>
                    <p className="text-muted-foreground">
                      Your request has been sent. Our team is already looking into your details.
                    </p>
                    <Button variant="outline" onClick={() => setIsSubmitted(false)} className="mt-4">
                      Submit Another Request
                    </Button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="firstName">First Name</Label>
                        <Input id="firstName" placeholder="Jane" required />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="lastName">Last Name</Label>
                        <Input id="lastName" placeholder="Doe" required />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Work Email</Label>
                      <Input id="email" type="email" placeholder="jane@enterprise.com" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="company">Company Name</Label>
                      <Input id="company" placeholder="Acme Global Inc." required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="workload">Primary Workload</Label>
                      <Select required>
                        <SelectTrigger>
                          <SelectValue placeholder="Select workload type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="ai">AI / Machine Learning</SelectItem>
                          <SelectItem value="web">Enterprise Web Apps</SelectItem>
                          <SelectItem value="db">High-Volume Databases</SelectItem>
                          <SelectItem value="edge">Edge Computing</SelectItem>
                          <SelectItem value="migration">Cloud Migration</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="notes">Additional Requirements</Label>
                      <Textarea 
                        id="notes" 
                        placeholder="Tell us about your technical goals..." 
                        className="min-h-[100px]"
                      />
                    </div>
                    <Button type="submit" className="w-full h-12 text-lg font-bold">
                      Book Strategy Session
                    </Button>
                    <p className="text-xs text-center text-muted-foreground">
                      By submitting this form, you agree to our Terms of Service and Privacy Policy.
                    </p>
                  </form>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
