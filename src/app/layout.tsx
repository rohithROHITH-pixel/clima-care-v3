
import type {Metadata} from 'next';
import './globals.css';
import {Toaster} from "@/components/ui/toaster";
import AIChatButton from "@/components/ai/AIChatButton";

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
          <div className="container mx-auto px-4 h-16 flex items-center justify-between">
            <a href="/" className="flex items-center gap-2 transition-transform hover:scale-105 active:scale-95">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white font-bold">C</div>
              <span className="text-xl font-headline font-semibold text-primary">Clima Care</span>
            </a>
          </div>
        </header>
        <main className="flex-1">
          {children}
        </main>
        <footer className="border-t bg-muted/50 py-8">
          <div className="container mx-auto px-4 text-center text-muted-foreground text-sm">
            <p>© {new Date().getFullYear()} Clima Care. Stay informed, stay healthy.</p>
            <p className="mt-2 italic text-xs">Informative content only. Always consult a medical professional for diagnosis.</p>
          </div>
        </footer>
        <Toaster />
        <AIChatButton />
      </body>
    </html>
  );
}
