import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Search, Calendar as CalendarIcon } from 'lucide-react';
import { Table } from '@/components/common/Table';
import { Pagination } from '@/components/common/Pagination';
import { Card } from '@/components/common/Card';
import { Button } from '@/components/common/Button';
import { getAttendance, type Attendance, type AttendanceResponse } from '../services/attendanceService';
import { toast } from 'react-toastify';

export function AttendanceListPage() {
  const navigate = useNavigate();
  const [attendance, setAttendance] = useState<Attendance[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [pagination, setPagination] = useState({ page: 1, limit: 10, total: 0 });

  const fetchAttendance = useCallback(async () => {
    setLoading(true);
    try {
      const response: AttendanceResponse = await getAttendance(
        pagination.page,
        pagination.limit,
        selectedDate
      );
      setAttendance(response.attendance);
      setPagination(response.pagination);
    } catch {
      toast.error('Failed to fetch attendance');
    } finally {
      setLoading(false);
    }
  }, [pagination.page, selectedDate]);

  useEffect(() => {
    fetchAttendance();
  }, [fetchAttendance]);

  const columns = [
    { 
      header: 'Student', 
      accessor: 'studentId',
      render: (value: any) => value?.fullName || '-'
    },
    { 
      header: 'Class', 
      accessor: 'classId',
      render: (value: any) => value?.className || '-'
    },
    { 
      header: 'Section', 
      accessor: 'sectionId',
      render: (value: any) => value?.sectionName || '-'
    },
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
          value === 'present' ? 'bg-emerald-100 text-emerald-700' :
          value === 'absent' ? 'bg-red-100 text-red-700' :
          value === 'late' ? 'bg-amber-100 text-amber-700' :
          'bg-gray-100 text-gray-700'
        }`}>
          {value}
        </span>
      )
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Attendance</h1>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Daily attendance records</p>
        </div>
        <Button onClick={() => navigate('/attendance/new')}>
          <Plus className="w-4 h-4 mr-2" />
          Mark Attendance
        </Button>
      </div>

      <Card>
        <div className="flex flex-col sm:flex-row gap-4 mb-4">
          <div className="relative flex-1">
            <CalendarIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="form-input pl-10"
            />
          </div>
        </div>

        <Table
          columns={columns}
          data={attendance}
          loading={loading}
          emptyMessage="No attendance records found for this date."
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