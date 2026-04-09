import api from './api'; // assuming api is configured with axios in services/api.ts

export interface DashboardStats {
  activeProjects?: number;
  totalSpent?: string;
  weldersHired?: number;
  pendingBids?: number;
  
  activeBids?: number;
  jobsCompleted?: number;
  totalEarned?: string;
  profileViews?: number;

  totalUsers?: string;
  activeJobs?: number;
  revenue?: string;
  openDisputes?: number;
}

export interface DashboardProject {
  id: number;
  title: string;
  status: string;
  budget: string;
  bids: number;
  date: string;
}

export interface DashboardBid {
  id: number;
  project: string;
  client: string;
  amount: string;
  status: string;
  date: string;
}

export interface DashboardUser {
  id: number;
  name: string;
  role: string;
  status: string;
  joined: string;
  jobs: number;
}

export interface DashboardMessage {
  id: number;
  from: string;
  preview: string;
  time: string;
  unread: boolean;
}

export interface DashboardData {
  stats: DashboardStats;
  recentProjects?: DashboardProject[];
  recentBids?: DashboardBid[];
  recentUsers?: DashboardUser[];
  messages?: DashboardMessage[];
}

export const dashboardService = {
  getDashboardData: async (): Promise<DashboardData> => {
    const response = await api.get('/dashboard');
    return response.data.data;
  }
};
