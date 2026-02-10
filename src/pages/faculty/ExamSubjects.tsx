import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { facultyAPI } from '../../services/api';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle,
  Clock,
  AlertCircle,
  FileText,
  Calendar,
} from 'lucide-react';

const FacultyExamSubjects: React.FC = () => {
  const { examId } = useParams();
  const navigate = useNavigate();
  const [subjects, setSubjects] = useState<any[]>([]);
  const [selectedSubject, setSelectedSubject] = useState<any>(null);
  const [answerSheets, setAnswerSheets] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (examId) {
      fetchSubjects();
    }
  }, [examId]);

  useEffect(() => {
    if (selectedSubject) {
      fetchAnswerSheets(selectedSubject._id);
    }
  }, [selectedSubject]);

  const fetchSubjects = async () => {
    try {
      const response = await facultyAPI.getSubjectsByExam(examId!);
      setSubjects(response.data);
      if (response.data.length > 0) {
        setSelectedSubject(response.data[0]);
      }
    } catch (error) {
      console.error('Error fetching subjects:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchAnswerSheets = async (subjectId: string) => {
    try {
      const response = await facultyAPI.getAnswerSheets(subjectId);
      setAnswerSheets(response.data);
    } catch (error) {
      console.error('Error fetching answer sheets:', error);
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-700 border-green-200';
      case 'in-progress':
        return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case 'pending':
        return 'bg-red-100 text-red-700 border-red-200';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-4 h-4" />;
      case 'in-progress':
        return <Clock className="w-4 h-4" />;
      case 'pending':
        return <AlertCircle className="w-4 h-4" />;
      default:
        return <FileText className="w-4 h-4" />;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-16 h-16 border-4 border-royal-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-royal-50 via-white to-gold-50">
      {/* Header */}
      <header className="royal-header p-6 sticky top-0 z-40 shadow-lg">
        <div className="max-w-7xl mx-auto flex items-center gap-4">
          <button
            onClick={() => navigate('/faculty/dashboard')}
            className="p-2 hover:bg-white/10 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-2xl font-bold font-serif">Exam Subjects</h1>
            <p className="text-sm text-royal-100">Select a subject to view answer sheets</p>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto p-6">
        {/* Subject Tabs */}
        <div className="card-royal p-6 mb-6">
          <h2 className="text-lg font-bold mb-4 font-serif text-gradient">Your Subjects</h2>
          <div className="flex gap-3 flex-wrap">
            {subjects.map((subject) => (
              <button
                key={subject._id}
                onClick={() => setSelectedSubject(subject)}
                className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                  selectedSubject?._id === subject._id
                    ? 'bg-gradient-to-r from-royal-600 to-royal-700 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <div className="flex items-center gap-2">
                  <BookOpen className="w-4 h-4" />
                  <span>{subject.name}</span>
                </div>
                <div className="text-xs mt-1 opacity-80">
                  {subject.checked} / {subject.totalAssigned} checked
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Subject Details */}
        {selectedSubject && (
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-6">
            <div className="card-royal p-6">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <FileText className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Total Assigned</p>
                  <p className="text-2xl font-bold text-gradient">{selectedSubject.totalAssigned}</p>
                </div>
              </div>
            </div>
            <div className="card-royal p-6">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Checked</p>
                  <p className="text-2xl font-bold text-green-600">{selectedSubject.checked}</p>
                </div>
              </div>
            </div>
            <div className="card-royal p-6">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                  <AlertCircle className="w-5 h-5 text-red-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Pending</p>
                  <p className="text-2xl font-bold text-red-600">{selectedSubject.pending}</p>
                </div>
              </div>
            </div>
            <div className="card-royal p-6">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Deadline</p>
                  <p className="text-sm font-bold text-purple-600">
                    {new Date(selectedSubject.deadline).toLocaleDateString()}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Answer Sheets List */}
        <div className="card-royal p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold font-serif text-gradient">
              Answer Sheets - {selectedSubject?.name}
            </h2>
            <div className="flex gap-2">
              <button className="px-4 py-2 bg-gray-100 rounded-lg text-sm font-semibold hover:bg-gray-200">
                All ({answerSheets.length})
              </button>
              <button className="px-4 py-2 bg-red-100 text-red-700 rounded-lg text-sm font-semibold hover:bg-red-200">
                Pending ({answerSheets.filter(s => s.status === 'pending').length})
              </button>
            </div>
          </div>

          {answerSheets.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {answerSheets.map((sheet) => (
                <div
                  key={sheet._id}
                  onClick={() => navigate(`/faculty/check/${sheet._id}`)}
                  className="border-2 border-gray-200 rounded-xl p-5 hover:border-royal-500 hover:shadow-lg transition-all cursor-pointer group"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-bold text-lg group-hover:text-royal-600 transition-colors">
                        {sheet.studentName}
                      </h3>
                      <p className="text-sm text-gray-600">Roll: {sheet.rollNumber}</p>
                    </div>
                    <span className={`badge-status border ${getStatusBadge(sheet.status)} flex items-center gap-1`}>
                      {getStatusIcon(sheet.status)}
                      {sheet.status}
                    </span>
                  </div>

                  {sheet.status === 'completed' && (
                    <div className="mt-4 pt-4 border-t border-gray-200">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Marks Obtained</span>
                        <span className="font-bold text-green-600">
                          {sheet.totalMarks} / {sheet.maxTotalMarks}
                        </span>
                      </div>
                      <div className="w-full h-2 bg-gray-200 rounded-full mt-2 overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-green-500 to-green-700"
                          style={{ width: `${(sheet.totalMarks / sheet.maxTotalMarks) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  )}

                  {sheet.status === 'in-progress' && (
                    <div className="mt-4 pt-4 border-t border-gray-200">
                      <p className="text-xs text-yellow-600 flex items-center gap-2">
                        <Clock className="w-3 h-3" />
                        In Progress - Continue Checking
                      </p>
                    </div>
                  )}

                  {sheet.status === 'pending' && (
                    <div className="mt-4 pt-4 border-t border-gray-200">
                      <p className="text-xs text-red-600 flex items-center gap-2">
                        <AlertCircle className="w-3 h-3" />
                        Not Started - Click to Begin
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500 text-lg">No answer sheets assigned yet</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default FacultyExamSubjects;