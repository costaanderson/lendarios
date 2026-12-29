export type TabId = 'dashboard' | 'matches' | 'goalkeepers' | 'profile';

export interface StatMetric {
  label: string;
  value: string | number;
  trend?: string;
}

export interface ChartDataPoint {
  name: string;
  val: number;
  active?: boolean;
}

// Database Entities

export interface Goalkeeper {
  id: number;
  name: string;
  image: string;
  tags: string[];
  phone: string;
  location: string;
  pix: string;
  isActive: boolean;
}

export interface Match {
  id: number;
  title: string;
  contractorName: string; // Added field
  date: string; 
  location: string;
  type: 'Society' | 'Campo' | 'Futsal' | 'Grama';
  confirmedPlayers: number;
  maxPlayers: number;
  status: 'confirmed' | 'pending';
  isRequest?: boolean; 
}

export interface MatchDetails extends Match {
  assignedGoalkeepers: Goalkeeper[];
  price: number; // Mocked field for display
}

export interface DashboardData {
  stats: {
    activeGoalkeepers: number;
    matchesToday: number;
    matchesWeek: number;
    matchesMonth: number;
  };
  chartData: ChartDataPoint[];
  nextMatches: Match[];
}