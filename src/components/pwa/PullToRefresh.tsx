import { useState, useRef, useEffect, ReactNode } from "react";
import { RefreshCw } from "lucide-react";

interface PullToRefreshProps {
  children: ReactNode;
  onRefresh: () => Promise<void>;
  threshold?: number;
}

export const PullToRefresh = ({ 
  children, 
  onRefresh, 
  threshold = 80 
}: PullToRefreshProps) => {
  const [pullDistance, setPullDistance] = useState(0);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [canPull, setCanPull] = useState(false);
  
  const containerRef = useRef<HTMLDivElement>(null);
  const startY = useRef(0);
  const currentY = useRef(0);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleTouchStart = (e: TouchEvent) => {
      if (container.scrollTop === 0) {
        setCanPull(true);
        startY.current = e.touches[0].clientY;
      }
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (!canPull || isRefreshing) return;

      currentY.current = e.touches[0].clientY;
      const distance = currentY.current - startY.current;

      if (distance > 0 && distance < threshold * 2) {
        e.preventDefault();
        setPullDistance(distance);
      }
    };

    const handleTouchEnd = async () => {
      if (!canPull || isRefreshing) return;

      if (pullDistance >= threshold) {
        setIsRefreshing(true);
        try {
          await onRefresh();
        } finally {
          setIsRefreshing(false);
        }
      }

      setPullDistance(0);
      setCanPull(false);
    };

    container.addEventListener('touchstart', handleTouchStart, { passive: false });
    container.addEventListener('touchmove', handleTouchMove, { passive: false });
    container.addEventListener('touchend', handleTouchEnd);

    return () => {
      container.removeEventListener('touchstart', handleTouchStart);
      container.removeEventListener('touchmove', handleTouchMove);
      container.removeEventListener('touchend', handleTouchEnd);
    };
  }, [canPull, isRefreshing, pullDistance, threshold, onRefresh]);

  const progress = Math.min(pullDistance / threshold, 1);
  const shouldTrigger = pullDistance >= threshold;

  return (
    <div ref={containerRef} className="h-full overflow-auto">
      {/* Pull indicator */}
      <div 
        className="relative transition-transform duration-200 ease-out"
        style={{
          transform: `translateY(${Math.min(pullDistance * 0.5, threshold * 0.5)}px)`
        }}
      >
        {pullDistance > 0 && (
          <div className="absolute top-0 left-0 right-0 flex items-center justify-center h-16 bg-background/80 backdrop-blur-sm">
            <div className="flex items-center gap-2 text-muted-foreground">
              <RefreshCw 
                className={`w-5 h-5 transition-transform duration-200 ${
                  isRefreshing ? 'animate-spin' : ''
                } ${shouldTrigger ? 'rotate-180' : ''}`}
                style={{
                  transform: `rotate(${progress * 180}deg)`
                }}
              />
              <span className="text-sm">
                {isRefreshing 
                  ? 'Refreshing...' 
                  : shouldTrigger 
                    ? 'Release to refresh' 
                    : 'Pull to refresh'
                }
              </span>
            </div>
          </div>
        )}
        
        {children}
      </div>
    </div>
  );
};