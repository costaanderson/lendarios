import React, { useEffect, useState } from 'react';
import { api } from '../services/api';
import { Goalkeeper } from '../types';

interface GoalkeeperCardProps {
  goalkeeper: Goalkeeper;
  onToggle: (id: number) => void;
}

const GoalkeeperCard: React.FC<GoalkeeperCardProps> = ({
  goalkeeper,
  onToggle
}) => {
  return (
    <div className="rounded-xl bg-white/5 p-4 shadow-sm dark:bg-[#1A2C40]/20">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-4">
          <div
            className="h-16 w-16 shrink-0 rounded-full bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url('${goalkeeper.image}')` }}
            aria-label={`Profile picture of ${goalkeeper.name}`}
          ></div>
          <div className="flex flex-col">
            <p className="text-lg font-bold text-gray-900 dark:text-white">{goalkeeper.name}</p>
            <div className="mt-1 flex flex-wrap gap-2">
              {goalkeeper.tags.map((tag) => (
                <div
                  key={tag}
                  className="flex h-6 shrink-0 items-center justify-center gap-x-1.5 rounded-full bg-primary/20 px-2.5"
                >
                  <p className="text-xs font-medium text-primary">{tag}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
        <label className={`relative flex h-[26px] w-[44px] shrink-0 cursor-pointer items-center rounded-full p-0.5 transition-colors duration-200 ${goalkeeper.isActive ? 'bg-primary' : 'bg-gray-300 dark:bg-gray-700'}`}>
          <input
            type="checkbox"
            className="invisible absolute"
            checked={goalkeeper.isActive}
            onChange={() => onToggle(goalkeeper.id)}
          />
          <div
            className={`h-[22px] w-[22px] transform rounded-full bg-white shadow-sm transition-transform duration-200 ease-in-out ${goalkeeper.isActive ? 'translate-x-[18px]' : 'translate-x-0'}`}
          />
        </label>
      </div>
      <div className="mt-4 space-y-2 border-t border-white/10 pt-4">
        <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-300">
          <span className="material-symbols-outlined text-base text-gray-400">call</span>
          <p>{goalkeeper.phone}</p>
        </div>
        <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-300">
          <span className="material-symbols-outlined text-base text-gray-400">location_on</span>
          <p>{goalkeeper.location}</p>
        </div>
        <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-300">
          <span className="material-symbols-outlined text-base text-gray-400">payments</span>
          <p>{goalkeeper.pix}</p>
        </div>
      </div>
    </div>
  );
};

export const Goalkeepers: React.FC = () => {
  const [goalkeepers, setGoalkeepers] = useState<Goalkeeper[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchGoalkeepers = async () => {
      try {
        const data = await api.getGoalkeepers();
        setGoalkeepers(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchGoalkeepers();
  }, []);

  const handleToggle = async (id: number) => {
    // Optimistic UI update
    setGoalkeepers(prev => prev.map(gk => 
      gk.id === id ? { ...gk, isActive: !gk.isActive } : gk
    ));
    
    // Call API
    await api.toggleGoalkeeperStatus(id);
  };

  return (
    <div className="relative flex h-full min-h-full w-full flex-col bg-background-light dark:bg-background-dark">
      {/* Sticky Header specific to this view */}
      <header className="sticky top-0 z-10 flex items-center justify-between border-b border-white/10 bg-background-light/95 backdrop-blur dark:bg-background-dark/95 p-4">
        <div className="flex items-center gap-4">
          <span className="material-symbols-outlined text-gray-800 dark:text-white text-2xl">
            sports_soccer
          </span>
          <h1 className="text-xl font-bold text-gray-900 dark:text-white">
            Meus Goleiros
          </h1>
        </div>
        <button className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full hover:bg-black/5 dark:hover:bg-white/5 text-gray-800 dark:text-white transition-colors">
          <span className="material-symbols-outlined text-2xl">search</span>
        </button>
      </header>

      {/* Main Content */}
      <div className="flex-1 space-y-4 p-4 pb-24">
        {loading ? (
           <div className="flex justify-center p-10">
              <span className="material-symbols-outlined animate-spin text-3xl text-primary">progress_activity</span>
           </div>
        ) : (
          goalkeepers.map(gk => (
            <GoalkeeperCard
              key={gk.id}
              goalkeeper={gk}
              onToggle={handleToggle}
            />
          ))
        )}
      </div>

      {/* Floating Action Button */}
      <div className="fixed bottom-24 right-4 z-20">
        <button className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-background-dark shadow-lg transition-transform hover:scale-105 active:scale-95">
          <span className="material-symbols-outlined text-3xl">add</span>
        </button>
      </div>
    </div>
  );
};