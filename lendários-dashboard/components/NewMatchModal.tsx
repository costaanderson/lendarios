import React, { useState } from 'react';
import { api } from '../services/api';

interface NewMatchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export const NewMatchModal: React.FC<NewMatchModalProps> = ({ isOpen, onClose, onSuccess }) => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    contractorName: '',
    date: '',
    location: '',
    type: 'Society',
    maxPlayers: 1
  });

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.createMatch({
        title: formData.title,
        contractorName: formData.contractorName,
        date: formData.date,
        location: formData.location,
        type: formData.type as 'Society' | 'Campo' | 'Futsal' | 'Grama',
        maxPlayers: Number(formData.maxPlayers),
        confirmedPlayers: 0,
        status: 'pending',
        isRequest: false
      });
      onSuccess();
      onClose();
    } catch (error) {
      console.error(error);
      alert('Erro ao agendar partida');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
      <div className="w-full max-w-md overflow-hidden rounded-2xl bg-white dark:bg-[#112217] shadow-2xl ring-1 ring-white/10">
        <div className="bg-primary/10 p-4 border-b border-primary/10">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">Agendar Nova Partida</h2>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Título / Evento</label>
            <input
              required
              type="text"
              placeholder="Ex: Jogo no Arena Sport"
              className="w-full rounded-lg border-gray-300 bg-gray-50 dark:bg-black/20 dark:border-gray-700 dark:text-white p-2.5 focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
              value={formData.title}
              onChange={e => setFormData({...formData, title: e.target.value})}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Nome do Contratante</label>
            <input
              required
              type="text"
              placeholder="Ex: João Silva"
              className="w-full rounded-lg border-gray-300 bg-gray-50 dark:bg-black/20 dark:border-gray-700 dark:text-white p-2.5 focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
              value={formData.contractorName}
              onChange={e => setFormData({...formData, contractorName: e.target.value})}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Data e Hora (Texto)</label>
            <input
              required
              type="text"
              placeholder="Ex: Amanhã, 20:00h"
              className="w-full rounded-lg border-gray-300 bg-gray-50 dark:bg-black/20 dark:border-gray-700 dark:text-white p-2.5 focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
              value={formData.date}
              onChange={e => setFormData({...formData, date: e.target.value})}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Endereço</label>
            <input
              required
              type="text"
              placeholder="Rua das Palmeiras, 123"
              className="w-full rounded-lg border-gray-300 bg-gray-50 dark:bg-black/20 dark:border-gray-700 dark:text-white p-2.5 focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
              value={formData.location}
              onChange={e => setFormData({...formData, location: e.target.value})}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Tipo</label>
              <select
                className="w-full rounded-lg border-gray-300 bg-gray-50 dark:bg-black/20 dark:border-gray-700 dark:text-white p-2.5 focus:ring-2 focus:ring-primary outline-none"
                value={formData.type}
                onChange={e => setFormData({...formData, type: e.target.value})}
              >
                <option value="Society">Society</option>
                <option value="Campo">Campo</option>
                <option value="Futsal">Futsal</option>
                <option value="Grama">Grama</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Goleiros</label>
              <input
                type="number"
                min="1"
                max="4"
                className="w-full rounded-lg border-gray-300 bg-gray-50 dark:bg-black/20 dark:border-gray-700 dark:text-white p-2.5 focus:ring-2 focus:ring-primary outline-none"
                value={formData.maxPlayers}
                onChange={e => setFormData({...formData, maxPlayers: Number(e.target.value)})}
              />
            </div>
          </div>

          <div className="pt-4 flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2.5 rounded-lg border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-white/5 font-medium"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 px-4 py-2.5 rounded-lg bg-primary text-black font-bold hover:brightness-110 disabled:opacity-50"
            >
              {loading ? 'Salvando...' : 'Agendar'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};