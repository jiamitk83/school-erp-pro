import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Calendar as CalendarIcon, Check, X } from 'lucide-react';
import { markStudentAttendance } from '../services/attendanceService';
import { toast } from 'react-toastify';

interface StudentAttendance {
  studentId: string;
  fullName: string;
  status: 'present' | 'absent' | 'late' | 'excused';
}

export function MarkAttendancePage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedClass, setSelectedClass] = useState('');
  const [selectedSection, setSelectedSection] = useState('');

  // Mock student data - replace with API call
  const mockStudents: StudentAttendance[] = [
    { studentId: '1', fullName: 'Aarav Sharma', status: 'present' },
    { studentId: '2', fullName: 'Diya Verma', status: 'present' },
    { studentId: '3', fullName: 'Vihaan Singh', status: 'present' },
    { studentId: '4', fullName: 'Ananya Patel', status: 'present' },
    { studentId: '5', fullName: 'Rohan Kumar', status: 'present' },
  ];

  const [students, setStudents] = useState<StudentAttendance[]>(mockStudents);

  const handleStatusChange = (studentId: string, status: 'present' | 'absent' | 'late' | 'excused') => {
    setStudents(students.map(s => 
      s.studentId === studentId ? { ...s, status } : s
    ));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // In real implementation, send attendance records in bulk
      for (const student of students) {
        await markStudentAttendance({
          studentId: student.studentId,
          date,
          status: student.status,
        });
      }
      toast.success('Attendance marked successfully');
      navigate('/attendance');
    } catch (err: any) {
      setError(err.message || 'Failed to mark attendance');
      toast.error(error || 'Failed to mark attendance');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <button
          onClick={() => navigate('/attendance')}
          className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
        >
          <ArrowLeft className="w-5 h-5 text-gray-600 dark:text-gray-400" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Mark Attendance</h1>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Record daily attendance</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {error && (
          <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 px-4 py-3 rounded-lg">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="form-label">Date *</label>
            <div className="relative">
              <CalendarIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
                className="form-input pl-10"
              />
            </div>
          </div>
          <div>
            <label className="form-label">Class *</label>
            <select
              value={selectedClass}
              onChange={(e) => setSelectedClass(e.target.value)}
              required
              className="form-select"
            >
              <option value="">Select Class</option>
              <option value="1">Class 1</option>
              <option value="2">Class 2</option>
              <option value="3">Class 3</option>
              <option value="4">Class 4</option>
              <option value="5">Class 5</option>
            </select>
          </div>
          <div>
            <label className="form-label">Section *</label>
            <select
              value={selectedSection}
              onChange={(e) => setSelectedSection(e.target.value)}
              required
              className="form-select"
            >
              <option value="">Select Section</option>
              <option value="A">Section A</option>
              <option value="B">Section B</option>
              <option value="C">Section C</option>
            </select>
          </div>
        </div>

        <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Student List</h3>
            <div className="text-sm text-gray-600 dark:text-gray-400">
              {students.filter(s => s.status === 'present').length} Present • {students.filter(s => s.status === 'absent').length} Absent
            </div>
          </div>

          <div className="space-y-2 max-h-96 overflow-y-auto">
            {students.map((student) => (
              <div
                key={student.studentId}
                className="flex items-center justify-between p-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800"
              >
                <div className="font-medium text-gray-900 dark:text-white">{student.fullName}</div>
                <div className="flex gap-1">
                  {(['present', 'absent', 'late', 'excused'] as const).map((status) => (
                    <button
                      key={status}
                      type="button"
                      onClick={() => handleStatusChange(student.studentId, status)}
                      className={`px-3 py-1 text-xs font-medium rounded-lg transition ${
                        student.status === status
                          ? status === 'present' ? 'bg-emerald-100 text-emerald-700' :
                            status === 'absent' ? 'bg-red-100 text-red-700' :
                            status === 'late' ? 'bg-amber-100 text-amber-700' :
                            'bg-blue-100 text-blue-700'
                          : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600'
                      }`}
                    >
                      {status.charAt(0).toUpperCase() + status.slice(1)}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex gap-3 pt-4">
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50"
          >
            {loading ? 'Saving...' : 'Save Attendance'}
          </button>
          <button
            type="button"
            onClick={() => navigate('/attendance')}
            className="px-6 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}