import { useAuth } from '../hooks/useAuth';
import { useTranslation } from 'react-i18next';

const Dashboard = () => {
  const { user } = useAuth();
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-3xl font-bold mb-6">
          {t('nav.dashboard')}
        </h1>
        
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold mb-4">
            Welcome, {user?.firstName} {user?.lastName}!
          </h2>
          <p className="text-gray-600">
            Role: <span className="font-medium capitalize">{user?.role}</span>
          </p>
          <p className="text-gray-600 mt-2">
            This is your dashboard. More features coming soon!
          </p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
