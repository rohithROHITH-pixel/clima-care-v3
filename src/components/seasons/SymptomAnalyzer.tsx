"use client";

import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, Stethoscope, AlertCircle, CheckCircle2, Info, ChevronRight } from "lucide-react";
import { analyzeSymptoms, type AnalyzeSymptomsOutput } from "@/ai/flows/analyze-symptoms-flow";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type SymptomAnalyzerProps = {
  season: string;
};

export default function SymptomAnalyzer({ season }: SymptomAnalyzerProps) {
  const [symptoms, setSymptoms] = useState("");
  const [result, setResult] = useState<AnalyzeSymptomsOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleAnalyze = async () => {
    if (!symptoms.trim() || isLoading) return;
    setIsLoading(true);
    try {
      const data = await analyzeSymptoms({ symptoms, season });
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

  const reset = () => {
    setSymptoms("");
    setResult(null);
  };

  if (result) {
    const urgencyConfig = {
      low: { color: "bg-green-100 text-green-800", icon: <CheckCircle2 className="w-4 h-4" /> },
      medium: { color: "bg-amber-100 text-amber-800", icon: <Info className="w-4 h-4" /> },
      high: { color: "bg-red-100 text-red-800", icon: <AlertCircle className="w-4 h-4" /> },
    }[result.urgency];

    return (
      <Card className="shadow-lg border-2 animate-in fade-in zoom-in-95 duration-300">
        <CardHeader className="border-b bg-muted/30">
          <div className="flex items-center justify-between">
            <CardTitle className="text-xl flex items-center gap-2">
              <Stethoscope className="w-5 h-5 text-primary" />
              Symptom Analysis Result
            </CardTitle>
            <Badge className={cn("flex items-center gap-1", urgencyConfig.color)}>
              {urgencyConfig.icon}
              {result.urgency.toUpperCase()} URGENCY
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="p-6 space-y-6">
          <section>
            <h4 className="font-bold text-sm text-primary uppercase tracking-wider mb-2">Analysis</h4>
            <p className="text-sm leading-relaxed text-muted-foreground">{result.analysis}</p>
          </section>

          <div className="grid md:grid-cols-2 gap-6">
            <section>
              <h4 className="font-bold text-sm text-primary uppercase tracking-wider mb-3">Potential Concerns</h4>
              <ul className="space-y-2">
                {result.potentialConcerns.map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent shrink-0 mt-1.5" />
                    {item}
                  </li>
                ))}
              </ul>
            </section>
            <section>
              <h4 className="font-bold text-sm text-primary uppercase tracking-wider mb-3">Recommended Actions</h4>
              <ul className="space-y-2">
                {result.recommendedActions.map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <div className="p-4 bg-muted/50 rounded-xl border italic text-xs text-muted-foreground">
            {result.disclaimer}
          </div>
        </CardContent>
        <CardFooter className="bg-muted/30 p-4 flex justify-end">
          <Button variant="outline" onClick={reset}>Analyze New Symptoms</Button>
        </CardFooter>
      </Card>
    );
  }

  return (
    <Card className="shadow-lg border-2 overflow-hidden">
      <CardHeader className="bg-primary text-primary-foreground">
        <CardTitle className="flex items-center gap-2 text-lg">
          <Stethoscope className="w-5 h-5" />
          {season} Symptom Analyzer
        </CardTitle>
        <p className="text-xs opacity-80">Describe what you're feeling for AI-powered seasonal insights.</p>
      </CardHeader>
      <CardContent className="p-6">
        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">Describe your symptoms:</label>
            <Textarea 
              placeholder="e.g. I have a dry throat, slight headache, and feel more tired than usual in the afternoons..."
              className="min-h-[120px] resize-none focus-visible:ring-primary"
              value={symptoms}
              onChange={(e) => setSymptoms(e.target.value)}
              onKeyDown={handleKeyDown}
            />
          </div>
          <div className="flex items-center gap-4 p-3 bg-accent/10 rounded-lg border border-accent/20">
            <AlertCircle className="w-5 h-5 text-accent-foreground shrink-0" />
            <p className="text-[10px] text-accent-foreground font-medium">
              This tool provides information only. It is NOT a clinical diagnosis. In case of severe symptoms, seek immediate medical attention.
            </p>
          </div>
        </div>
      </CardContent>
      <CardFooter className="p-6 pt-0">
        <Button 
          className="w-full h-12 text-base font-bold transition-all hover:scale-[1.01]" 
          disabled={!symptoms.trim() || isLoading}
          onClick={handleAnalyze}
        >
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Analyzing Environment Factors...
            </>
          ) : (
            <>
              Analyze Symptoms <ChevronRight className="ml-2 h-4 w-4" />
            </>
          )}
        </Button>
      </CardFooter>
    </Card>
  );
}
