import { useState, useEffect, useCallback } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Plus, Search, Filter, Download, FileText, Edit, Trash2, Eye } from 'lucide-react';
import { Table } from '@/components/common/Table';
import { Pagination } from '@/components/common/Pagination';
import { Card } from '@/components/common/Card';
import { Button } from '@/components/common/Button';
import { getStudents, type Student, deleteStudent as deleteStudentApi } from '../services/studentService';
import { toast } from 'react-toastify';

export function StudentListPage() {
  const navigate = useNavigate();
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [pagination, setPagination] = useState({ page: 1, limit: 10, total: 0 });

  const fetchStudents = useCallback(async () => {
    setLoading(true);
    try {
      const response = await getStudents(pagination.page, pagination.limit, search);
      setStudents(response.students);
      setPagination(response.pagination);
    } catch {
      toast.error('Failed to fetch students');
    } finally {
      setLoading(false);
    }
  }, [pagination.page, search]);

  useEffect(() => {
    fetchStudents();
  }, [fetchStudents]);

  const handleDelete = async (id: string, name: string) => {
    if (!confirm(`Are you sure you want to delete ${name}?`)) return;
    try {
      await deleteStudentApi(id);
      toast.success('Student deleted successfully');
      fetchStudents();
    } catch {
      toast.error('Failed to delete student');
    }
  };

  const columns = [
    { header: 'Name', accessor: 'fullName', render: (value: string) => value },
    { 
      header: 'Admission No.', 
      accessor: 'admissionNumber',
      render: (value: string) => <span className="font-mono text-sm">{value}</span>
    },
    { 
      header: 'Class', 
      accessor: 'classId',
      render: (_: any, row: Student) => <span>{row.classId?.className || '-'}</span>
    },
    { 
      header: 'Section', 
      accessor: 'sectionId',
      render: (_: any, row: Student) => <span>{row.sectionId?.sectionName || '-'}</span>
    },
    { 
      header: 'Parent', 
      accessor: 'parentName'
    },
    { 
      header: 'Status', 
      accessor: 'status',
      render: (value: string) => (
        <span className={`px-2 py-1 text-xs font-medium rounded-full ${
          value === 'active' ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-700'
        }`}>
          {value}
        </span>
      )
    },
    { 
      header: 'Actions',
      accessor: '_id',
      render: (value: string, row: Student) => (
        <div className="flex items-center gap-2">
          <button
            onClick={() => navigate(`/students/${value}`)}
            className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-400"
            title="View"
          >
            <Eye className="w-4 h-4" />
          </button>
          <button
            onClick={() => navigate(`/students/${value}/edit`)}
            className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-400"
            title="Edit"
          >
            <Edit className="w-4 h-4" />
          </button>
          <button
            onClick={() => handleDelete(value, row.fullName)}
            className="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 text-red-600"
            title="Delete"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      )
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Students</h1>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Manage student records</p>
        </div>
        <Button onClick={() => navigate('/students/new')}>
          <Plus className="w-4 h-4 mr-2" />
          Add Student
        </Button>
      </div>

      <Card>
        <div className="flex flex-col sm:flex-row gap-4 mb-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search by name or admission number..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="form-input pl-10"
            />
          </div>
          <div className="flex gap-2">
            <button className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 flex items-center gap-2">
              <Filter className="w-4 h-4" />
              Filter
            </button>
            <button className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 flex items-center gap-2">
              <Download className="w-4 h-4" />
              Export
            </button>
          </div>
        </div>

        <Table
          columns={columns}
          data={students}
          loading={loading}
          emptyMessage="No students found. Add your first student."
        />

        <Pagination
          currentPage={pagination.page}
          totalPages={Math.ceil(pagination.total / pagination.limit)}
          totalItems={pagination.total}
          itemsPerPage={pagination.limit}
          onPageChange={(page) => setPagination({ ...pagination, page })}
        />
      </Card>
    </div>
  );
}