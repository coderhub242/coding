import { ReactNode } from "react";
import { BottomTabBar } from "./BottomTabBar";
import { HamburgerMenu } from "./HamburgerMenu";
import { InstallPrompt } from "../pwa/InstallPrompt";
import { OfflineIndicator } from "../pwa/OfflineIndicator";

interface AppLayoutProps {
  children: ReactNode;
  showBottomNav?: boolean;
}

export const AppLayout = ({ children, showBottomNav = true }: AppLayoutProps) => {
  return (
    <div className="min-h-screen bg-background">
      <HamburgerMenu />
      
      {/* PWA Components */}
      <OfflineIndicator />
      <InstallPrompt />
      
      {/* Main Content Area */}
      <main className={`${showBottomNav ? 'pb-16' : ''}`}>
        {children}
      </main>
      
      {/* Bottom Navigation - Fixed at bottom */}
      {showBottomNav && <BottomTabBar />}
    </div>
  );
};