
import type {Metadata} from 'next';
import './globals.css';
import {Toaster} from "@/components/ui/toaster";
import { ThermometerSun, HeartPulse, BrainCircuit } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export const metadata: Metadata = {
  title: 'Clima Care | Seasonal Health Awareness',
  description: 'Proactive health management through climate and seasonal insights.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased selection:bg-accent/30 min-h-screen flex flex-col">
        <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur-md">
          <div className="container mx-auto px-4 h-20 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3 group transition-all duration-300">
              <div className="relative">
                <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-primary via-primary to-accent flex items-center justify-center text-white shadow-lg shadow-primary/20 transition-transform group-hover:scale-110 group-active:scale-95">
                  <ThermometerSun className="w-7 h-7 drop-shadow-sm" />
                </div>
                <div className="absolute -bottom-0.5 -right-0.5 w-5 h-5 rounded-full bg-white flex items-center justify-center shadow-md border border-accent/20">
                  <HeartPulse className="w-3.5 h-3.5 text-primary animate-pulse" />
                </div>
              </div>
              <div className="flex flex-col">
                <span className="text-xl md:text-2xl font-headline font-bold text-primary tracking-tight leading-none">Clima Care</span>
                <span className="text-[10px] text-muted-foreground font-semibold uppercase tracking-[0.2em] mt-1">Seasonal Health</span>
              </div>
            </Link>

            <div className="flex items-center gap-4">
              <Button asChild className="rounded-full bg-gradient-to-r from-primary to-primary/80 hover:to-accent hover:text-primary-foreground text-white shadow-md shadow-primary/20 gap-2 font-bold transition-all hover:scale-105 active:scale-95 px-6 py-6 h-auto">
                <Link href="/quiz">
                  <BrainCircuit className="w-5 h-5" />
                  Health Quiz
                </Link>
              </Button>
            </div>
          </div>
        </header>
        <main className="flex-1">
          {children}
        </main>
        <footer className="border-t bg-muted/50 py-10">
          <div className="container mx-auto px-4 text-center">
            <div className="flex items-center justify-center gap-2 mb-4 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
               <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center text-white">
                 <ThermometerSun className="w-3.5 h-3.5" />
               </div>
               <span className="font-bold tracking-tighter">CLIMA CARE</span>
            </div>
            <p className="text-muted-foreground text-sm max-w-md mx-auto">
              Empowering individuals with environmental insights for proactive health management.
            </p>
            <div className="mt-6 flex flex-col gap-2">
              <p className="text-xs text-muted-foreground">© {new Date().getFullYear()} Clima Care. Stay informed, stay healthy.</p>
              <p className="italic text-[10px] text-muted-foreground/80 max-w-lg mx-auto">
                Disclaimer: Informative content only. This application does not provide medical diagnoses. Always consult a qualified medical professional for health concerns.
              </p>
            </div>
          </div>
        </footer>
        <Toaster />
      </body>
    </html>
  );
}
