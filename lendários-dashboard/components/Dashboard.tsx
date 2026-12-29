
import React, { useEffect, useState } from 'react';
import { StatsCard } from './StatsCard';
import { ActivityChart } from './ActivityChart';
import { api } from '../services/api';
import { DashboardData } from '../types';

export const Dashboard: React.FC = () => {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [isConnected, setIsConnected] = useState(false);
  const [testMessage, setTestMessage] = useState<string | null>(null);
  const [seeding, setSeeding] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      try {
        // Auto-check connection first
        await api.checkConnection();
        const result = await api.getDashboardData();
        setData(result);
        setIsConnected(api.getIsConnected());
      } catch (error) {
        console.error("Failed to load dashboard data", error);
      } finally {
        setLoading(false);
      }
    };

    loadData();

    // Auto-reconnect interval
    const interval = setInterval(async () => {
        if (!api.getIsConnected()) {
            await api.checkConnection();
            if (api.getIsConnected()) {
                const newData = await api.getDashboardData();
                setData(newData);
                setIsConnected(true);
            }
        }
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const handleTestConnection = async () => {
    setTestMessage("Testando...");
    const result = await api.checkConnection();
    setIsConnected(result.connected);
    if (result.connected) {
        setTestMessage("Conexão OK! ✅");
        const newData = await api.getDashboardData();
        setData(newData);
    } else {
        setTestMessage(result.message || "Erro de conexão ❌");
    }

    setTimeout(() => setTestMessage(null), 5000);
  };

  const handleSeedDatabase = async () => {
      if (!confirm("Isso apagará os dados atuais e inserirá dados de teste. Continuar?")) return;
      setSeeding(true);
      const success = await api.seedDatabase();
      if (success) {
          setTestMessage("Dados inseridos com sucesso!");
          const newData = await api.getDashboardData();
          setData(newData);
      } else {
          setTestMessage("Erro ao popular banco.");
      }
      setSeeding(false);
      setTimeout(() => setTestMessage(null), 3000);
  };

  if (loading || !data) {
    return (
      <div className="flex h-full w-full items-center justify-center p-10">
        <span className="material-symbols-outlined animate-spin text-4xl text-primary">
          progress_activity
        </span>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4 p-4">
      {/* Connection Status Indicator */}
      <div className="flex flex-col items-end gap-2">
         <div className="flex items-center gap-2">
             {isConnected && (
                 <button
                    onClick={handleSeedDatabase}
                    disabled={seeding}
                    className="hidden inline-flex items-center gap-1 rounded-full bg-blue-100 px-3 py-1 text-xs font-bold text-blue-800 transition-colors hover:bg-blue-200 disabled:opacity-50 dark:bg-blue-900/40 dark:text-blue-300"
                 >
                    {seeding ? 'Populando...' : 'Popular Banco de Dados'}
                 </button>
             )}
             <button 
                onClick={handleTestConnection}
                className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer hover:opacity-80 ${isConnected ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' : 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400'}`}
             >
                <span className={`h-1.5 w-1.5 rounded-full ${isConnected ? 'bg-green-500' : 'bg-orange-500'}`} />
                {isConnected ? 'Conectado (MySQL)' : 'Modo Offline (Demo)'}
             </button>
         </div>
         {testMessage && (
             <span className="text-xs text-zinc-500 dark:text-zinc-400 animate-pulse">{testMessage}</span>
         )}
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <StatsCard label="Goleiros Ativos" value={data.stats.activeGoalkeepers} />
        <StatsCard label="Partidas Hoje" value={data.stats.matchesToday} />
        <StatsCard label="Esta Semana" value={data.stats.matchesWeek} />
        <StatsCard label="Este Mês" value={data.stats.matchesMonth} />
      </div>

      {/* Chart Section */}
      <div className="w-full">
        <ActivityChart data={data.chartData} totalMatches={data.stats.matchesWeek} />
      </div>

      {/* Recent Activity (Dynamic from API) */}
      <div className="mt-2 flex flex-col gap-4 rounded-xl border border-zinc-200 bg-white p-6 dark:border-border-dark dark:bg-card-dark">
         <h3 className="text-lg font-bold text-black dark:text-white">Próximas Partidas</h3>
         
         {data.nextMatches.length > 0 ? data.nextMatches.map((match) => (
           <div key={match.id} className="flex items-center justify-between rounded-lg bg-zinc-50 p-3 dark:bg-background-dark/50">
              <div className="flex items-center gap-3">
                  <div className={`flex h-10 w-10 items-center justify-center rounded-full text-zinc-400 ${match.status === 'confirmed' ? 'bg-primary/20 text-primary' : 'bg-zinc-700/50'}`}>
                      <span className="material-symbols-outlined text-sm">
                        {match.status === 'confirmed' ? 'sports_soccer' : 'schedule'}
                      </span>
                  </div>
                  <div>
                      <p className="text-sm font-bold text-black dark:text-white">{match.title}</p>
                      <p className="text-xs text-text-secondary">{match.date}</p>
                  </div>
              </div>
              <span className={`rounded-full px-2 py-1 text-xs font-bold ${match.status === 'confirmed' ? 'bg-primary text-black' : 'border border-zinc-600 text-zinc-400'}`}>
                  {match.status === 'confirmed' ? 'Confirmado' : 'Pendente'}
              </span>
           </div>
         )) : (
             <p className="text-sm text-zinc-500">Nenhuma partida agendada.</p>
         )}
      </div>
    </div>
  );
};
