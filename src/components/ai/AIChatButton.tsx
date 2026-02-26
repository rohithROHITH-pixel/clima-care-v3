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
        <div className="mb-4 w-[95vw] sm:w-[550px] md:w-[700px] h-[650px] max-h-[85vh] bg-card border rounded-3xl shadow-2xl flex flex-col overflow-hidden animate-in slide-in-from-bottom-5 duration-300">
          <div className="p-6 bg-primary text-primary-foreground flex items-center justify-between shadow-md">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-white/20 rounded-xl">
                <Sparkles className="w-6 h-6 text-accent" />
              </div>
              <div>
                <span className="font-bold text-xl block leading-tight">Dr. Clima</span>
                <span className="text-[10px] uppercase tracking-widest opacity-70 font-bold">Climate Health Expert</span>
              </div>
            </div>
            <Button variant="ghost" size="icon" className="hover:bg-white/20 text-white rounded-full transition-colors" onClick={() => setIsOpen(false)}>
              <X className="w-6 h-6" />
            </Button>
          </div>
          
          <ScrollArea className="flex-1 p-8">
            <div className="space-y-6">
              {messages.length === 0 && (
                <div className="text-center py-16 px-6 max-w-md mx-auto">
                  <div className="w-20 h-20 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-8 shadow-inner animate-pulse">
                    <Stethoscope className="w-10 h-10 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3 tracking-tight">Hello, I'm Dr. Clima</h3>
                  <p className="text-base text-muted-foreground leading-relaxed">
                    How can I assist you with your seasonal health concerns today? I can help with heat safety, winter immunity, and general wellness.
                  </p>
                </div>
              )}
              {messages.map((m, i) => (
                <div key={i} className={cn("flex flex-col", m.role === 'user' ? "items-end" : "items-start")}>
                  <div className={cn(
                    "max-w-[85%] px-6 py-4 rounded-2xl text-base leading-relaxed shadow-sm",
                    m.role === 'user' 
                      ? "bg-primary text-primary-foreground rounded-tr-none" 
                      : "bg-muted rounded-tl-none border border-border/50"
                  )}>
                    {m.content}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex items-center gap-3 text-muted-foreground text-sm italic ml-2">
                  <div className="flex gap-1.5">
                    <span className="w-2 h-2 bg-primary rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                    <span className="w-2 h-2 bg-primary rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                    <span className="w-2 h-2 bg-primary rounded-full animate-bounce"></span>
                  </div>
                  Dr. Clima is analyzing...
                </div>
              )}
              <div ref={scrollRef} />
            </div>
          </ScrollArea>

          <div className="p-6 border-t bg-background/50 backdrop-blur-md">
            <div className="flex gap-3 bg-muted p-2 rounded-2xl border focus-within:ring-2 focus-within:ring-primary transition-all shadow-inner">
              <input
                className="flex-1 bg-transparent border-none px-5 py-3 text-base outline-none placeholder:text-muted-foreground"
                placeholder="Ask Dr. Clima something..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              />
              <Button size="icon" className="rounded-xl shrink-0 h-12 w-12 shadow-lg transition-transform active:scale-95" onClick={handleSend} disabled={isLoading || !query.trim()}>
                <Send className="w-5 h-5" />
              </Button>
            </div>
            <div className="flex items-center justify-center gap-2 mt-4">
              <span className="h-px w-8 bg-border" />
              <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest">
                Educational Information Only
              </p>
              <span className="h-px w-8 bg-border" />
            </div>
          </div>
        </div>
      )}
      
      <div className="flex flex-col items-center gap-2">
        <button 
          className={cn(
            "h-16 w-16 rounded-full flex items-center justify-center transition-all duration-500",
            "bg-[#4AF2FF] text-[#1A1A1A] shadow-[0_0_25px_rgba(74,242,255,0.6)]",
            "hover:scale-110 hover:shadow-[0_0_35px_rgba(74,242,255,0.8)]",
            "active:scale-95 outline-none ring-offset-4 focus:ring-4 focus:ring-[#4AF2FF]/50",
            !isOpen && "animate-heartbeat-glow",
            isOpen ? "rotate-90" : "rotate-0"
          )} 
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? (
            <X className="w-8 h-8" />
          ) : (
            <Stethoscope className="w-8 h-8" strokeWidth={2.5} />
          )}
        </button>
        {!isOpen && (
          <span className="text-[11px] font-black text-primary uppercase tracking-[0.2em] drop-shadow-sm">
            Dr. Clima
          </span>
        )}
      </div>
    </div>
  );
}