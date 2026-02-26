
"use client";

import React, { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { BrainCircuit, CheckCircle2, XCircle, RefreshCcw, ArrowRight, Trophy } from "lucide-react";
import { cn } from "@/lib/utils";

interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

const ALL_QUESTIONS: Question[] = [
  {
    id: 1,
    question: "What is the most effective way to prevent dehydration during extreme summer heat?",
    options: ["Drinking sugary sodas", "Drinking plenty of water and electrolytes", "Drinking ice-cold coffee", "Waiting until you feel thirsty"],
    correctAnswer: "Drinking plenty of water and electrolytes",
    explanation: "Waiting for thirst is often too late. Regular intake of water and electrolytes keeps your body hydrated before dehydration sets in."
  },
  {
    id: 2,
    question: "During which hours is the summer sun's UV radiation usually at its peak?",
    options: ["6 AM - 9 AM", "9 AM - 11 AM", "11 AM - 4 PM", "4 PM - 7 PM"],
    correctAnswer: "11 AM - 4 PM",
    explanation: "The sun is directly overhead during these hours, making UV rays strongest and most harmful to your skin."
  },
  {
    id: 3,
    question: "Why is stagnant water particularly dangerous during the rainy season?",
    options: ["It smells bad", "It attracts birds", "It is a breeding ground for mosquitoes", "It helps plants grow"],
    correctAnswer: "It is a breeding ground for mosquitoes",
    explanation: "Mosquitoes that carry diseases like Dengue and Malaria lay their eggs in stagnant water, increasing the risk of infection."
  },
  {
    id: 4,
    question: "What is the benefit of 'layering' clothes during the winter season?",
    options: ["It looks more fashionable", "It helps trap body heat between layers", "It makes you feel heavier", "It prevents skin dryness"],
    correctAnswer: "It helps trap body heat between layers",
    explanation: "Air trapped between layers of clothing acts as an insulator, keeping your body heat from escaping."
  },
  {
    id: 5,
    question: "Which of these is a common symptom of heat exhaustion?",
    options: ["Uncontrollable shivering", "Heavy sweating and dizziness", "Blue tint to lips", "Dry skin and lack of sweat"],
    correctAnswer: "Heavy sweating and dizziness",
    explanation: "Heat exhaustion typically involves profuse sweating, dizziness, and rapid pulse as the body struggles to cool down."
  },
  {
    id: 6,
    question: "How can you best prevent fungal infections during high-humidity rainy days?",
    options: ["Wearing wet clothes", "Keeping skin folds dry and clean", "Staying in the rain longer", "Using heavy oil-based lotions"],
    correctAnswer: "Keeping skin folds dry and clean",
    explanation: "Fungi thrive in warm, damp environments. Keeping your skin dry is the best way to prevent their growth."
  },
  {
    id: 7,
    question: "Why is moderate sunlight exposure still important in winter?",
    options: ["To get a tan", "To naturally produce Vitamin D", "To prevent frostbite", "To kill bacteria on clothes"],
    correctAnswer: "To naturally produce Vitamin D",
    explanation: "Reduced sunlight in winter can lead to Vitamin D deficiency, which is essential for bone health and immunity."
  },
  {
    id: 8,
    question: "What is the primary way the seasonal flu is transmitted?",
    options: ["Contaminated soil", "Respiratory droplets from coughing or sneezing", "Mosquito bites", "Direct sunlight"],
    correctAnswer: "Respiratory droplets from coughing or sneezing",
    explanation: "Flu viruses travel through the air in droplets when an infected person talks, coughs, or sneezes."
  },
  {
    id: 9,
    question: "Why should you avoid walking barefoot in floodwaters?",
    options: ["To keep your shoes clean", "Risk of Leptospirosis from animal urine", "To prevent slipping", "Floodwater is too cold"],
    correctAnswer: "Risk of Leptospirosis from animal urine",
    explanation: "Floodwaters often contain bacteria from animal waste that can enter through small cuts in the skin."
  },
  {
    id: 10,
    question: "What is the minimum recommended SPF for sunscreen in high summer?",
    options: ["SPF 5", "SPF 15", "SPF 30", "SPF 100"],
    correctAnswer: "SPF 30",
    explanation: "Dermatologists recommend at least SPF 30 to block about 97% of UVB rays during peak summer."
  },
  {
    id: 11,
    question: "Which drink is best for replacing lost salts after heavy sweating?",
    options: ["Energy drinks", "Coconut water or ORS", "Iced tea", "Plain soda"],
    correctAnswer: "Coconut water or ORS",
    explanation: "Coconut water and Oral Rehydration Salts (ORS) contain the specific balance of electrolytes needed by the body."
  },
  {
    id: 12,
    question: "Why is proper room ventilation important even in cold winters?",
    options: ["To let out heat", "To reduce indoor pollutant and virus build-up", "To keep insects away", "To make the room smell fresh"],
    correctAnswer: "To reduce indoor pollutant and virus build-up",
    explanation: "Stale indoor air can trap viruses and pollutants, increasing the risk of respiratory infections."
  },
  {
    id: 13,
    question: "What is a major danger of using charcoal heaters in closed rooms?",
    options: ["High electricity bills", "Carbon Monoxide poisoning", "Excessive humidity", "Too much light"],
    correctAnswer: "Carbon Monoxide poisoning",
    explanation: "Burning charcoal in unventilated spaces produces odorless, deadly Carbon Monoxide gas."
  },
  {
    id: 14,
    question: "How long should you wash your hands to effectively kill seasonal germs?",
    options: ["5 seconds", "10 seconds", "At least 20 seconds", "60 seconds"],
    correctAnswer: "At least 20 seconds",
    explanation: "Scrubbing for 20 seconds ensures soap breaks down the protective layers of most viruses and bacteria."
  },
  {
    id: 15,
    question: "Which season generally has the highest risk of rapid dehydration?",
    options: ["Winter", "Summer", "Rainy", "Spring"],
    correctAnswer: "Summer",
    explanation: "High temperatures cause the body to lose fluids much faster through perspiration to stay cool."
  },
  {
    id: 16,
    question: "What is a common winter skin concern due to low humidity?",
    options: ["Excessive oiliness", "Sunburns", "Dryness and cracking", "Fungal rashes"],
    correctAnswer: "Dryness and cracking",
    explanation: "Cold, dry air strips moisture from the skin, leading to irritation and cracks."
  },
  {
    id: 17,
    question: "Which mosquito is primarily responsible for spreading Dengue?",
    options: ["Anopheles", "Aedes aegypti", "Culex", "Housefly"],
    correctAnswer: "Aedes aegypti",
    explanation: "Aedes mosquitoes, which bite mostly during the day, are the main vectors for Dengue fever."
  },
  {
    id: 18,
    question: "Which fabric type is most breathable for summer wear?",
    options: ["Wool", "Polyester", "Cotton", "Silk"],
    correctAnswer: "Cotton",
    explanation: "Cotton is a natural fiber that allows air to circulate and absorbs moisture, keeping the body cool."
  },
  {
    id: 19,
    question: "What is a key sign of severe hypothermia in winter?",
    options: ["High fever", "Slurred speech and confusion", "Extreme thirst", "Itchy skin"],
    correctAnswer: "Slurred speech and confusion",
    explanation: "As body temperature drops, brain function is affected, leading to confusion and loss of coordination."
  },
  {
    id: 20,
    question: "Why is eating freshly cooked, hot food recommended in the rainy season?",
    options: ["It tastes better", "Heat kills most waterborne bacteria in food", "To stay warm", "To avoid cold food"],
    correctAnswer: "Heat kills most waterborne bacteria in food",
    explanation: "Cooking food thoroughly kills pathogens that are more prevalent in the damp rainy season."
  }
];

export default function QuizPage() {
  const [gameState, setGameState] = useState<'start' | 'playing' | 'feedback' | 'finished'>('start');
  const [currentQuestions, setCurrentQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [hasAnswered, setHasAnswered] = useState(false);

  const startNewGame = () => {
    const shuffled = [...ALL_QUESTIONS].sort(() => Math.random() - 0.5);
    setCurrentQuestions(shuffled.slice(0, 5));
    setCurrentIndex(0);
    setScore(0);
    setGameState('playing');
    setHasAnswered(false);
    setSelectedAnswer(null);
  };

  const handleAnswerSubmit = () => {
    if (!selectedAnswer) return;
    
    setHasAnswered(true);
    const isCorrect = selectedAnswer === currentQuestions[currentIndex].correctAnswer;
    if (isCorrect) {
      setScore(prev => prev + 1);
    }
    setGameState('feedback');
  };

  const nextQuestion = () => {
    if (currentIndex + 1 < currentQuestions.length) {
      setCurrentIndex(prev => prev + 1);
      setGameState('playing');
      setHasAnswered(false);
      setSelectedAnswer(null);
    } else {
      setGameState('finished');
    }
  };

  const currentQuestion = currentQuestions[currentIndex];
  const progress = ((currentIndex + (gameState === 'feedback' || gameState === 'finished' ? 1 : 0)) / 5) * 100;

  if (gameState === 'start') {
    return (
      <div className="container mx-auto px-4 py-20 max-w-2xl text-center">
        <div className="mb-10 inline-flex items-center justify-center w-24 h-24 rounded-3xl bg-primary/10 text-primary shadow-inner">
          <BrainCircuit className="w-12 h-12" />
        </div>
        <h1 className="text-4xl md:text-5xl font-black tracking-tighter mb-6">Seasonal Health Mastery</h1>
        <p className="text-lg text-muted-foreground mb-10 leading-relaxed">
          Test your knowledge about staying healthy through summer, winter, and the rainy season. 
          Each round has 5 random questions.
        </p>
        <Button onClick={startNewGame} size="lg" className="h-16 px-10 text-xl font-bold rounded-2xl shadow-xl hover:scale-105 transition-all">
          Start Quiz Round
        </Button>
      </div>
    );
  }

  if (gameState === 'finished') {
    return (
      <div className="container mx-auto px-4 py-20 max-w-2xl text-center animate-in fade-in zoom-in-95 duration-500">
        <div className="mb-8 inline-flex items-center justify-center w-24 h-24 rounded-full bg-accent/20 text-accent-foreground shadow-lg">
          <Trophy className="w-12 h-12" />
        </div>
        <h2 className="text-3xl font-black mb-2 tracking-tight">Round Complete!</h2>
        <div className="text-6xl font-black text-primary mb-8">{score} / 5</div>
        <Card className="mb-10 border-2 shadow-xl bg-muted/30">
          <CardContent className="p-8">
            <p className="text-lg font-medium">
              {score === 5 ? "Incredible! You are a Seasonal Health Expert! 🌟" : 
               score >= 3 ? "Great job! You have a solid understanding of seasonal wellness. 👍" : 
               "Good effort! Knowledge is the first step to staying healthy. Keep learning! 📚"}
            </p>
          </CardContent>
        </Card>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button onClick={startNewGame} size="lg" className="rounded-xl font-bold h-14 px-8 gap-2">
            <RefreshCcw className="w-5 h-5" /> Play Again
          </Button>
          <Button asChild variant="outline" size="lg" className="rounded-xl font-bold h-14 px-8">
            <a href="/">Back to Home</a>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12 max-w-3xl animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="mb-8 space-y-4">
        <div className="flex justify-between items-end">
          <Badge variant="outline" className="px-4 py-1 text-xs font-bold uppercase tracking-widest border-primary/20">
            Question {currentIndex + 1} of 5
          </Badge>
          <div className="text-sm font-bold text-muted-foreground">Score: {score}</div>
        </div>
        <Progress value={progress} className="h-3 rounded-full bg-muted shadow-inner" />
      </div>

      <Card className="border-2 shadow-2xl overflow-hidden">
        <CardHeader className="bg-primary/5 border-b p-8">
          <CardTitle className="text-2xl font-bold leading-tight">
            {currentQuestion.question}
          </CardTitle>
        </CardHeader>
        <CardContent className="p-8">
          <RadioGroup 
            value={selectedAnswer || ""} 
            onValueChange={setSelectedAnswer} 
            disabled={hasAnswered}
            className="grid gap-4"
          >
            {currentQuestion.options.map((option, i) => (
              <div 
                key={i} 
                className={cn(
                  "flex items-center space-x-3 border-2 rounded-2xl p-5 transition-all cursor-pointer",
                  selectedAnswer === option ? "border-primary bg-primary/5 ring-2 ring-primary/20" : "hover:bg-muted/50 border-muted",
                  hasAnswered && option === currentQuestion.correctAnswer && "border-green-500 bg-green-50/50",
                  hasAnswered && selectedAnswer === option && option !== currentQuestion.correctAnswer && "border-red-500 bg-red-50/50"
                )}
                onClick={() => !hasAnswered && setSelectedAnswer(option)}
              >
                <RadioGroupItem value={option} id={`opt-${i}`} className="sr-only" />
                <div className={cn(
                  "w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0",
                  selectedAnswer === option ? "border-primary bg-primary text-white" : "border-muted-foreground/30"
                )}>
                  {selectedAnswer === option && <div className="w-2 h-2 rounded-full bg-white" />}
                </div>
                <Label htmlFor={`opt-${i}`} className="text-lg font-medium flex-1 cursor-pointer leading-tight">
                  {option}
                </Label>
                {hasAnswered && option === currentQuestion.correctAnswer && <CheckCircle2 className="w-6 h-6 text-green-500 ml-2" />}
                {hasAnswered && selectedAnswer === option && option !== currentQuestion.correctAnswer && <XCircle className="w-6 h-6 text-red-500 ml-2" />}
              </div>
            ))}
          </RadioGroup>

          {gameState === 'feedback' && (
            <div className="mt-8 p-6 rounded-2xl bg-muted/50 border-2 border-dashed animate-in slide-in-from-top-4 duration-300">
              <div className="flex items-start gap-4">
                <div className={cn(
                  "p-2 rounded-xl shrink-0",
                  selectedAnswer === currentQuestion.correctAnswer ? "bg-green-100 text-green-600" : "bg-red-100 text-red-600"
                )}>
                  {selectedAnswer === currentQuestion.correctAnswer ? <CheckCircle2 className="w-6 h-6" /> : <XCircle className="w-6 h-6" />}
                </div>
                <div className="space-y-2">
                  <h4 className="font-bold text-lg">
                    {selectedAnswer === currentQuestion.correctAnswer ? "Perfectly Correct!" : "Not quite right"}
                  </h4>
                  {selectedAnswer !== currentQuestion.correctAnswer && (
                    <p className="text-sm font-bold text-muted-foreground uppercase tracking-wider">
                      Correct Answer: <span className="text-green-600">{currentQuestion.correctAnswer}</span>
                    </p>
                  )}
                  <p className="text-muted-foreground leading-relaxed">
                    {currentQuestion.explanation}
                  </p>
                </div>
              </div>
            </div>
          )}
        </CardContent>
        <CardFooter className="p-8 pt-0 flex justify-end">
          {gameState === 'playing' ? (
            <Button 
              onClick={handleAnswerSubmit} 
              disabled={!selectedAnswer}
              className="h-14 px-8 rounded-xl font-bold text-lg shadow-lg shadow-primary/20 transition-all active:scale-95"
            >
              Confirm Answer
            </Button>
          ) : (
            <Button 
              onClick={nextQuestion} 
              className="h-14 px-8 rounded-xl font-bold text-lg gap-2 shadow-lg transition-all active:scale-95"
            >
              {currentIndex + 1 < currentQuestions.length ? "Next Question" : "View Results"}
              <ArrowRight className="w-5 h-5" />
            </Button>
          )}
        </CardFooter>
      </Card>
      <div className="mt-8 text-center text-xs text-muted-foreground font-medium uppercase tracking-[0.2em]">
        Clima Care Learning Lab
      </div>
    </div>
  );
}
