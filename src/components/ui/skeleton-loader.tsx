import { cn } from "@/lib/utils";

interface SkeletonProps {
  className?: string;
}

export const SkeletonLoader = ({ className }: SkeletonProps) => {
  return (
    <div
      className={cn(
        "animate-pulse rounded-md bg-muted",
        className
      )}
    />
  );
};

// Predefined skeleton components
export const CardSkeleton = () => (
  <div className="p-4 space-y-3">
    <SkeletonLoader className="h-4 w-3/4" />
    <SkeletonLoader className="h-4 w-1/2" />
    <SkeletonLoader className="h-20 w-full" />
    <div className="flex gap-2">
      <SkeletonLoader className="h-8 w-16" />
      <SkeletonLoader className="h-8 w-16" />
    </div>
  </div>
);

export const ListSkeleton = ({ count = 3 }: { count?: number }) => (
  <div className="space-y-4">
    {Array.from({ length: count }).map((_, i) => (
      <div key={i} className="flex items-center space-x-4">
        <SkeletonLoader className="h-12 w-12 rounded-full" />
        <div className="space-y-2 flex-1">
          <SkeletonLoader className="h-4 w-full" />
          <SkeletonLoader className="h-4 w-3/4" />
        </div>
      </div>
    ))}
  </div>
);