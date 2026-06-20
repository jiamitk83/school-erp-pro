import { Plus, Search, Calendar, Download, Eye, Edit, Trash2, FileText } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '@/components/common/Card';
import { Table } from '@/components/common/Table';
import { Button } from '@/components/common/Button';

const exams = [
  { id: '1', name: 'Mid-Term Exams', class: 'All Classes', startDate: '2025-02-01', endDate: '2025-02-15', status: 'Scheduled' },
  { id: '2', name: 'PT - 2', class: 'Class 3-5', startDate: '2025-02-20', endDate: '2025-02-22', status: 'Scheduled' },
  { id: '3', name: 'Final Unit Test', class: 'Class 6-10', startDate: '2025-03-01', endDate: '2025-03-10', status: 'Planned' },
];

export function ExaminationListPage() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Examinations</h1>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Manage exam schedules and results</p>
        </div>
        <Button onClick={() => navigate('/examinations/new')}>
          <Plus className="w-4 h-4 mr-2" />
          Schedule Exam
        </Button>
      </div>

      <Card>
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search exams..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="form-input pl-10"
          />
        </div>

        <Table
          columns={[
            { header: 'Exam Name', accessor: 'name' },
            { header: 'Class', accessor: 'class' },
            { 
              header: 'Start Date', 
              accessor: 'startDate',
              render: (value: string) => new Date(value).toLocaleDateString()
            },
            { 
              header: 'End Date', 
              accessor: 'endDate',
              render: (value: string) => new Date(value).toLocaleDateString()
            },
            { 
              header: 'Status', 
              accessor: 'status',
              render: (value: string) => (
                <span className={`px-2.5 py-1 text-xs font-medium rounded-full ${
                  value === 'Scheduled' ? 'bg-blue-100 text-blue-700' : 'bg-amber-100 text-amber-700'
                }`}>
                  {value}
                </span>
              )
            },
            { 
              header: 'Actions',
              accessor: 'id',
              render: (value: string) => (
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => navigate(`/examinations/${value}`)}
                    className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                  <button className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700">
                    <FileText className="w-4 h-4" />
                  </button>
                  <button className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700">
                    <Edit className="w-4 h-4" />
                  </button>
                </div>
              )
            },
          ]}
          data={exams}
          emptyMessage="No exams scheduled."
        />
      </Card>
    </div>
  );
}