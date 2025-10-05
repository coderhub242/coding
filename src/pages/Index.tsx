import { useAuth } from "@/contexts/AuthContext";
import { AppLayout } from "@/components/layout/AppLayout";
import { HeroBanner } from "@/components/home/HeroBanner";
import { MIITJEEManthanCard } from "@/components/home/MIITJEEManthanCard";
import { QuickActions } from "@/components/home/QuickActions";
import { BatchCarousel } from "@/components/home/BatchCarousel";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { User, LogOut } from "lucide-react";

const Index = () => {
  const { user, signOut } = useAuth();

  const handleSignOut = async () => {
    await signOut();
  };

  return (
    <AppLayout>
      {/* Header with Auth Actions */}
      <div className="fixed top-4 right-4 z-50 flex gap-2">
        {user ? (
          <div className="flex items-center gap-2">
            <Link to="/profile">
              <Button variant="outline" size="sm" className="bg-white/90 backdrop-blur">
                <User className="h-4 w-4 mr-2" />
                Profile
              </Button>
            </Link>
            <Button 
              variant="outline" 
              size="sm" 
              onClick={handleSignOut}
              className="bg-white/90 backdrop-blur"
            >
              <LogOut className="h-4 w-4 mr-2" />
              Sign Out
            </Button>
          </div>
        ) : (
          <Link to="/auth">
            <Button variant="outline" size="sm" className="bg-white/90 backdrop-blur">
              <User className="h-4 w-4 mr-2" />
              Sign In
            </Button>
          </Link>
        )}
      </div>

      <div className="space-y-6">
        <HeroBanner />
        
        {/* MIITJEE Manthan - Top Priority */}
        <div className="px-6">
          <MIITJEEManthanCard />
        </div>
        
        <QuickActions />
        <BatchCarousel />
        <TestimonialsSection />
      </div>
    </AppLayout>
  );
};

export default Index;