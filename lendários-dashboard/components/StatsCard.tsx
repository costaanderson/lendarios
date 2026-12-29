import React from 'react';

interface StatsCardProps {
  label: string;
  value: string | number;
}

export const StatsCard: React.FC<StatsCardProps> = ({ label, value }) => {
  return (
    <div className="flex min-w-[150px] flex-1 flex-col gap-2 rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-border-dark dark:bg-card-dark">
      <p className="text-sm font-medium leading-normal text-zinc-600 dark:text-text-secondary">
        {label}
      </p>
      <p className="text-2xl font-bold leading-tight tracking-tight text-black dark:text-white">
        {value}
      </p>
    </div>
  );
};
