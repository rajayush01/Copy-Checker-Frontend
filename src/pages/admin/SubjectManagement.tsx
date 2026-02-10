import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { adminAPI } from '../../services/api';
import {
  BookOpen,
  Plus,
  ArrowLeft,
  Calendar,
  Users,
  FileText,
  X,
  Upload,
} from 'lucide-react';

const SubjectsManagement: React.FC = () => {
  const navigate = useNavigate();
  const [exams, setExams] = useState<any[]>([]);
  const [subjects, setSubjects] = useState<any[]>([]);
  const [faculties, setFaculties] = useState<any[]>([]);
  const [selectedExam, setSelectedExam] = useState('');
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newSubject, setNewSubject] = useState({
    name: '',
    code: '',
    exam: '',
    totalMarks: 100,
    deadline: '',
    assignedFaculty: [] as string[],
    questions: [{ questionNumber: 1, questionText: '', maxMarks: 0 }],
  });

  useEffect(() => {
    fetchInitialData();
  }, []);

  useEffect(() => {
    if (selectedExam) {
      fetchSubjects(selectedExam);
    }
  }, [selectedExam]);

  const fetchInitialData = async () => {
    try {
      const [examsRes, facultiesRes] = await Promise.all([
        adminAPI.getExams(),
        adminAPI.getFaculties(),
      ]);
      setExams(examsRes.data);
      setFaculties(facultiesRes.data);
      if (examsRes.data.length > 0) {
        setSelectedExam(examsRes.data[0]._id);
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchSubjects = async (examId: string) => {
    try {
      const response = await adminAPI.getSubjectsByExam(examId);
      setSubjects(response.data);
    } catch (error) {
      console.error('Error fetching subjects:', error);
    }
  };

  const handleAddSubject = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await adminAPI.createSubject({ ...newSubject, exam: selectedExam });
      setShowAddModal(false);
      setNewSubject({
        name: '',
        code: '',
        exam: '',
        totalMarks: 100,
        deadline: '',
        assignedFaculty: [],
        questions: [{ questionNumber: 1, questionText: '', maxMarks: 0 }],
      });
      fetchSubjects(selectedExam);
    } catch (error) {
      console.error('Error adding subject:', error);
      alert('Failed to add subject');
    }
  };

  const addQuestion = () => {
    setNewSubject({
      ...newSubject,
      questions: [
        ...newSubject.questions,
        { questionNumber: newSubject.questions.length + 1, questionText: '', maxMarks: 0 },
      ],
    });
  };

  const updateQuestion = (index: number, field: string, value: any) => {
    const updatedQuestions = [...newSubject.questions];
    updatedQuestions[index] = { ...updatedQuestions[index], [field]: value };
    setNewSubject({ ...newSubject, questions: updatedQuestions });
  };

  const removeQuestion = (index: number) => {
    const updatedQuestions = newSubject.questions.filter((_, i) => i !== index);
    setNewSubject({ ...newSubject, questions: updatedQuestions });
  };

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
              <h1 className="text-4xl font-bold text-gradient font-serif mb-2">Subjects Management</h1>
              <p className="text-gray-600">Manage subjects and assign to faculty</p>
            </div>
            <button onClick={() => setShowAddModal(true)} className="btn-royal flex items-center gap-2">
              <Plus className="w-5 h-5" />
              Add New Subject
            </button>
          </div>
        </div>

        {/* Exam Selector */}
        <div className="card-royal p-6 mb-6">
          <label className="block text-sm font-semibold text-gray-700 mb-2">Select Exam</label>
          <select
            value={selectedExam}
            onChange={(e) => setSelectedExam(e.target.value)}
            className="input-royal"
          >
            {exams.map((exam) => (
              <option key={exam._id} value={exam._id}>
                {exam.name} ({exam.code})
              </option>
            ))}
          </select>
        </div>

        {/* Subjects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {subjects.map((subject) => (
            <div key={subject._id} className="card-royal p-6 hover:shadow-2xl transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-800 mb-1">{subject.name}</h3>
                  <p className="text-sm text-gray-500 font-mono">{subject.code}</p>
                </div>
                <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                  <BookOpen className="w-6 h-6 text-purple-600" />
                </div>
              </div>

              <div className="space-y-3 mb-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Total Marks:</span>
                  <span className="font-bold text-royal-600">{subject.totalMarks}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Questions:</span>
                  <span className="font-bold">{subject.questions?.length || 0}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Users className="w-4 h-4" />
                  <span>{subject.assignedFaculty?.length || 0} faculty assigned</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Calendar className="w-4 h-4" />
                  <span>Deadline: {new Date(subject.deadline).toLocaleDateString()}</span>
                </div>
              </div>

              <button className="w-full btn-outline text-sm py-2">
                View Details
              </button>
            </div>
          ))}
        </div>

        {subjects.length === 0 && (
          <div className="text-center py-16">
            <BookOpen className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 text-lg">No subjects found for this exam</p>
            <button onClick={() => setShowAddModal(true)} className="btn-royal mt-4">
              Add First Subject
            </button>
          </div>
        )}
      </div>

      {/* Add Subject Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 overflow-y-auto">
          <div className="card-royal p-8 max-w-2xl w-full my-8 animate-fadeIn">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold font-serif text-gradient">Add New Subject</h2>
              <button
                onClick={() => setShowAddModal(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddSubject} className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Subject Name</label>
                  <input
                    type="text"
                    value={newSubject.name}
                    onChange={(e) => setNewSubject({ ...newSubject, name: e.target.value })}
                    className="input-royal"
                    placeholder="e.g., Mathematics"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Subject Code</label>
                  <input
                    type="text"
                    value={newSubject.code}
                    onChange={(e) => setNewSubject({ ...newSubject, code: e.target.value })}
                    className="input-royal"
                    placeholder="e.g., MATH101"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Total Marks</label>
                  <input
                    type="number"
                    value={newSubject.totalMarks}
                    onChange={(e) => setNewSubject({ ...newSubject, totalMarks: parseInt(e.target.value) })}
                    className="input-royal"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Deadline</label>
                  <input
                    type="date"
                    value={newSubject.deadline}
                    onChange={(e) => setNewSubject({ ...newSubject, deadline: e.target.value })}
                    className="input-royal"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Assign Faculty</label>
                <select
                  multiple
                  value={newSubject.assignedFaculty}
                  onChange={(e) =>
                    setNewSubject({
                      ...newSubject,
                      assignedFaculty: Array.from(e.target.selectedOptions, (option) => option.value),
                    })
                  }
                  className="input-royal h-32"
                >
                  {faculties.map((faculty) => (
                    <option key={faculty._id} value={faculty._id}>
                      {faculty.name} ({faculty.userId})
                    </option>
                  ))}
                </select>
                <p className="text-xs text-gray-500 mt-1">Hold Ctrl/Cmd to select multiple faculty</p>
              </div>

              {/* Questions Section */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <label className="text-sm font-semibold text-gray-700">Questions</label>
                  <button type="button" onClick={addQuestion} className="text-sm text-royal-600 hover:text-royal-800">
                    + Add Question
                  </button>
                </div>
                <div className="space-y-3 max-h-64 overflow-y-auto">
                  {newSubject.questions.map((question, index) => (
                    <div key={index} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-start gap-3">
                        <div className="flex-1 space-y-2">
                          <input
                            type="text"
                            value={question.questionText}
                            onChange={(e) => updateQuestion(index, 'questionText', e.target.value)}
                            className="input-royal text-sm"
                            placeholder={`Question ${index + 1} text (optional)`}
                          />
                          <input
                            type="number"
                            value={question.maxMarks}
                            onChange={(e) => updateQuestion(index, 'maxMarks', parseInt(e.target.value))}
                            className="input-royal text-sm"
                            placeholder="Max marks"
                            required
                          />
                        </div>
                        {newSubject.questions.length > 1 && (
                          <button
                            type="button"
                            onClick={() => removeQuestion(index)}
                            className="p-2 hover:bg-red-100 rounded-lg transition-colors"
                          >
                            <X className="w-4 h-4 text-red-600" />
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex gap-3">
                <button type="button" onClick={() => setShowAddModal(false)} className="btn-outline flex-1">
                  Cancel
                </button>
                <button type="submit" className="btn-royal flex-1">
                  Add Subject
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default SubjectsManagement;