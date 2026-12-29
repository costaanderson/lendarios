import React, { useState } from 'react';
import { Dashboard } from './components/Dashboard';
import { Goalkeepers } from './components/Goalkeepers';
import { Matches } from './components/Matches';
import { BottomNav } from './components/BottomNav';
import { NewMatchModal } from './components/NewMatchModal';
import { TabId } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>('dashboard');
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // This is a simple way to force a refresh on the dashboard when data changes
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const handleMatchCreated = () => {
    setRefreshTrigger(prev => prev + 1);
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard key={refreshTrigger} />;
      case 'matches':
        return <Matches key={refreshTrigger} />;
      case 'goalkeepers':
        return <Goalkeepers />;
      case 'profile':
        return (
          <div className="flex h-full items-center justify-center p-8 text-text-secondary">
            <div className="text-center">
              <span className="material-symbols-outlined text-6xl mb-4">person</span>
              <h2 className="text-xl font-bold text-white">Perfil</h2>
              <p>Configurações de perfil em breve.</p>
            </div>
          </div>
        );
      default:
        return <Dashboard key={refreshTrigger} />;
    }
  };

  // Hide global header for tabs that have their own custom headers
  const showGlobalHeader = activeTab !== 'goalkeepers' && activeTab !== 'matches';
  const showGlobalFab = activeTab === 'dashboard';

  return (
    <div className="relative flex h-screen w-full flex-col overflow-hidden bg-background-light dark:bg-background-dark">
      {/* Header - Hidden on Goalkeepers and Matches tabs as they have their own */}
      {showGlobalHeader && (
        <header className="flex-none px-4 py-4">
          <div className="flex items-center justify-between h-12">
            <h1 className="text-[28px] font-bold leading-tight tracking-tight text-black dark:text-white">
              {activeTab === 'dashboard' ? 'Visão Geral' : 
               activeTab === 'profile' ? 'Perfil' : ''}
            </h1>
            <div className="flex h-12 w-12 items-center justify-center rounded-full hover:bg-white/5 transition-colors cursor-pointer">
              <span className="material-symbols-outlined text-[28px] text-black dark:text-white">
                account_circle
              </span>
            </div>
          </div>
        </header>
      )}

      {/* Main Scrollable Area */}
      <main className="flex-1 overflow-y-auto pb-32 no-scrollbar">
        {renderContent()}
      </main>

      {/* Global Floating Action Button - Only for Dashboard */}
      {showGlobalFab && (
        <div className="fixed bottom-24 right-4 z-20">
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex h-14 items-center gap-3 rounded-full bg-primary px-6 text-black shadow-lg shadow-primary/20 transition-transform hover:scale-105 active:scale-95 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[24px]">add</span>
            <span className="text-base font-bold tracking-wide">Agendar Partida</span>
          </button>
        </div>
      )}

      {/* Bottom Navigation */}
      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />

      {/* New Match Modal */}
      <NewMatchModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSuccess={handleMatchCreated}
      />
    </div>
  );
}