import { useState } from "react";
import { Menu, X, Users, Trophy, Info, HelpCircle, Settings, LogOut, Brain, BarChart3 } from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import { useAuth } from "@/contexts/AuthContext";

const secondaryNavItems = [
  { icon: BarChart3, label: "Dashboard", path: "/dashboard" },
  { icon: Brain, label: "AI Quiz", path: "/ai-quiz" },
  { icon: Trophy, label: "Results", path: "/results" },
  { icon: Info, label: "About MIITJEE", path: "/about" },
  { icon: HelpCircle, label: "Support", path: "/support" },
];


export const HamburgerMenu = () => {
  const [open, setOpen] = useState(false);
  const { signOut } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await signOut();
      setOpen(false);
      navigate('/');
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="sm"
          className="fixed top-4 left-4 z-50 bg-card/80 backdrop-blur-sm border border-border/50"
        >
          <Menu className="h-5 w-5" />
        </Button>
      </SheetTrigger>
      
      <SheetContent side="left" className="w-[280px] p-0">
        <SheetHeader className="p-6 pb-4">
          <SheetTitle className="text-left text-lg font-bold text-primary">
            MIITJEE Digital
          </SheetTitle>
        </SheetHeader>
        
        <div className="px-6 space-y-4">
          {/* Secondary Navigation */}
          <div className="space-y-2">
            {secondaryNavItems.map(({ icon: Icon, label, path }) => (
              <NavLink
                key={path}
                to={path}
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm hover:bg-accent hover:text-accent-foreground transition-colors"
              >
                <Icon className="h-4 w-4" />
                {label}
              </NavLink>
            ))}
          </div>
          
          <Separator />
          
          {/* Settings */}
          <div className="space-y-2">
            <NavLink
              to="/settings"
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm hover:bg-accent hover:text-accent-foreground transition-colors"
            >
              <Settings className="h-4 w-4" />
              Settings
            </NavLink>
            
            <button
              onClick={handleLogout}
              className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm hover:bg-accent hover:text-accent-foreground transition-colors w-full text-left"
            >
              <LogOut className="h-4 w-4" />
              Logout
            </button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
};