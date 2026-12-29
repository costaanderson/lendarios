import React from 'react';
import { MatchDetails } from '../types';

interface MatchDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  match: MatchDetails | null;
  loading: boolean;
}

export const MatchDetailsModal: React.FC<MatchDetailsModalProps> = ({ isOpen, onClose, match, loading }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm" onClick={onClose}>
      <div 
        className="w-full max-w-md overflow-hidden rounded-2xl bg-white dark:bg-[#112217] shadow-2xl ring-1 ring-white/10"
        onClick={e => e.stopPropagation()}
      >
        {loading || !match ? (
           <div className="flex h-64 items-center justify-center">
             <span className="material-symbols-outlined animate-spin text-4xl text-primary">progress_activity</span>
           </div>
        ) : (
          <>
            <div className="relative h-32 bg-primary/20">
               <div className="absolute inset-0 flex items-center justify-center">
                  <span className="material-symbols-outlined text-6xl text-primary/40">stadium</span>
               </div>
               <button 
                onClick={onClose}
                className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-black/20 text-white backdrop-blur-sm hover:bg-black/40"
               >
                 <span className="material-symbols-outlined text-sm">close</span>
               </button>
            </div>
            
            <div className="p-6">
                <div className="mb-6">
                    <div className="flex items-center justify-between">
                        <span className="rounded-full bg-primary/20 px-2.5 py-0.5 text-xs font-bold text-primary">{match.type}</span>
                        <span className="text-lg font-bold text-green-600 dark:text-primary">R$ {match.price.toFixed(2)}</span>
                    </div>
                    <h2 className="mt-2 text-2xl font-bold text-gray-900 dark:text-white leading-tight">{match.title}</h2>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Contratante: <span className="font-semibold text-gray-900 dark:text-white">{match.contractorName}</span></p>
                </div>

                <div className="space-y-4 rounded-xl bg-gray-50 p-4 dark:bg-black/20">
                    <div className="flex items-center gap-3">
                        <span className="material-symbols-outlined text-gray-400">calendar_today</span>
                        <p className="text-sm font-medium text-gray-700 dark:text-gray-200">{match.date}</p>
                    </div>
                    <div className="flex items-center gap-3">
                        <span className="material-symbols-outlined text-gray-400">location_on</span>
                        <p className="text-sm font-medium text-gray-700 dark:text-gray-200">{match.location}</p>
                    </div>
                </div>

                <div className="mt-6">
                    <h3 className="mb-3 text-sm font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">Goleiros Confirmados ({match.assignedGoalkeepers.length}/{match.maxPlayers})</h3>
                    
                    {match.assignedGoalkeepers.length > 0 ? (
                        <div className="space-y-3">
                            {match.assignedGoalkeepers.map(gk => (
                                <div key={gk.id} className="flex items-center justify-between rounded-lg border border-gray-100 bg-white p-3 dark:border-white/5 dark:bg-white/5">
                                    <div className="flex items-center gap-3">
                                        <div 
                                            className="h-10 w-10 rounded-full bg-cover bg-center"
                                            style={{ backgroundImage: `url('${gk.image}')` }}
                                        />
                                        <div>
                                            <p className="font-bold text-gray-900 dark:text-white text-sm">{gk.name}</p>
                                            <p className="text-xs text-gray-500 dark:text-gray-400">{gk.tags.join(', ')}</p>
                                        </div>
                                    </div>
                                    <a href={`https://wa.me/55${gk.phone.replace(/\D/g,'')}`} target="_blank" rel="noreferrer" className="flex h-8 w-8 items-center justify-center rounded-full bg-green-500 text-white hover:bg-green-600">
                                        <span className="material-symbols-outlined text-sm">chat</span>
                                    </a>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-gray-300 py-6 dark:border-gray-700">
                            <span className="material-symbols-outlined text-gray-400">person_off</span>
                            <p className="mt-2 text-sm text-gray-500">Nenhum goleiro escalado ainda.</p>
                        </div>
                    )}
                </div>

                <button className="mt-8 w-full rounded-xl bg-primary py-3.5 text-center font-bold text-black shadow-lg shadow-primary/20 transition-transform active:scale-95 hover:brightness-110">
                    Gerenciar Escalação
                </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};