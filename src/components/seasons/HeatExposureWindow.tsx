"use client";

import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Sun, CloudSun, Clock, Moon, AlertTriangle, CheckCircle2, Ban } from "lucide-react";
import { cn } from "@/lib/utils";

interface TimeSlot {
  timeSlot: string;
  status: 'Safe' | 'Caution' | 'Avoid';
  explanation: string;
}

interface HeatExposureWindowProps {
  windows: TimeSlot[];
  symptoms: string;
}

export default function HeatExposureWindow({ windows }: HeatExposureWindowProps) {
  if (!windows || windows.length === 0) return null;

  const getStatusConfig = (status: string) => {
    switch (status) {
      case 'Safe':
        return { 
          icon: <CheckCircle2 className="w-5 h-5 text-cyan-400" />, 
          color: "border-cyan-500/30 bg-cyan-500/5", 
          glow: "shadow-[0_0_15px_rgba(34,211,238,0.2)]",
          text: "text-cyan-400"
        };
      case 'Caution':
        return { 
          icon: <AlertTriangle className="w-5 h-5 text-amber-400" />, 
          color: "border-amber-500/30 bg-amber-500/5", 
          glow: "shadow-[0_0_15px_rgba(251,191,36,0.1)]",
          text: "text-amber-400"
        };
      case 'Avoid':
        return { 
          icon: <Ban className="w-5 h-5 text-red-400" />, 
          color: "border-red-500/30 bg-red-500/5", 
          glow: "shadow-[0_0_15px_rgba(248,113,113,0.1)]",
          text: "text-red-400"
        };
      default:
        return { icon: null, color: "border-white/10", glow: "", text: "text-white" };
    }
  };

  const getTimeIcon = (slot: string) => {
    if (slot.toLowerCase().includes('morning')) return <CloudSun className="w-4 h-4" />;
    if (slot.toLowerCase().includes('midday')) return <Sun className="w-4 h-4" />;
    if (slot.toLowerCase().includes('evening')) return <CloudSun className="w-4 h-4 opacity-70" />;
    if (slot.toLowerCase().includes('night')) return <Moon className="w-4 h-4" />;
    return <Clock className="w-4 h-4" />;
  };

  return (
    <Card className="relative overflow-hidden border-0 bg-slate-950/90 text-white shadow-2xl animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Local Heat Haze Shimmer Effect */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -inset-[100%] bg-gradient-to-r from-amber-500/10 via-orange-500/5 to-transparent animate-[pulse_6s_infinite] rotate-12" />
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-400/20 to-transparent" />
      </div>

      <CardHeader className="relative z-10 pb-2">
        <CardTitle className="text-xl font-bold flex items-center gap-2 text-white">
          <Clock className="w-5 h-5 text-amber-400" />
          Today’s Heat Exposure Guidance
        </CardTitle>
        <p className="text-[10px] uppercase tracking-[0.2em] text-white/50 font-semibold">AI Decision Support</p>
      </CardHeader>

      <CardContent className="relative z-10 space-y-4 pt-4">
        <div className="space-y-3">
          {windows.map((window, idx) => {
            const config = getStatusConfig(window.status);
            return (
              <div 
                key={idx} 
                className={cn(
                  "flex items-start gap-4 p-4 rounded-xl border transition-all duration-300",
                  config.color,
                  config.glow
                )}
              >
                <div className="shrink-0 mt-1">
                  {config.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2">
                      <span className="opacity-60">{getTimeIcon(window.timeSlot)}</span>
                      <h4 className="font-bold text-sm tracking-tight">{window.timeSlot}</h4>
                    </div>
                    <span className={cn("text-[10px] font-black uppercase tracking-tighter", config.text)}>
                      {window.status}
                    </span>
                  </div>
                  <p className="text-xs text-white/70 leading-relaxed italic">
                    {window.explanation}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="pt-2">
          <p className="text-[9px] text-white/40 leading-tight italic">
            * This timeline provides time-of-day safety guidance based on your inferred vulnerability. It is not medical advice or a weather forecast.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
