interface NotificationService {
  requestPermission(): Promise<NotificationPermission>;
  sendNotification(title: string, options?: NotificationOptions): Promise<void>;
  scheduleNotification(title: string, options: NotificationOptions, delay: number): void;
  isSupported(): boolean;
}

class WebNotificationService implements NotificationService {
  isSupported(): boolean {
    return 'Notification' in window && 'serviceWorker' in navigator;
  }

  async requestPermission(): Promise<NotificationPermission> {
    if (!this.isSupported()) {
      throw new Error('Notifications not supported');
    }

    if (Notification.permission === 'granted') {
      return 'granted';
    }

    if (Notification.permission === 'denied') {
      return 'denied';
    }

    const permission = await Notification.requestPermission();
    return permission;
  }

  async sendNotification(title: string, options: NotificationOptions = {}): Promise<void> {
    const permission = await this.requestPermission();
    
    if (permission !== 'granted') {
      throw new Error('Notification permission not granted');
    }

    const defaultOptions: NotificationOptions = {
      icon: '/icon-192.png',
      badge: '/icon-192.png',
      tag: 'miitjee-notification',
      requireInteraction: false,
      ...options
    };

    // Use service worker if available, otherwise use direct notification
    if ('serviceWorker' in navigator) {
      const registration = await navigator.serviceWorker.ready;
      await registration.showNotification(title, defaultOptions);
    } else {
      new Notification(title, defaultOptions);
    }
  }

  scheduleNotification(title: string, options: NotificationOptions, delay: number): void {
    setTimeout(() => {
      this.sendNotification(title, options);
    }, delay);
  }

  // Notification templates for the app
  async notifyTestReminder(testTitle: string, timeUntilTest: string): Promise<void> {
    await this.sendNotification(
      'Test Reminder',
      {
        body: `${testTitle} starts in ${timeUntilTest}`,
        icon: '/icon-192.png',
        tag: 'test-reminder'
      }
    );
  }

  async notifyResultPublished(testTitle: string): Promise<void> {
    await this.sendNotification(
      'Results Available',
      {
        body: `Your results for ${testTitle} are now available`,
        icon: '/icon-192.png',
        tag: 'result-published'
      }
    );
  }

  async notifyNewQuiz(): Promise<void> {
    await this.sendNotification(
      'Free AI Quiz Available',
      {
        body: 'Test your knowledge with our AI-powered quiz questions',
        icon: '/icon-192.png',
        tag: 'ai-quiz-reminder'
      }
    );
  }

  async notifyBatchEnrollment(batchName: string): Promise<void> {
    await this.sendNotification(
      'Enrollment Confirmed',
      {
        body: `Your enrollment for ${batchName} has been received. We'll contact you soon.`,
        icon: '/icon-192.png',
        tag: 'batch-enrollment'
      }
    );
  }
}

export const notificationService = new WebNotificationService();