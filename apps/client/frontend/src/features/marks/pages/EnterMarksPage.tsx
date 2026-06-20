import { Plus, Save, ArrowLeft } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '@/components/common/Card';
import { Button } from '@/components/common/Button';
import { toast } from 'react-toastify';

const mockStudents = [
  { id: '1', name: 'Aarav Sharma', marks: '' },
  { id: '2', name: 'Diya Verma', marks: '' },
  { id: '3', name: 'Vihaan Singh', marks: '' },
  { id: '4', name: 'Ananya Patel', marks: '' },
  { id: '5', name: 'Rohan Kumar', marks: '' },
];

export function EnterMarksPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [exam, setExam] = useState('');
  const [subject, setSubject] = useState('');
  const [maxMarks, setMaxMarks] = useState(100);
  const [students, setStudents] = useState(mockStudents);

  const handleMarksChange = (id: string, marks: string) => {
    setStudents(students.map(s => s.id === id ? { ...s, marks } : s));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // API call would go here
      toast.success('Marks saved successfully');
      navigate('/marks');
    } catch {
      toast.error('Failed to save marks');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <button
          onClick={() => navigate('/marks')}
          className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
        >
          <ArrowLeft className="w-5 h-5 text-gray-600 dark:text-gray-400" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Enter Marks</h1>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Bulk marks entry for students</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <Card>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
            <div>
              <label className="form-label">Exam *</label>
              <select
                value={exam}
                onChange={(e) => setExam(e.target.value)}
                required
                className="form-select"
              >
                <option value="">Select Exam</option>
                <option value="midterm">Mid-Term Exams</option>
                <option value="pt2">PT - 2</option>
              </select>
            </div>
            <div>
              <label className="form-label">Subject *</label>
              <select
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                required
                className="form-select"
              >
                <option value="">Select Subject</option>
                <option value="math">Mathematics</option>
                <option value="science">Science</option>
                <option value="english">English</option>
              </select>
            </div>
            <div>
              <label className="form-label">Max Marks *</label>
              <input
                type="number"
                value={maxMarks}
                onChange={(e) => setMaxMarks(parseInt(e.target.value))}
                min="1"
                max="100"
                required
                className="form-input"
              />
            </div>
          </div>

          <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Student Marks</h3>
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {students.map((student) => (
                <div
                  key={student.id}
                  className="flex items-center justify-between p-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800"
                >
                  <span className="font-medium text-gray-900 dark:text-white">{student.name}</span>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      value={student.marks}
                      onChange={(e) => handleMarksChange(student.id, e.target.value)}
                      min="0"
                      max={maxMarks}
                      placeholder="Enter marks"
                      className="form-input w-24 text-center"
                    />
                    <span className="text-gray-500">/{maxMarks}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Card>

        <div className="flex gap-3 pt-4">
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50 flex items-center gap-2"
          >
            <Save className="w-4 h-4" />
            {loading ? 'Saving...' : 'Save Marks'}
          </button>
          <button
            type="button"
            onClick={() => navigate('/marks')}
            className="px-6 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}