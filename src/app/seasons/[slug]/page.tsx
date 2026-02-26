import React from 'react';
import { notFound } from 'next/navigation';
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import { Info, AlertTriangle, Activity, GraduationCap, ShieldCheck } from "lucide-react";
import RiskChecker from "@/components/seasons/RiskChecker";
import HealthFacilityLocator from "@/components/maps/HealthFacilityLocator";
import SymptomAnalyzer from "@/components/seasons/SymptomAnalyzer";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const SEASON_DATA: Record<string, any> = {
  summer: {
    name: "Summer",
    icon: "Sun",
    heroImage: PlaceHolderImages.find(img => img.id === 'summer-health')?.imageUrl,
    accent: "bg-orange-50",
    textAccent: "text-orange-600",
    insights: [
      "High UV levels increase risk of skin damage.",
      "Extreme heat can lead to exhaustion and stroke.",
      "Increased prevalence of foodborne illnesses due to faster spoilage."
    ],
    risks: [
      { id: 'q1', label: "Average daily sun exposure?", options: [{ label: "Under 1 hour", score: 0 }, { label: "1-3 hours", score: 1 }, { label: "3+ hours", score: 2 }] },
      { id: 'q2', label: "Current hydration habits?", options: [{ label: "Drink often", score: 0 }, { label: "Only when thirsty", score: 1 }, { label: "Rarely drink water", score: 2 }] },
      { id: 'q3', label: "Experiencing lightheadedness or fatigue?", options: [{ label: "No", score: 0 }, { label: "Sometimes", score: 1 }, { label: "Yes, frequently", score: 2 }] }
    ],
    prevention: ["Drink 3L+ water daily", "Apply SPF 30+ sunscreen", "Wear lightweight breathable fabrics", "Avoid peak sun (11 AM - 4 PM)"],
    emergencySignals: ["Confusion or fainting", "Extremely high body temperature (>103°F)", "Rapid, strong pulse", "Throbbing headache"],
    diseases: [
      { name: "Heat Stroke", symptoms: "Fever, headache, nausea, fainting", prevention: "Cooling, hydration, shaded rest" },
      { name: "Salmonella", symptoms: "Diarrhea, stomach cramps, fever", prevention: "Store food properly, hand hygiene" }
    ]
  },
  rainy: {
    name: "Rainy",
    heroImage: PlaceHolderImages.find(img => img.id === 'rainy-health')?.imageUrl,
    accent: "bg-blue-50",
    textAccent: "text-blue-600",
    insights: [
      "Stagnant water leads to mosquito-borne diseases.",
      "High humidity increases risk of fungal infections.",
      "Flu season peaks during heavy monsoon shifts."
    ],
    risks: [
      { id: 'q1', label: "Standing water near residence?", options: [{ label: "None", score: 0 }, { label: "Some", score: 1 }, { label: "A lot", score: 2 }] },
      { id: 'q2', label: "Recent cough or runny nose?", options: [{ label: "No", score: 0 }, { label: "Mild", score: 1 }, { label: "Severe", score: 2 }] },
      { id: 'q3', label: "Current pest control usage?", options: [{ label: "Regularly", score: 0 }, { label: "Occasionally", score: 1 }, { label: "Never", score: 2 }] }
    ],
    prevention: ["Eliminate stagnant water", "Use insect repellents", "Consume freshly cooked hot food", "Keep environment dry and clean"],
    emergencySignals: ["Severe abdominal pain", "Continuous vomiting", "Rapid breathing", "Bleeding from nose/gums"],
    diseases: [
      { name: "Dengue", symptoms: "High fever, joint pain, rash", prevention: "Mosquito nets, full-sleeve clothing" },
      { name: "Leptospirosis", symptoms: "Fever, chills, muscle aches", prevention: "Avoid walking in floodwater" }
    ]
  },
  winter: {
    name: "Winter",
    heroImage: PlaceHolderImages.find(img => img.id === 'winter-health')?.imageUrl,
    accent: "bg-indigo-50",
    textAccent: "text-indigo-600",
    insights: [
      "Cold air can trigger asthma and respiratory issues.",
      "Lower vitamin D levels due to reduced sunlight.",
      "Dry air leads to skin conditions and dehydration."
    ],
    risks: [
      { id: 'q1', label: "History of respiratory issues?", options: [{ label: "None", score: 0 }, { label: "Mild/Past", score: 1 }, { label: "Active/Severe", score: 2 }] },
      { id: 'q2', label: "Average sleep duration?", options: [{ label: "7-9 hours", score: 0 }, { label: "5-7 hours", score: 1 }, { label: "Under 5 hours", score: 2 }] },
      { id: 'q3', label: "Current diet richness in vitamins?", options: [{ label: "High", score: 0 }, { label: "Average", score: 1 }, { label: "Low", score: 2 }] }
    ],
    prevention: ["Stay warm with layered clothing", "Moisturize skin regularly", "Boost immunity with vitamin-rich food", "Keep living spaces ventilated"],
    emergencySignals: ["Blue tint to lips/fingernails", "Shortness of breath at rest", "Uncontrollable shivering", "Sudden confusion"],
    diseases: [
      { name: "Common Flu", symptoms: "Fever, cough, body ache", prevention: "Flu shots, hand hygiene" },
      { name: "Asthma Flare-up", symptoms: "Wheezing, chest tightness", prevention: "Inhaler use, avoiding cold dry air" }
    ]
  }
};

