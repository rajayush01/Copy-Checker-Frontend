import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { adminAPI } from '../../services/api';
import {
  Calendar,
  Plus,
  Edit2,
  Trash2,
  Search,
  X,
  Check,
  Clock,
  ArrowLeft,
  BookOpen,
} from 'lucide-react';
import { format } from 'date-fns';

interface Exam {
  _id: string;
  name: string;
  code: string;
  status: 'active' | 'completed' | 'upcoming';
  startDate: string;
  endDate: string;
  subjects: any[];
  createdAt: string;
}

const ExamsManagement: React.FC = () => {
  const navigate = useNavigate();
  const [exams, setExams] = useState<Exam[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [newExam, setNewExam] = useState({
    name: '',
    code: '',
    startDate: '',
    endDate: '',
    status: 'upcoming' as 'active' | 'completed' | 'upcoming',
  });

  useEffect(() => {
    fetchExams();
  }, []);

  const fetchExams = async () => {
    try {
      const response = await adminAPI.getExams();
      setExams(response.data);
    } catch (error) {
      console.error('Error fetching exams:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddExam = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await adminAPI.createExam(newExam);
      setShowAddModal(false);
      setNewExam({
        name: '',
        code: '',
        startDate: '',
        endDate: '',
        status: 'upcoming',
      });
      fetchExams();
    } catch (error) {
      console.error('Error adding exam:', error);
      alert('Failed to add exam');
    }
  };

  const handleStatusChange = async (examId: string, newStatus: string) => {
    try {
      await adminAPI.updateExam(examId, { status: newStatus });
      fetchExams();
    } catch (error) {
      console.error('Error updating exam status:', error);
      alert('Failed to update exam status');
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-700 border-green-200';
      case 'completed':
        return 'bg-gray-100 text-gray-700 border-gray-200';
      case 'upcoming':
        return 'bg-blue-100 text-blue-700 border-blue-200';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active':
        return <Check className="w-4 h-4" />;
      case 'completed':
        return <Check className="w-4 h-4" />;
      case 'upcoming':
        return <Clock className="w-4 h-4" />;
      default:
        return <Clock className="w-4 h-4" />;
    }
  };

  const filteredExams = exams.filter(
    (exam) =>
      exam.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      exam.code.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-royal-50 via-white to-gold-50">
        <div className="w-16 h-16 border-4 border-royal-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-royal-50 via-white to-gold-50 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => navigate('/admin/dashboard')}
            className="flex items-center gap-2 text-gray-600 hover:text-royal-600 mb-4 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Dashboard
          </button>
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-gradient font-serif mb-2">Exams Management</h1>
              <p className="text-gray-600">Create and manage examination schedules</p>
            </div>
            <button onClick={() => setShowAddModal(true)} className="btn-royal flex items-center gap-2">
              <Plus className="w-5 h-5" />
              Create New Exam
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="card-royal p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Total Exams</p>
                <p className="text-3xl font-bold text-gradient">{exams.length}</p>
              </div>
              <div className="w-14 h-14 bg-purple-100 rounded-2xl flex items-center justify-center">
                <Calendar className="w-7 h-7 text-purple-600" />
              </div>
            </div>
          </div>
          <div className="card-royal p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Active</p>
                <p className="text-3xl font-bold text-green-600">
                  {exams.filter((e) => e.status === 'active').length}
                </p>
              </div>
              <div className="w-14 h-14 bg-green-100 rounded-2xl flex items-center justify-center">
                <Check className="w-7 h-7 text-green-600" />
              </div>
            </div>
          </div>
          <div className="card-royal p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Upcoming</p>
                <p className="text-3xl font-bold text-blue-600">
                  {exams.filter((e) => e.status === 'upcoming').length}
                </p>
              </div>
              <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center">
                <Clock className="w-7 h-7 text-blue-600" />
              </div>
            </div>
          </div>
          <div className="card-royal p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Completed</p>
                <p className="text-3xl font-bold text-gray-600">
                  {exams.filter((e) => e.status === 'completed').length}
                </p>
              </div>
              <div className="w-14 h-14 bg-gray-100 rounded-2xl flex items-center justify-center">
                <Check className="w-7 h-7 text-gray-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Search Bar */}
        <div className="card-royal p-4 mb-6">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search by exam name or code..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-lg focus:border-royal-500 focus:ring-2 focus:ring-royal-200 outline-none transition-all"
            />
          </div>
        </div>

        {/* Exams Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredExams.map((exam) => (
            <div key={exam._id} className="card-royal p-6 hover:shadow-2xl transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-800 mb-1">{exam.name}</h3>
                  <p className="text-sm text-gray-500 font-mono">{exam.code}</p>
                </div>
                <span className={`badge-status border ${getStatusBadge(exam.status)} flex items-center gap-1`}>
                  {getStatusIcon(exam.status)}
                  {exam.status}
                </span>
              </div>

              <div className="space-y-3 mb-4">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Calendar className="w-4 h-4 text-royal-600" />
                  <span>Start: {format(new Date(exam.startDate), 'MMM dd, yyyy')}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Calendar className="w-4 h-4 text-gold-600" />
                  <span>End: {format(new Date(exam.endDate), 'MMM dd, yyyy')}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <BookOpen className="w-4 h-4 text-purple-600" />
                  <span>{exam.subjects?.length || 0} subjects</span>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-200 flex items-center gap-2">
                <select
                  value={exam.status}
                  onChange={(e) => handleStatusChange(exam._id, e.target.value)}
                  className="flex-1 px-3 py-2 border-2 border-gray-200 rounded-lg text-sm focus:border-royal-500 focus:ring-2 focus:ring-royal-200 outline-none"
                >
                  <option value="upcoming">Upcoming</option>
                  <option value="active">Active</option>
                  <option value="completed">Completed</option>
                </select>
                <button className="p-2 hover:bg-blue-100 rounded-lg transition-colors group">
                  <Edit2 className="w-4 h-4 text-gray-600 group-hover:text-blue-600" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredExams.length === 0 && (
          <div className="text-center py-16">
            <Calendar className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 text-lg">No exams found</p>
          </div>
        )}
      </div>

      {/* Add Exam Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="card-royal p-8 max-w-lg w-full animate-fadeIn">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold font-serif text-gradient">Create New Exam</h2>
              <button
                onClick={() => setShowAddModal(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddExam} className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Exam Name</label>
                <input
                  type="text"
                  value={newExam.name}
                  onChange={(e) => setNewExam({ ...newExam, name: e.target.value })}
                  className="input-royal"
                  placeholder="e.g., Mid-Term Examination 2024"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Exam Code</label>
                <input
                  type="text"
                  value={newExam.code}
                  onChange={(e) => setNewExam({ ...newExam, code: e.target.value })}
                  className="input-royal"
                  placeholder="e.g., MTE2024"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Start Date</label>
                  <input
                    type="date"
                    value={newExam.startDate}
                    onChange={(e) => setNewExam({ ...newExam, startDate: e.target.value })}
                    className="input-royal"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">End Date</label>
                  <input
                    type="date"
                    value={newExam.endDate}
                    onChange={(e) => setNewExam({ ...newExam, endDate: e.target.value })}
                    className="input-royal"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Status</label>
                <select
                  value={newExam.status}
                  onChange={(e) =>
                    setNewExam({ ...newExam, status: e.target.value as 'active' | 'completed' | 'upcoming' })
                  }
                  className="input-royal"
                >
                  <option value="upcoming">Upcoming</option>
                  <option value="active">Active</option>
                  <option value="completed">Completed</option>
                </select>
              </div>

              <div className="flex gap-3">
                <button type="button" onClick={() => setShowAddModal(false)} className="btn-outline flex-1">
                  Cancel
                </button>
                <button type="submit" className="btn-royal flex-1">
                  Create Exam
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ExamsManagement;