import { useEffect, useState, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  User, 
  Mail, 
  Phone, 
  MapPin,
  Users,
  ArrowLeft,
} from 'lucide-react';
import { Card } from '@/components/common/Card';
import { Button } from '@/components/common/Button';
import { getParent, type Parent } from '../services/parentService';
import { toast } from 'react-toastify';

export function ParentDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [parent, setParent] = useState<Parent | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchParent = useCallback(async () => {
    if (!id) return;
    setLoading(true);
    try {
      const data = await getParent(id);
      setParent(data);
    } catch {
      toast.error('Failed to fetch parent');
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchParent();
  }, [fetchParent]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-500 dark:text-gray-400">Loading...</div>
      </div>
    );
  }

  if (!parent) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white">Parent not found</h3>
          <Button onClick={() => navigate('/parents')} className="mt-4">
            Go Back
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <button
          onClick={() => navigate('/parents')}
          className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
        >
          <ArrowLeft className="w-5 h-5 text-gray-600 dark:text-gray-400" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Parent Profile</h1>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Guardian details</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Personal Information */}
          <Card>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <User className="w-5 h-5" />
              Personal Information
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400 uppercase">Full Name</p>
                <p className="text-base font-medium text-gray-900 dark:text-white mt-1">{parent.fullName}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400 uppercase">Email</p>
                <p className="text-base font-medium text-gray-900 dark:text-white mt-1">{parent.email}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400 uppercase">Phone</p>
                <p className="text-base font-medium text-gray-900 dark:text-white mt-1">{parent.phone}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400 uppercase">Alternate Phone</p>
                <p className="text-base font-medium text-gray-900 dark:text-white mt-1">{parent.alternatePhone || '-'}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400 uppercase">Occupation</p>
                <p className="text-base font-medium text-gray-900 dark:text-white mt-1">{parent.occupation || '-'}</p>
              </div>
              <div className="sm:col-span-2">
                <p className="text-xs text-gray-500 dark:text-gray-400 uppercase">Address</p>
                <p className="text-base font-medium text-gray-900 dark:text-white mt-1">{parent.address || '-'}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400 uppercase">Status</p>
                <span className={`inline-block mt-1 px-2.5 py-1 text-xs font-medium rounded-full ${
                  parent.status === 'active' ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-700'
                }`}>
                  {parent.status}
                </span>
              </div>
            </div>
          </Card>

          {/* Linked Students */}
          <Card>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <Users className="w-5 h-5" />
              Linked Students
            </h3>
            {parent.linkedStudents && parent.linkedStudents.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200 dark:border-gray-700">
                      <th className="text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase pb-3">Student Name</th>
                      <th className="text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase pb-3">Admission No.</th>
                      <th className="text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase pb-3">Class</th>
                    </tr>
                  </thead>
                  <tbody>
                    {parent.linkedStudents.map((student) => (
                      <tr key={student._id} className="border-t border-gray-100 dark:border-gray-700">
                        <td className="py-3 text-sm text-gray-900 dark:text-white">{student.fullName}</td>
                        <td className="py-3 text-sm text-gray-600 dark:text-gray-300 font-mono">{student.admissionNumber}</td>
                        <td className="py-3 text-sm text-gray-600 dark:text-gray-300">-</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="text-gray-500 dark:text-gray-400">No students linked to this parent.</p>
            )}
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <Card className="text-center">
            <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-blue-500 to-cyan-600 flex items-center justify-center mb-4">
              <User className="w-12 h-12 text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white">{parent.fullName}</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Parent/Guardian</p>
          </Card>

          <Card>
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Communication</h3>
            <div className="space-y-3">
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400">Email</p>
                <p className="text-sm text-gray-900 dark:text-white">{parent.email}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400">Phone</p>
                <p className="text-sm text-gray-900 dark:text-white">{parent.phone}</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}