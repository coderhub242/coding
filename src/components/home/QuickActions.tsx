import { TouchButton } from "@/components/ui/touch-button";
import { TestTube, Trophy, Brain, Book, Users, Calendar } from "lucide-react";
import { useNavigate } from "react-router-dom";

const quickActions = [
  {
    icon: TestTube,
    label: "Take Test",
    description: "Weekly practice tests",
    path: "/tests/weekly",
    color: "bg-primary/10 text-primary"
  },
  {
    icon: Brain,
    label: "AI Quiz",
    description: "Smart practice",
    path: "/ai-quiz",
    color: "bg-accent/10 text-accent"
  },
  {
    icon: Trophy,
    label: "Results",
    description: "Check your scores",
    path: "/results",
    color: "bg-orange-500/10 text-orange-600"
  },
  {
    icon: Book,
    label: "Test Series",
    description: "₹5000 packages",
    path: "/courses",
    color: "bg-purple-500/10 text-purple-600"
  },
  {
    icon: Users,
    label: "Batches",
    description: "Join live classes",
    path: "/coming-soon",
    color: "bg-blue-500/10 text-blue-600"
  },
  {
    icon: Calendar,
    label: "Schedule",
    description: "Upcoming tests",
    path: "/tests/scholarship",
    color: "bg-green-500/10 text-green-600"
  }
];

export const QuickActions = () => {
  const navigate = useNavigate();

  return (
    <section className="px-6 py-8">
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-foreground">Quick Actions</h2>
        
        <div className="grid grid-cols-2 gap-3">
          {quickActions.map(({ icon: Icon, label, description, path, color }) => (
            <TouchButton
              key={path}
              variant="ghost"
              onClick={() => navigate(path)}
              className="h-auto p-4 flex flex-col items-start gap-2 hover:bg-accent/5 border border-border/50"
            >
              <div className={`p-2 rounded-lg ${color}`}>
                <Icon className="h-5 w-5" />
              </div>
              <div className="text-left">
                <div className="font-medium text-foreground">{label}</div>
                <div className="text-xs text-muted-foreground">{description}</div>
              </div>
            </TouchButton>
          ))}
        </div>
      </div>
    </section>
  );
};