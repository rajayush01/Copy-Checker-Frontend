import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { authAPI } from '@/services/api';
import {
  User,
  Mail,
  Key,
  Shield,
  ArrowLeft,
  Check,
  AlertCircle,
  Lock,
} from 'lucide-react';

const Profile: React.FC = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      setError('New passwords do not match');
      return;
    }

    if (passwordData.newPassword.length < 6) {
      setError('Password must be at least 6 characters long');
      return;
    }

    setLoading(true);
    try {
      await authAPI.changePassword({
        currentPassword: passwordData.currentPassword,
        newPassword: passwordData.newPassword,
      });
      setSuccess('Password changed successfully!');
      setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
      setTimeout(() => {
        setShowPasswordModal(false);
        setSuccess('');
      }, 2000);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to change password');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    if (window.confirm('Are you sure you want to logout?')) {
      logout();
      navigate('/login');
    }
  };

  const dashboardPath = user?.role === 'admin' ? '/admin/dashboard' : '/faculty/dashboard';

  return (
    <div className="min-h-screen bg-gradient-to-br from-royal-50 via-white to-gold-50 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <button
            onClick={() => navigate(dashboardPath)}
            className="flex items-center gap-2 text-gray-600 hover:text-royal-600 mb-4 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Dashboard
          </button>
          <h1 className="text-4xl font-bold text-gradient font-serif mb-2">My Profile</h1>
          <p className="text-gray-600">Manage your account settings and preferences</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Profile Card */}
          <div className="lg:col-span-1">
            <div className="card-royal p-6 text-center">
              <div className="w-24 h-24 bg-gradient-to-br from-royal-600 to-royal-800 rounded-full flex items-center justify-center mx-auto mb-4 text-white text-4xl font-bold">
                {user?.name?.charAt(0)}
              </div>
              <h2 className="text-2xl font-bold text-gray-800 mb-1">{user?.name}</h2>
              <p className="text-gray-600 mb-4">{user?.email}</p>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-royal-600 to-royal-800 text-white rounded-lg">
                {user?.role === 'admin' ? <Shield className="w-4 h-4" /> : <User className="w-4 h-4" />}
                <span className="capitalize font-semibold">{user?.role}</span>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="card-royal p-6 mt-6">
              <h3 className="text-lg font-bold mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <button
                  onClick={() => setShowPasswordModal(true)}
                  className="w-full btn-outline text-left flex items-center gap-3 py-3"
                >
                  <Lock className="w-5 h-5" />
                  Change Password
                </button>
                <button
                  onClick={handleLogout}
                  className="w-full bg-red-50 text-red-600 border-2 border-red-200 hover:bg-red-100 px-6 py-3 rounded-lg font-semibold transition-all flex items-center gap-3"
                >
                  <ArrowLeft className="w-5 h-5" />
                  Logout
                </button>
              </div>
            </div>
          </div>

          {/* Account Information */}
          <div className="lg:col-span-2 space-y-6">
            <div className="card-royal p-6">
              <h3 className="text-xl font-bold mb-6 font-serif text-gradient">Account Information</h3>
              <div className="space-y-6">
                <div className="flex items-start gap-4 pb-6 border-b border-gray-200">
                  <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <User className="w-6 h-6 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-gray-600 mb-1">Full Name</p>
                    <p className="text-lg font-semibold text-gray-800">{user?.name}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 pb-6 border-b border-gray-200">
                  <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Key className="w-6 h-6 text-purple-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-gray-600 mb-1">User ID</p>
                    <p className="text-lg font-semibold text-gray-800 font-mono">{user?.userId}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 pb-6 border-b border-gray-200">
                  <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-green-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-gray-600 mb-1">Email Address</p>
                    <p className="text-lg font-semibold text-gray-800">{user?.email}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Shield className="w-6 h-6 text-amber-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-gray-600 mb-1">Account Type</p>
                    <p className="text-lg font-semibold text-gray-800 capitalize">{user?.role}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Security Status */}
            <div className="card-royal p-6">
              <h3 className="text-xl font-bold mb-6 font-serif text-gradient">Security Status</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg border border-green-200">
                  <div className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-green-600" />
                    <div>
                      <p className="font-semibold text-gray-800">Password Status</p>
                      <p className="text-sm text-gray-600">
                        {user?.isPasswordChanged ? 'Custom password set' : 'Using default password'}
                      </p>
                    </div>
                  </div>
                </div>

                {!user?.isPasswordChanged && (
                  <div className="flex items-start gap-3 p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                    <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-gray-800 mb-1">Security Recommendation</p>
                      <p className="text-sm text-gray-600 mb-3">
                        You are still using the default password. For better security, please change your password.
                      </p>
                      <button onClick={() => setShowPasswordModal(true)} className="btn-royal text-sm py-2">
                        Change Password Now
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Change Password Modal */}
      {showPasswordModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="card-royal p-8 max-w-md w-full animate-fadeIn">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold font-serif text-gradient">Change Password</h2>
              <button
                onClick={() => {
                  setShowPasswordModal(false);
                  setError('');
                  setSuccess('');
                }}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
            </div>

            {error && (
              <div className="bg-red-50 border-2 border-red-200 rounded-lg p-4 flex items-start gap-3 mb-6">
                <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                <p className="text-red-700 text-sm">{error}</p>
              </div>
            )}

            {success && (
              <div className="bg-green-50 border-2 border-green-200 rounded-lg p-4 flex items-start gap-3 mb-6">
                <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <p className="text-green-700 text-sm">{success}</p>
              </div>
            )}

            <form onSubmit={handlePasswordChange} className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Current Password</label>
                <input
                  type="password"
                  value={passwordData.currentPassword}
                  onChange={(e) => setPasswordData({ ...passwordData, currentPassword: e.target.value })}
                  className="input-royal"
                  placeholder="Enter current password"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">New Password</label>
                <input
                  type="password"
                  value={passwordData.newPassword}
                  onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })}
                  className="input-royal"
                  placeholder="Enter new password"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Confirm New Password</label>
                <input
                  type="password"
                  value={passwordData.confirmPassword}
                  onChange={(e) => setPasswordData({ ...passwordData, confirmPassword: e.target.value })}
                  className="input-royal"
                  placeholder="Confirm new password"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full btn-royal disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Changing Password...' : 'Change Password'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Profile;