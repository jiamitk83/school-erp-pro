import { FileBarChart, Download, Calendar, Users, BookOpen, CreditCard } from 'lucide-react';
import { useState } from 'react';
import { Card } from '@/components/common/Card';
import { Button } from '@/components/common/Button';

export function ReportListPage() {
  const [selectedReport, setSelectedReport] = useState<string | null>(null);

  const reports = [
    { id: 'student', name: 'Student Report', icon: Users, description: 'Enrolled students, demographics, academics' },
    { id: 'attendance', name: 'Attendance Report', icon: Calendar, description: 'Daily, monthly, and yearly attendance' },
    { id: 'exam', name: 'Examination Report', icon: BookOpen, description: 'Exam results and performance analysis' },
    { id: 'fee', name: 'Fee Report', icon: CreditCard, description: 'Fee collection and defaulters list' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Reports</h1>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Generate and export reports</p>
        </div>
        <Button variant="outline">
          <Download className="w-4 h-4 mr-2" />
          Export All
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {reports.map((report) => (
          <Card 
            key={report.id}
            className="cursor-pointer hover:shadow-md transition"
            onClick={() => setSelectedReport(report.id)}
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2.5 rounded-lg bg-indigo-100 dark:bg-indigo-900/30">
                <report.icon className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{report.name}</h3>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">{report.description}</p>
            <button className="mt-4 text-sm font-medium text-indigo-600 dark:text-indigo-400">
              Generate Report →
            </button>
          </Card>
        ))}
      </div>
    </div>
  );
}