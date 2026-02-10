import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { adminAPI } from '../../services/api';
import {
  LayoutDashboard,
  Users,
  FileText,
  BookOpen,
  CheckCircle,
  Clock,
  TrendingUp,
  LogOut,
  Menu,
  X,
  Settings,
  Crown,
  Calendar,
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const AdminDashboard: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await adminAPI.getDashboardStats();
      setStats(response.data);
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const COLORS = ['#8b5cf6', '#a78bfa', '#c4b5fd', '#ddd6fe'];

  const pieData = stats ? [
    { name: 'Checked', value: stats.checkedSheets },
    { name: 'In Progress', value: stats.inProgressSheets },
    { name: 'Pending', value: stats.pendingSheets },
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
              <div className="flex items-center gap-3">
                <Crown className="w-8 h-8 text-gold-300" />
                <span className="text-xl font-bold font-serif">Admin Panel</span>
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
              { icon: LayoutDashboard, label: 'Dashboard', path: '/admin/dashboard' },
              { icon: Users, label: 'Manage Faculty', path: '/admin/faculty' },
              { icon: Calendar, label: 'Exams', path: '/admin/exams' },
              { icon: BookOpen, label: 'Subjects', path: '/admin/subjects' },
              { icon: FileText, label: 'Answer Sheets', path: '/admin/answer-sheets' },
              { icon: Settings, label: 'Profile', path: '/admin/profile' },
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
              <h1 className="text-3xl font-bold text-gradient font-serif">Admin Dashboard</h1>
              <p className="text-gray-600 mt-1">Welcome back, {user?.name}</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-sm font-semibold text-gray-700">{user?.name}</p>
                <p className="text-xs text-gray-500">{user?.email}</p>
              </div>
              <div className="w-12 h-12 bg-gradient-to-br from-royal-600 to-royal-800 rounded-full flex items-center justify-center text-white font-bold text-lg">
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
                icon: Users,
                label: 'Total Faculty',
                value: stats.totalFaculty,
                color: 'from-blue-500 to-blue-600',
                iconBg: 'bg-blue-100',
                iconColor: 'text-blue-600',
              },
              {
                icon: Calendar,
                label: 'Active Exams',
                value: stats.activeExams,
                color: 'from-purple-500 to-purple-600',
                iconBg: 'bg-purple-100',
                iconColor: 'text-purple-600',
              },
              {
                icon: FileText,
                label: 'Total Papers',
                value: stats.totalAnswerSheets,
                color: 'from-green-500 to-green-600',
                iconBg: 'bg-green-100',
                iconColor: 'text-green-600',
              },
              {
                icon: CheckCircle,
                label: 'Checked Papers',
                value: stats.checkedSheets,
                color: 'from-gold-500 to-gold-600',
                iconBg: 'bg-gold-100',
                iconColor: 'text-gold-600',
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
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 card-royal p-6">
              <h2 className="text-xl font-bold mb-4 font-serif text-gradient">Checking Progress</h2>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm font-semibold text-gray-700">Overall Progress</span>
                    <span className="text-sm font-bold text-royal-600">{stats.checkingProgress}%</span>
                  </div>
                  <div className="w-full h-4 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-royal-600 to-royal-800 transition-all duration-1000 rounded-full"
                      style={{ width: `${stats.checkingProgress}%` }}
                    ></div>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4 mt-6">
                  <div className="text-center p-4 bg-green-50 rounded-lg">
                    <CheckCircle className="w-6 h-6 text-green-600 mx-auto mb-2" />
                    <p className="text-2xl font-bold text-green-600">{stats.checkedSheets}</p>
                    <p className="text-xs text-gray-600">Completed</p>
                  </div>
                  <div className="text-center p-4 bg-yellow-50 rounded-lg">
                    <Clock className="w-6 h-6 text-yellow-600 mx-auto mb-2" />
                    <p className="text-2xl font-bold text-yellow-600">{stats.inProgressSheets}</p>
                    <p className="text-xs text-gray-600">In Progress</p>
                  </div>
                  <div className="text-center p-4 bg-red-50 rounded-lg">
                    <TrendingUp className="w-6 h-6 text-red-600 mx-auto mb-2" />
                    <p className="text-2xl font-bold text-red-600">{stats.pendingSheets}</p>
                    <p className="text-xs text-gray-600">Pending</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="card-royal p-6">
              <h2 className="text-xl font-bold mb-4 font-serif text-gradient">Distribution</h2>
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

          {/* Subject-wise Statistics */}
          {stats.subjectStats && stats.subjectStats.length > 0 && (
            <div className="card-royal p-6">
              <h2 className="text-xl font-bold mb-4 font-serif text-gradient">Subject-wise Progress</h2>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={stats.subjectStats}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="subject.name" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="checked" fill="#8b5cf6" name="Checked" />
                  <Bar dataKey="pending" fill="#fda085" name="Pending" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}

          {/* Quick Actions */}
          <div className="card-royal p-6">
            <h2 className="text-xl font-bold mb-4 font-serif text-gradient">Quick Actions</h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <button
                onClick={() => navigate('/admin/faculty')}
                className="btn-royal text-center"
              >
                <Users className="w-5 h-5 mx-auto mb-2" />
                Add Faculty
              </button>
              <button
                onClick={() => navigate('/admin/exams')}
                className="btn-gold text-center"
              >
                <Calendar className="w-5 h-5 mx-auto mb-2" />
                Create Exam
              </button>
              <button
                onClick={() => navigate('/admin/subjects')}
                className="btn-royal text-center"
              >
                <BookOpen className="w-5 h-5 mx-auto mb-2" />
                Add Subject
              </button>
              <button
                onClick={() => navigate('/admin/answer-sheets')}
                className="btn-gold text-center"
              >
                <FileText className="w-5 h-5 mx-auto mb-2" />
                Upload Papers
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;