import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { createTeacher } from '../services/teacherService';
import { toast } from 'react-toastify';

export function AddTeacherPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    fullName: '',
    employeeId: '',
    email: '',
    phone: '',
    dateOfBirth: '',
    gender: 'male' as const,
    qualification: '',
    experience: '',
    address: '',
    classIds: [] as string[],
    subjectIds: [] as string[],
    status: 'active' as const,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleMultiSelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selected = Array.from(e.target.selectedOptions).map(opt => opt.value);
    setFormData({ ...formData, [e.target.name]: selected });
  };

  const generateEmployeeId = () => {
    const year = new Date().getFullYear().toString().slice(-2);
    const random = Math.floor(1000 + Math.random() * 9000);
    setFormData({ ...formData, employeeId: `T${year}${random}` });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await createTeacher(formData);
      toast.success('Teacher created successfully');
      navigate('/teachers');
    } catch (err: any) {
      setError(err.message || 'Failed to create teacher');
      toast.error(error || 'Failed to create teacher');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <button
          onClick={() => navigate('/teachers')}
          className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
        >
          <ArrowLeft className="w-5 h-5 text-gray-600 dark:text-gray-400" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Add New Teacher</h1>
          <p className="text-sm text-gray-600 dark:text-gray-400">Enter teacher details</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {error && (
          <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 px-4 py-3 rounded-lg">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Personal Details */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Personal Details</h3>
            
            <div>
              <label className="form-label">Full Name *</label>
              <input
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                required
                className="form-input"
              />
            </div>

            <div>
              <label className="form-label">Employee ID *</label>
              <div className="flex gap-2">
                <input
                  name="employeeId"
                  value={formData.employeeId}
                  onChange={handleChange}
                  required
                  className="form-input flex-1"
                  placeholder="e.g., T24001"
                />
                <button
                  type="button"
                  onClick={generateEmployeeId}
                  className="px-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700"
                >
                  Generate
                </button>
              </div>
            </div>

            <div>
              <label className="form-label">Email *</label>
              <input
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="form-input"
              />
            </div>

            <div>
              <label className="form-label">Phone</label>
              <input
                name="phone"
                type="tel"
                value={formData.phone}
                onChange={handleChange}
                className="form-input"
              />
            </div>

            <div>
              <label className="form-label">Date of Birth</label>
              <input
                name="dateOfBirth"
                type="date"
                value={formData.dateOfBirth}
                onChange={handleChange}
                className="form-input"
              />
            </div>

            <div>
              <label className="form-label">Gender</label>
              <select
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                className="form-select"
              >
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div>
              <label className="form-label">Address</label>
              <textarea
                name="address"
                value={formData.address}
                onChange={handleChange}
                rows={3}
                className="form-input"
              />
            </div>
          </div>

          {/* Professional Details */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Professional Details</h3>
            
            <div>
              <label className="form-label">Qualification</label>
              <input
                name="qualification"
                value={formData.qualification}
                onChange={handleChange}
                className="form-input"
                placeholder="e.g., M.Sc, B.Ed"
              />
            </div>

            <div>
              <label className="form-label">Experience (years)</label>
              <input
                name="experience"
                type="number"
                value={formData.experience}
                onChange={handleChange}
                min="0"
                className="form-input"
              />
            </div>

            <div>
              <label className="form-label">Assigned Classes</label>
              <select
                name="classIds"
                multiple
                value={formData.classIds}
                onChange={handleMultiSelect}
                className="form-input h-32"
              >
                <option value="class1">Class 1</option>
                <option value="class2">Class 2</option>
                <option value="class3">Class 3</option>
                <option value="class4">Class 4</option>
                <option value="class5">Class 5</option>
              </select>
              <p className="text-xs text-gray-500 mt-1">Hold Ctrl to select multiple</p>
            </div>

            <div>
              <label className="form-label">Assigned Subjects</label>
              <select
                name="subjectIds"
                multiple
                value={formData.subjectIds}
                onChange={handleMultiSelect}
                className="form-input h-32"
              >
                <option value="math">Mathematics</option>
                <option value="science">Science</option>
                <option value="english">English</option>
                <option value="social">Social Studies</option>
              </select>
              <p className="text-xs text-gray-500 mt-1">Hold Ctrl to select multiple</p>
            </div>

            <div>
              <label className="form-label">Status</label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="form-select"
              >
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>
          </div>
        </div>

        <div className="flex gap-3 pt-4">
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50"
          >
            {loading ? 'Saving...' : 'Save Teacher'}
          </button>
          <button
            type="button"
            onClick={() => navigate('/teachers')}
            className="px-6 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}