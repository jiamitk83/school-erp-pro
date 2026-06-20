import { Calendar, Users } from 'lucide-react';
import { Card } from '@/components/common/Card';
import { Table } from '@/components/common/Table';

const hrAttendance = [
  { id: '1', name: 'John Smith', date: '2025-01-20', status: 'Present', inTime: '09:00 AM', outTime: '05:30 PM' },
  { id: '2', name: 'Sarah Johnson', date: '2025-01-20', status: 'Present', inTime: '08:45 AM', outTime: '05:15 PM' },
  { id: '3', name: 'Michael Brown', date: '2025-01-20', status: 'Late', inTime: '10:30 AM', outTime: '06:00 PM' },
];

export function HRAttendancePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Staff Attendance</h1>
        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Track employee attendance</p>
      </div>

      <Card>
        <Table
          columns={[
            { header: 'Employee', accessor: 'name' },
            { 
              header: 'Date', 
              accessor: 'date',
              render: (value: string) => new Date(value).toLocaleDateString()
            },
            { 
              header: 'Status', 
              accessor: 'status',
              render: (value: string) => (
                <span className={`px-2.5 py-1 text-xs font-medium rounded-full ${
                  value === 'Present' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                }`}>
                  {value}
                </span>
              )
            },
            { header: 'In Time', accessor: 'inTime' },
            { header: 'Out Time', accessor: 'outTime' },
          ]}
          data={hrAttendance}
          emptyMessage="No attendance records."
        />
      </Card>
    </div>
  );
}