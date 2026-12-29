import React, { useState } from 'react';

interface LoginModalProps {
  onLogin: (success: boolean) => void;
  onClose: () => void;
  title?: string;
}

export const LoginModal: React.FC<LoginModalProps> = ({ onLogin, onClose, title = "Acesso Restrito" }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (username === 'goalshop' && password === 'godrop123') {
      onLogin(true);
    } else {
      setError('Credenciais inválidas. Tente novamente.');
      // Shake animation could be added here
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div className="w-full max-w-sm overflow-hidden rounded-2xl bg-white dark:bg-[#101922] shadow-2xl border border-gray-200 dark:border-gray-800 animate-in zoom-in-95 duration-200">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">{title}</h2>
            <button 
              onClick={onClose}
              className="rounded-full p-1 text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              <span className="material-symbols-outlined">close</span>
            </button>
          </div>
          
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Login</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-[#1c2127] p-3 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary dark:text-white transition-all"
                placeholder="Digite seu login"
                autoFocus
              />
            </div>
            
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Senha</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-[#1c2127] p-3 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary dark:text-white transition-all"
                placeholder="Digite sua senha"
              />
            </div>

            {error && (
              <p className="text-sm text-red-500 font-medium animate-in slide-in-from-top-1">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="mt-2 flex w-full items-center justify-center rounded-xl bg-primary py-3.5 text-sm font-bold text-white shadow-lg shadow-primary/25 hover:bg-primary/90 active:scale-[0.98] transition-all"
            >
              Entrar
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};