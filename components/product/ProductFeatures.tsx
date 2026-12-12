"use client";

import { Truck, Shield, RotateCcw, Clock } from "lucide-react";
import React from "react";

const features = [
  {
    icon: Truck,
    title: "Free Shipping",
    description: "On orders over $50",
  },
  {
    icon: Shield,
    title: "Secure Payments",
    description: "Encrypted Stripe checkout",
  },
  {
    icon: RotateCcw,
    title: "Easy Returns",
    description: "30-day return window",
  },
  {
    icon: Clock,
    title: "Fast Delivery",
    description: "2–5 business days",
  },
];

export default function ProductFeatures() {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      {features.map((feature) => {
        const Icon = feature.icon;
        return (
          <div
            key={feature.title}
            className="flex items-start gap-3 rounded-xl border border-border/70 bg-card p-3.5 transition-colors hover:border-foreground/15"
          >
            <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground">
              <Icon className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-foreground">
                {feature.title}
              </p>
              <p className="text-xs text-muted-foreground">
                {feature.description}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
