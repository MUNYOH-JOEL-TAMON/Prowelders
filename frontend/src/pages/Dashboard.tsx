import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

// ─── Mock Data ────────────────────────────────────────────────────────────────

const clientStats = [
  { label: 'Active Projects', value: '3', icon: '📋', trend: '+1 this week', color: '#FF8C00' },
  { label: 'Total Spent', value: '$4,280', icon: '💰', trend: '+$320 this month', color: '#22c55e' },
  { label: 'Welders Hired', value: '7', icon: '🔧', trend: '2 ongoing', color: '#3b82f6' },
  { label: 'Pending Bids', value: '12', icon: '📩', trend: '5 new today', color: '#a855f7' },
];

const welderStats = [
  { label: 'Active Bids', value: '5', icon: '📤', trend: '2 awaiting review', color: '#FF8C00' },
  { label: 'Jobs Completed', value: '34', icon: '✅', trend: '+3 this month', color: '#22c55e' },
  { label: 'Total Earned', value: '$12,750', icon: '💵', trend: '+$850 this week', color: '#3b82f6' },
  { label: 'Profile Views', value: '218', icon: '👁', trend: '+42 this week', color: '#a855f7' },
];

const adminStats = [
  { label: 'Total Users', value: '1,482', icon: '👥', trend: '+23 today', color: '#FF8C00' },
  { label: 'Active Jobs', value: '96', icon: '🔩', trend: '14 pending approval', color: '#22c55e' },
  { label: 'Revenue (MTD)', value: '$38,500', icon: '📈', trend: '+12% vs last month', color: '#3b82f6' },
  { label: 'Open Disputes', value: '4', icon: '⚠️', trend: '1 escalated', color: '#ef4444' },
];

const recentProjects = [
  { id: 1, title: 'Steel Gate Fabrication', status: 'In Progress', budget: '$850', bids: 6, date: 'Apr 7, 2026' },
  { id: 2, title: 'Exhaust System Repair', status: 'Completed', budget: '$320', bids: 4, date: 'Apr 3, 2026' },
  { id: 3, title: 'Custom Railing Installation', status: 'Open', budget: '$1,200', bids: 9, date: 'Apr 9, 2026' },
];

const recentBids = [
  { id: 1, project: 'Pipeline Welding — Phase 2', client: 'Torres Industries', amount: '$2,400', status: 'Pending', date: 'Apr 8, 2026' },
  { id: 2, project: 'Metal Sculpture Framework', client: 'Nova Arts Studio', amount: '$750', status: 'Accepted', date: 'Apr 5, 2026' },
  { id: 3, project: 'Structural Beam Reinforcement', client: 'BuildRight LLC', amount: '$3,100', status: 'Rejected', date: 'Apr 2, 2026' },
];

const recentUsers = [
  { id: 1, name: 'Marcus Webb', role: 'welder', status: 'Active', joined: 'Apr 9, 2026', jobs: 12 },
  { id: 2, name: 'Alicia Fontaine', role: 'client', status: 'Active', joined: 'Apr 8, 2026', jobs: 3 },
  { id: 3, name: 'Derek Osei', role: 'welder', status: 'Pending', joined: 'Apr 8, 2026', jobs: 0 },
  { id: 4, name: 'Sandra Mwamba', role: 'client', status: 'Active', joined: 'Apr 7, 2026', jobs: 1 },
];

