import React from 'react';
const SkeletonCard = () => (
  <div className="card-neumorphic p-6 space-y-4 animate-pulse">
    <div className="h-8 w-1/2 bg-fit-gray shadow-neumorphic-pressed-sm rounded-md"></div>
    <div className="h-6 w-3/4 bg-fit-gray shadow-neumorphic-pressed-sm rounded-md"></div>
    <div className="h-4 w-full bg-fit-gray shadow-neumorphic-pressed-sm rounded-md"></div>
    <div className="h-4 w-5/6 bg-fit-gray shadow-neumorphic-pressed-sm rounded-md"></div>
    <div className="h-12 w-full bg-fit-gray shadow-neumorphic-pressed-sm rounded-lg mt-4"></div>
  </div>
);
const DashboardSkeleton: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="h-10 w-3/4 bg-fit-gray shadow-neumorphic-pressed-sm rounded-md animate-pulse"></div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <SkeletonCard />
        <SkeletonCard />
      </div>
      <div className="card-neumorphic p-8 animate-pulse">
        <div className="h-8 w-1/4 bg-fit-gray shadow-neumorphic-pressed-sm rounded-md mx-auto mb-4"></div>
        <div className="h-6 w-3/4 bg-fit-gray shadow-neumorphic-pressed-sm rounded-md mx-auto"></div>
      </div>
    </div>
  );
};
export default DashboardSkeleton;