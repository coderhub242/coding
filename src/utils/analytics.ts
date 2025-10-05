interface AnalyticsEvent {
  name: string;
  properties?: Record<string, any>;
  userId?: string;
  timestamp?: Date;
}

interface AnalyticsProvider {
  initialize(config: any): Promise<void>;
  track(event: AnalyticsEvent): Promise<void>;
  identify(userId: string, traits?: Record<string, any>): Promise<void>;
  page(pageName: string, properties?: Record<string, any>): Promise<void>;
}

// Google Analytics Provider
class GoogleAnalyticsProvider implements AnalyticsProvider {
  private isInitialized = false;

  async initialize(config: { measurementId: string }): Promise<void> {
    if (this.isInitialized) return;

    // Load gtag script
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${config.measurementId}`;
    document.head.appendChild(script);

    // Initialize gtag
    (window as any).dataLayer = (window as any).dataLayer || [];
    function gtag(...args: any[]) {
      (window as any).dataLayer.push(args);
    }

    gtag('js', new Date());
    gtag('config', config.measurementId, {
      page_title: document.title,
      page_location: window.location.href
    });

    (window as any).gtag = gtag;
    this.isInitialized = true;
  }

  async track(event: AnalyticsEvent): Promise<void> {
    if (!(window as any).gtag) return;

    (window as any).gtag('event', event.name, {
      ...event.properties,
      custom_parameter_user_id: event.userId,
      event_timestamp: event.timestamp?.getTime()
    });
  }

  async identify(userId: string, traits?: Record<string, any>): Promise<void> {
    if (!(window as any).gtag) return;

    (window as any).gtag('config', 'GA_MEASUREMENT_ID', {
      user_id: userId,
      custom_map: traits
    });
  }

  async page(pageName: string, properties?: Record<string, any>): Promise<void> {
    if (!(window as any).gtag) return;

    (window as any).gtag('event', 'page_view', {
      page_title: pageName,
      page_location: window.location.href,
      ...properties
    });
  }
}

// Custom Analytics Provider (for internal tracking)
class CustomAnalyticsProvider implements AnalyticsProvider {
  private events: AnalyticsEvent[] = [];

  async initialize(): Promise<void> {
    // Custom initialization if needed
  }

  async track(event: AnalyticsEvent): Promise<void> {
    const eventData = {
      ...event,
      timestamp: event.timestamp || new Date(),
      sessionId: this.getSessionId(),
      url: window.location.href,
      userAgent: navigator.userAgent
    };

    this.events.push(eventData);
    
    // Store locally and periodically sync
    this.storeEvent(eventData);
    console.log('Analytics Event:', eventData);
  }

  async identify(userId: string, traits?: Record<string, any>): Promise<void> {
    localStorage.setItem('analytics_user_id', userId);
    if (traits) {
      localStorage.setItem('analytics_user_traits', JSON.stringify(traits));
    }
  }

  async page(pageName: string, properties?: Record<string, any>): Promise<void> {
    await this.track({
      name: 'page_view',
      properties: {
        page_name: pageName,
        ...properties
      }
    });
  }

  private getSessionId(): string {
    let sessionId = sessionStorage.getItem('analytics_session_id');
    if (!sessionId) {
      sessionId = Date.now().toString(36) + Math.random().toString(36).substr(2);
      sessionStorage.setItem('analytics_session_id', sessionId);
    }
    return sessionId;
  }

  private storeEvent(event: AnalyticsEvent): void {
    const stored = JSON.parse(localStorage.getItem('analytics_events') || '[]');
    stored.push(event);
    
    // Keep only last 100 events
    if (stored.length > 100) {
      stored.splice(0, stored.length - 100);
    }
    
    localStorage.setItem('analytics_events', JSON.stringify(stored));
  }

  getStoredEvents(): AnalyticsEvent[] {
    return JSON.parse(localStorage.getItem('analytics_events') || '[]');
  }
}

class AnalyticsService {
  private providers: AnalyticsProvider[] = [];
  private isInitialized = false;

  addProvider(provider: AnalyticsProvider): void {
    this.providers.push(provider);
  }

  async initialize(configs: Record<string, any> = {}): Promise<void> {
    if (this.isInitialized) return;

    // Add default providers
    this.addProvider(new CustomAnalyticsProvider());
    
    if (configs.googleAnalytics?.measurementId) {
      this.addProvider(new GoogleAnalyticsProvider());
    }

    // Initialize all providers
    await Promise.all(
      this.providers.map(provider => 
        provider.initialize(configs.googleAnalytics || {})
      )
    );

    this.isInitialized = true;
  }

  async track(eventName: string, properties: Record<string, any> = {}, userId?: string): Promise<void> {
    const event: AnalyticsEvent = {
      name: eventName,
      properties,
      userId,
      timestamp: new Date()
    };

    await Promise.all(
      this.providers.map(provider => provider.track(event))
    );
  }

  async identify(userId: string, traits?: Record<string, any>): Promise<void> {
    await Promise.all(
      this.providers.map(provider => provider.identify(userId, traits))
    );
  }

  async page(pageName: string, properties?: Record<string, any>): Promise<void> {
    await Promise.all(
      this.providers.map(provider => provider.page(pageName, properties))
    );
  }

  // Educational app specific tracking methods
  async trackTestStarted(testId: string, testType: string, userId: string): Promise<void> {
    await this.track('test_started', {
      test_id: testId,
      test_type: testType,
      category: 'engagement'
    }, userId);
  }

  async trackTestCompleted(testId: string, score: number, timeSpent: number, userId: string): Promise<void> {
    await this.track('test_completed', {
      test_id: testId,
      score,
      time_spent_minutes: timeSpent,
      category: 'achievement'
    }, userId);
  }

  async trackQuizGenerated(stream: string, difficulty: string, topic: string, userId?: string): Promise<void> {
    await this.track('ai_quiz_generated', {
      stream,
      difficulty,
      topic,
      category: 'ai_interaction'
    }, userId);
  }

  async trackCourseView(courseId: string, courseName: string, userId?: string): Promise<void> {
    await this.track('course_viewed', {
      course_id: courseId,
      course_name: courseName,
      category: 'marketing'
    }, userId);
  }

  async trackCoursePurchase(courseId: string, amount: number, userId: string): Promise<void> {
    await this.track('course_purchased', {
      course_id: courseId,
      amount,
      currency: 'INR',
      category: 'conversion'
    }, userId);
  }

  async trackBatchEnrollment(batchId: string, batchName: string, userId?: string): Promise<void> {
    await this.track('batch_enrollment', {
      batch_id: batchId,
      batch_name: batchName,
      category: 'lead_generation'
    }, userId);
  }

  async trackSearchQuery(query: string, results: number, userId?: string): Promise<void> {
    await this.track('search_performed', {
      query,
      results_count: results,
      category: 'search'
    }, userId);
  }

  async trackError(error: string, page: string, userId?: string): Promise<void> {
    await this.track('error_occurred', {
      error_message: error,
      page,
      category: 'technical'
    }, userId);
  }
}

// Singleton instance
export const analytics = new AnalyticsService();

// Initialize analytics on app start
export const initializeAnalytics = async () => {
  await analytics.initialize({
    googleAnalytics: {
      measurementId: 'G-XXXXXXXXXX' // Replace with actual GA4 measurement ID
    }
  });
};
