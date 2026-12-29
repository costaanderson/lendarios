
import { DashboardData, Goalkeeper, Match, MatchDetails } from "../types";

// Usando localhost ao invés de 127.0.0.1 para compatibilidade padrão de fetch em alguns ambientes
const API_URL = "http://localhost:3002/api";

// Variável de estado da conexão
let backendConnected = false;

// --- FALLBACK VAZIO ---
const EMPTY_GOALKEEPER: Goalkeeper[] = [];
const EMPTY_MATCHES: Match[] = [];
const ERROR_DASHBOARD: DashboardData = {
  stats: {
    activeGoalkeepers: 0,
    matchesToday: 0,
    matchesWeek: 0,
    matchesMonth: 0
  },
  chartData: [],
  nextMatches: []
};

// Helper para fetch com headers padrão e Timeout
const fetchAPI = async (endpoint: string, options: RequestInit = {}) => {
    const defaultHeaders = {
        'Content-Type': 'application/json'
    };
    
    // Timeout aumentado para 10 segundos
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000);

    try {
        console.log(`📡 Fetching: ${API_URL}${endpoint}`);
        const response = await fetch(`${API_URL}${endpoint}`, {
            ...options,
            headers: {
                ...defaultHeaders,
                ...options.headers
            },
            mode: 'cors', // Garante que o CORS seja respeitado
            signal: controller.signal
        });
        clearTimeout(timeoutId);
        return response;
    } catch (error) {
        clearTimeout(timeoutId);
        throw error;
    }
};

export const api = {
  getIsConnected: () => backendConnected,

  checkConnection: async (): Promise<{connected: boolean, message?: string}> => {
    try {
        // ETAPA 1: Verificar se o SERVIDOR está vivo (rota leve, sem banco)
        // Usamos a raiz da API que retorna apenas "API Online"
        try {
            const serverPing = await fetchAPI(''); 
            if (!serverPing.ok) throw new Error('Servidor respondeu com erro');
        } catch (serverError) {
            console.error("❌ Falha no Servidor Node.js:", serverError);
            backendConnected = false;
            return { connected: false, message: 'Servidor Backend Offline (Porta 3002)' };
        }

        // ETAPA 2: Verificar se o BANCO está conectado
        const response = await fetchAPI('/health');
        
        if (!response.ok) {
             return { connected: false, message: `Erro HTTP ${response.status}` };
        }

        const data = await response.json();
        
        if (data.status === 'ok') {
            backendConnected = true;
            return { connected: true, message: data.message };
        } else {
            // Se o server responder, mas com erro (ex: banco offline)
            backendConnected = true; // O server em si está online
            return { connected: false, message: data.message || 'Banco Offline (Verifique IP)' };
        }
    } catch (error) {
        backendConnected = false;
        console.error("❌ Falha Geral CheckConnection:", error);
        return { connected: false, message: 'Erro de Conexão' };
    }
  },

  seedDatabase: async (): Promise<boolean> => {
      // Rota de seed removida/não utilizada com banco real, mantendo compatibilidade de interface
      return false;
  },

  getDashboardData: async (): Promise<DashboardData> => {
    try {
        const response = await fetchAPI('/dashboard');
        if (!response.ok) throw new Error(`HTTP Error: ${response.status}`);
        const data = await response.json();
        console.log("📊 [API] Dashboard carregado com DADOS REAIS do MySQL:", data);
        backendConnected = true;
        return data;
    } catch (error) {
        console.error("⚠️ [API] Falha ao buscar Dashboard. Backend inacessível.", error);
        backendConnected = false;
        return ERROR_DASHBOARD;
    }
  },

  getGoalkeepers: async (): Promise<Goalkeeper[]> => {
    try {
        const response = await fetchAPI('/goalkeepers');
        if (!response.ok) throw new Error(`HTTP Error: ${response.status}`);
        const data = await response.json();
        console.log("🛡️ [API] Goleiros carregados do MySQL:", data.length);
        backendConnected = true;
        return data;
    } catch (error) {
        backendConnected = false;
        return EMPTY_GOALKEEPER;
    }
  },

  toggleGoalkeeperStatus: async (id: number): Promise<boolean> => {
    try {
        const response = await fetchAPI(`/goalkeepers/${id}/toggle`, { method: 'POST' });
        backendConnected = true;
        return response.ok;
    } catch (error) {
        backendConnected = false;
        return false;
    }
  },

  getMatches: async (): Promise<Match[]> => {
    try {
        const response = await fetchAPI('/matches');
        if (!response.ok) throw new Error(`HTTP Error: ${response.status}`);
        const data = await response.json();
        console.log("⚽ [API] Partidas carregadas do MySQL:", data.length);
        backendConnected = true;
        return data;
    } catch (error) {
        backendConnected = false;
        return EMPTY_MATCHES;
    }
  },

  getMatchDetails: async (id: number): Promise<MatchDetails> => {
    try {
        const response = await fetchAPI(`/matches/${id}`);
        if (!response.ok) throw new Error(`HTTP Error: ${response.status}`);
        const data = await response.json();
        backendConnected = true;
        return data;
    } catch (error) {
        backendConnected = false;
        throw error;
    }
  },

  createMatch: async (match: Omit<Match, 'id'>): Promise<void> => {
    try {
        const response = await fetchAPI('/matches', {
            method: 'POST',
            body: JSON.stringify(match)
        });
        if (!response.ok) throw new Error(`HTTP Error: ${response.status}`);
        console.log("✅ [API] Partida criada no MySQL");
        backendConnected = true;
    } catch (error) {
        console.error("❌ [API] Erro ao criar partida no MySQL", error);
        backendConnected = false;
        throw error;
    }
  }
};
