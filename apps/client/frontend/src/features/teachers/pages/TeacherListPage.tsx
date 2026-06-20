import { useState, useEffect, useCallback } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Plus, Search, Filter, Download, Eye, Edit, Trash2 } from 'lucide-react';
import { Table } from '@/components/common/Table';
import { Pagination } from '@/components/common/Pagination';
import { Card } from '@/components/common/Card';
import { Button } from '@/components/common/Button';
import { getTeachers, deleteTeacher, type Teacher, type TeachersResponse } from '../services/teacherService';
import { toast } from 'react-toastify';

export function TeacherListPage() {
  const navigate = useNavigate();
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [pagination, setPagination] = useState({ page: 1, limit: 10, total: 0 });

  const fetchTeachers = useCallback(async () => {
    setLoading(true);
    try {
      const response: TeachersResponse = await getTeachers(pagination.page, pagination.limit, search);
      setTeachers(response.teachers);
      setPagination(response.pagination);
    } catch {
      toast.error('Failed to fetch teachers');
    } finally {
      setLoading(false);
    }
  }, [pagination.page, search]);

  useEffect(() => {
    fetchTeachers();
  }, [fetchTeachers]);

  const handleDelete = async (id: string, name: string) => {
    if (!confirm(`Are you sure you want to delete ${name}?`)) return;
    try {
      await deleteTeacher(id);
      toast.success('Teacher deleted successfully');
      fetchTeachers();
    } catch {
      toast.error('Failed to delete teacher');
    }
  };

  const columns = [
    { header: 'Name', accessor: 'fullName' },
    { 
      header: 'Employee ID', 
      accessor: 'employeeId',
      render: (value: string) => <span className="font-mono text-sm">{value}</span>
    },
    { header: 'Email', accessor: 'email' },
    { 
      header: 'Subjects', 
      accessor: 'subjectIds',
      render: (value: any[]) => <span>{value?.map(s => s.subjectName).join(', ') || '-'}</span>
    },
    { 
      header: 'Classes', 
      accessor: 'classIds',
      render: (value: any[]) => <span>{value?.map(c => c.className).join(', ') || '-'}</span>
    },
    { 
      header: 'Actions',
      accessor: '_id',
      render: (value: string, row: Teacher) => (
        <div className="flex items-center gap-2">
          <button
            onClick={() => navigate(`/teachers/${value}`)}
            className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-400"
            title="View"
          >
            <Eye className="w-4 h-4" />
          </button>
          <button
            onClick={() => navigate(`/teachers/${value}/edit`)}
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
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Teachers</h1>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Manage teaching staff</p>
        </div>
        <Button onClick={() => navigate('/teachers/new')}>
          <Plus className="w-4 h-4 mr-2" />
          Add Teacher
        </Button>
      </div>

      <Card>
        <div className="flex flex-col sm:flex-row gap-4 mb-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search teachers..."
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
          data={teachers}
          loading={loading}
          emptyMessage="No teachers found. Add your first teacher."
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