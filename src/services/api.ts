import axios from 'axios';

const API_URL =
  import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
  
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Handle response errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth APIs
export const authAPI = {
  login: (credentials: { userId: string; password: string }) =>
    api.post('/auth/login', credentials),
  changePassword: (data: { currentPassword: string; newPassword: string }) =>
    api.post('/auth/change-password', data),
  getCurrentUser: () => api.get('/auth/me'),
};

// Admin APIs
export const adminAPI = {
  // Faculty
  addFaculty: (data: any) => api.post('/admin/faculty', data),
  getFaculties: () => api.get('/admin/faculty'),
  updateFaculty: (id: string, data: any) => api.put(`/admin/faculty/${id}`, data),
  deleteFaculty: (id: string) => api.delete(`/admin/faculty/${id}`),

  // Exams
  createExam: (data: any) => api.post('/admin/exam', data),
  getExams: () => api.get('/admin/exam'),
  updateExam: (id: string, data: any) => api.put(`/admin/exam/${id}`, data),

  // Subjects
  createSubject: (data: any) => api.post('/admin/subject', data),
  getSubjectsByExam: (examId: string) => api.get(`/admin/subject/exam/${examId}`),
  updateSubject: (id: string, data: any) => api.put(`/admin/subject/${id}`, data),
  uploadQuestions: (id: string, formData: FormData) =>
    api.post(`/admin/subject/${id}/questions`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),

  // Answer Sheets
  uploadAnswerSheets: (formData: FormData) =>
    api.post('/admin/answer-sheets', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  getAnswerSheets: (params?: any) => api.get('/admin/answer-sheets', { params }),

  // Dashboard
  getDashboardStats: () => api.get('/admin/dashboard/stats'),
};

// Faculty APIs
export const facultyAPI = {
  getDashboardStats: () => api.get('/faculty/dashboard/stats'),
  getExams: () => api.get('/faculty/exams'),
  getSubjectsByExam: (examId: string) => api.get(`/faculty/exam/${examId}/subjects`),
  getAnswerSheets: (subjectId: string) =>
    api.get(`/faculty/subject/${subjectId}/answer-sheets`),
  getAnswerSheet: (id: string) => api.get(`/faculty/answer-sheet/${id}`),
  updateStatus: (id: string, status: string) =>
    api.put(`/faculty/answer-sheet/${id}/status`, { status }),
  saveProgress: (id: string, marks: any[]) =>
    api.put(`/faculty/answer-sheet/${id}/progress`, { marks }),
  submitMarks: (id: string, formData: FormData) =>
    api.post(`/faculty/answer-sheet/${id}/submit`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
};

export default api;