import { Card } from '@/components/common/Card';
import { Button } from '@/components/common/Button';

export function AttendanceReportsPage() {
  const reportData = [
    { month: 'January', rate: '94%', present: 296, absent: 19 },
    { month: 'February', rate: '96%', present: 298, absent: 17 },
    { month: 'March', rate: '95%', present: 295, absent: 20 },
    { month: 'April', rate: '97%', present: 302, absent: 13 },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Attendance Reports</h1>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">View attendance analytics</p>
        </div>
        <Button variant="outline">Export PDF</Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Monthly Summary</h3>
          <div className="space-y-4">
            {reportData.map((report) => (
              <div key={report.month} className="flex items-center justify-between p-3 rounded-lg bg-gray-50 dark:bg-gray-700/50">
                <span className="font-medium text-gray-900 dark:text-white">{report.month}</span>
                <div className="flex items-center gap-4 text-sm">
                  <span className="text-emerald-600">{report.present} Present</span>
                  <span className="text-red-600">{report.absent} Absent</span>
                  <span className="text-indigo-600 font-semibold">{report.rate}</span>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Class-wise Report</h3>
          <div className="space-y-4">
            {['Class 1-A', 'Class 2-B', 'Class 3-A', 'Class 4-C'].map((cls) => (
              <div key={cls} className="flex items-center justify-between p-3 rounded-lg bg-gray-50 dark:bg-gray-700/50">
                <span className="font-medium text-gray-900 dark:text-white">{cls}</span>
                <span className="text-emerald-600 font-semibold">96%</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}