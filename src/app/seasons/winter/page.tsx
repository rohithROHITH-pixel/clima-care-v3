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
  ExternalLink,
  Snowflake
} from "lucide-react";
import { analyzeWinterSymptoms, type AnalyzeSymptomsOutput } from "@/ai/flows/analyze-symptoms-flow";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import WinterSymptomProgression from "@/components/seasons/WinterSymptomProgression";

export default function WinterPage() {
  const [symptoms, setSymptoms] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<AnalyzeSymptomsOutput | null>(null);

  const handleAnalyze = async () => {
    if (!symptoms.trim() || isLoading) return;
    setIsLoading(true);
    try {
      const data = await analyzeWinterSymptoms(symptoms);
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
      <div className="min-h-screen flex items-center justify-center bg-slate-950 p-4 overflow-hidden relative">
        {/* Frosty Shimmer Backdrop */}
        <div className="absolute inset-0 pointer-events-none opacity-20">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500 rounded-full blur-[120px] animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500 rounded-full blur-[120px] animate-pulse delay-700" />
        </div>
        
        <div className="text-center space-y-6 max-w-sm w-full relative z-10">
          <div className="relative inline-block">
            <Loader2 className="w-16 h-16 text-blue-400 animate-spin" />
            <Snowflake className="absolute -top-2 -right-2 w-6 h-6 text-cyan-300 animate-pulse" />
          </div>
          <div className="space-y-2">
            <h2 className="text-2xl font-bold tracking-tight text-white">Analyzing Winter Risks...</h2>
            <p className="text-slate-400 text-sm">Mapping symptom evolution against cold environment factors.</p>
          </div>
          <Progress value={66} className="h-2 bg-slate-800" />
        </div>
      </div>
    );
  }

  if (result) {
    const urgencyConfig = {
      low: { color: "bg-green-500/10 text-green-400 border-green-500/20", label: "Low", icon: <CheckCircle2 className="w-4 h-4" /> },
      medium: { color: "bg-amber-500/10 text-amber-400 border-amber-500/20", label: "Medium", icon: <Info className="w-4 h-4" /> },
      high: { color: "bg-red-500/10 text-red-400 border-red-500/20", label: "High", icon: <AlertCircle className="w-4 h-4" /> },
    }[result.urgency];

    return (
      <div className="min-h-screen bg-slate-50 py-12 px-4 animate-in fade-in duration-500">
        <div className="max-w-4xl mx-auto space-y-8">
          
          {/* 1. AI Health Insight */}
          <section className="animate-in slide-in-from-top-4 duration-300">
            <Card className="border-2 border-blue-100 shadow-xl overflow-hidden">
              <div className="h-2 bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-600" />
              <CardHeader>
                <div className="flex items-center justify-between mb-2">
                  <Badge variant="outline" className="text-[10px] uppercase font-bold tracking-widest text-blue-600 border-blue-200">
                    Winter AI Analysis
                  </Badge>
                  <div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground">
                    <Activity className="w-3 h-3" />
                    Confidence: {result.confidence || 94}%
                  </div>
                </div>
                <CardTitle className="text-2xl font-bold flex items-center gap-2">
                  <Sparkles className="w-6 h-6 text-blue-500" />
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
              {/* 2. Winter Risk Score */}
              <section className="animate-in slide-in-from-left-4 duration-500 delay-150">
                <Card className="border-2 shadow-lg">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4" />
                      Winter Risk Score
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pt-2 flex items-center gap-6">
                    <div className={cn(
                      "w-20 h-20 rounded-full flex items-center justify-center text-2xl font-black shadow-inner border",
                      urgencyConfig.color
                    )}>
                      {urgencyConfig.label[0]}
                    </div>
                    <div>
                      <h3 className={cn("text-2xl font-black mb-1", urgencyConfig.color.split(' ')[1])}>
                        {urgencyConfig.label} Risk
                      </h3>
                      <p className="text-xs text-muted-foreground">Cold exposure & immunity vulnerability.</p>
                    </div>
                  </CardContent>
                </Card>
              </section>

              {/* 3. AI Symptom Progression (Winter Unique Feature) */}
              <section className="animate-in slide-in-from-left-4 duration-500 delay-300">
                <WinterSymptomProgression steps={result.symptomProgression || []} />
              </section>
            </div>

            <div className="space-y-8">
              {/* 4. Contextual Winter Conditions */}
              <section className="animate-in slide-in-from-right-4 duration-500 delay-150">
                <Card className="shadow-lg border-2">
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Snowflake className="w-5 h-5 text-blue-500" />
                      Contextual Concerns
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {result.potentialConcerns.map((item, i) => (
                        <li key={i} className="flex items-start gap-3 p-3 rounded-lg bg-blue-50/50 border border-blue-100 text-sm">
                          <div className="w-1.5 h-1.5 rounded-full bg-blue-400 shrink-0 mt-1.5" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </section>

              {/* 5. Actionable Advice */}
              <section className="animate-in slide-in-from-right-4 duration-500 delay-300">
                <Card className="shadow-lg bg-slate-900 text-white border-0">
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-blue-400" />
                      Recommended Actions
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {result.recommendedActions.map((item, i) => (
                        <li key={i} className="flex items-start gap-3 text-sm font-medium">
                          <ChevronRight className="w-4 h-4 shrink-0 mt-0.5 text-blue-400" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </section>
            </div>
          </div>

          {/* 6. Winter Safety & Help */}
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="border-2 border-dashed border-blue-200">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Info className="w-5 h-5 text-blue-500" />
                  Winter Safety Tips
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm text-muted-foreground">
                <p>• Layer clothing for thermal regulation</p>
                <p>• Maintain humidity levels indoors</p>
                <p>• Increase Vitamin D & Zinc intake</p>
                <p>• Stay hydrated with warm fluids</p>
              </CardContent>
            </Card>

            <Card className="border-2 border-dashed border-blue-200">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-blue-500" />
                  Nearby Medical Help
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button variant="outline" className="w-full justify-between group border-blue-200 hover:bg-blue-50" asChild>
                  <a href="https://www.google.com/maps/search/hospital+near+me" target="_blank">
                    Find Hospitals Near You
                    <ExternalLink className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </a>
                </Button>
                <p className="text-[10px] text-muted-foreground italic text-center">
                  Seek immediate help for shortness of breath or blue lips.
                </p>
              </CardContent>
            </Card>
          </div>

          <footer className="pt-12 text-center space-y-4">
            <div className="p-4 bg-blue-50 rounded-2xl text-xs italic text-blue-700 border border-blue-100">
              {result.disclaimer}
              {result.safetyDisclaimer && <p className="mt-2 font-bold">{result.safetyDisclaimer}</p>}
            </div>
            <Button variant="ghost" className="text-blue-600 font-bold" onClick={() => { setResult(null); setSymptoms(""); }}>
              Analyze New Symptoms
            </Button>
          </footer>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Local Winter Overlay */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-blue-900/20 to-slate-950" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-600/10 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-xl w-full space-y-12 py-12 relative z-10">
        <div className="text-center space-y-4 animate-in fade-in slide-in-from-top-4 duration-500">
          <Badge className="bg-blue-600 hover:bg-blue-700 px-4 py-1 text-xs uppercase font-black tracking-widest shadow-lg shadow-blue-500/20">
            Season: Winter
          </Badge>
          <h1 className="text-4xl md:text-5xl font-black tracking-tighter text-white">
            Winter Health Check
          </h1>
          <p className="text-slate-400 text-lg font-medium leading-tight max-w-sm mx-auto">
            Describe your symptoms to receive an AI-powered winter health analysis.
          </p>
        </div>

        <Card className="border-0 bg-slate-900/50 backdrop-blur-xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-500 delay-200">
          <CardHeader className="bg-white/5 border-b border-white/10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center text-blue-400 border border-blue-500/30">
                <Stethoscope className="w-6 h-6" />
              </div>
              <div>
                <CardTitle className="text-lg text-white">Symptom Input</CardTitle>
                <p className="text-xs text-slate-400">Frost-glass AI Decision Support</p>
              </div>
            </div>
          </CardHeader>
          <CardContent className="pt-6">
            <Textarea 
              className="min-h-[160px] text-lg bg-slate-950/50 border-white/10 text-white focus-visible:ring-blue-500 resize-none placeholder:text-slate-600"
              placeholder="Example: cough, fever, sore throat…"
              value={symptoms}
              onChange={(e) => setSymptoms(e.target.value)}
              onKeyDown={handleKeyDown}
            />
          </CardContent>
          <CardFooter className="bg-white/5 p-6 flex flex-col gap-4 border-t border-white/10">
            <Button 
              className="w-full h-14 text-lg font-black bg-blue-600 hover:bg-blue-700 shadow-xl shadow-blue-500/30 group transition-all"
              onClick={handleAnalyze}
              disabled={!symptoms.trim()}
            >
              Analyze with AI
              <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <div className="flex items-center justify-center gap-2 text-[10px] text-slate-500 font-bold uppercase tracking-widest">
              <ShieldCheck className="w-3 h-3" />
              Secure Winter Decision Support
            </div>
          </CardFooter>
        </Card>

        <div className="text-center opacity-30 grayscale hover:grayscale-0 transition-all duration-500">
          <p className="text-[10px] font-bold tracking-tighter uppercase mb-2 text-white">Powered by Clima Care AI</p>
          <div className="flex justify-center gap-4 text-white">
            <Snowflake className="w-4 h-4" />
            <Activity className="w-4 h-4" />
            <Sparkles className="w-4 h-4" />
          </div>
        </div>
      </div>
    </div>
  );
}
