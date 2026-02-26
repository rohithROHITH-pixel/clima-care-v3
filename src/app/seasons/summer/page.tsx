"use client";

import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { 
  Stethoscope, 
  Loader2, 
  ChevronRight, 
  AlertCircle, 
  Info, 
  CheckCircle2, 
  Activity, 
  ShieldCheck, 
  Sparkles,
  MapPin,
  ExternalLink
} from "lucide-react";
import { analyzeSummerSymptoms, type AnalyzeSymptomsOutput } from "@/ai/flows/analyze-symptoms-flow";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import HeatExposureWindow from "@/components/seasons/HeatExposureWindow";

export default function SummerPage() {
  const [symptoms, setSymptoms] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<AnalyzeSymptomsOutput | null>(null);

  const handleAnalyze = async () => {
    if (!symptoms.trim() || isLoading) return;
    setIsLoading(true);
    try {
      const data = await analyzeSummerSymptoms(symptoms);
      setResult(data);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleAnalyze();
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-orange-50/20 p-4">
        <div className="text-center space-y-6 max-w-sm w-full">
          <div className="relative inline-block">
            <Loader2 className="w-16 h-16 text-primary animate-spin" />
            <Sparkles className="absolute -top-2 -right-2 w-6 h-6 text-amber-500 animate-pulse" />
          </div>
          <div className="space-y-2">
            <h2 className="text-2xl font-bold tracking-tight">Analyzing Summer Risks...</h2>
            <p className="text-muted-foreground text-sm">Evaluating your symptoms against seasonal environmental factors.</p>
          </div>
          <Progress value={66} className="h-2" />
        </div>
      </div>
    );
  }

  if (result) {
    const urgencyConfig = {
      low: { color: "bg-green-100 text-green-800", label: "Low", icon: <CheckCircle2 className="w-4 h-4" /> },
      medium: { color: "bg-amber-100 text-amber-800", label: "Medium", icon: <Info className="w-4 h-4" /> },
      high: { color: "bg-red-100 text-red-800", label: "High", icon: <AlertCircle className="w-4 h-4" /> },
    }[result.urgency];

    return (
      <div className="min-h-screen bg-orange-50/10 py-12 px-4 animate-in fade-in duration-500">
        <div className="max-w-4xl mx-auto space-y-8">
          
          {/* 1. AI Health Insight */}
          <section className="animate-in slide-in-from-top-4 duration-300">
            <Card className="border-2 border-primary/10 shadow-xl overflow-hidden">
              <div className="h-2 bg-gradient-to-r from-orange-400 via-amber-400 to-orange-400" />
              <CardHeader>
                <div className="flex items-center justify-between mb-2">
                  <Badge variant="outline" className="text-[10px] uppercase font-bold tracking-widest text-primary">
                    AI Analysis Result
                  </Badge>
                  <div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground">
                    <Activity className="w-3 h-3" />
                    Confidence: {result.confidence || 92}%
                  </div>
                </div>
                <CardTitle className="text-2xl font-bold flex items-center gap-2">
                  <Sparkles className="w-6 h-6 text-amber-500" />
                  Health Insight
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-lg leading-relaxed text-slate-700 font-medium italic">
                  "{result.analysis}"
                </p>
              </CardContent>
            </Card>
          </section>

          <div className="grid md:grid-cols-2 gap-8 items-start">
            <div className="space-y-8">
              {/* 2. Summer Risk Score */}
              <section className="animate-in slide-in-from-left-4 duration-500 delay-150">
                <Card className="border-2 shadow-lg">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4" />
                      Seasonal Risk Score
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pt-2 flex items-center gap-6">
                    <div className={cn(
                      "w-20 h-20 rounded-full flex items-center justify-center text-2xl font-black shadow-inner",
                      urgencyConfig.color
                    )}>
                      {urgencyConfig.label[0]}
                    </div>
                    <div>
                      <h3 className={cn("text-2xl font-black mb-1", urgencyConfig.color.split(' ')[1])}>
                        {urgencyConfig.label} Risk
                      </h3>
                      <p className="text-xs text-muted-foreground">Vulnerability based on environmental stress.</p>
                    </div>
                  </CardContent>
                </Card>
              </section>

              {/* 3. AI Heat Exposure Window (Summer Unique Feature) */}
              <section className="animate-in slide-in-from-left-4 duration-500 delay-300">
                <HeatExposureWindow windows={result.heatExposureWindows || []} symptoms={symptoms} />
              </section>
            </div>

            <div className="space-y-8">
              {/* 4. Contextual Summer Conditions */}
              <section className="animate-in slide-in-from-right-4 duration-500 delay-150">
                <Card className="shadow-lg">
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <AlertCircle className="w-5 h-5 text-orange-500" />
                      Potential Concerns
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {result.potentialConcerns.map((item, i) => (
                        <li key={i} className="flex items-start gap-3 p-3 rounded-lg bg-muted/50 border text-sm">
                          <div className="w-1.5 h-1.5 rounded-full bg-orange-400 shrink-0 mt-1.5" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </section>

              {/* 5. Actionable Advice */}
              <section className="animate-in slide-in-from-right-4 duration-500 delay-300">
                <Card className="shadow-lg bg-primary text-primary-foreground">
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5" />
                      Recommended Actions
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {result.recommendedActions.map((item, i) => (
                        <li key={i} className="flex items-start gap-3 text-sm font-medium">
                          <ChevronRight className="w-4 h-4 shrink-0 mt-0.5 opacity-70" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </section>
            </div>
          </div>

          {/* 6. Heat Safety Tips & Nearby Help */}
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="border-2 border-dashed">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Info className="w-5 h-5 text-primary" />
                  Heat Safety Tips
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm text-muted-foreground">
                <p>• Avoid peak sun hours (11 AM - 4 PM)</p>
                <p>• Drink electrolyte-rich fluids</p>
                <p>• Use cooling compresses on pulse points</p>
                <p>• Wear loose, light-colored natural fabrics</p>
              </CardContent>
            </Card>

            <Card className="border-2 border-dashed">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-primary" />
                  Nearby Medical Help
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button variant="outline" className="w-full justify-between group" asChild>
                  <a href="https://www.google.com/maps/search/hospital+near+me" target="_blank">
                    Find Hospitals Near You
                    <ExternalLink className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </a>
                </Button>
                <p className="text-[10px] text-muted-foreground italic text-center">
                  Always seek immediate help for chest pain or confusion.
                </p>
              </CardContent>
            </Card>
          </div>

          <footer className="pt-12 text-center space-y-4">
            <div className="p-4 bg-muted/50 rounded-2xl text-xs italic text-muted-foreground border">
              {result.disclaimer}
              {result.safetyDisclaimer && <p className="mt-2 font-bold">{result.safetyDisclaimer}</p>}
            </div>
            <Button variant="ghost" className="text-primary font-bold" onClick={() => { setResult(null); setSymptoms(""); }}>
              Analyze New Symptoms
            </Button>
          </footer>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-orange-50/10 flex items-center justify-center p-4">
      <div className="max-w-xl w-full space-y-12 py-12">
        <div className="text-center space-y-4 animate-in fade-in slide-in-from-top-4 duration-500">
          <Badge className="bg-orange-500 hover:bg-orange-600 px-4 py-1 text-xs uppercase font-black tracking-widest shadow-lg shadow-orange-500/20">
            Season: Summer
          </Badge>
          <h1 className="text-4xl md:text-5xl font-black tracking-tighter text-slate-900">
            Summer Health Check
          </h1>
          <p className="text-slate-600 text-lg font-medium leading-tight max-w-sm mx-auto">
            Describe your symptoms to receive an AI-powered summer health analysis.
          </p>
        </div>

        <Card className="border-2 shadow-[0_20px_50px_rgba(249,115,22,0.1)] overflow-hidden animate-in zoom-in-95 duration-500 delay-200">
          <CardHeader className="bg-slate-50 border-b">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-orange-100 flex items-center justify-center text-orange-600">
                <Stethoscope className="w-6 h-6" />
              </div>
              <div>
                <CardTitle className="text-lg">Symptom Input</CardTitle>
                <p className="text-xs text-muted-foreground">Provide as much detail as possible.</p>
              </div>
            </div>
          </CardHeader>
          <CardContent className="pt-6">
            <Textarea 
              className="min-h-[160px] text-lg bg-white border-2 focus-visible:ring-orange-500 resize-none"
              placeholder="Example: dizziness, headache, nausea…"
              value={symptoms}
              onChange={(e) => setSymptoms(e.target.value)}
              onKeyDown={handleKeyDown}
            />
          </CardContent>
          <CardFooter className="bg-slate-50/50 p-6 flex flex-col gap-4">
            <Button 
              className="w-full h-14 text-lg font-black bg-orange-500 hover:bg-orange-600 shadow-xl shadow-orange-500/30 group transition-all"
              onClick={handleAnalyze}
              disabled={!symptoms.trim()}
            >
              Analyze with AI
              <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <div className="flex items-center justify-center gap-2 text-[10px] text-muted-foreground font-bold uppercase tracking-widest">
              <ShieldCheck className="w-3 h-3" />
              Secure AI Decision Support
            </div>
          </CardFooter>
        </Card>

        <div className="text-center opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
          <p className="text-[10px] font-bold tracking-tighter uppercase mb-2">Powered by Clima Care AI</p>
          <div className="flex justify-center gap-4">
            <Info className="w-4 h-4" />
            <Activity className="w-4 h-4" />
            <Sparkles className="w-4 h-4" />
          </div>
        </div>
      </div>
    </div>
  );
}