export default async function SeasonPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const season = SEASON_DATA[slug];

  if (!season) {
    notFound();
  }

  return (
    <div className={`min-h-screen ${season.accent}/20`}>
      {/* Hero Section */}
      <section className="relative h-[400px] overflow-hidden flex items-center justify-center text-center px-4">
        <div className="absolute inset-0 z-0">
          <img 
            src={season.heroImage} 
            alt={season.name} 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" />
        </div>
        <div className="relative z-10 text-white animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-headline font-bold mb-4 drop-shadow-lg text-white">
            {season.name} <span className="text-accent">Wellness</span>
          </h1>
          <p className="max-w-xl mx-auto text-lg opacity-90 drop-shadow-md">
            Insights and tools to navigate the seasonal health challenges of {season.name.toLowerCase()}.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 -mt-16 pb-20 relative z-20 space-y-12 max-w-7xl">
        {/* Symptom Analyzer Section */}
        <section className="animate-fade-in">
          <SymptomAnalyzer season={season.name} />
        </section>

        {/* Content Section: Overview & Insights */}
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <Card className="shadow-lg border-2 animate-fade-in">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <GraduationCap className="w-5 h-5 text-primary" />
                  Educational Insights
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-4">
                  {season.insights.map((insight: string, i: number) => (
                    <div key={i} className="flex gap-3 p-4 rounded-xl bg-muted/30 border border-white">
                      <div className="shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center font-bold text-primary text-xs">
                        {i + 1}
                      </div>
                      <p className="text-sm leading-relaxed">{insight}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-lg border-2 animate-fade-in delay-100">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="w-5 h-5 text-primary" />
                  Common Diseases & Prevention
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {season.diseases.map((disease: any, i: number) => (
                    <div key={i} className="p-5 rounded-2xl border-2 hover:border-accent transition-all bg-white shadow-sm">
                      <h4 className="font-bold text-lg mb-2">{disease.name}</h4>
                      <div className="grid md:grid-cols-2 gap-4 text-sm">
                        <div className="space-y-1">
                          <span className="text-muted-foreground font-medium uppercase tracking-wider text-[10px]">Primary Symptoms</span>
                          <p>{disease.symptoms}</p>
                        </div>
                        <div className="space-y-1">
                          <span className="text-muted-foreground font-medium uppercase tracking-wider text-[10px]">Prevention Advice</span>
                          <p>{disease.prevention}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-8">
            <Alert variant="destructive" className="border-2 shadow-lg animate-fade-in delay-200">
              <AlertTriangle className="h-5 w-5" />
              <AlertTitle className="font-bold">Emergency Alert</AlertTitle>
              <AlertDescription className="mt-2 space-y-2">
                <p className="text-sm font-medium">Seek medical help immediately if you experience:</p>
                <ul className="list-disc pl-5 text-xs space-y-1 opacity-90">
                  {season.emergencySignals.map((signal: string, i: number) => (
                    <li key={i}>{signal}</li>
                  ))}
                </ul>
              </AlertDescription>
            </Alert>

            <Card className="shadow-lg border-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Info className="w-5 h-5 text-primary" />
                  Quick Tips
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {season.prevention.map((tip: string, i: number) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary shrink-0 mt-1.5" />
                      {tip}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Risk Assessment Section */}
        <section className="grid lg:grid-cols-2 gap-8 items-start">
          <RiskChecker season={season.name} questions={season.risks} />
          <div className="space-y-6">
             <Card className="shadow-lg border-2 h-full">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Info className="w-5 h-5 text-primary" />
                    Understanding Your Risk
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Our Risk Checker evaluates your vulnerability based on three key pillars: 
                  </p>
                  <div className="space-y-3">
                    <div className="p-3 bg-muted/50 rounded-lg text-sm">
                      <strong className="block text-primary">1. Environmental Exposure</strong>
                      Frequency and intensity of contact with seasonal elements.
                    </div>
                    <div className="p-3 bg-muted/50 rounded-lg text-sm">
                      <strong className="block text-primary">2. Preventive Habits</strong>
                      Your current use of health-maintaining behaviors.
                    </div>
                    <div className="p-3 bg-muted/50 rounded-lg text-sm">
                      <strong className="block text-primary">3. Body Feedback</strong>
                      Early warning signals your body might be giving.
                    </div>
                  </div>
                </CardContent>
             </Card>
          </div>
        </section>

        {/* Map Integration */}
        <section>
          <HealthFacilityLocator />
        </section>
      </div>
    </div>
  );
}
