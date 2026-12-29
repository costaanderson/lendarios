import React, { useEffect, useState } from 'react';
import { api } from '../services/api';
import { Match, MatchDetails } from '../types';
import { MatchDetailsModal } from './MatchDetailsModal';

type MatchTab = 'Confirmadas' | 'Solicitações';

export const Matches: React.FC = () => {
  const [activeTab, setActiveTab] = useState<MatchTab>('Confirmadas');
  const [matches, setMatches] = useState<Match[]>([]);
  const [loading, setLoading] = useState(true);
  
  // State for the details modal
  const [selectedMatchDetails, setSelectedMatchDetails] = useState<MatchDetails | null>(null);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [detailsLoading, setDetailsLoading] = useState(false);

  useEffect(() => {
    const fetchMatches = async () => {
      try {
        const data = await api.getMatches();
        setMatches(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchMatches();
  }, []);

  const handleViewMatch = async (id: number) => {
    setIsDetailsOpen(true);
    setDetailsLoading(true);
    try {
        const details = await api.getMatchDetails(id);
        setSelectedMatchDetails(details);
    } catch (err) {
        console.error("Failed to fetch match details", err);
    } finally {
        setDetailsLoading(false);
    }
  };

  const displayedMatches = matches.filter(match => {
    if (activeTab === 'Confirmadas') return !match.isRequest;
    if (activeTab === 'Solicitações') return match.isRequest;
    return false;
  });

  const requestCount = matches.filter(m => m.isRequest).length;

  return (
    <div className="relative flex h-full min-h-full w-full flex-col bg-background-light dark:bg-background-dark">
      {/* Top App Bar */}
      <header className="sticky top-0 z-10 flex items-center justify-between bg-background-light p-4 pb-2 dark:bg-background-dark">
        <h1 className="flex-1 text-xl font-bold leading-tight tracking-tight text-text-light-primary dark:text-text-dark-primary">
          Minhas Partidas
        </h1>
        <div className="flex size-10 shrink-0 items-center justify-center text-text-light-primary dark:text-text-dark-primary">
          <span className="material-symbols-outlined text-3xl">notifications</span>
        </div>
      </header>

      {/* Search Bar */}
      <div className="px-4 py-3">
        <label className="flex h-12 min-w-40 w-full flex-col">
          <div className="flex h-full w-full flex-1 items-stretch rounded-lg">
            <div className="flex items-center justify-center rounded-l-lg border-r-0 bg-card-light pl-4 text-text-light-secondary dark:bg-card-dark dark:text-text-dark-secondary">
              <span className="material-symbols-outlined">search</span>
            </div>
            <input
              className="form-input flex h-full w-full min-w-0 flex-1 resize-none overflow-hidden rounded-r-lg border-none bg-card-light px-4 pl-2 text-base font-normal leading-normal text-text-light-primary placeholder:text-text-light-secondary focus:outline-0 focus:ring-0 dark:bg-card-dark dark:text-text-dark-primary dark:placeholder:text-text-dark-secondary"
              placeholder="Buscar por local, time..."
            />
          </div>
        </label>
      </div>

      {/* Segmented Buttons */}
      <div className="flex px-4 py-3">
        <div className="flex h-11 flex-1 items-center justify-center rounded-lg bg-card-light p-1 dark:bg-card-dark">
          <label className={`flex h-full grow cursor-pointer items-center justify-center overflow-hidden rounded-md px-2 text-sm font-medium leading-normal transition-all ${activeTab === 'Confirmadas' ? 'bg-primary text-background-dark shadow-lg' : 'text-text-light-secondary dark:text-text-dark-secondary'}`}>
            <span className="truncate">Confirmadas</span>
            <input
              type="radio"
              name="tabs"
              className="invisible w-0"
              value="Confirmadas"
              checked={activeTab === 'Confirmadas'}
              onChange={() => setActiveTab('Confirmadas')}
            />
          </label>
          <label className={`flex h-full grow cursor-pointer items-center justify-center overflow-hidden rounded-md px-2 text-sm font-medium leading-normal transition-all ${activeTab === 'Solicitações' ? 'bg-primary text-background-dark shadow-lg' : 'text-text-light-secondary dark:text-text-dark-secondary'}`}>
            <div className="relative">
              <span className="truncate">Solicitações</span>
              {requestCount > 0 && (
                <span className="absolute -right-3 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-yellow-500 text-xs font-bold text-white">
                    {requestCount}
                </span>
              )}
            </div>
            <input
              type="radio"
              name="tabs"
              className="invisible w-0"
              value="Solicitações"
              checked={activeTab === 'Solicitações'}
              onChange={() => setActiveTab('Solicitações')}
            />
          </label>
        </div>
      </div>

      {/* Match Cards List */}
      <main className="flex flex-col gap-4 p-4 pt-2 pb-24">
        {loading ? (
             <div className="flex justify-center p-10">
                <span className="material-symbols-outlined animate-spin text-3xl text-primary">progress_activity</span>
             </div>
        ) : displayedMatches.length > 0 ? (
          displayedMatches.map((match) => (
            <div key={match.id} className="rounded-xl bg-card-light p-4 dark:bg-card-dark @container">
              <div className="flex w-full grow flex-col items-stretch justify-center gap-4">
                <p className="text-lg font-bold leading-tight text-text-light-primary dark:text-text-dark-primary">
                  {match.title}
                </p>
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-text-light-secondary dark:text-text-dark-secondary">
                      calendar_today
                    </span>
                    <p className="text-sm font-normal leading-normal text-text-light-secondary dark:text-text-dark-secondary">
                      {match.date}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-text-light-secondary dark:text-text-dark-secondary">
                      location_on
                    </span>
                    <p className="text-sm font-normal leading-normal text-text-light-secondary dark:text-text-dark-secondary">
                      {match.location}
                    </p>
                  </div>
                </div>
                <div className="flex items-center justify-between border-t border-gray-200 pt-4 dark:border-gray-700 gap-6">
                  <div className="flex gap-4">
                    <div className="flex items-center gap-2" title="Tipo de Campo">
                      <span className="material-symbols-outlined text-text-light-secondary dark:text-text-dark-secondary">
                         {match.type === 'Grama' ? 'grass' : 'sports_soccer'}
                      </span>
                      <p className="text-sm font-medium text-text-light-secondary dark:text-text-dark-secondary">
                        {match.type}
                      </p>
                    </div>
                    <div className="flex items-center gap-2" title="Goleiros Confirmados">
                      <span className="material-symbols-outlined text-text-light-secondary dark:text-text-dark-secondary">
                        groups
                      </span>
                      <p className="text-sm font-medium text-text-light-secondary dark:text-text-dark-secondary">
                        {match.confirmedPlayers}/{match.maxPlayers}
                      </p>
                    </div>
                  </div>
                  <button 
                    onClick={() => handleViewMatch(match.id)}
                    className="flex h-10 min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-full bg-primary px-5 text-sm font-bold leading-normal text-background-dark hover:brightness-110"
                  >
                    <span className="truncate">Visualizar</span>
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
           <div className="flex flex-col items-center justify-center text-center p-10 mt-8">
                <span className="material-symbols-outlined text-6xl text-text-light-secondary dark:text-text-dark-secondary mb-4">inbox</span>
                <p className="text-lg font-bold text-text-light-primary dark:text-text-dark-primary">
                    {activeTab === 'Confirmadas' ? 'Nenhuma partida confirmada' : 'Nenhuma solicitação nova'}
                </p>
            </div>
        )}
      </main>
      
      {/* Details Modal */}
      <MatchDetailsModal 
        isOpen={isDetailsOpen} 
        onClose={() => setIsDetailsOpen(false)}
        loading={detailsLoading}
        match={selectedMatchDetails}
      />
    </div>
  );
};