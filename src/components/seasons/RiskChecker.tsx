
"use client";

import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { AlertCircle, CheckCircle2, AlertTriangle, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

type Question = {
  id: string;
  label: string;
  options: { label: string; score: number }[];
};

type RiskCheckerProps = {
  season: string;
  questions: Question[];
};

export default function RiskChecker({ season, questions }: RiskCheckerProps) {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [result, setResult] = useState<'low' | 'medium' | 'high' | null>(null);

  const calculateRisk = () => {
    const totalScore = Object.values(answers).reduce((a, b) => a + b, 0);
    if (totalScore <= 2) setResult('low');
    else if (totalScore <= 5) setResult('medium');
    else setResult('high');
  };

  const reset = () => {
    setAnswers({});
    setResult(null);
  };

  if (result) {
    const riskData = {
      low: {
        icon: <ShieldCheck className="w-12 h-12 text-green-500" />,
        title: "Low Risk Level",
        color: "text-green-600",
        bg: "bg-green-50",
        desc: "You seem to be well-prepared. Continue following basic hygiene and seasonal precautions to maintain your well-being."
      },
      medium: {
        icon: <AlertTriangle className="w-12 h-12 text-amber-500" />,
        title: "Medium Risk Level",
        color: "text-amber-600",
        bg: "bg-amber-50",
        desc: "Caution advised. You might be exposed to certain environmental triggers. Review your preventive habits soon."
      },
      high: {
        icon: <AlertCircle className="w-12 h-12 text-red-500" />,
        title: "High Risk Level",
        color: "text-red-600",
        bg: "bg-red-50",
        desc: "Attention needed. Your current lifestyle or symptoms suggest a high vulnerability to seasonal illness. Consider consulting a doctor for advice."
      }
    }[result];

    return (
      <Card className={cn("border-2 animate-in zoom-in-95 duration-300", riskData.bg)}>
        <CardContent className="p-8 flex flex-col items-center text-center">
          {riskData.icon}
          <h3 className={cn("text-2xl font-bold mt-4", riskData.color)}>{riskData.title}</h3>
          <p className="mt-4 text-sm leading-relaxed max-w-sm">{riskData.desc}</p>
          <Button variant="outline" className="mt-8" onClick={reset}>Re-take Assessment</Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="shadow-lg border-2">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <ShieldCheck className="w-5 h-5" />
          Individual {season} Risk Checker
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {questions.map((q) => (
          <div key={q.id} className="space-y-3">
            <Label className="text-base font-medium">{q.label}</Label>
            <RadioGroup onValueChange={(val) => setAnswers(prev => ({ ...prev, [q.id]: parseInt(val) }))}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {q.options.map((opt, i) => (
                  <div key={i} className="flex items-center space-x-2 border rounded-lg p-3 hover:bg-muted transition-colors cursor-pointer">
                    <RadioGroupItem value={opt.score.toString()} id={`${q.id}-${i}`} />
                    <Label htmlFor={`${q.id}-${i}`} className="flex-1 cursor-pointer">{opt.label}</Label>
                  </div>
                ))}
              </div>
            </RadioGroup>
          </div>
        ))}
      </CardContent>
      <CardFooter className="bg-muted/30 flex flex-col gap-4 p-6">
        <Button 
          className="w-full h-12 text-lg font-semibold" 
          disabled={Object.keys(answers).length < questions.length}
          onClick={calculateRisk}
        >
          Calculate Risk Level
        </Button>
        <p className="text-[10px] text-muted-foreground text-center">This tool provides estimates based on general trends and is not a clinical diagnosis.</p>
      </CardFooter>
    </Card>
  );
}
