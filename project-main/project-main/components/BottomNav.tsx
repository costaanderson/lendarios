
import React from 'react';
import { NavTab } from '../types';

interface BottomNavProps {
  activeTab: NavTab;
  onTabChange: (tab: NavTab) => void;
  onAddClick: () => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ activeTab, onTabChange, onAddClick }) => {
  const getTabClass = (tab: NavTab) => {
    const isActive = activeTab === tab;
    return isActive 
      ? 'text-primary' 
      : 'text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300';
  };

  const getIconStyle = (tab: NavTab) => {
    return activeTab === tab ? { fontVariationSettings: "'FILL' 1" } : {};
  };

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-20 flex h-20 items-center border-t border-gray-200/80 bg-background-light/95 px-4 pb-3 pt-2 dark:border-gray-800/80 dark:bg-background-dark/95 backdrop-blur-md">
      <button 
        onClick={() => onTabChange('collection')}
        className={`flex h-full flex-1 flex-col items-center justify-center gap-1 transition-colors ${getTabClass('collection')}`}
      >
        <span className="material-symbols-outlined transition-all" style={getIconStyle('collection')}>checkroom</span>
        <p className="text-[10px] font-medium uppercase tracking-wide">Catálogo</p>
      </button>

      <button 
        onClick={() => onTabChange('imported')}
        className={`flex h-full flex-1 flex-col items-center justify-center gap-1 transition-colors ${getTabClass('imported')}`}
      >
        <span className="material-symbols-outlined transition-all" style={getIconStyle('imported')}>person</span>
        <p className="text-[10px] font-medium uppercase tracking-wide">Clientes</p>
      </button>

      <button 
        onClick={onAddClick}
        className="flex h-full flex-1 flex-col items-center justify-center gap-1 text-primary transition-colors hover:text-blue-600 active:scale-95"
      >
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary mb-0.5">
          <span className="material-symbols-outlined !text-[24px] font-bold">add</span>
        </div>
        <p className="text-[10px] font-medium uppercase tracking-wide text-primary">Adicionar</p>
      </button>
    </nav>
  );
};
