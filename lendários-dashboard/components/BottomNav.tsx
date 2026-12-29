import React from 'react';
import { TabId } from '../types';

interface BottomNavProps {
  activeTab: TabId;
  onTabChange: (tab: TabId) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ activeTab, onTabChange }) => {
  const navItems: { id: TabId; label: string; icon: string }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: 'dashboard' },
    { id: 'matches', label: 'Partidas', icon: 'sports_soccer' },
    { id: 'goalkeepers', label: 'Goleiros', icon: 'shield' },
    { id: 'profile', label: 'Perfil', icon: 'person' },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-30 h-20 border-t border-zinc-200 bg-white/80 backdrop-blur-md dark:border-border-dark dark:bg-card-dark/90">
      <nav className="flex h-full items-center justify-around px-2">
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={`flex flex-1 flex-col items-center gap-1 p-2 transition-colors duration-200 ${
                isActive ? 'text-primary' : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-300'
              }`}
            >
              <span
                className={`material-symbols-outlined transition-transform ${isActive ? 'filled scale-110' : ''}`}
                style={{ fontSize: '24px' }}
              >
                {item.icon}
              </span>
              <span className={`text-xs ${isActive ? 'font-bold' : 'font-medium'}`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </nav>
    </div>
  );
};
