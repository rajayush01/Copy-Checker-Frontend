import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { adminAPI } from '../../services/api';
import {
  Users,
  Plus,
  Edit2,
  Trash2,
  Mail,
  BookOpen,
  Key,
  Search,
  X,
  Check,
  AlertCircle,
  ArrowLeft,
} from 'lucide-react';

interface Faculty {
  _id: string;
  userId: string;
  name: string;
  email: string;
  subjects: any[];
  isPasswordChanged: boolean;
  createdAt: string;
}

const FacultyManagement: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [faculties, setFaculties] = useState<Faculty[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [newFaculty, setNewFaculty] = useState({
    name: '',
    email: '',
  });
  const [generatedCredentials, setGeneratedCredentials] = useState<any>(null);

  useEffect(() => {
    fetchFaculties();
  }, []);

  const fetchFaculties = async () => {
    try {
      const response = await adminAPI.getFaculties();
      setFaculties(response.data);
    } catch (error) {
      console.error('Error fetching faculties:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddFaculty = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await adminAPI.addFaculty(newFaculty);
      setGeneratedCredentials(response.data.faculty);
      setNewFaculty({ name: '', email: '' });
      fetchFaculties();
    } catch (error) {
      console.error('Error adding faculty:', error);
      alert('Failed to add faculty');
    }
  };

  const handleDeleteFaculty = async (id: string, name: string) => {
    if (window.confirm(`Are you sure you want to delete ${name}?`)) {
      try {
        await adminAPI.deleteFaculty(id);
        fetchFaculties();
      } catch (error) {
        console.error('Error deleting faculty:', error);
        alert('Failed to delete faculty');
      }
    }
  };

  const closeCredentialsModal = () => {
    setGeneratedCredentials(null);
    setShowAddModal(false);
  };

  const filteredFaculties = faculties.filter(
    (faculty) =>
      faculty.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      faculty.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      faculty.userId.toLowerCase().includes(searchTerm.toLowerCase())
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
              <h1 className="text-4xl font-bold text-gradient font-serif mb-2">Faculty Management</h1>
              <p className="text-gray-600">Manage faculty members and their credentials</p>
            </div>
            <button onClick={() => setShowAddModal(true)} className="btn-royal flex items-center gap-2">
              <Plus className="w-5 h-5" />
              Add New Faculty
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="card-royal p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Total Faculty</p>
                <p className="text-3xl font-bold text-gradient">{faculties.length}</p>
              </div>
              <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center">
                <Users className="w-7 h-7 text-blue-600" />
              </div>
            </div>
          </div>
          <div className="card-royal p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Active Faculty</p>
                <p className="text-3xl font-bold text-green-600">
                  {faculties.filter((f) => f.isPasswordChanged).length}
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
                <p className="text-sm text-gray-600 mb-1">Pending Setup</p>
                <p className="text-3xl font-bold text-yellow-600">
                  {faculties.filter((f) => !f.isPasswordChanged).length}
                </p>
              </div>
              <div className="w-14 h-14 bg-yellow-100 rounded-2xl flex items-center justify-center">
                <AlertCircle className="w-7 h-7 text-yellow-600" />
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
              placeholder="Search by name, email, or faculty ID..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-lg focus:border-royal-500 focus:ring-2 focus:ring-royal-200 outline-none transition-all"
            />
          </div>
        </div>

        {/* Faculty List */}
        <div className="card-royal overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gradient-to-r from-royal-50 to-gold-50">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Faculty ID</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Name</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Email</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Subjects</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Status</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredFaculties.map((faculty) => (
                  <tr key={faculty._id} className="hover:bg-royal-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <Key className="w-4 h-4 text-royal-600" />
                        <span className="font-mono text-sm font-semibold text-royal-600">
                          {faculty.userId}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-royal-600 to-royal-800 rounded-full flex items-center justify-center text-white font-bold">
                          {faculty.name.charAt(0)}
                        </div>
                        <span className="font-semibold text-gray-800">{faculty.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2 text-gray-600">
                        <Mail className="w-4 h-4" />
                        {faculty.email}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <BookOpen className="w-4 h-4 text-gray-400" />
                        <span className="text-sm text-gray-600">{faculty.subjects.length} assigned</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      {faculty.isPasswordChanged ? (
                        <span className="badge-status bg-green-100 text-green-700 flex items-center gap-1 w-fit">
                          <Check className="w-3 h-3" />
                          Active
                        </span>
                      ) : (
                        <span className="badge-status bg-yellow-100 text-yellow-700 flex items-center gap-1 w-fit">
                          <AlertCircle className="w-3 h-3" />
                          Setup Pending
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <button className="p-2 hover:bg-blue-100 rounded-lg transition-colors group">
                          <Edit2 className="w-4 h-4 text-gray-600 group-hover:text-blue-600" />
                        </button>
                        <button
                          onClick={() => handleDeleteFaculty(faculty._id, faculty.name)}
                          className="p-2 hover:bg-red-100 rounded-lg transition-colors group"
                        >
                          <Trash2 className="w-4 h-4 text-gray-600 group-hover:text-red-600" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Add Faculty Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="card-royal p-8 max-w-md w-full animate-fadeIn">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold font-serif text-gradient">Add New Faculty</h2>
              <button
                onClick={() => setShowAddModal(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddFaculty} className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name</label>
                <input
                  type="text"
                  value={newFaculty.name}
                  onChange={(e) => setNewFaculty({ ...newFaculty, name: e.target.value })}
                  className="input-royal"
                  placeholder="Enter full name"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
                <input
                  type="email"
                  value={newFaculty.email}
                  onChange={(e) => setNewFaculty({ ...newFaculty, email: e.target.value })}
                  className="input-royal"
                  placeholder="Enter email address"
                  required
                />
              </div>

              <div className="flex gap-3">
                <button type="button" onClick={() => setShowAddModal(false)} className="btn-outline flex-1">
                  Cancel
                </button>
                <button type="submit" className="btn-royal flex-1">
                  Add Faculty
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Credentials Display Modal */}
      {generatedCredentials && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="card-royal p-8 max-w-lg w-full animate-fadeIn">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Check className="w-8 h-8 text-green-600" />
              </div>
              <h2 className="text-2xl font-bold font-serif text-gradient mb-2">Faculty Added Successfully!</h2>
              <p className="text-gray-600">Please share these credentials with the faculty member</p>
            </div>

            <div className="bg-gradient-to-br from-royal-50 to-gold-50 rounded-xl p-6 mb-6 space-y-4">
              <div>
                <p className="text-sm text-gray-600 mb-1">Faculty ID</p>
                <div className="flex items-center justify-between bg-white rounded-lg p-3 border-2 border-royal-200">
                  <span className="font-mono font-bold text-royal-600">{generatedCredentials.userId}</span>
                  <button
                    onClick={() => navigator.clipboard.writeText(generatedCredentials.userId)}
                    className="text-xs text-royal-600 hover:text-royal-800"
                  >
                    Copy
                  </button>
                </div>
              </div>

              <div>
                <p className="text-sm text-gray-600 mb-1">Default Password</p>
                <div className="flex items-center justify-between bg-white rounded-lg p-3 border-2 border-royal-200">
                  <span className="font-mono font-bold">{generatedCredentials.defaultPassword}</span>
                  <button
                    onClick={() => navigator.clipboard.writeText(generatedCredentials.defaultPassword)}
                    className="text-xs text-royal-600 hover:text-royal-800"
                  >
                    Copy
                  </button>
                </div>
              </div>

              <div>
                <p className="text-sm text-gray-600 mb-1">Name</p>
                <p className="font-semibold">{generatedCredentials.name}</p>
              </div>

              <div>
                <p className="text-sm text-gray-600 mb-1">Email</p>
                <p className="font-semibold">{generatedCredentials.email}</p>
              </div>
            </div>

            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-6">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                <div className="text-sm text-yellow-800">
                  <p className="font-semibold mb-1">Important:</p>
                  <p>
                    Make sure to copy and share these credentials. The faculty member will be required to change
                    their password on first login.
                  </p>
                </div>
              </div>
            </div>

            <button onClick={closeCredentialsModal} className="w-full btn-royal">
              Done
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default FacultyManagement;