"use client";

import React, { useState, useRef, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Stethoscope, X, Send, Sparkles } from "lucide-react";
import { askClimateHealthAi } from "@/ai/flows/ask-climate-health-ai";
import { cn } from "@/lib/utils";
import { ScrollArea } from "@/components/ui/scroll-area";

export default function AIChatButton() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [messages, setMessages] = useState<{ role: 'user' | 'ai', content: string }[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);

  const handleSend = async () => {
    if (!query.trim() || isLoading) return;

    const userMsg = query;
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setQuery("");
    setIsLoading(true);

    try {
      const response = await askClimateHealthAi({ query: userMsg });
      setMessages(prev => [...prev, { role: 'ai', content: response.answer }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'ai', content: "Sorry, I'm having trouble connecting right now. Please try again later." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-8 right-8 z-50 flex flex-col items-end gap-3">
      {isOpen && (
        <div className="mb-4 w-[90vw] sm:w-[400px] h-[550px] bg-card border rounded-3xl shadow-2xl flex flex-col overflow-hidden animate-in slide-in-from-bottom-5 duration-300">
          <div className="p-5 bg-primary text-primary-foreground flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-accent" />
              <span className="font-bold text-lg">Dr. Clima</span>
            </div>
            <Button variant="ghost" size="icon" className="hover:bg-white/20 text-white rounded-full" onClick={() => setIsOpen(false)}>
              <X className="w-5 h-5" />
            </Button>
          </div>
          
          <ScrollArea className="flex-1 p-6">
            <div className="space-y-4">
              {messages.length === 0 && (
                <div className="text-center py-12 px-4">
                  <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Stethoscope className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">Hello, I'm Dr. Clima</h3>
                  <p className="text-sm text-muted-foreground">How can I assist you with your seasonal health concerns today?</p>
                </div>
              )}
              {messages.map((m, i) => (
                <div key={i} className={cn("flex flex-col", m.role === 'user' ? "items-end" : "items-start")}>
                  <div className={cn(
                    "max-w-[85%] px-5 py-3 rounded-2xl text-sm leading-relaxed",
                    m.role === 'user' ? "bg-primary text-primary-foreground rounded-tr-none shadow-md" : "bg-muted rounded-tl-none shadow-sm"
                  )}>
                    {m.content}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex items-center gap-2 text-muted-foreground text-xs italic ml-2">
                  <div className="flex gap-1">
                    <span className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                    <span className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                    <span className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce"></span>
                  </div>
                  Dr. Clima is typing...
                </div>
              )}
              <div ref={scrollRef} />
            </div>
          </ScrollArea>

          <div className="p-5 border-t bg-background/50 backdrop-blur-sm">
            <div className="flex gap-2 bg-muted p-1.5 rounded-full border focus-within:ring-2 focus-within:ring-primary transition-all">
              <input
                className="flex-1 bg-transparent border-none px-4 py-2 text-sm outline-none placeholder:text-muted-foreground"
                placeholder="Ask Dr. Clima something..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              />
              <Button size="icon" className="rounded-full shrink-0 shadow-lg" onClick={handleSend} disabled={isLoading || !query.trim()}>
                <Send className="w-4 h-4" />
              </Button>
            </div>
            <p className="text-[9px] text-center mt-3 text-muted-foreground font-medium uppercase tracking-wider">
              Educational information • Not a medical diagnosis
            </p>
          </div>
        </div>
      )}
      
      <div className="flex flex-col items-center gap-2">
        <button 
          className={cn(
            "h-14 w-14 rounded-full flex items-center justify-center transition-all duration-500",
            "bg-[#4AF2FF] text-[#1A1A1A] shadow-[0_0_20px_rgba(74,242,255,0.5)]",
            "hover:scale-110 hover:shadow-[0_0_30px_rgba(74,242,255,0.7)]",
            "active:scale-95 outline-none ring-offset-4 focus:ring-4 focus:ring-[#4AF2FF]/50",
            !isOpen && "animate-heartbeat-glow",
            isOpen ? "rotate-90" : "rotate-0"
          )} 
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? (
            <X className="w-7 h-7" />
          ) : (
            <Stethoscope className="w-7 h-7" strokeWidth={2.5} />
          )}
        </button>
        {!isOpen && (
          <span className="text-[10px] font-black text-primary uppercase tracking-[0.15em] drop-shadow-sm">
            Dr. Clima
          </span>
        )}
      </div>
    </div>
  );
}