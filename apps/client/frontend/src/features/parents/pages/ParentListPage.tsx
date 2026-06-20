import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Search, Eye, Edit, Trash2 } from 'lucide-react';
import { Table } from '@/components/common/Table';
import { Pagination } from '@/components/common/Pagination';
import { Card } from '@/components/common/Card';
import { Button } from '@/components/common/Button';
import { getParents, deleteParent, type Parent, type ParentsResponse } from '../services/parentService';
import { toast } from 'react-toastify';

export function ParentListPage() {
  const navigate = useNavigate();
  const [parents, setParents] = useState<Parent[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [pagination, setPagination] = useState({ page: 1, limit: 10, total: 0 });

  const fetchParents = useCallback(async () => {
    setLoading(true);
    try {
      const response: ParentsResponse = await getParents(pagination.page, pagination.limit, search);
      setParents(response.parents);
      setPagination(response.pagination);
    } catch {
      toast.error('Failed to fetch parents');
    } finally {
      setLoading(false);
    }
  }, [pagination.page, search]);

  useEffect(() => {
    fetchParents();
  }, [fetchParents]);

  const handleDelete = async (id: string, name: string) => {
    if (!confirm(`Are you sure you want to delete ${name}?`)) return;
    try {
      await deleteParent(id);
      toast.success('Parent deleted successfully');
      fetchParents();
    } catch {
      toast.error('Failed to delete parent');
    }
  };

  const columns = [
    { header: 'Name', accessor: 'fullName' },
    { 
      header: 'Email', 
      accessor: 'email',
      render: (value: string) => value || '-'
    },
    { 
      header: 'Phone', 
      accessor: 'phone',
      render: (value: string) => value || '-'
    },
    { 
      header: 'Linked Students', 
      accessor: 'linkedStudents',
      render: (value: any[]) => (
        <span>{value?.length || 0} student(s)</span>
      )
    },
    { 
      header: 'Status', 
      accessor: 'status',
      render: (value: string) => (
        <span className={`px-2.5 py-1 text-xs font-medium rounded-full ${
          value === 'active' ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-700'
        }`}>
          {value}
        </span>
      )
    },
    { 
      header: 'Actions',
      accessor: '_id',
      render: (value: string, row: Parent) => (
        <div className="flex items-center gap-2">
          <button
            onClick={() => navigate(`/parents/${value}`)}
            className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-400"
            title="View"
          >
            <Eye className="w-4 h-4" />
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
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Parents</h1>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Manage parent/guardian records</p>
        </div>
        <Button onClick={() => navigate('/parents/new')}>
          <Plus className="w-4 h-4 mr-2" />
          Add Parent
        </Button>
      </div>

      <Card>
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search parents..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="form-input pl-10"
          />
        </div>

        <Table
          columns={columns}
          data={parents}
          loading={loading}
          emptyMessage="No parents found."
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