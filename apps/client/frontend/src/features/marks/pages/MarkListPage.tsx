import { Plus, Search, Download, FileText, Calculator } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '@/components/common/Card';
import { Table } from '@/components/common/Table';
import { Button } from '@/components/common/Button';

const marks = [
  { id: '1', exam: 'Mid-Term', student: 'Aarav Sharma', subject: 'Math', marks: 92, maxMarks: 100 },
  { id: '2', exam: 'Mid-Term', student: 'Diya Verma', subject: 'Science', marks: 88, maxMarks: 100 },
  { id: '3', exam: 'PT - 2', student: 'Vihaan Singh', subject: 'English', marks: 76, maxMarks: 100 },
];

export function MarkListPage() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Marks</h1>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">View and manage student marks</p>
        </div>
        <Button onClick={() => navigate('/marks/enter')}>
          <Plus className="w-4 h-4 mr-2" />
          Enter Marks
        </Button>
      </div>

      <Card>
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search marks..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="form-input pl-10"
          />
        </div>

        <Table
          columns={[
            { header: 'Exam', accessor: 'exam' },
            { header: 'Student', accessor: 'student' },
            { header: 'Subject', accessor: 'subject' },
            { 
              header: 'Marks', 
              accessor: 'marks',
              render: (value: number, row: any) => (
                <span className="font-semibold">{value}/{row.maxMarks}</span>
              )
            },
            { 
              header: 'Percentage', 
              accessor: 'marks',
              render: (value: number, row: any) => {
                const pct = ((value / row.maxMarks) * 100).toFixed(0);
                return <span className={`font-semibold ${
                  pct >= 90 ? 'text-emerald-600' : pct >= 70 ? 'text-blue-600' : 'text-amber-600'
                }`}>{pct}%</span>;
              }
            },
            { 
              header: 'Grade', 
              accessor: 'marks',
              render: (value: number, row: any) => {
                const pct = (value / row.maxMarks) * 100;
                const grade = pct >= 90 ? 'A+' : pct >= 80 ? 'A' : pct >= 70 ? 'B' : pct >= 60 ? 'C' : 'D';
                return <span className="font-medium">{grade}</span>;
              }
            },
          ]}
          data={marks}
          emptyMessage="No marks records found."
        />
      </Card>
    </div>
  );
}