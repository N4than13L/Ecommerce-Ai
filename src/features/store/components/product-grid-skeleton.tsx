import { Skeleton } from "@/components/ui/skeleton";

interface ProductGridSkeletonProps {
  count?: number;
}

export function ProductGridSkeleton({ count = 8 }: ProductGridSkeletonProps) {
  return (
    <div aria-hidden="true" className="@container">
      <div className="grid grid-cols-1 gap-4 @min-[36rem]:grid-cols-2 @min-[44rem]:grid-cols-3 @min-[67rem]:grid-cols-4">
        {Array.from({ length: count }, (_, index) => (
          <div key={index} className="space-y-3 rounded-xl border p-4">
            <Skeleton className="aspect-[4/3] w-full" />
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-4 w-1/3" />
          </div>
        ))}
      </div>
    </div>
  );
}
