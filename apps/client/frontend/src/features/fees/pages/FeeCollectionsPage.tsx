import { Plus, Search, CreditCard, Download, Eye, Receipt } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '@/components/common/Card';
import { Table } from '@/components/common/Table';
import { Button } from '@/components/common/Button';

const collections = [
  { id: '1', student: 'Aarav Sharma', amount: 5000, date: '2025-01-15', method: 'Cash', status: 'Paid' },
  { id: '2', student: 'Diya Verma', amount: 5000, date: '2025-01-16', method: 'Card', status: 'Paid' },
  { id: '3', student: 'Vihaan Singh', amount: 5000, date: '2025-01-17', method: 'UPI', status: 'Pending' },
  { id: '4', student: 'Ananya Patel', amount: 5000, date: '2025-01-18', method: 'Cash', status: 'Paid' },
];

export function FeeCollectionsPage() {
  const [search, setSearch] = useState('');
  const [month, setMonth] = useState('2025-01');

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Fee Collections</h1>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Track fee payments and receipts</p>
        </div>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          Collect Fee
        </Button>
      </div>

      <Card>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
          <div>
            <label className="form-label">Month</label>
            <input
              type="month"
              value={month}
              onChange={(e) => setMonth(e.target.value)}
              className="form-input"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="form-label">Search Student</label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search by student name..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="form-input pl-10"
              />
            </div>
          </div>
        </div>

        <Table
          columns={[
            { header: 'Student', accessor: 'student' },
            { 
              header: 'Amount', 
              accessor: 'amount',
              render: (value: number) => <span className="font-semibold">${value.toLocaleString()}</span>
            },
            { 
              header: 'Date', 
              accessor: 'date',
              render: (value: string) => new Date(value).toLocaleDateString()
            },
            { header: 'Method', accessor: 'method' },
            { 
              header: 'Status', 
              accessor: 'status',
              render: (value: string) => (
                <span className={`px-2.5 py-1 text-xs font-medium rounded-full ${
                  value === 'Paid' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                }`}>
                  {value}
                </span>
              )
            },
            { 
              header: 'Actions',
              accessor: 'id',
              render: () => (
                <div className="flex items-center gap-2">
                  <button className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700">
                    <Eye className="w-4 h-4" />
                  </button>
                  <button className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700">
                    <Receipt className="w-4 h-4" />
                  </button>
                </div>
              )
            },
          ]}
          data={collections}
          emptyMessage="No fee collections found."
        />
      </Card>
    </div>
  );
}