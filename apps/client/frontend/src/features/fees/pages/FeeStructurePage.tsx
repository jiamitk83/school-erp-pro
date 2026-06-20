import { Plus, Search, CreditCard, Download, Eye, Edit, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '@/components/common/Card';
import { Table } from '@/components/common/Table';
import { Button } from '@/components/common/Button';

const feeStructures = [
  { id: '1', name: 'Tuition Fee', amount: 5000, frequency: 'Monthly', class: 'All Classes' },
  { id: '2', name: 'Admission Fee', amount: 2500, frequency: 'One-time', class: 'All Classes' },
  { id: '3', name: 'Transport Fee', amount: 1500, frequency: 'Monthly', class: 'Optional' },
  { id: '4', name: 'Lab Fee', amount: 1000, frequency: 'Quarterly', class: 'Science Classes' },
];

export function FeeStructurePage() {
  const [search, setSearch] = useState('');
  const [data, setData] = useState(feeStructures);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Fee Structure</h1>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Manage fee categories and amounts</p>
        </div>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          Add Fee Type
        </Button>
      </div>

      <Card>
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search fee types..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="form-input pl-10"
          />
        </div>

        <Table
          columns={[
            { header: 'Fee Name', accessor: 'name' },
            { 
              header: 'Amount', 
              accessor: 'amount',
              render: (value: number) => <span className="font-semibold">${value.toLocaleString()}</span>
            },
            { header: 'Frequency', accessor: 'frequency' },
            { header: 'Class', accessor: 'class' },
            { 
              header: 'Actions',
              accessor: 'id',
              render: (value: string) => (
                <div className="flex items-center gap-2">
                  <button className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700">
                    <Eye className="w-4 h-4" />
                  </button>
                  <button className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700">
                    <Edit className="w-4 h-4" />
                  </button>
                </div>
              )
            },
          ]}
          data={data}
          emptyMessage="No fee structures defined."
        />
      </Card>
    </div>
  );
}