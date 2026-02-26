
import React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Sun, CloudRain, Snowflake, ArrowRight, ShieldCheck, Info, HeartPulse } from "lucide-react";
import Link from "next/link";
import AIChatButton from "@/components/ai/AIChatButton";

const SEASONS = [
  {
    id: "summer",
    name: "Summer",
    icon: <Sun className="w-8 h-8 text-orange-500" />,
    description: "Heat exhaustion, dehydration, and high-UV protection.",
    colorClass: "bg-orange-50 border-orange-100",
    accent: "text-orange-600",
  },
  {
    id: "rainy",
    name: "Rainy",
    icon: <CloudRain className="w-8 h-8 text-blue-500" />,
    description: "Waterborne infections, moisture-led risks, and hygiene.",
    colorClass: "bg-blue-50 border-blue-100",
    accent: "text-blue-600",
  },
  {
    id: "winter",
    name: "Winter",
    icon: <Snowflake className="w-8 h-8 text-indigo-500" />,
    description: "Respiratory health, skin care, and thermal regulation.",
    colorClass: "bg-indigo-50 border-indigo-100",
    accent: "text-indigo-600",
  }
];

export default function HomePage() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-6xl">
      {/* Hero Header */}
      <section className="text-center mb-16 animate-fade-in">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/20 text-primary text-sm font-medium mb-4">
          <HeartPulse className="w-4 h-4" />
          Proactive Seasonal Wellness
        </div>
        <h1 className="text-4xl md:text-6xl font-headline font-bold mb-6">
          Your Health, <span className="text-accent-foreground bg-accent/10 px-2 rounded">Environmentally Aware</span>
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          Explore seasonal health insights, track your preventive measures, and get AI-powered guidance to stay resilient through every climate shift.
        </p>
      </section>

      {/* Seasonal Navigation */}
      <div className="grid md:grid-cols-3 gap-6 mb-20">
        {SEASONS.map((season, idx) => (
          <Link key={season.id} href={`/seasons/${season.id}`}>
            <Card className={cn(
              "group h-full transition-all duration-300 hover:-translate-y-2 hover:shadow-xl cursor-pointer border-2",
              season.colorClass,
              `animate-fade-in`
            )}>
              <CardContent className="p-8 flex flex-col items-center text-center">
                <div className="mb-6 p-4 rounded-2xl bg-white shadow-sm transition-transform group-hover:scale-110">
                  {season.icon}
                </div>
                <h3 className="text-2xl font-bold mb-3">{season.name}</h3>
                <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
                  {season.description}
                </p>
                <div className={cn("inline-flex items-center gap-2 font-semibold text-sm transition-all group-hover:gap-4", season.accent)}>
                  Explore Insights <ArrowRight className="w-4 h-4" />
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      {/* Secondary Features Intro */}
      <section className="grid md:grid-cols-2 gap-12 items-center bg-white/50 rounded-3xl p-8 md:p-12 border border-white">
        <div className="space-y-6">
          <h2 className="text-3xl font-headline font-bold">Why Seasonal Care Matters?</h2>
          <div className="space-y-4">
            <FeatureItem 
              icon={<ShieldCheck className="w-5 h-5 text-accent-foreground" />}
              title="Predictive Prevention"
              desc="Identify risks before they manifest into seasonal ailments."
            />
            <FeatureItem 
              icon={<Info className="w-5 h-5 text-accent-foreground" />}
              title="Expert AI Guidance"
              desc="Get instant answers about environment-health intersections."
            />
            <FeatureItem 
              icon={<ArrowRight className="w-5 h-5 text-accent-foreground" />}
              title="Integrated Map"
              desc="Quickly locate nearby health facilities when emergency strikes."
            />
          </div>
        </div>
        <div className="relative aspect-video rounded-2xl overflow-hidden shadow-2xl">
          <img 
            src="https://picsum.photos/seed/clima1/800/600" 
            alt="Wellness concept" 
            className="object-cover w-full h-full"
            data-ai-hint="wellness healthy"
          />
        </div>
      </section>

      <AIChatButton />
    </div>
  );
}

function FeatureItem({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) {
  return (
    <div className="flex gap-4">
      <div className="shrink-0 w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center">
        {icon}
      </div>
      <div>
        <h4 className="font-semibold text-lg">{title}</h4>
        <p className="text-sm text-muted-foreground">{desc}</p>
      </div>
    </div>
  );
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ');
}
