import { Card, CardContent } from "@/components/ui/card";
import { TouchButton } from "@/components/ui/touch-button";
import { Trophy, Calendar, Star, Award } from "lucide-react";
import { useState } from "react";
import { ManthanRegistrationForm } from "./ManthanRegistrationForm";

export const MIITJEEManthanCard = () => {
  const [showForm, setShowForm] = useState(false);

  return (
    <>
      <Card className="border-accent bg-gradient-to-br from-accent/10 to-primary/5 border-2 shadow-card relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-grid-pattern opacity-10" />
        
        <CardContent className="p-6 relative z-10">
          <div className="space-y-4">
            {/* Header with Trophy */}
            <div className="text-center space-y-2">
              <div className="mx-auto w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mb-3">
                <Trophy className="h-8 w-8 text-accent" />
              </div>
              
              <h2 className="text-2xl font-bold text-foreground">
                MIITJEE Manthan 2025
              </h2>
              
              <div className="flex items-center justify-center gap-2 text-muted-foreground">
                <Calendar className="h-4 w-4" />
                <span className="font-semibold">12th October 2024</span>
              </div>
            </div>

            {/* Scholarship Info */}
            <div className="bg-white/50 backdrop-blur rounded-lg p-4 space-y-3">
              <div className="flex items-center justify-center gap-2">
                <Star className="h-5 w-5 text-accent" />
                <span className="text-lg font-semibold text-accent-foreground">
                  ₹50,000 Scholarship
                </span>
              </div>
              
              <div className="text-center space-y-1">
                <p className="text-sm text-muted-foreground">
                  India's Premier Engineering Scholarship Test
                </p>
                <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
                  <Award className="h-3 w-3" />
                  <span>Top 100 Rank Holders Get Cash Prizes</span>
                </div>
              </div>
            </div>

            {/* Features Grid */}
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="bg-primary/10 rounded-lg p-3 text-center">
                <div className="font-semibold text-primary">JEE Pattern</div>
                <div className="text-muted-foreground">Physics, Chemistry, Maths</div>
              </div>
              <div className="bg-primary/10 rounded-lg p-3 text-center">
                <div className="font-semibold text-primary">Online Test</div>
                <div className="text-muted-foreground">From Home</div>
              </div>
            </div>

            {/* CTA Button */}
            <TouchButton
              onClick={() => setShowForm(true)}
              className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-semibold text-lg py-6"
            >
              Register Now - Free Entry
            </TouchButton>
          </div>
        </CardContent>
      </Card>

      {/* Registration Form Modal */}
      {showForm && (
        <ManthanRegistrationForm
          isOpen={showForm}
          onClose={() => setShowForm(false)}
        />
      )}
    </>
  );
};