const messages = [
  { id: 1, from: 'Carlos Reyes', preview: 'Can we push the delivery date to Friday?', time: '10 min ago', unread: true },
  { id: 2, from: 'BuildRight LLC', preview: 'Your bid has been reviewed. Please check...', time: '1 hr ago', unread: true },
  { id: 3, from: 'Nova Arts Studio', preview: 'Great work on the framework, thanks!', time: '3 hr ago', unread: false },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

const statusColor: Record<string, string> = {
  'In Progress': '#FF8C00',
  'Completed':   '#22c55e',
  'Open':        '#3b82f6',
  'Pending':     '#FF8C00',
  'Accepted':    '#22c55e',
  'Rejected':    '#ef4444',
  'Active':      '#22c55e',
};

const StatusBadge = ({ status }: { status: string }) => (
  <span
    style={{ color: statusColor[status] ?? '#aaa', borderColor: statusColor[status] ?? '#333' }}
    className="text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded border"
  >
    {status}
  </span>
);

// ─── Sub-views ────────────────────────────────────────────────────────────────

const ClientDashboard = ({ firstName }: { firstName: string }) => (
  <div className="space-y-10">
    {/* Welcome */}
    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
      <div>
        <p className="text-[#FF8C00] text-xs uppercase tracking-widest font-semibold mb-1">Client Portal</p>
        <h1 className="text-4xl md:text-5xl font-extrabold uppercase leading-tight">
          Welcome back, <span className="text-[#FF8C00]">{firstName}</span>
        </h1>
        <p className="text-gray-400 mt-2 text-sm">Here's what's happening with your projects.</p>
      </div>
      <Link
        to="/marketplace"
        className="shrink-0 bg-[#FF8C00] hover:bg-[#E67E00] text-black font-bold text-sm uppercase tracking-widest px-6 py-3 rounded transition-all duration-200"
      >
        + Post a Project
      </Link>
    </div>

    {/* Stats */}
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {clientStats.map((s) => (
        <StatCard key={s.label} {...s} />
      ))}
    </div>

    {/* Two-column: projects + messages */}
    <div className="grid lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2">
        <SectionHeader title="My Projects" link="/my-projects" />
        <div className="space-y-3 mt-4">
          {recentProjects.map((p) => (
            <div key={p.id} className="bg-[#1A1A1A] border border-[#2A2A2A] hover:border-[#FF8C00]/40 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-all duration-200">
              <div>
                <p className="font-bold text-white uppercase tracking-wide text-sm">{p.title}</p>
                <p className="text-gray-500 text-xs mt-1">{p.date} · {p.bids} bids received</p>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-[#FF8C00] font-bold text-sm">{p.budget}</span>
                <StatusBadge status={p.status} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <MessagesPanel />
    </div>
  </div>
);

const WelderDashboard = ({ firstName }: { firstName: string }) => (
  <div className="space-y-10">
    {/* Welcome */}
    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
      <div>
        <p className="text-[#FF8C00] text-xs uppercase tracking-widest font-semibold mb-1">Welder Portal</p>
        <h1 className="text-4xl md:text-5xl font-extrabold uppercase leading-tight">
          Ready to weld, <span className="text-[#FF8C00]">{firstName}</span>?
        </h1>
        <p className="text-gray-400 mt-2 text-sm">Your bids, earnings, and opportunities at a glance.</p>
      </div>
      <Link
        to="/browse-projects"
        className="shrink-0 bg-[#FF8C00] hover:bg-[#E67E00] text-black font-bold text-sm uppercase tracking-widest px-6 py-3 rounded transition-all duration-200"
      >
        Browse Projects
      </Link>
    </div>

    {/* Stats */}
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {welderStats.map((s) => (
        <StatCard key={s.label} {...s} />
      ))}
    </div>

    {/* Two-column: bids + messages */}
    <div className="grid lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2">
        <SectionHeader title="My Recent Bids" link="/my-bids" />
        <div className="space-y-3 mt-4">
          {recentBids.map((b) => (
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
          ))}
        </div>
      </div>

      <MessagesPanel />
    </div>

    {/* Portfolio CTA */}
    <div className="bg-[#151515] border-l-4 border-[#FF8C00] p-8 rounded-r-xl relative overflow-hidden">
      <div className="absolute opacity-10 right-0 top-0 w-64 h-64 bg-[#FF8C00] rounded-full blur-3xl translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      <p className="text-xs uppercase tracking-widest text-[#FF8C00] font-semibold mb-2">Stand Out</p>
      <h2 className="text-2xl font-black uppercase text-white leading-tight max-w-lg relative z-10">
        Showcase your work and attract more clients
      </h2>
      <Link
        to="/portfolio"
        className="mt-5 inline-block bg-white text-black font-bold uppercase px-7 py-2.5 rounded-sm hover:bg-[#FF8C00] hover:text-white transition-all duration-200 text-sm tracking-widest relative z-10"
      >
        Build Portfolio
      </Link>
    </div>
  </div>
);

const AdminDashboard = ({ firstName }: { firstName: string }) => {
  const [activeTab, setActiveTab] = useState<'users' | 'jobs' | 'disputes'>('users');

  return (
    <div className="space-y-10">
      {/* Welcome */}
      <div>
        <p className="text-[#FF8C00] text-xs uppercase tracking-widest font-semibold mb-1">Admin Control Panel</p>
        <h1 className="text-4xl md:text-5xl font-extrabold uppercase leading-tight">
          Hello, <span className="text-[#FF8C00]">{firstName}</span>
        </h1>
        <p className="text-gray-400 mt-2 text-sm">Platform overview and management.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {adminStats.map((s) => (
          <StatCard key={s.label} {...s} />
        ))}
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
              {tab}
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
                {recentUsers.map((u, i) => (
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
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'jobs' && (
          <div className="space-y-3">
            {recentProjects.map((p) => (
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
            ))}
          </div>
        )}

        {activeTab === 'disputes' && (
          <div className="bg-[#1A1A1A] border border-[#ef4444]/20 rounded-xl p-10 text-center">
            <span className="text-5xl">⚠️</span>
            <p className="text-white font-bold uppercase text-lg mt-4 tracking-wide">4 Open Disputes</p>
            <p className="text-gray-400 text-sm mt-2">1 case has been escalated and requires immediate attention.</p>
            <button className="mt-6 bg-[#ef4444] hover:bg-red-600 text-white font-bold text-sm uppercase tracking-widest px-6 py-2.5 rounded transition-all duration-200">
              Review Disputes
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

// ─── Shared components ────────────────────────────────────────────────────────

const StatCard = ({
  label, value, icon, trend, color,
}: {
  label: string; value: string; icon: string; trend: string; color: string;
}) => (
  <div className="bg-[#1A1A1A] border border-[#2A2A2A] hover:border-[#FF8C00]/30 rounded-xl p-5 transition-all duration-300 group cursor-default">
    <div className="flex items-start justify-between mb-3">
      <span className="text-2xl">{icon}</span>
      <div
        className="w-2 h-2 rounded-full mt-1 opacity-70 group-hover:opacity-100 transition-opacity"
        style={{ backgroundColor: color }}
      />
    </div>
    <p className="text-3xl font-extrabold text-white">{value}</p>
    <p className="text-gray-500 text-xs uppercase tracking-widest mt-1 font-semibold">{label}</p>
    <p className="text-xs mt-2 font-medium" style={{ color }}>{trend}</p>
  </div>
);

const SectionHeader = ({ title, link }: { title: string; link: string }) => (
  <div className="flex items-center justify-between">
    <h2 className="text-lg font-extrabold uppercase tracking-widest text-white">{title}</h2>
    <Link
      to={link}
      className="text-xs font-bold uppercase tracking-widest text-[#FF8C00] hover:text-white transition-colors"
    >
      View All →
    </Link>
  </div>
);

const MessagesPanel = () => (
  <div className="bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl p-5 flex flex-col">
    <div className="flex items-center justify-between mb-4">
      <h2 className="text-base font-extrabold uppercase tracking-widest text-white">Messages</h2>
      <Link to="/messages" className="text-xs font-bold uppercase tracking-widest text-[#FF8C00] hover:text-white transition-colors">
        Open →
      </Link>
    </div>
    <div className="space-y-4 flex-1">
      {messages.map((m) => (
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
      ))}
    </div>
    <Link
      to="/messages"
      className="mt-5 block text-center text-xs font-bold uppercase tracking-widest text-gray-500 hover:text-[#FF8C00] transition-colors border-t border-[#222] pt-4"
    >
      View all messages
    </Link>
  </div>
);

// ─── Main Page ────────────────────────────────────────────────────────────────

const Dashboard = () => {
  const { user, logout } = useAuth();

  const role = user?.role ?? 'client';
  const firstName = user?.firstName ?? 'User';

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
            <SidebarLink to="/dashboard" icon="🏠" label="Dashboard" active />
            {role === 'client' && (
              <>
                <SidebarLink to="/my-projects" icon="📋" label="My Projects" />
                <SidebarLink to="/marketplace" icon="🔍" label="Find Welders" />
              </>
            )}
            {role === 'welder' && (
              <>
                <SidebarLink to="/browse-projects" icon="🔩" label="Browse Projects" />
                <SidebarLink to="/my-bids" icon="📤" label="My Bids" />
                <SidebarLink to="/portfolio" icon="🎨" label="Portfolio" />
              </>
            )}
            {role === 'admin' && (
              <>
                <SidebarLink to="/users" icon="👥" label="Users" />
                <SidebarLink to="/jobs" icon="📋" label="Jobs" />
                <SidebarLink to="/disputes" icon="⚠️" label="Disputes" />
              </>
            )}
            <SidebarLink to="/messages" icon="💬" label="Messages" />
            <SidebarLink to="/profile" icon="👤" label="Profile" />
          </nav>

          {/* Logout */}
          <div className="p-4 border-t border-[#1A1A1A]">
            <button
              onClick={logout}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-gray-500 hover:text-[#FF8C00] hover:bg-[#1A1A1A] transition-all duration-200 text-sm font-bold uppercase tracking-widest"
            >
              <span>🚪</span>
              <span>Logout</span>
            </button>
          </div>
        </aside>

        {/* Main content */}
        <main className="flex-1 lg:ml-64 px-4 md:px-8 py-10 max-w-none">
          <div className="max-w-6xl mx-auto">
            {role === 'client' && <ClientDashboard firstName={firstName} />}
            {role === 'welder' && <WelderDashboard firstName={firstName} />}
            {role === 'admin'  && <AdminDashboard  firstName={firstName} />}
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
  to: string; icon: string; label: string; active?: boolean;
}) => (
  <Link
    to={to}
    className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-bold uppercase tracking-widest transition-all duration-200 ${
      active
        ? 'bg-[#FF8C00]/10 text-[#FF8C00] border border-[#FF8C00]/20'
        : 'text-gray-500 hover:text-white hover:bg-[#1A1A1A]'
    }`}
  >
    <span className="text-base">{icon}</span>
    <span>{label}</span>
  </Link>
);

export default Dashboard;
