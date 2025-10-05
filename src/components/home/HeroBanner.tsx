import { TouchButton } from "@/components/ui/touch-button";
import { ArrowRight, Sparkles } from "lucide-react";
import { useNavigate } from "react-router-dom";
import logoImage from "@/assets/logo.png";

export const HeroBanner = () => {
  const navigate = useNavigate();

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 to-accent/5 px-6 py-12">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5" />
      
      <div className="relative z-10 text-center space-y-6">
        {/* MIITJEE Logo */}
        <div className="mx-auto w-30 h-26 overflow-hidden rounded-2xl shadow-elegant">
          <img 
            src={logoImage} 
            alt="MIITJEE Classes Pvt. Ltd." 
            className="w-full h-full object-cover"
          />
        </div>
        
        {/* Hero Text */}
        <div className="space-y-3">
          <h1 className="text-3xl font-bold text-foreground leading-tight">
            Master JEE & NEET with
            <span className="text-primary block">MIITJEE Digital</span>
          </h1>
          
          <p className="text-muted-foreground text-lg max-w-sm mx-auto">
            Your complete exam preparation platform with AI-powered quizzes and expert guidance
          </p>
        </div>
        
        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center items-center pt-4">
          <TouchButton
            onClick={() => navigate("/ai-quiz")}
            className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg"
          >
            <Sparkles className="h-4 w-4 mr-2" />
            Try Free AI Quiz
            <ArrowRight className="h-4 w-4 ml-2" />
          </TouchButton>
          
          <TouchButton
            variant="outline"
            onClick={() => navigate("/courses")}
            className="border-primary text-primary hover:bg-primary/5"
          >
            Explore Test Series
          </TouchButton>
          
          <TouchButton
            variant="outline"
            onClick={() => navigate("/admin/auth")}
            className="border-secondary text-secondary hover:bg-secondary/5"
          >
            Teacher Portal
          </TouchButton>
        </div>
        
        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 pt-8 max-w-sm mx-auto">
          <div className="text-center">
            <div className="text-xl font-bold text-primary">10K+</div>
            <div className="text-xs text-muted-foreground">Students</div>
          </div>
          <div className="text-center">
            <div className="text-xl font-bold text-primary">95%</div>
            <div className="text-xs text-muted-foreground">Success Rate</div>
          </div>
          <div className="text-center">
            <div className="text-xl font-bold text-primary">500+</div>
            <div className="text-xs text-muted-foreground">Test Series</div>
          </div>
        </div>
      </div>
    </section>
  );
};