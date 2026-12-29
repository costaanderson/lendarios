
import React, { useRef, useState } from 'react';
import { Shirt } from '../types';

interface SettingsModalProps {
  shirts: Shirt[];
  onImport: (shirts: Shirt[]) => void;
  onClose: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({ shirts, onImport, onClose }) => {
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);

  const handleExport = () => {
    try {
      const dataStr = JSON.stringify(shirts);
      const dataUri = 'data:application/json;charset=utf-8,' + encodeURIComponent(dataStr);
      
      const exportFileDefaultName = `goalshop-backup-${new Date().toISOString().slice(0, 10)}.goalshop`;

      const linkElement = document.createElement('a');
      linkElement.setAttribute('href', dataUri);
      linkElement.setAttribute('download', exportFileDefaultName);
      linkElement.click();
      
      setMessage({ type: 'success', text: 'Arquivo de backup gerado com sucesso!' });
    } catch (error) {
      setMessage({ type: 'error', text: 'Erro ao gerar backup.' });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div className="w-full max-w-sm overflow-hidden rounded-2xl bg-white dark:bg-[#101922] shadow-2xl border border-gray-200 dark:border-gray-800 animate-in zoom-in-95 duration-200">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">Configurações</h2>
            <button 
              onClick={onClose}
              className="rounded-full p-1 text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              <span className="material-symbols-outlined">close</span>
            </button>
          </div>

          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-3 p-3 rounded-lg bg-green-50 dark:bg-green-900/20 border border-green-100 dark:border-green-800">
              <span className="material-symbols-outlined text-green-600 dark:text-green-400">cloud_done</span>
              <div>
                <p className="text-sm font-semibold text-gray-900 dark:text-white">Cloud Mode Ativo</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Seus dados estão sincronizados na nuvem.</p>
              </div>
            </div>

            {/* Export Section */}
            <div className="flex flex-col gap-2">
              <h3 className="text-sm font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">download</span>
                Exportar Dados
              </h3>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Baixe uma cópia local dos seus dados atuais.
              </p>
              <button
                onClick={handleExport}
                className="flex items-center justify-center gap-2 w-full rounded-xl bg-gray-100 dark:bg-gray-800 py-3 text-sm font-medium text-gray-900 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors border border-gray-200 dark:border-gray-700"
              >
                Baixar Arquivo (.goalshop)
              </button>
            </div>

            {message && (
              <div className={`p-3 rounded-lg text-sm font-medium text-center animate-in slide-in-from-bottom-2 ${
                message.type === 'success' 
                  ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' 
                  : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
              }`}>
                {message.text}
              </div>
            )}
          </div>
          
          <div className="mt-6 text-center">
            <p className="text-[10px] text-gray-400">
              Versão 1.1.0 • Supabase Connected
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
