import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../hooks/useAuth';
import { dashboardService, DashboardData, DashboardMessage } from '../services/dashboardService';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faClipboardList, faSackDollar, faWrench, faEnvelopeOpenText,
  faPaperPlane, faCircleCheck, faMoneyBillWave, faEye,
  faUsers, faBolt, faChartLine, faExclamationTriangle,
  faDoorOpen, faCommentDots, faUser, faHome, faSearch, faPalette, faSpinner
} from '@fortawesome/free-solid-svg-icons';

// ─── Helpers ──────────────────────────────────────────────────────────────────

const statusColor: Record<string, string> = {
  'In Progress': '#FF8C00',
  'Completed':   '#22c55e',
  'Open':        '#3b82f6',
  'Pending':     '#FF8C00',
  'Accepted':    '#22c55e',
  'Rejected':    '#ef4444',
  'Active':      '#22c55e',
  'draft':       '#888888',
  'open':        '#3b82f6',
  'in_progress': '#FF8C00',
  'completed':   '#22c55e',
  'cancelled':   '#ef4444',
  'pending':     '#FF8C00',
  'accepted':    '#22c55e',
  'rejected':    '#ef4444',
  'withdrawn':   '#a855f7',
};

const StatusBadge = ({ status }: { status: string }) => (
  <span
    style={{ color: statusColor[status] ?? '#aaa', borderColor: statusColor[status] ?? '#333' }}
    className="text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded border"
  >
    {status.replace('_', ' ')}
  </span>
);

// ─── Shared components ────────────────────────────────────────────────────────

const StatCard = ({
  label, value, icon, iconColor, color, trend='',
}: {
  label: string; value: string | number; icon: any; iconColor?: string; color: string; trend?: string;
}) => (
  <div className="bg-[#1A1A1A] border border-[#2A2A2A] hover:border-[#FF8C00]/30 rounded-xl p-5 transition-all duration-300 group cursor-default">
    <div className="flex items-start justify-between mb-3">
      <span className="text-2xl" style={{ color: iconColor || '#fff' }}>
        <FontAwesomeIcon icon={icon} />
      </span>
      <div
        className="w-2 h-2 rounded-full mt-1 opacity-70 group-hover:opacity-100 transition-opacity"
        style={{ backgroundColor: color }}
      />
    </div>
    <p className="text-3xl font-extrabold text-white">{value}</p>
    <p className="text-gray-500 text-xs uppercase tracking-widest mt-1 font-semibold">{label}</p>
    {trend && <p className="text-xs mt-2 font-medium" style={{ color }}>{trend}</p>}
  </div>
);

const SectionHeader = ({ title, link }: { title: string; link: string }) => {
  const { t } = useTranslation();
  return (
  <div className="flex items-center justify-between">
    <h2 className="text-lg font-extrabold uppercase tracking-widest text-white">{title}</h2>
    <Link
      to={link}
      className="text-xs font-bold uppercase tracking-widest text-[#FF8C00] hover:text-white transition-colors"
    >
      {t('dashboard.viewAll')}
    </Link>
  </div>
)};

const EmptyState = ({ message }: { message: string }) => (
  <div className="bg-[#1A1A1A] border border-[#2A2A2A] border-dashed rounded-xl p-8 flex items-center justify-center text-center">
    <div>
      <FontAwesomeIcon icon={faFolderOpen} className="text-4xl text-gray-600 mb-3" />
      <p className="text-gray-400 font-bold uppercase tracking-widest text-sm">{message}</p>
    </div>
  </div>
);
import { faFolderOpen } from '@fortawesome/free-solid-svg-icons';

