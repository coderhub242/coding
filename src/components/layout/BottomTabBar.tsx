import { Home, TestTube, Book, Brain, User, BarChart3 } from "lucide-react";
import { NavLink, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";

const navItems = [
  { icon: Home, label: "Home", path: "/" },
  { icon: BarChart3, label: "Dashboard", path: "/dashboard" },
  { icon: TestTube, label: "Tests", path: "/tests" },
  { icon: Book, label: "Courses", path: "/courses" },
  { icon: User, label: "Profile", path: "/profile" },
];

export const BottomTabBar = () => {
  const location = useLocation();

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-card border-t border-border z-50">
      <div className="grid grid-cols-5 h-16">
        {navItems.map(({ icon: Icon, label, path }) => {
          const isActive = location.pathname === path || 
            (path !== "/" && location.pathname.startsWith(path));
          
          return (
            <NavLink
              key={path}
              to={path}
              className={cn(
                "flex flex-col items-center justify-center gap-1 text-xs transition-colors",
                "touch-manipulation min-h-[44px]", // Touch-friendly
                isActive 
                  ? "text-primary font-medium" 
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <Icon className={cn("h-5 w-5", isActive && "text-primary")} />
              <span className={cn("text-[10px]", isActive && "text-primary")}>
                {label}
              </span>
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
};