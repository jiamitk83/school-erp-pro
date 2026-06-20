import { Users, Calendar, Plus, Search } from 'lucide-react';
import { Card } from '@/components/common/Card';
import { Table } from '@/components/common/Table';
import { Button } from '@/components/common/Button';

const employees = [
  { id: '1', name: 'John Smith', designation: 'Principal', joinDate: '2020-01-15', status: 'Active' },
  { id: '2', name: 'Sarah Johnson', designation: 'Vice Principal', joinDate: '2021-06-01', status: 'Active' },
  { id: '3', name: 'Michael Brown', designation: 'Accountant', joinDate: '2022-03-20', status: 'Active' },
];

export function HREmployeesPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Employees</h1>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Manage staff records</p>
        </div>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          Add Employee
        </Button>
      </div>

      <Card>
        <Table
          columns={[
            { header: 'Name', accessor: 'name' },
            { header: 'Designation', accessor: 'designation' },
            { 
              header: 'Join Date', 
              accessor: 'joinDate',
              render: (value: string) => new Date(value).toLocaleDateString()
            },
            { 
              header: 'Status', 
              accessor: 'status',
              render: (value: string) => (
                <span className={`px-2.5 py-1 text-xs font-medium rounded-full ${
                  value === 'Active' ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-700'
                }`}>
                  {value}
                </span>
              )
            },
          ]}
          data={employees}
          emptyMessage="No employees found."
        />
      </Card>
    </div>
  );
}