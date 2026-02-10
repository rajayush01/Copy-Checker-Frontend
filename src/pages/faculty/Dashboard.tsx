import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { facultyAPI } from '../../services/api';
import {
  LayoutDashboard,
  FileText,
  CheckCircle,
  Clock,
  LogOut,
  Menu,
  X,
  Settings,
  BookOpen,
  Calendar,
  TrendingUp,
} from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

const FacultyDashboard: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState<any>(null);
  const [exams, setExams] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [statsRes, examsRes] = await Promise.all([
        facultyAPI.getDashboardStats(),
        facultyAPI.getExams(),
      ]);
      setStats(statsRes.data);
      setExams(examsRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const COLORS = ['#10b981', '#f59e0b', '#ef4444'];

  const pieData = stats ? [
    { name: 'Checked', value: stats.checked },
    { name: 'In Progress', value: stats.inProgress },
    { name: 'Pending', value: stats.pending },
  ] : [];

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-16 h-16 border-4 border-royal-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-royal-50 via-white to-gold-50">
      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-full royal-header transition-all duration-300 z-50 ${
          sidebarOpen ? 'w-64' : 'w-20'
        }`}
      >
        <div className="p-6">
          <div className="flex items-center justify-between mb-8">
            {sidebarOpen && (
              <div>
                <p className="text-xl font-bold font-serif">Faculty Portal</p>
                <p className="text-xs text-royal-100">Copy Checking System</p>
              </div>
            )}
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 hover:bg-white/10 rounded-lg transition-colors"
            >
              {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

          <nav className="space-y-2">
            {[
              { icon: LayoutDashboard, label: 'Dashboard', path: '/faculty/dashboard' },
              { icon: Calendar, label: 'My Exams', path: '/faculty/exams' },
              { icon: FileText, label: 'Answer Sheets', path: '/faculty/answer-sheets' },
              { icon: Settings, label: 'Profile', path: '/faculty/profile' },
            ].map((item) => (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className={`w-full flex items-center gap-3 p-3 rounded-lg hover:bg-white/10 transition-colors ${
                  !sidebarOpen && 'justify-center'
                }`}
              >
                <item.icon className="w-5 h-5" />
                {sidebarOpen && <span>{item.label}</span>}
              </button>
            ))}
            <button
              onClick={handleLogout}
              className={`w-full flex items-center gap-3 p-3 rounded-lg hover:bg-red-500/20 text-red-200 transition-colors ${
                !sidebarOpen && 'justify-center'
              }`}
            >
              <LogOut className="w-5 h-5" />
              {sidebarOpen && <span>Logout</span>}
            </button>
          </nav>
        </div>
      </aside>

      {/* Main Content */}
      <div className={`transition-all duration-300 ${sidebarOpen ? 'ml-64' : 'ml-20'}`}>
        {/* Header */}
        <header className="bg-white border-b border-gray-200 px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gradient font-serif">Faculty Dashboard</h1>
              <p className="text-gray-600 mt-1">Welcome back, {user?.name}</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-sm font-semibold text-gray-700">{user?.name}</p>
                <p className="text-xs text-gray-500">Faculty ID: {user?.userId}</p>
              </div>
              <div className="w-12 h-12 bg-gradient-to-br from-gold-500 to-gold-700 rounded-full flex items-center justify-center text-white font-bold text-lg">
                {user?.name?.charAt(0)}
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="p-8 space-y-8">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: FileText,
                label: 'Total Assigned',
                value: stats.totalAssigned,
                color: 'from-blue-500 to-blue-600',
                iconBg: 'bg-blue-100',
                iconColor: 'text-blue-600',
              },
              {
                icon: CheckCircle,
                label: 'Checked',
                value: stats.checked,
                color: 'from-green-500 to-green-600',
                iconBg: 'bg-green-100',
                iconColor: 'text-green-600',
              },
              {
                icon: Clock,
                label: 'In Progress',
                value: stats.inProgress,
                color: 'from-yellow-500 to-yellow-600',
                iconBg: 'bg-yellow-100',
                iconColor: 'text-yellow-600',
              },
              {
                icon: TrendingUp,
                label: 'Pending',
                value: stats.pending,
                color: 'from-red-500 to-red-600',
                iconBg: 'bg-red-100',
                iconColor: 'text-red-600',
              },
            ].map((stat, index) => (
              <div key={index} className="card-royal p-6 hover:shadow-2xl transition-shadow animate-fadeIn" style={{ animationDelay: `${index * 100}ms` }}>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600 mb-1">{stat.label}</p>
                    <p className="text-3xl font-bold text-gradient font-serif">{stat.value || 0}</p>
                  </div>
                  <div className={`w-16 h-16 ${stat.iconBg} rounded-2xl flex items-center justify-center`}>
                    <stat.icon className={`w-8 h-8 ${stat.iconColor}`} />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Progress Overview */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="card-royal p-6">
              <h2 className="text-xl font-bold mb-4 font-serif text-gradient">Your Progress</h2>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm font-semibold text-gray-700">Completion Rate</span>
                    <span className="text-sm font-bold text-royal-600">{stats.progress}%</span>
                  </div>
                  <div className="w-full h-4 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-green-500 to-green-700 transition-all duration-1000 rounded-full"
                      style={{ width: `${stats.progress}%` }}
                    ></div>
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-3 gap-3">
                  <div className="text-center p-3 bg-green-50 rounded-lg">
                    <p className="text-2xl font-bold text-green-600">{stats.checked}</p>
                    <p className="text-xs text-gray-600">Done</p>
                  </div>
                  <div className="text-center p-3 bg-yellow-50 rounded-lg">
                    <p className="text-2xl font-bold text-yellow-600">{stats.inProgress}</p>
                    <p className="text-xs text-gray-600">Working</p>
                  </div>
                  <div className="text-center p-3 bg-red-50 rounded-lg">
                    <p className="text-2xl font-bold text-red-600">{stats.pending}</p>
                    <p className="text-xs text-gray-600">Todo</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="card-royal p-6">
              <h2 className="text-xl font-bold mb-4 font-serif text-gradient">Work Distribution</h2>
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Active Exams */}
          <div className="card-royal p-6">
            <h2 className="text-xl font-bold mb-4 font-serif text-gradient">Active Exams</h2>
            {exams.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {exams.map((exam) => (
                  <div
                    key={exam._id}
                    onClick={() => navigate(`/faculty/exam/${exam._id}`)}
                    className="border-2 border-royal-200 rounded-xl p-4 hover:border-royal-500 hover:shadow-lg transition-all cursor-pointer group"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="w-12 h-12 bg-royal-100 rounded-lg flex items-center justify-center group-hover:bg-royal-200 transition-colors">
                        <Calendar className="w-6 h-6 text-royal-600" />
                      </div>
                      <span className="badge-status bg-green-100 text-green-700">Active</span>
                    </div>
                    <h3 className="font-bold text-lg mb-1">{exam.name}</h3>
                    <p className="text-sm text-gray-600">Code: {exam.code}</p>
                    <div className="mt-3 pt-3 border-t border-gray-200">
                      <p className="text-xs text-gray-500">
                        {exam.subjects?.length || 0} subjects assigned
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12 text-gray-500">
                <BookOpen className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                <p>No active exams assigned yet</p>
              </div>
            )}
          </div>

          {/* Subject-wise Progress */}
          {stats.subjectStats && stats.subjectStats.length > 0 && (
            <div className="card-royal p-6">
              <h2 className="text-xl font-bold mb-4 font-serif text-gradient">Subject-wise Progress</h2>
              <div className="space-y-3">
                {stats.subjectStats.map((subjectStat: any) => (
                  <div key={subjectStat._id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex justify-between items-center mb-2">
                      <h3 className="font-semibold">{subjectStat.subject.name}</h3>
                      <span className="text-sm text-gray-600">
                        {subjectStat.checked} / {subjectStat.total}
                      </span>
                    </div>
                    <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-royal-500 to-royal-700 transition-all duration-500"
                        style={{ width: `${(subjectStat.checked / subjectStat.total) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default FacultyDashboard;