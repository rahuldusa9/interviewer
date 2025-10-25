import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Plus, 
  BarChart3, 
  Users, 
  FileText, 
  Clock,
  CheckCircle,
  Calendar,
  TrendingUp
} from 'lucide-react';
import Card from '../shared/Card';
import Button from '../shared/Button';
import Badge from '../shared/Badge';
import Loading from '../shared/Loading';
import Alert from '../shared/Alert';
import { getDashboardStats } from '../../services/analyticsApi';
import { getAllSessions } from '../../services/sessionsApi';
import LogoutButton from '../Auth/LogoutButton';

/**
 * Dashboard Component
 * Main landing page showing statistics, interviews, and quick actions
 */
const Dashboard = () => {
  const navigate = useNavigate();
  
  // State management
  const [stats, setStats] = useState({
    totalInterviews: 0,
    completedInterviews: 0,
    pendingInterviews: 0,
    averageRating: 0,
    totalInterviewees: 0,
  });
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Fetch dashboard data on component mount
  useEffect(() => {
    fetchDashboardData();
  }, []);

  /**
   * Fetch dashboard statistics and sessions
   */
  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setError('');
      
      // Fetch stats and sessions in parallel
      const [statsData, sessionsData] = await Promise.all([
        getDashboardStats(),
        getAllSessions(),
      ]);
      
      setStats(statsData);
      setSessions(sessionsData);
    } catch (err) {
      setError(err.message || 'Failed to load dashboard data');
      console.error('Dashboard error:', err);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Get badge variant based on session status
   */
  const getStatusBadge = (status) => {
    const statusConfig = {
      pending: { variant: 'warning', label: 'Pending' },
      completed: { variant: 'success', label: 'Completed' },
      in_progress: { variant: 'info', label: 'In Progress' },
      scheduled: { variant: 'primary', label: 'Scheduled' },
    };
    
    const config = statusConfig[status] || statusConfig.pending;
    return <Badge variant={config.variant}>{config.label}</Badge>;
  };

  /**
   * Format date to readable string
   */
  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  if (loading) {
    return <Loading fullScreen message="Loading dashboard..." />;
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Interviewer Dashboard</h1>
            <p className="mt-2 text-gray-600">Manage your interviews and track performance</p>
          </div>
          <LogoutButton />
        </div>

        {/* Error Alert */}
        {error && (
          <Alert 
            type="error" 
            message={error} 
            onClose={() => setError('')}
          />
        )}

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Total Interviews */}
          <Card padding="default" className="hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Interviews</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{sessions.length}</p>
              </div>
              <div className="bg-primary-100 p-3 rounded-full">
                <FileText className="text-primary-600" size={24} />
              </div>
            </div>
          </Card>

          {/* Completed Interviews */}
          <Card padding="default" className="hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Completed</p>
                <p className="text-3xl font-bold text-green-600 mt-2">{stats.completedInterviews}</p>
              </div>
              <div className="bg-green-100 p-3 rounded-full">
                <CheckCircle className="text-green-600" size={24} />
              </div>
            </div>
          </Card>

          {/* Pending Interviews */}
          <Card padding="default" className="hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Pending</p>
                <p className="text-3xl font-bold text-yellow-600 mt-2">{stats.pendingInterviews}</p>
              </div>
              <div className="bg-yellow-100 p-3 rounded-full">
                <Clock className="text-yellow-600" size={24} />
              </div>
            </div>
          </Card>

          {/* Average Rating */}
          <Card padding="default" className="hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Avg. Rating</p>
                <p className="text-3xl font-bold text-blue-600 mt-2">
                  {stats.averageRating ? stats.averageRating.toFixed(1) : 'N/A'}
                </p>
              </div>
              <div className="bg-blue-100 p-3 rounded-full">
                <TrendingUp className="text-blue-600" size={24} />
              </div>
            </div>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <Card padding="default">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Quick Actions</h2>
            <div className="flex flex-wrap gap-4">
              <Button
                variant="primary"
                size="lg"
                onClick={() => navigate('/interview/create')}
              >
                <Plus size={20} className="mr-2 inline" />
                Create New Interview
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => navigate('/analytics')}
              >
                <BarChart3 size={20} className="mr-2 inline" />
                View Analytics
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => navigate('/interviewees')}
              >
                <Users size={20} className="mr-2 inline" />
                Manage Interviewees
              </Button>
            </div>
          </Card>
        </div>

        {/* Recent Interviews */}
        <Card padding="default">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">Recent Interviews</h2>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate('/interviews')}
            >
              View All
            </Button>
          </div>

          {sessions.length === 0 ? (
            <div className="text-center py-12">
              <FileText className="mx-auto text-gray-400 mb-4" size={48} />
              <p className="text-gray-600 mb-4">No interviews created yet</p>
              <Button
                variant="primary"
                onClick={() => navigate('/interview/create')}
              >
                <Plus size={20} className="mr-2 inline" />
                Create Your First Interview
              </Button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Title
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Questions
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Interviewees
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Created
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Join Code
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {sessions.slice(0, 5).map((session) => (
                    <tr key={session.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">
                          {session.title || 'Untitled Interview'}
                        </div>
                        {session.description && (
                          <div className="text-sm text-gray-500 truncate max-w-xs">
                            {session.description}
                          </div>
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {getStatusBadge(session.status)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {session.questionCount || 0} questions
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {session.intervieweeCount || 0} assigned
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        <Calendar size={16} className="inline mr-1" />
                        {formatDate(session.createdAt)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-primary-700">
                        {session.joinCode}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
