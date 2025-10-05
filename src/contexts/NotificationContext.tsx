import React, { createContext, useContext, useEffect, useState } from 'react';
import { notificationService } from '@/utils/notifications';
import { useToast } from '@/hooks/use-toast';

interface NotificationContextType {
  permission: NotificationPermission;
  requestPermission: () => Promise<void>;
  sendNotification: (title: string, options?: NotificationOptions) => Promise<void>;
  isSupported: boolean;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export const useNotifications = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotifications must be used within NotificationProvider');
  }
  return context;
};

interface NotificationProviderProps {
  children: React.ReactNode;
}

export const NotificationProvider: React.FC<NotificationProviderProps> = ({ children }) => {
  const [permission, setPermission] = useState<NotificationPermission>('default');
  const [isSupported] = useState(notificationService.isSupported());
  const { toast } = useToast();

  useEffect(() => {
    if (isSupported) {
      setPermission(Notification.permission);
    }
  }, [isSupported]);

  const requestPermission = async () => {
    try {
      const newPermission = await notificationService.requestPermission();
      setPermission(newPermission);
      
      if (newPermission === 'granted') {
        toast({
          title: "Notifications Enabled",
          description: "You'll receive important updates about tests and results",
        });
      } else if (newPermission === 'denied') {
        toast({
          title: "Notifications Blocked",
          description: "You can enable notifications in your browser settings",
          variant: "destructive",
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to request notification permission",
        variant: "destructive",
      });
    }
  };

  const sendNotification = async (title: string, options?: NotificationOptions) => {
    try {
      await notificationService.sendNotification(title, options);
    } catch (error) {
      console.error('Failed to send notification:', error);
    }
  };

  const value: NotificationContextType = {
    permission,
    requestPermission,
    sendNotification,
    isSupported,
  };

  return (
    <NotificationContext.Provider value={value}>
      {children}
    </NotificationContext.Provider>
  );
};