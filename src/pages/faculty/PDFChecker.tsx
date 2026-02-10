import React, { useEffect, useState, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { facultyAPI } from '../../services/api';
import {
  Save,
  Send,
  ArrowLeft,
  ZoomIn,
  ZoomOut,
  RotateCw,
  Download,
  Pencil,
  Eraser,
  AlertCircle,
  CheckCircle,
} from 'lucide-react';
import { Document, Page, pdfjs } from 'react-pdf';

// Set up PDF.js worker
pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;

const PDFChecker: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [answerSheet, setAnswerSheet] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [numPages, setNumPages] = useState<number>(0);
  const [pageNumber, setPageNumber] = useState<number>(1);
  const [scale, setScale] = useState<number>(1.5);
  const [rotation, setRotation] = useState<number>(0);
  const [marks, setMarks] = useState<any[]>([]);
  const [selectedQuestion, setSelectedQuestion] = useState<number | null>(null);
  const [saving, setSaving] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [drawColor, setDrawColor] = useState('#ff0000');
  const [drawWidth, setDrawWidth] = useState(2);

  useEffect(() => {
    fetchAnswerSheet();
  }, [id]);

  const fetchAnswerSheet = async () => {
    try {
      const response = await facultyAPI.getAnswerSheet(id!);
      const data = response.data;
      setAnswerSheet(data);
      setMarks(data.marks || []);
      
      // Update status to in-progress if pending
      if (data.status === 'pending') {
        await facultyAPI.updateStatus(id!, 'in-progress');
      }
    } catch (error) {
      console.error('Error fetching answer sheet:', error);
    } finally {
      setLoading(false);
    }
  };

  const onDocumentLoadSuccess = ({ numPages }: { numPages: number }) => {
    setNumPages(numPages);
  };

  const handleMarkChange = (questionNumber: number, value: number) => {
    const question = answerSheet.subject.questions.find(
      (q: any) => q.questionNumber === questionNumber
    );
    
    if (question && value > question.maxMarks) {
      alert(`Marks cannot exceed ${question.maxMarks}`);
      return;
    }

    setMarks((prev) =>
      prev.map((mark) =>
        mark.questionNumber === questionNumber
          ? { ...mark, marksObtained: value }
          : mark
      )
    );
  };

  const handleSaveProgress = async () => {
    setSaving(true);
    try {
      await facultyAPI.saveProgress(id!, marks);
      alert('Progress saved successfully!');
    } catch (error) {
      console.error('Error saving progress:', error);
      alert('Failed to save progress');
    } finally {
      setSaving(false);
    }
  };

  const handleSubmit = async () => {
    // Validate all questions are marked
    const totalQuestions = answerSheet.subject.questions.length;
    const markedQuestions = marks.filter(m => m.marksObtained > 0).length;
    
    if (markedQuestions < totalQuestions) {
      const confirm = window.confirm(
        `You have marked ${markedQuestions} out of ${totalQuestions} questions. Some questions have 0 marks. Do you want to continue?`
      );
      if (!confirm) return;
    }

    setSubmitting(true);
    try {
      const formData = new FormData();
      formData.append('marks', JSON.stringify(marks));
      
      await facultyAPI.submitMarks(id!, formData);
      alert('Answer sheet checked successfully!');
      navigate(-1);
    } catch (error) {
      console.error('Error submitting marks:', error);
      alert('Failed to submit marks');
    } finally {
      setSubmitting(false);
    }
  };

  const totalMarks = marks.reduce((sum, mark) => sum + (mark.marksObtained || 0), 0);
  const maxTotalMarks = answerSheet?.subject?.totalMarks || 0;

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-16 h-16 border-4 border-royal-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!answerSheet) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <p className="text-xl font-semibold text-gray-700">Answer sheet not found</p>
          <button onClick={() => navigate(-1)} className="btn-royal mt-4">
            Go Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="royal-header p-4 sticky top-0 z-50 shadow-lg">
        <div className="max-w-screen-2xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate(-1)}
              className="p-2 hover:bg-white/10 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-xl font-bold font-serif">Check Answer Sheet</h1>
              <p className="text-sm text-royal-100">
                {answerSheet.studentName} | Roll: {answerSheet.rollNumber}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="bg-white/20 backdrop-blur-sm rounded-lg px-4 py-2">
              <p className="text-sm text-royal-100">Total Marks</p>
              <p className="text-2xl font-bold">
                {totalMarks} / {maxTotalMarks}
              </p>
            </div>
            <button
              onClick={handleSaveProgress}
              disabled={saving}
              className="btn-outline border-white text-white hover:bg-white hover:text-royal-600"
            >
              <Save className="w-4 h-4 mr-2" />
              {saving ? 'Saving...' : 'Save Progress'}
            </button>
            <button
              onClick={handleSubmit}
              disabled={submitting}
              className="btn-gold"
            >
              <Send className="w-4 h-4 mr-2" />
              {submitting ? 'Submitting...' : 'Submit'}
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-screen-2xl mx-auto p-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* PDF Viewer */}
          <div className="lg:col-span-2">
            <div className="card-royal overflow-hidden">
              {/* PDF Controls */}
              <div className="bg-gray-50 border-b border-gray-200 p-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setPageNumber(Math.max(1, pageNumber - 1))}
                    disabled={pageNumber <= 1}
                    className="p-2 bg-white border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50"
                  >
                    ←
                  </button>
                  <span className="text-sm font-semibold px-3">
                    Page {pageNumber} of {numPages}
                  </span>
                  <button
                    onClick={() => setPageNumber(Math.min(numPages, pageNumber + 1))}
                    disabled={pageNumber >= numPages}
                    className="p-2 bg-white border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50"
                  >
                    →
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setScale(Math.max(0.5, scale - 0.1))}
                    className="p-2 bg-white border border-gray-300 rounded hover:bg-gray-50"
                  >
                    <ZoomOut className="w-4 h-4" />
                  </button>
                  <span className="text-sm font-semibold px-2">{Math.round(scale * 100)}%</span>
                  <button
                    onClick={() => setScale(Math.min(3, scale + 0.1))}
                    className="p-2 bg-white border border-gray-300 rounded hover:bg-gray-50"
                  >
                    <ZoomIn className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setRotation((rotation + 90) % 360)}
                    className="p-2 bg-white border border-gray-300 rounded hover:bg-gray-50"
                  >
                    <RotateCw className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* PDF Display */}
              <div className="p-4 bg-gray-100 overflow-auto" style={{ maxHeight: '800px' }}>
                <div className="flex justify-center">
                  <Document
                    file={`http://localhost:5000/${answerSheet.pdfUrl}`}
                    onLoadSuccess={onDocumentLoadSuccess}
                    loading={
                      <div className="flex items-center justify-center p-20">
                        <div className="w-12 h-12 border-4 border-royal-600 border-t-transparent rounded-full animate-spin"></div>
                      </div>
                    }
                  >
                    <Page
                      pageNumber={pageNumber}
                      scale={scale}
                      rotate={rotation}
                      renderTextLayer={false}
                      renderAnnotationLayer={false}
                    />
                  </Document>
                </div>
              </div>
            </div>
          </div>

          {/* Marking Panel */}
          <div className="space-y-6">
            {/* Subject Info */}
            <div className="card-royal p-6">
              <h2 className="text-lg font-bold mb-4 font-serif text-gradient">
                {answerSheet.subject.name}
              </h2>
              <div className="space-y-2 text-sm">
                <p>
                  <span className="font-semibold">Subject Code:</span>{' '}
                  {answerSheet.subject.code}
                </p>
                <p>
                  <span className="font-semibold">Exam:</span> {answerSheet.exam.name}
                </p>
                <p>
                  <span className="font-semibold">Total Questions:</span>{' '}
                  {answerSheet.subject.questions.length}
                </p>
              </div>
            </div>

            {/* Questions & Marking */}
            <div className="card-royal p-6">
              <h3 className="text-lg font-bold mb-4 font-serif text-gradient">Mark Questions</h3>
              <div className="space-y-4 max-h-96 overflow-y-auto">
                {answerSheet.subject.questions.map((question: any) => {
                  const mark = marks.find((m) => m.questionNumber === question.questionNumber);
                  const isSelected = selectedQuestion === question.questionNumber;

                  return (
                    <div
                      key={question.questionNumber}
                      className={`border-2 rounded-lg p-4 transition-all cursor-pointer ${
                        isSelected
                          ? 'border-royal-500 bg-royal-50'
                          : 'border-gray-200 hover:border-royal-300'
                      }`}
                      onClick={() => setSelectedQuestion(question.questionNumber)}
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="font-bold text-royal-600">Q{question.questionNumber}</span>
                            {mark && mark.marksObtained > 0 && (
                              <CheckCircle className="w-4 h-4 text-green-500" />
                            )}
                          </div>
                          {question.questionText && (
                            <p className="text-sm text-gray-700 mb-2">{question.questionText}</p>
                          )}
                          {question.questionImage && (
                            <img
                              src={`http://localhost:5000/${question.questionImage}`}
                              alt={`Question ${question.questionNumber}`}
                              className="w-full rounded border border-gray-200 mt-2"
                            />
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <input
                          type="number"
                          min="0"
                          max={question.maxMarks}
                          step="0.5"
                          value={mark?.marksObtained || 0}
                          onChange={(e) =>
                            handleMarkChange(question.questionNumber, parseFloat(e.target.value) || 0)
                          }
                          className="w-20 px-3 py-2 border-2 border-gray-300 rounded-lg focus:border-royal-500 focus:ring-2 focus:ring-royal-200 outline-none"
                          onClick={(e) => e.stopPropagation()}
                        />
                        <span className="text-sm text-gray-600">/ {question.maxMarks}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Total Summary */}
            <div className="card-royal p-6 bg-gradient-to-br from-royal-600 to-royal-800 text-white">
              <h3 className="text-lg font-bold mb-4 font-serif">Total Score</h3>
              <div className="flex items-center justify-between">
                <span className="text-3xl font-bold">{totalMarks}</span>
                <span className="text-xl opacity-80">/ {maxTotalMarks}</span>
              </div>
              <div className="mt-4 bg-white/20 rounded-full h-2 overflow-hidden">
                <div
                  className="bg-gold-400 h-full transition-all duration-500"
                  style={{ width: `${(totalMarks / maxTotalMarks) * 100}%` }}
                ></div>
              </div>
              <p className="text-sm mt-2 opacity-90">
                {((totalMarks / maxTotalMarks) * 100).toFixed(1)}% Score
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PDFChecker;