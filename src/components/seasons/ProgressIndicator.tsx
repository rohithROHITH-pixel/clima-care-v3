
"use client";

import React, { useState } from 'react';
import { Progress } from "@/components/ui/progress";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { CheckCircle2 } from "lucide-react";

type ProgressIndicatorProps = {
  steps: string[];
};

export default function ProgressIndicator({ steps }: ProgressIndicatorProps) {
  const [completed, setCompleted] = useState<Set<string>>(new Set());

  const toggleStep = (step: string) => {
    setCompleted(prev => {
      const next = new Set(prev);
      if (next.has(step)) next.delete(step);
      else next.add(step);
      return next;
    });
  };

  const progress = (completed.size / steps.length) * 100;

  return (
    <Card className="shadow-lg border-2">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-green-500" />
          Health Resilience Progress
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <div className="flex justify-between text-sm font-medium">
            <span>Overall Preparation</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <Progress value={progress} className="h-3" />
        </div>
        <div className="grid gap-3 pt-4">
          {steps.map((step, i) => (
            <div key={i} className="flex items-center space-x-3 p-4 border rounded-xl bg-muted/20 transition-all hover:bg-muted/40 cursor-pointer" onClick={() => toggleStep(step)}>
              <Checkbox checked={completed.has(step)} className="w-5 h-5" onCheckedChange={() => toggleStep(step)} />
              <span className={cn("text-sm transition-all", completed.has(step) ? "line-through text-muted-foreground" : "font-medium")}>
                {step}
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ');
}
