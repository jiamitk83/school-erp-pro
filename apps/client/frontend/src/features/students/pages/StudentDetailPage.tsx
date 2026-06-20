import { useEffect, useState, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  User, 
  Users, 
  Calendar, 
  BookOpen, 
  CreditCard, 
} from 'lucide-react';
import { Card } from '@/components/common/Card';
import { Button } from '@/components/common/Button';
import { getStudent, type Student } from '../services/studentService';
import { toast } from 'react-toastify';

export function StudentDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [student, setStudent] = useState<Student | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchStudent = useCallback(async () => {
    if (!id) return;
    setLoading(true);
    try {
      const data = await getStudent(id);
      setStudent(data);
    } catch {
      toast.error('Failed to fetch student');
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchStudent();
  }, [fetchStudent]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-500 dark:text-gray-400">Loading...</div>
      </div>
    );
  }

  if (!student) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white">Student not found</h3>
          <Button onClick={() => navigate('/students')} className="mt-4">
            Go Back
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Student Profile</h1>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Detailed student information</p>
        </div>
        <Button variant="outline" onClick={() => navigate(`/students/${student._id}/edit`)}>
          Edit Student
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Personal Information */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <User className="w-5 h-5" />
              Personal Information
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400 uppercase">Full Name</p>
                <p className="text-base font-medium text-gray-900 dark:text-white mt-1">{student.fullName}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400 uppercase">Admission Number</p>
                <p className="text-base font-medium text-gray-900 dark:text-white mt-1 font-mono">{student.admissionNumber}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400 uppercase">Date of Birth</p>
                <p className="text-base font-medium text-gray-900 dark:text-white mt-1">{new Date(student.dateOfBirth).toLocaleDateString()}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400 uppercase">Gender</p>
                <p className="text-base font-medium text-gray-900 dark:text-white mt-1 capitalize">{student.gender}</p>
              </div>
              <div className="sm:col-span-2">
                <p className="text-xs text-gray-500 dark:text-gray-400 uppercase">Address</p>
                <p className="text-base font-medium text-gray-900 dark:text-white mt-1">{student.address || '-'}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400 uppercase">Status</p>
                <span className={`inline-block mt-1 px-2.5 py-1 text-xs font-medium rounded-full ${
                  student.status === 'active' ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-700'
                }`}>
                  {student.status}
                </span>
              </div>
            </div>
          </Card>

          {/* Parent Information */}
          <Card>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <Users className="w-5 h-5" />
              Parent Information
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400 uppercase">Parent Name</p>
                <p className="text-base font-medium text-gray-900 dark:text-white mt-1">{student.parentName}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400 uppercase">Contact Number</p>
                <p className="text-base font-medium text-gray-900 dark:text-white mt-1">{student.parentContact}</p>
              </div>
            </div>
          </Card>

          {/* Academic Information */}
          <Card>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <BookOpen className="w-5 h-5" />
              Academic Information
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400 uppercase">Current Class</p>
                <p className="text-base font-medium text-gray-900 dark:text-white mt-1">
                  {student.classId?.className || '-'}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400 uppercase">Section</p>
                <p className="text-base font-medium text-gray-900 dark:text-white mt-1">
                  {student.sectionId?.sectionName || '-'}
                </p>
              </div>
            </div>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Avatar Card */}
          <Card className="text-center">
            <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center mb-4">
              <User className="w-12 h-12 text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white">{student.fullName}</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Admission: {student.admissionNumber}</p>
            <div className="mt-4 flex gap-2 justify-center">
              <Button variant="outline" size="sm" onClick={() => navigate(`/students/${student._id}/edit`)}>
                Edit
              </Button>
              <Button variant="outline" size="sm">
                <CreditCard className="w-4 h-4 mr-1" />
                Fees
              </Button>
            </div>
          </Card>

          {/* Quick Stats */}
          <Card>
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Quick Stats</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-400">Attendance</span>
                <span className="text-sm font-semibold text-gray-900 dark:text-white">96%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-400">Fee Status</span>
                <span className="text-sm font-semibold text-emerald-600">Paid</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-400">Exams Taken</span>
                <span className="text-sm font-semibold text-gray-900 dark:text-white">12</span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}