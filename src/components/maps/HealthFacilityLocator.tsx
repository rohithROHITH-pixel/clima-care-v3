
"use client";

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPin, Phone, Navigation, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";

const FACILITIES = [
  { id: 1, name: "City General Hospital", distance: "0.8 km", status: "24/7", phone: "+1 234 567 890" },
  { id: 2, name: "Sunrise Emergency Center", distance: "2.4 km", status: "Open", phone: "+1 234 567 891" },
  { id: 3, name: "Northside Community Clinic", distance: "3.1 km", status: "Closing Soon", phone: "+1 234 567 892" },
];

export default function HealthFacilityLocator() {
  return (
    <Card className="overflow-hidden shadow-lg border-2">
      <CardHeader className="bg-muted/30">
        <CardTitle className="flex items-center gap-2">
          <MapPin className="w-5 h-5" />
          Nearby Health Facilities
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <div className="flex flex-col md:flex-row h-[500px]">
          {/* Map Placeholder */}
          <div className="flex-1 bg-muted relative overflow-hidden flex items-center justify-center">
            <img 
              src="https://picsum.photos/seed/map1/1000/1000" 
              alt="Mock Map" 
              className="w-full h-full object-cover opacity-60 grayscale"
            />
            <div className="absolute inset-0 flex items-center justify-center p-8 text-center flex-col pointer-events-none">
              <Building2 className="w-16 h-16 text-muted-foreground mb-4 opacity-30" />
              <p className="text-muted-foreground text-sm font-medium bg-white/80 px-4 py-2 rounded-full">Interactive map integration would go here.</p>
            </div>
            {/* Mock Markers */}
            <div className="absolute top-1/4 left-1/3 text-primary"><MapPin className="w-8 h-8 drop-shadow-lg" /></div>
            <div className="absolute top-1/2 right-1/4 text-accent"><MapPin className="w-8 h-8 drop-shadow-lg" /></div>
          </div>
          
          {/* List Sidebar */}
          <div className="w-full md:w-80 border-l bg-card p-4 space-y-4 overflow-y-auto">
            {FACILITIES.map((facility) => (
              <div key={facility.id} className="p-4 rounded-xl border-2 hover:border-primary transition-all group cursor-pointer bg-white shadow-sm">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-bold text-sm group-hover:text-primary transition-colors">{facility.name}</h4>
                  <span className="text-[10px] bg-accent/20 text-accent-foreground px-2 py-0.5 rounded-full font-bold">{facility.distance}</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-muted-foreground mb-4">
                  <span className="w-2 h-2 rounded-full bg-green-500" />
                  {facility.status}
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="flex-1 text-xs gap-1">
                    <Phone className="w-3 h-3" />
                    Call
                  </Button>
                  <Button variant="outline" size="sm" className="flex-1 text-xs gap-1">
                    <Navigation className="w-3 h-3" />
                    Route
                  </Button>
                </div>
              </div>
            ))}
            <div className="p-4 text-center">
              <p className="text-[10px] text-muted-foreground italic">Powered by Open Healthcare Maps</p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
