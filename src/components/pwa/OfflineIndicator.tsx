import { useState, useEffect } from "react";
import { WifiOff, Wifi } from "lucide-react";
import { Card } from "@/components/ui/card";

export const OfflineIndicator = () => {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [showOfflineMessage, setShowOfflineMessage] = useState(false);

  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      setShowOfflineMessage(false);
    };

    const handleOffline = () => {
      setIsOnline(false);
      setShowOfflineMessage(true);
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  if (!showOfflineMessage) return null;

  return (
    <Card className="fixed top-4 left-4 right-4 p-3 bg-destructive text-destructive-foreground z-50 md:left-auto md:right-4 md:w-80">
      <div className="flex items-center gap-2">
        <WifiOff className="w-4 h-4" />
        <div className="flex-1">
          <p className="text-sm font-medium">You're offline</p>
          <p className="text-xs opacity-90">Some features may not be available</p>
        </div>
      </div>
    </Card>
  );
};