const MessagesPanel = ({ messages = [] }: { messages?: DashboardMessage[] }) => {
  const { t } = useTranslation();
  return (
  <div className="bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl p-5 flex flex-col">
    <div className="flex items-center justify-between mb-4">
      <h2 className="text-base font-extrabold uppercase tracking-widest text-white">{t('dashboard.messages')}</h2>
      <Link to="/messages" className="text-xs font-bold uppercase tracking-widest text-[#FF8C00] hover:text-white transition-colors">
        {t('dashboard.openMessage')}
      </Link>
    </div>
    <div className="space-y-4 flex-1">
      {messages.length === 0 ? (
        <EmptyState message={t('dashboard.noMessages')} />
      ) : (
        messages.map((m) => (
          <div key={m.id} className={`flex gap-3 p-3 rounded-lg transition-colors cursor-pointer ${m.unread ? 'bg-[#222]' : 'hover:bg-[#1e1e1e]'}`}>
            <div className="w-9 h-9 rounded-full bg-[#FF8C00]/10 border border-[#FF8C00]/30 flex items-center justify-center shrink-0">
              <span className="text-[#FF8C00] font-bold text-sm">{m.from[0]}</span>
            </div>
            <div className="min-w-0">
              <div className="flex items-center justify-between gap-2">
                <p className="text-white text-xs font-bold uppercase tracking-wide truncate">{m.from}</p>
                {m.unread && <span className="w-2 h-2 rounded-full bg-[#FF8C00] shrink-0" />}
              </div>
              <p className="text-gray-400 text-xs mt-0.5 truncate">{m.preview}</p>
              <p className="text-gray-600 text-xs mt-1">{m.time}</p>
            </div>
          </div>
        ))
      )}
    </div>
    <Link
      to="/messages"
      className="mt-5 block text-center text-xs font-bold uppercase tracking-widest text-gray-500 hover:text-[#FF8C00] transition-colors border-t border-[#222] pt-4"
    >
      {t('dashboard.viewAllMessages')}
    </Link>
  </div>
)};

// ─── Sub-views ────────────────────────────────────────────────────────────────

