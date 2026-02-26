"use client";

import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Droplets, Bug, Utensils, Hand, Info, ShieldAlert } from "lucide-react";
import { cn } from "@/lib/utils";

interface Pathway {
  name: string;
  explanation: string;
  preventionHint: string;
}

interface RainyExposurePathwaysProps {
  pathways: Pathway[];
}

export default function RainyExposurePathways({ pathways }: RainyExposurePathwaysProps) {
  if (!pathways || pathways.length === 0) return null;

  const getIcon = (name: string) => {
    const n = name.toLowerCase();
    if (n.includes('water') || n.includes('flood')) return <Droplets className="w-5 h-5" />;
    if (n.includes('mosquito') || n.includes('insect') || n.includes('bug')) return <Bug className="w-5 h-5" />;
    if (n.includes('food') || n.includes('contaminat')) return <Utensils className="w-5 h-5" />;
    return <Hand className="w-5 h-5" />;
  };

  return (
    <Card className="relative overflow-hidden border-0 bg-slate-900/90 text-white shadow-2xl backdrop-blur-xl animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Local Rain/Mist Effect Background */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-teal-400 to-transparent animate-[rain_2s_linear_infinite]" />
        <div className="absolute top-0 left-1/2 w-px h-full bg-gradient-to-b from-blue-400 to-transparent animate-[rain_2.5s_linear_infinite]" />
        <div className="absolute top-0 left-3/4 w-px h-full bg-gradient-to-b from-cyan-400 to-transparent animate-[rain_1.5s_linear_infinite]" />
      </div>

      <CardHeader className="relative z-10 pb-4">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-teal-500/20 text-teal-300 border border-teal-500/30">
            <ShieldAlert className="w-5 h-5" />
          </div>
          <div>
            <CardTitle className="text-xl font-bold">Exposure Pathway Analysis</CardTitle>
            <p className="text-[10px] uppercase tracking-[0.2em] text-teal-300/50 font-semibold">AI Environmental Mapping</p>
          </div>
        </div>
      </CardHeader>

      <CardContent className="relative z-10 space-y-6">
        <div className="space-y-4">
          {pathways.map((path, idx) => (
            <div key={idx} className="group relative flex gap-4 p-4 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 transition-all duration-300">
              <div className="shrink-0 text-teal-400 group-hover:scale-110 transition-transform">
                {getIcon(path.name)}
              </div>
              <div className="space-y-1">
                <h4 className="font-bold text-sm tracking-tight text-teal-200">{path.name}</h4>
                <p className="text-xs text-white/70 leading-relaxed italic">
                  {path.explanation}
                </p>
                <div className="pt-2 flex items-center gap-2 text-[10px] font-bold text-teal-400/80 uppercase">
                  <Info className="w-3 h-3" />
                  {path.preventionHint}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="pt-4 border-t border-white/10">
          <p className="text-[10px] text-white/40 italic flex items-center gap-2">
            <Info className="w-3 h-3" />
            This is an AI-generated awareness feature and not a medical diagnosis.
          </p>
        </div>
      </CardContent>

      <style jsx global>{`
        @keyframes rain {
          from { transform: translateY(-100%); }
          to { transform: translateY(100%); }
        }
      `}</style>
    </Card>
  );
}
