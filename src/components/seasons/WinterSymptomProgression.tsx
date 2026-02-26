"use client";

import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Snowflake, Activity, AlertTriangle, ChevronRight, Stethoscope } from "lucide-react";
import { cn } from "@/lib/utils";

interface ProgressionStep {
  stage: string;
  description: string;
  warningLevel: 'low' | 'medium' | 'high';
}

interface WinterSymptomProgressionProps {
  steps: ProgressionStep[];
}

export default function WinterSymptomProgression({ steps }: WinterSymptomProgressionProps) {
  if (!steps || steps.length === 0) return null;

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'high': return "text-red-400 border-red-500/30 bg-red-500/10";
      case 'medium': return "text-amber-400 border-amber-500/30 bg-amber-500/10";
      default: return "text-blue-400 border-blue-500/30 bg-blue-500/10";
    }
  };

  return (
    <Card className="relative overflow-hidden border-0 bg-slate-900/90 text-white shadow-2xl backdrop-blur-xl animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Local Frost Effect */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-32 h-32 bg-blue-400/10 blur-[60px] rounded-full" />
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-cyan-400/10 blur-[60px] rounded-full" />
        <div className="absolute inset-0 border border-white/10 rounded-lg pointer-events-none" />
      </div>

      <CardHeader className="relative z-10 pb-4">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-blue-500/20 text-blue-300">
            <Activity className="w-5 h-5" />
          </div>
          <div>
            <CardTitle className="text-xl font-bold">Symptom Progression Awareness</CardTitle>
            <p className="text-[10px] uppercase tracking-[0.2em] text-blue-300/50 font-semibold">AI Evolution Mapping</p>
          </div>
        </div>
      </CardHeader>

      <CardContent className="relative z-10 space-y-6">
        <div className="space-y-4">
          {steps.map((step, idx) => (
            <div key={idx} className="relative pl-8">
              {/* Timeline Connector */}
              {idx !== steps.length - 1 && (
                <div className="absolute left-3 top-6 bottom-[-20px] w-px bg-gradient-to-b from-blue-500/50 to-transparent" />
              )}
              
              <div className="absolute left-1.5 top-1.5 w-3 h-3 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)] border-2 border-slate-900" />
              
              <div className={cn(
                "p-4 rounded-xl border backdrop-blur-md transition-all duration-300",
                getLevelColor(step.warningLevel)
              )}>
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-bold text-sm tracking-tight">{step.stage}</h4>
                  {step.warningLevel === 'high' && <AlertTriangle className="w-3.5 h-3.5 animate-pulse" />}
                </div>
                <p className="text-xs text-white/80 leading-relaxed font-medium">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="pt-4 border-t border-white/10">
          <div className="flex items-center gap-2 text-blue-300/70">
            <Stethoscope className="w-3.5 h-3.5" />
            <p className="text-[10px] italic">
              AI-generated awareness guide. Not a medical diagnosis.
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
