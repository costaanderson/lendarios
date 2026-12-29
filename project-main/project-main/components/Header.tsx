
import React, { useState, useEffect, useRef } from 'react';

interface HeaderProps {
  onSearch: (query: string) => void;
  onOpenSettings: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onSearch, onOpenSettings }) => {
  const [isSearchActive, setIsSearchActive] = useState(false);
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isSearchActive && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isSearchActive]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const text = e.target.value;
    setQuery(text);
    onSearch(text);
  };

  const closeSearch = () => {
    setIsSearchActive(false);
    setQuery('');
    onSearch('');
  };

  if (isSearchActive) {
    return (
      <header className="sticky top-0 z-20 flex h-16 shrink-0 items-center gap-2 border-b border-gray-200/80 bg-background-light/95 px-4 dark:border-gray-800/80 dark:bg-background-dark/95 backdrop-blur-md animate-in fade-in slide-in-from-top-2 duration-200">
        <div className="relative flex-1">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
            search
          </span>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={handleSearchChange}
            placeholder="Buscar time, ano..."
            className="w-full rounded-xl bg-gray-100 dark:bg-[#1c2127] py-2.5 pl-10 pr-9 text-sm text-gray-900 dark:text-white placeholder:text-gray-500 outline-none focus:ring-2 focus:ring-primary/50 transition-all"
          />
          {query && (
            <button
              onClick={() => {
                setQuery('');
                onSearch('');
                inputRef.current?.focus();
              }}
              className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 rounded-full hover:bg-black/5 dark:hover:bg-white/10"
            >
              <span className="material-symbols-outlined !text-[18px]">close</span>
            </button>
          )}
        </div>
        <button
          onClick={closeSearch}
          className="text-sm font-medium text-primary hover:text-primary/80 px-2 active:scale-95 transition-transform"
        >
          Cancelar
        </button>
      </header>
    );
  }

  return (
    <header className="sticky top-0 z-20 flex h-16 shrink-0 items-center justify-between border-b border-gray-200/80 bg-background-light/95 px-4 dark:border-gray-800/80 dark:bg-background-dark/95 backdrop-blur-md">
      <div className="flex h-12 w-12 shrink-0 items-center justify-start">
        <button 
          onClick={() => setIsSearchActive(true)}
          className="flex h-10 w-10 items-center justify-center rounded-full text-gray-600 transition-colors hover:bg-gray-200/50 dark:text-gray-400 dark:hover:bg-gray-800/50 active:scale-95"
          aria-label="Search"
        >
          <span className="material-symbols-outlined">search</span>
        </button>
      </div>
      
      {/* GoalShop Logo */}
      <div className="flex items-center justify-center select-none">
        <div className="flex items-center gap-0.5 border-[1.5px] border-[#134e4a] dark:border-green-400 rounded px-2 py-0.5 shadow-sm">
          <span className="font-display font-black text-xl tracking-tighter text-[#134e4a] dark:text-green-400">G</span>
          <div className="relative flex items-center justify-center">
            <span className="material-symbols-outlined !text-[26px] text-[#1e3a8a] dark:text-blue-400 leading-none" style={{ fontVariationSettings: "'FILL' 1" }}>sports_soccer</span>
            {/* Speed lines effect */}
            <div className="absolute -bottom-1 -left-1.5 w-0.5 h-1.5 bg-[#1e3a8a] dark:bg-blue-400 rotate-[30deg] rounded-full opacity-60"></div>
            <div className="absolute -bottom-0.5 -left-2.5 w-0.5 h-2.5 bg-[#1e3a8a] dark:bg-blue-400 rotate-[30deg] rounded-full opacity-40"></div>
          </div>
          <span className="font-display font-black text-xl tracking-tighter text-[#134e4a] dark:text-green-400">ALSHOP</span>
        </div>
      </div>
      
      <div className="flex h-12 w-12 shrink-0 items-center justify-end">
        <button 
          onClick={onOpenSettings}
          className="flex h-10 w-10 items-center justify-center rounded-full text-gray-600 transition-colors hover:bg-gray-200/50 dark:text-gray-400 dark:hover:bg-gray-800/50 active:scale-95"
          aria-label="Settings"
        >
          <span className="material-symbols-outlined">settings</span>
        </button>
      </div>
    </header>
  );
};
