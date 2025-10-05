import { useEffect } from 'react';
import { useAnalytics } from '@/contexts/AnalyticsContext';

interface UsePageTrackingProps {
  pageName: string;
  properties?: Record<string, any>;
}

export const usePageTracking = ({ pageName, properties }: UsePageTrackingProps) => {
  const { track } = useAnalytics();

  useEffect(() => {
    track('page_view', {
      page_name: pageName,
      ...properties
    });
  }, [pageName, track]);
};

export const useEventTracking = () => {
  const analytics = useAnalytics();

  return {
    trackButtonClick: (buttonName: string, context?: string) => {
      analytics.track('button_clicked', { button_name: buttonName, context });
    },
    
    trackFormSubmission: (formName: string, success: boolean) => {
      analytics.track('form_submitted', { form_name: formName, success });
    },
    
    trackFeatureUsage: (featureName: string, duration?: number) => {
      analytics.track('feature_used', { feature_name: featureName, duration_seconds: duration });
    },
    
    trackSearch: (query: string, resultsCount: number) => {
      analytics.track('search_performed', { query, results_count: resultsCount });
    },
    
    trackDownload: (fileName: string, fileType: string) => {
      analytics.track('file_downloaded', { file_name: fileName, file_type: fileType });
    },
    
    trackNavigation: (from: string, to: string) => {
      analytics.track('navigation', { from_page: from, to_page: to });
    },
    
    trackModalOpen: (modalName: string) => {
      analytics.track('modal_opened', { modal_name: modalName });
    },
    
    trackVideoPlay: (videoId: string, duration?: number) => {
      analytics.track('video_played', { video_id: videoId, duration_seconds: duration });
    },
    
    trackShareAction: (content: string, platform: string) => {
      analytics.track('content_shared', { content_type: content, platform });
    },
    
    trackFilterApplied: (filterType: string, filterValue: string) => {
      analytics.track('filter_applied', { filter_type: filterType, filter_value: filterValue });
    }
  };
};

export const usePerformanceTracking = () => {
  const { track } = useAnalytics();

  const trackLoadTime = (pageName: string, loadTime: number) => {
    track('page_load_time', {
      page_name: pageName,
      load_time_ms: loadTime,
      category: 'performance'
    });
  };

  const trackApiCall = (endpoint: string, duration: number, success: boolean) => {
    track('api_call', {
      endpoint,
      duration_ms: duration,
      success,
      category: 'performance'
    });
  };

  const trackResourceLoad = (resourceType: string, size: number, loadTime: number) => {
    track('resource_loaded', {
      resource_type: resourceType,
      size_bytes: size,
      load_time_ms: loadTime,
      category: 'performance'
    });
  };

  return {
    trackLoadTime,
    trackApiCall,
    trackResourceLoad
  };
};

export const useErrorTracking = () => {
  const { trackError } = useAnalytics();

  const trackApiError = (endpoint: string, statusCode: number, message: string) => {
    trackError(`API Error: ${endpoint} - ${statusCode} - ${message}`);
  };

  const trackJavaScriptError = (error: Error, componentName?: string) => {
    trackError(`JS Error: ${error.message} in ${componentName || 'Unknown'} - ${error.stack}`);
  };

  const trackValidationError = (field: string, message: string) => {
    trackError(`Validation Error: ${field} - ${message}`);
  };

  return {
    trackApiError,
    trackJavaScriptError,
    trackValidationError
  };
};