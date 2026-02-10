import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { adminAPI } from '../../services/api';
import {
  Upload,
  FileText,
  ArrowLeft,
  CheckCircle,
  X,
  AlertCircle,
  Loader,
} from 'lucide-react';

const AnswerSheetUpload: React.FC = () => {
  const navigate = useNavigate();
  const [exams, setExams] = useState<any[]>([]);
  const [subjects, setSubjects] = useState<any[]>([]);
  const [selectedExam, setSelectedExam] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('');
  const [files, setFiles] = useState<File[]>([]);
  const [students, setStudents] = useState<{ rollNumber: string; name: string }[]>([]);
  const [uploading, setUploading] = useState(false);
  const [uploadSuccess, setUploadSuccess] = useState(false);

  useEffect(() => {
    fetchExams();
  }, []);

  useEffect(() => {
    if (selectedExam) {
      fetchSubjects(selectedExam);
    }
  }, [selectedExam]);

  const fetchExams = async () => {
    try {
      const response = await adminAPI.getExams();
      setExams(response.data.filter((exam: any) => exam.status === 'active'));
    } catch (error) {
      console.error('Error fetching exams:', error);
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

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const selectedFiles = Array.from(e.target.files);
      setFiles(selectedFiles);
      setStudents(
        selectedFiles.map(() => ({
          rollNumber: '',
          name: '',
        }))
      );
    }
  };

  const updateStudent = (index: number, field: 'rollNumber' | 'name', value: string) => {
    const updated = [...students];
    updated[index][field] = value;
    setStudents(updated);
  };

  const handleUpload = async () => {
    if (!selectedExam || !selectedSubject || files.length === 0) {
      alert('Please select exam, subject and upload files');
      return;
    }

    const isValid = students.every((s) => s.rollNumber && s.name);
    if (!isValid) {
      alert('Please fill in all student details');
      return;
    }

    setUploading(true);
    try {
      const formData = new FormData();
      formData.append('subjectId', selectedSubject);
      formData.append('examId', selectedExam);
      formData.append('students', JSON.stringify(students));

      files.forEach((file) => {
        formData.append('answerSheets', file);
      });

      await adminAPI.uploadAnswerSheets(formData);
      setUploadSuccess(true);
      setTimeout(() => {
        navigate('/admin/dashboard');
      }, 2000);
    } catch (error) {
      console.error('Error uploading answer sheets:', error);
      alert('Failed to upload answer sheets');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-royal-50 via-white to-gold-50 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <button
            onClick={() => navigate('/admin/dashboard')}
            className="flex items-center gap-2 text-gray-600 hover:text-royal-600 mb-4 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Dashboard
          </button>
          <h1 className="text-4xl font-bold text-gradient font-serif mb-2">Upload Answer Sheets</h1>
          <p className="text-gray-600">Upload scanned answer sheets for evaluation</p>
        </div>

        {uploadSuccess ? (
          <div className="card-royal p-12 text-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-12 h-12 text-green-600" />
            </div>
            <h2 className="text-2xl font-bold text-gradient mb-2">Upload Successful!</h2>
            <p className="text-gray-600 mb-6">
              {files.length} answer sheets uploaded and distributed to faculty
            </p>
            <p className="text-sm text-gray-500">Redirecting to dashboard...</p>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Step 1: Select Exam and Subject */}
            <div className="card-royal p-6">
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                <span className="w-8 h-8 bg-royal-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                  1
                </span>
                Select Exam and Subject
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Exam</label>
                  <select
                    value={selectedExam}
                    onChange={(e) => {
                      setSelectedExam(e.target.value);
                      setSelectedSubject('');
                    }}
                    className="input-royal"
                  >
                    <option value="">Select Exam</option>
                    {exams.map((exam) => (
                      <option key={exam._id} value={exam._id}>
                        {exam.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Subject</label>
                  <select
                    value={selectedSubject}
                    onChange={(e) => setSelectedSubject(e.target.value)}
                    className="input-royal"
                    disabled={!selectedExam}
                  >
                    <option value="">Select Subject</option>
                    {subjects.map((subject) => (
                      <option key={subject._id} value={subject._id}>
                        {subject.name} ({subject.code})
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Step 2: Upload Files */}
            <div className="card-royal p-6">
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                <span className="w-8 h-8 bg-royal-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                  2
                </span>
                Upload Answer Sheet PDFs
              </h3>
              <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-royal-500 transition-colors">
                <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <label className="cursor-pointer">
                  <span className="btn-royal">Choose Files</span>
                  <input
                    type="file"
                    multiple
                    accept=".pdf"
                    onChange={handleFileChange}
                    className="hidden"
                    disabled={!selectedSubject}
                  />
                </label>
                <p className="text-sm text-gray-500 mt-4">
                  {files.length > 0 ? `${files.length} files selected` : 'Select PDF files to upload'}
                </p>
              </div>
            </div>

            {/* Step 3: Enter Student Details */}
            {files.length > 0 && (
              <div className="card-royal p-6">
                <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                  <span className="w-8 h-8 bg-royal-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                    3
                  </span>
                  Enter Student Details
                </h3>
                <div className="space-y-4 max-h-96 overflow-y-auto">
                  {files.map((file, index) => (
                    <div key={index} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-center gap-3 mb-3">
                        <FileText className="w-5 h-5 text-royal-600" />
                        <span className="font-semibold text-gray-700">{file.name}</span>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <input
                          type="text"
                          placeholder="Roll Number"
                          value={students[index]?.rollNumber || ''}
                          onChange={(e) => updateStudent(index, 'rollNumber', e.target.value)}
                          className="input-royal text-sm"
                        />
                        <input
                          type="text"
                          placeholder="Student Name"
                          value={students[index]?.name || ''}
                          onChange={(e) => updateStudent(index, 'name', e.target.value)}
                          className="input-royal text-sm"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Upload Button */}
            {files.length > 0 && (
              <div className="card-royal p-6">
                <div className="bg-blue-50 border-l-4 border-blue-400 p-4 mb-6">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <div className="text-sm text-blue-800">
                      <p className="font-semibold mb-1">Distribution Information:</p>
                      <p>
                        Answer sheets will be automatically distributed equally among assigned faculty members for this
                        subject.
                      </p>
                    </div>
                  </div>
                </div>
                <button
                  onClick={handleUpload}
                  disabled={uploading}
                  className="w-full btn-royal disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {uploading ? (
                    <>
                      <Loader className="w-5 h-5 animate-spin" />
                      Uploading...
                    </>
                  ) : (
                    <>
                      <Upload className="w-5 h-5" />
                      Upload & Distribute
                    </>
                  )}
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default AnswerSheetUpload;