const ClientDashboard = ({ firstName, data }: { firstName: string, data: DashboardData }) => {
  const { t } = useTranslation();
  const { stats, recentProjects = [], messages = [] } = data;
  return (
    <div className="space-y-10">
      {/* Welcome */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-[#FF8C00] text-xs uppercase tracking-widest font-semibold mb-1">{t('dashboard.clientPortal')}</p>
          <h1 className="text-4xl md:text-5xl font-extrabold uppercase leading-tight">
            {t('dashboard.welcomeClient')} <span className="text-[#FF8C00]">{firstName}</span>
          </h1>
          <p className="text-gray-400 mt-2 text-sm">{t('dashboard.clientSubtitle')}</p>
        </div>
        <Link
          to="/marketplace"
          className="shrink-0 bg-[#FF8C00] hover:bg-[#E67E00] text-black font-bold text-sm uppercase tracking-widest px-6 py-3 rounded transition-all duration-200"
        >
          {t('dashboard.postProjectBtn')}
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label={t('dashboard.activeProjects')} value={stats.activeProjects || 0} icon={faClipboardList} iconColor="#FF8C00" color="#FF8C00" />
        <StatCard label={t('dashboard.totalSpent')} value={stats.totalSpent || '$0'} icon={faSackDollar} iconColor="#22c55e" color="#22c55e" />
        <StatCard label={t('dashboard.weldersHired')} value={stats.weldersHired || 0} icon={faWrench} iconColor="#3b82f6" color="#3b82f6" />
        <StatCard label={t('dashboard.pendingBids')} value={stats.pendingBids || 0} icon={faEnvelopeOpenText} iconColor="#a855f7" color="#a855f7" />
      </div>

      {/* Two-column: projects + messages */}
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <SectionHeader title={t('dashboard.myProjects')} link="/my-projects" />
          <div className="space-y-3 mt-4">
            {recentProjects.length === 0 ? (
              <EmptyState message={t('dashboard.noProjects')} />
            ) : (
              recentProjects.map((p) => (
                <div key={p.id} className="bg-[#1A1A1A] border border-[#2A2A2A] hover:border-[#FF8C00]/40 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-all duration-200">
                  <div>
                    <p className="font-bold text-white uppercase tracking-wide text-sm">{p.title}</p>
                    <p className="text-gray-500 text-xs mt-1">{p.date} · {p.bids} {t('dashboard.bidsReceived')}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-[#FF8C00] font-bold text-sm">{p.budget}</span>
                    <StatusBadge status={p.status} />
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <MessagesPanel messages={messages} />
      </div>
    </div>
  );
}

const WelderDashboard = ({ firstName, data }: { firstName: string, data: DashboardData }) => {
  const { t } = useTranslation();
  const { stats, recentBids = [], messages = [] } = data;
  return (
    <div className="space-y-10">
      {/* Welcome */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-[#FF8C00] text-xs uppercase tracking-widest font-semibold mb-1">{t('dashboard.welderPortal')}</p>
          <h1 className="text-4xl md:text-5xl font-extrabold uppercase leading-tight">
            {t('dashboard.welcomeWelder')} <span className="text-[#FF8C00]">{firstName}</span>?
          </h1>
          <p className="text-gray-400 mt-2 text-sm">{t('dashboard.welderSubtitle')}</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label={t('dashboard.activeBids')} value={stats.activeBids || 0} icon={faPaperPlane} iconColor="#FF8C00" color="#FF8C00" />
        <StatCard label={t('dashboard.jobsCompleted')} value={stats.jobsCompleted || 0} icon={faCircleCheck} iconColor="#22c55e" color="#22c55e" />
        <StatCard label={t('dashboard.totalEarned')} value={stats.totalEarned || '$0'} icon={faMoneyBillWave} iconColor="#3b82f6" color="#3b82f6" />
        <StatCard label={t('dashboard.profileViews')} value={stats.profileViews || 0} icon={faEye} iconColor="#a855f7" color="#a855f7" />
      </div>

      {/* Bids */}
      <div>
        <SectionHeader title={t('dashboard.myRecentBids')} link="/my-bids" />
        <div className="space-y-3 mt-4">
          {recentBids.length === 0 ? (
            <EmptyState message={t('dashboard.noBids')} />
          ) : (
            recentBids.map((b) => (
              <div key={b.id} className="bg-[#1A1A1A] border border-[#2A2A2A] hover:border-[#FF8C00]/40 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-all duration-200">
                <div>
                  <p className="font-bold text-white uppercase tracking-wide text-sm">{b.project}</p>
                  <p className="text-gray-500 text-xs mt-1">{b.date} · {b.client}</p>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-[#FF8C00] font-bold text-sm">{b.amount}</span>
                  <StatusBadge status={b.status} />
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Portfolio CTA */}
      <div className="bg-[#151515] border-l-4 border-[#FF8C00] p-8 rounded-r-xl relative overflow-hidden">
        <div className="absolute opacity-10 right-0 top-0 w-64 h-64 bg-[#FF8C00] rounded-full blur-3xl translate-x-1/2 -translate-y-1/2 pointer-events-none" />
        <p className="text-xs uppercase tracking-widest text-[#FF8C00] font-semibold mb-2">{t('dashboard.standOut')}</p>
        <h2 className="text-2xl font-black uppercase text-white leading-tight max-w-lg relative z-10">
          {t('dashboard.showcaseWork')}
        </h2>
        <Link
          to="/portfolio"
          className="mt-5 inline-block bg-white text-black font-bold uppercase px-7 py-2.5 rounded-sm hover:bg-[#FF8C00] hover:text-white transition-all duration-200 text-sm tracking-widest relative z-10"
        >
          {t('dashboard.buildPortfolio')}
        </Link>
      </div>
    </div>
  );
}

const AdminDashboard = ({ firstName, data }: { firstName: string, data: DashboardData }) => {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState<'users' | 'jobs' | 'disputes'>('users');
  const { stats, recentUsers = [], recentProjects = [] } = data;

  return (
    <div className="space-y-10">
      {/* Welcome */}
      <div>
        <p className="text-[#FF8C00] text-xs uppercase tracking-widest font-semibold mb-1">{t('dashboard.adminPortal')}</p>
        <h1 className="text-4xl md:text-5xl font-extrabold uppercase leading-tight">
          {t('dashboard.welcomeAdmin')} <span className="text-[#FF8C00]">{firstName}</span>
        </h1>
        <p className="text-gray-400 mt-2 text-sm">{t('dashboard.adminSubtitle')}</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label={t('dashboard.totalUsers')} value={stats.totalUsers || 0} icon={faUsers} iconColor="#FF8C00" color="#FF8C00" />
        <StatCard label={t('dashboard.activeJobs')} value={stats.activeJobs || 0} icon={faBolt} iconColor="#22c55e" color="#22c55e" />
        <StatCard label={t('dashboard.revenue')} value={stats.revenue || '$0'} icon={faChartLine} iconColor="#3b82f6" color="#3b82f6" />
        <StatCard label={t('dashboard.openDisputes')} value={stats.openDisputes || 0} icon={faExclamationTriangle} iconColor="#ef4444" color="#ef4444" />
      </div>

      {/* Tabs */}
      <div>
        <div className="flex gap-2 border-b border-[#2A2A2A] mb-6">
          {(['users', 'jobs', 'disputes'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-3 px-4 text-sm font-bold uppercase tracking-widest transition-all duration-200 border-b-2 -mb-px ${
                activeTab === tab
                  ? 'border-[#FF8C00] text-[#FF8C00]'
                  : 'border-transparent text-gray-500 hover:text-gray-300'
              }`}
            >
              {t(`dashboard.${tab}`)}
            </button>
          ))}
        </div>

        {activeTab === 'users' && (
          <div className="overflow-x-auto rounded-xl border border-[#2A2A2A]">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-[#1A1A1A] text-gray-400 uppercase text-xs tracking-widest">
                  <th className="text-left px-6 py-4 font-semibold">Name</th>
                  <th className="text-left px-6 py-4 font-semibold">Role</th>
                  <th className="text-left px-6 py-4 font-semibold">Status</th>
                  <th className="text-left px-6 py-4 font-semibold">Joined</th>
                  <th className="text-left px-6 py-4 font-semibold">Jobs</th>
                  <th className="text-left px-6 py-4 font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {recentUsers.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-6 py-8 text-center text-gray-500 text-sm">{t('dashboard.noUsers')}</td>
                  </tr>
                ) : (
                  recentUsers.map((u, i) => (
                    <tr
                      key={u.id}
                      className={`border-t border-[#222] hover:bg-[#1e1e1e] transition-colors ${i % 2 === 0 ? '' : 'bg-[#161616]'}`}
                    >
                      <td className="px-6 py-4 font-bold text-white uppercase tracking-wide">{u.name}</td>
                      <td className="px-6 py-4">
                        <span className={`capitalize text-xs font-semibold px-2 py-0.5 rounded ${u.role === 'welder' ? 'text-[#FF8C00] bg-[#FF8C00]/10' : 'text-[#3b82f6] bg-[#3b82f6]/10'}`}>
                          {u.role}
                        </span>
                      </td>
                      <td className="px-6 py-4"><StatusBadge status={u.status} /></td>
                      <td className="px-6 py-4 text-gray-400">{u.joined}</td>
                      <td className="px-6 py-4 text-gray-300">{u.jobs}</td>
                      <td className="px-6 py-4">
                        <button className="text-[#FF8C00] hover:text-white text-xs font-bold uppercase tracking-wider transition-colors">
                          View
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'jobs' && (
          <div className="space-y-3">
            {recentProjects.length === 0 ? (
              <EmptyState message="No pending jobs found" />
            ) : (
              recentProjects.map((p) => (
                <div key={p.id} className="bg-[#1A1A1A] border border-[#2A2A2A] hover:border-[#FF8C00]/40 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-all duration-200">
                  <div>
                    <p className="font-bold text-white uppercase tracking-wide text-sm">{p.title}</p>
                    <p className="text-gray-500 text-xs mt-1">{p.date} · {p.bids} bids</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-[#FF8C00] font-bold text-sm">{p.budget}</span>
                    <StatusBadge status={p.status} />
                    <button className="text-xs font-bold uppercase text-gray-400 hover:text-[#FF8C00] transition-colors tracking-wider">
                      Manage
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {activeTab === 'disputes' && (
          <div className="bg-[#1A1A1A] border border-[#ef4444]/20 rounded-xl p-10 text-center">
            <span className="text-5xl text-red-500"><FontAwesomeIcon icon={faExclamationTriangle} /></span>
            <p className="text-white font-bold uppercase text-lg mt-4 tracking-wide">{stats.openDisputes || 0} {t('dashboard.openDisputes')}</p>
            <p className="text-gray-400 text-sm mt-2">Attention needed for ongoing conflicts.</p>
            <button className="mt-6 bg-[#ef4444] hover:bg-red-600 text-white font-bold text-sm uppercase tracking-widest px-6 py-2.5 rounded transition-all duration-200">
              {t('dashboard.reviewDisputes')}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

// ─── Main Page ────────────────────────────────────────────────────────────────

const Dashboard = () => {
  const { t } = useTranslation();
  const { user, logout } = useAuth();
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  const role = user?.role ?? 'client';
  const firstName = user?.firstName ?? 'User';

  useEffect(() => {
    const fetchData = async () => {
      try {
        const result = await dashboardService.getDashboardData();
        setData(result);
      } catch (err) {
        console.error('Failed to load dashboard data', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="min-h-screen bg-[#111111] text-white font-sans">
      {/* Sidebar + Content layout */}
      <div className="flex">
        {/* Sidebar */}
        <aside className="hidden lg:flex flex-col w-64 min-h-screen bg-[#0D0D0D] border-r border-[#1A1A1A] fixed top-20 left-0 bottom-0 z-20">
          {/* Profile */}
          <div className="p-6 border-b border-[#1A1A1A]">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-[#FF8C00]/10 border-2 border-[#FF8C00]/40 flex items-center justify-center shrink-0">
                <span className="text-[#FF8C00] font-extrabold text-lg">
                  {user?.firstName?.[0] ?? 'U'}
                </span>
              </div>
              <div className="min-w-0">
                <p className="text-white font-bold text-sm uppercase tracking-wide truncate">
                  {user?.firstName} {user?.lastName}
                </p>
                <span className={`text-xs font-semibold uppercase tracking-widest ${
                  role === 'admin' ? 'text-red-400' : role === 'welder' ? 'text-[#FF8C00]' : 'text-blue-400'
                }`}>
                  {role}
                </span>
              </div>
            </div>
          </div>

          {/* Nav links */}
          <nav className="flex-1 p-4 space-y-1">
            <SidebarLink to="/dashboard" icon={faHome} label="Dashboard" active />
            {role === 'client' && (
              <>
                <SidebarLink to="/my-projects" icon={faClipboardList} label="My Projects" />
                <SidebarLink to="/marketplace" icon={faSearch} label="Find Welders" />
              </>
            )}
            {role === 'welder' && (
              <>
                <SidebarLink to="/my-bids" icon={faPaperPlane} label="My Bids" />
                <SidebarLink to="/portfolio" icon={faPalette} label="Portfolio" />
              </>
            )}
            {role === 'admin' && (
              <>
                <SidebarLink to="/users" icon={faUsers} label="Users" />
                <SidebarLink to="/jobs" icon={faClipboardList} label="Jobs" />
                <SidebarLink to="/disputes" icon={faExclamationTriangle} label="Disputes" />
              </>
            )}
            {role !== 'welder' && (
              <SidebarLink to="/messages" icon={faCommentDots} label="Messages" />
            )}
            <SidebarLink to="/profile" icon={faUser} label="Profile" />
          </nav>

          {/* Logout */}
          <div className="p-4 border-t border-[#1A1A1A]">
            <button
              onClick={logout}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-gray-500 hover:text-[#FF8C00] hover:bg-[#1A1A1A] transition-all duration-200 text-sm font-bold uppercase tracking-widest"
            >
              <span className="text-base"><FontAwesomeIcon icon={faDoorOpen} /></span>
              <span>Logout</span>
            </button>
          </div>
        </aside>

        {/* Main content */}
        <main className="flex-1 lg:ml-64 px-4 md:px-8 py-10 max-w-none">
          <div className="max-w-6xl mx-auto">
            {loading ? (
              <div className="min-h-[50vh] flex flex-col items-center justify-center text-[#FF8C00]">
                <FontAwesomeIcon icon={faSpinner} spin className="text-4xl mb-4" />
                <p className="text-sm font-bold uppercase tracking-widest text-[#FF8C00]">{t('dashboard.loading')}</p>
              </div>
            ) : data ? (
              <>
                {role === 'client' && <ClientDashboard firstName={firstName} data={data} />}
                {role === 'welder' && <WelderDashboard firstName={firstName} data={data} />}
                {role === 'admin'  && <AdminDashboard  firstName={firstName} data={data} />}
              </>
            ) : (
              <EmptyState message={t('dashboard.failed')} />
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

// ─── Sidebar Link ─────────────────────────────────────────────────────────────

const SidebarLink = ({
  to, icon, label, active = false,
}: {
  to: string; icon: any; label: string; active?: boolean;
}) => (
  <Link
    to={to}
    className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-bold uppercase tracking-widest transition-all duration-200 ${
      active
        ? 'bg-[#FF8C00]/10 text-[#FF8C00] border border-[#FF8C00]/20'
        : 'text-gray-500 hover:text-white hover:bg-[#1A1A1A]'
    }`}
  >
    <span className="text-base"><FontAwesomeIcon icon={icon} className="w-5" /></span>
    <span>{label}</span>
  </Link>
);

export default Dashboard;
