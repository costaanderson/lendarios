
import React, { useState } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  ResponsiveContainer,
  Cell,
  Tooltip
} from 'recharts';
import { ChartDataPoint } from '../types';

interface ActivityChartProps {
    data: ChartDataPoint[];
    totalMatches: number;
}

export const ActivityChart: React.FC<ActivityChartProps> = ({ data, totalMatches }) => {
  const [period, setPeriod] = useState<'Semana' | 'Mês'>('Semana');

  return (
    <div className="flex flex-col gap-4 rounded-xl border border-zinc-200 bg-white p-6 dark:border-border-dark dark:bg-card-dark">
      <div className="flex items-start justify-between">
        <h2 className="text-lg font-bold leading-normal text-black dark:text-white">
          Evolução das Partidas
        </h2>
      </div>

      {/* Toggle Switch */}
      <div className="flex h-10 w-full items-center rounded-lg bg-zinc-100 p-1 dark:bg-[#23482f]">
        <button
          onClick={() => setPeriod('Semana')}
          className={`flex h-full flex-1 items-center justify-center rounded-md text-sm font-medium transition-all ${
            period === 'Semana'
              ? 'bg-white text-black shadow-sm dark:bg-background-dark dark:text-white'
              : 'text-zinc-500 dark:text-text-secondary'
          }`}
        >
          Semana
        </button>
        <button
          onClick={() => setPeriod('Mês')}
          className={`flex h-full flex-1 items-center justify-center rounded-md text-sm font-medium transition-all ${
            period === 'Mês'
              ? 'bg-white text-black shadow-sm dark:bg-background-dark dark:text-white'
              : 'text-zinc-500 dark:text-text-secondary'
          }`}
        >
          Mês
        </button>
      </div>

      {/* Metric Header */}
      <div className="mt-2 flex flex-col gap-1">
        <div className="flex items-baseline gap-2">
          <span className="text-[32px] font-bold leading-tight text-black dark:text-white">
            {totalMatches}
          </span>
          <span className="text-base font-normal text-zinc-500 dark:text-text-secondary">
            partidas esta semana
          </span>
        </div>
        <div className="flex items-center">
          {/* Indicador visual simples, lógica de tendência real exigiria dados históricos da semana anterior */}
          <span className="text-base font-medium text-green-600 dark:text-primary">
             Ativo
          </span>
        </div>
      </div>

      {/* Chart Area */}
      <div className="mt-4 h-[200px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
            <Tooltip 
                cursor={{fill: 'transparent'}}
                contentStyle={{ backgroundColor: '#112217', borderColor: '#326744', color: '#fff', borderRadius: '8px' }}
                itemStyle={{ color: '#13ec5b' }}
            />
            <XAxis 
                dataKey="name" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: '#92c9a4', fontSize: 13, fontWeight: 600 }}
                dy={10}
            />
            <Bar dataKey="val" radius={[4, 4, 0, 0]}>
              {data.map((entry, index) => (
                <Cell 
                    key={`cell-${index}`} 
                    fill={entry.active ? '#13ec5b' : '#23482f'} 
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
