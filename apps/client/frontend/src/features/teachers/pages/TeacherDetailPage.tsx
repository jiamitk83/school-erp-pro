import { useEffect, useState, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  User, 
  Mail, 
  Phone, 
  BookOpen, 
  Calendar, 
  ArrowLeft,
} from 'lucide-react';
import { Card } from '@/components/common/Card';
import { Button } from '@/components/common/Button';
import { getTeacher, type Teacher } from '../services/teacherService';
import { toast } from 'react-toastify';

export function TeacherDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [teacher, setTeacher] = useState<Teacher | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchTeacher = useCallback(async () => {
    if (!id) return;
    setLoading(true);
    try {
      const data = await getTeacher(id);
      setTeacher(data);
    } catch {
      toast.error('Failed to fetch teacher');
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchTeacher();
  }, [fetchTeacher]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-500 dark:text-gray-400">Loading...</div>
      </div>
    );
  }

  if (!teacher) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white">Teacher not found</h3>
          <Button onClick={() => navigate('/teachers')} className="mt-4">
            Go Back
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate('/teachers')}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
          >
            <ArrowLeft className="w-5 h-5 text-gray-600 dark:text-gray-400" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Teacher Profile</h1>
            <p className="text-sm text-gray-600 dark:text-gray-400">Staff member details</p>
          </div>
        </div>
        <Button variant="outline" onClick={() => navigate(`/teachers/${teacher._id}/edit`)}>
          Edit Profile
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Personal Details */}
          <Card>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <User className="w-5 h-5" />
              Personal Information
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400 uppercase">Full Name</p>
                <p className="text-base font-medium text-gray-900 dark:text-white mt-1">{teacher.fullName}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400 uppercase">Employee ID</p>
                <p className="text-base font-medium text-gray-900 dark:text-white mt-1 font-mono">{teacher.employeeId}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400 uppercase">Email</p>
                <p className="text-base font-medium text-gray-900 dark:text-white mt-1">{teacher.email}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400 uppercase">Phone</p>
                <p className="text-base font-medium text-gray-900 dark:text-white mt-1">{teacher.phone || '-'}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400 uppercase">Date of Birth</p>
                <p className="text-base font-medium text-gray-900 dark:text-white mt-1">
                  {teacher.dateOfBirth ? new Date(teacher.dateOfBirth).toLocaleDateString() : '-'}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400 uppercase">Qualification</p>
                <p className="text-base font-medium text-gray-900 dark:text-white mt-1">{teacher.qualification || '-'}</p>
              </div>
              <div className="sm:col-span-2">
                <p className="text-xs text-gray-500 dark:text-gray-400 uppercase">Address</p>
                <p className="text-base font-medium text-gray-900 dark:text-white mt-1">{teacher.address || '-'}</p>
              </div>
            </div>
          </Card>

          {/* Assigned Classes & Subjects */}
          <Card>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <BookOpen className="w-5 h-5" />
              Teaching Assignments
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400 uppercase mb-2">Assigned Classes</p>
                <div className="flex flex-wrap gap-2">
                  {teacher.classIds?.map((c: any) => (
                    <span key={c._id} className="px-2.5 py-1 text-xs font-medium bg-blue-100 text-blue-700 rounded-full">
                      {c.className}
                    </span>
                  )) || <span className="text-gray-500">-</span>}
                </div>
              </div>
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400 uppercase mb-2">Assigned Subjects</p>
                <div className="flex flex-wrap gap-2">
                  {teacher.subjectIds?.map((s: any) => (
                    <span key={s._id} className="px-2.5 py-1 text-xs font-medium bg-purple-100 text-purple-700 rounded-full">
                      {s.subjectName}
                    </span>
                  )) || <span className="text-gray-500">-</span>}
                </div>
              </div>
            </div>
          </Card>

          {/* Attendance Summary */}
          <Card>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <Calendar className="w-5 h-5" />
              Attendance Summary
            </h3>
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">96%</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Present</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">2%</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Late</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">2%</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Absent</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <Card className="text-center">
            <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center mb-4">
              <User className="w-12 h-12 text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white">{teacher.fullName}</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Employee ID: {teacher.employeeId}</p>
            <div className="mt-4 flex gap-2 justify-center">
              <Button variant="outline" size="sm" onClick={() => navigate(`/teachers/${teacher._id}/edit`)}>
                Edit
              </Button>
            </div>
          </Card>

          <Card>
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Performance Summary</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-400">Classes Teaching</span>
                <span className="text-sm font-semibold text-gray-900 dark:text-white">{teacher.classIds?.length || 0}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-400">Subjects Handling</span>
                <span className="text-sm font-semibold text-gray-900 dark:text-white">{teacher.subjectIds?.length || 0}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-400">Experience</span>
                <span className="text-sm font-semibold text-gray-900 dark:text-white">{teacher.experience || 0} years</span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}