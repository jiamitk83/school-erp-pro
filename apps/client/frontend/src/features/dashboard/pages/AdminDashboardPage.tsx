import { useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Users, UserCog, School, CreditCard, CalendarCheck, BarChart3, ArrowRight, Plus, FileText, Wallet, Bell } from 'lucide-react';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, BarChart, Bar, CartesianGrid } from 'recharts';
import { Card } from '@/components/common/Card';
import { Button } from '@/components/common/Button';

const statData = [
  {
    title: 'Total Students',
    value: '1,245',
    change: '+12% from last month',
    icon: Users,
    gradient: 'from-emerald-500 to-teal-600',
    bgGradient: 'from-emerald-500/10 to-teal-500/5',
  },
  {
    title: 'Total Teachers',
    value: '78',
    change: '+3 new this month',
    icon: UserCog,
    gradient: 'from-blue-500 to-indigo-600',
    bgGradient: 'from-blue-500/10 to-indigo-500/5',
  },
  {
    title: 'Total Parents',
    value: '1,142',
    change: '98% registered',
    icon: Users,
    gradient: 'from-purple-500 to-violet-600',
    bgGradient: 'from-purple-500/10 to-violet-500/5',
  },
  {
    title: 'Total Classes',
    value: '36',
    change: '12 sections',
    icon: School,
    gradient: 'from-orange-500 to-amber-600',
    bgGradient: 'from-orange-500/10 to-amber-500/5',
  },
  {
    title: 'Present Today',
    value: '1,189',
    change: '95.5%',
    icon: CalendarCheck,
    gradient: 'from-green-500 to-emerald-600',
    bgGradient: 'from-green-500/10 to-emerald-500/5',
  },
  {
    title: 'Absent Today',
    value: '56',
    change: '4.5%',
    icon: CalendarCheck,
    gradient: 'from-red-500 to-rose-600',
    bgGradient: 'from-red-500/10 to-rose-500/5',
  },
  {
    title: 'Fee Collection',
    value: '$92,460',
    change: '62% collected',
    icon: CreditCard,
    gradient: 'from-indigo-500 to-blue-600',
    bgGradient: 'from-indigo-500/10 to-blue-500/5',
  },
  {
    title: 'Pending Fees',
    value: '$56,230',
    change: '38 students',
    icon: CreditCard,
    gradient: 'from-amber-500 to-orange-600',
    bgGradient: 'from-amber-500/10 to-orange-500/5',
  },
];

const attendanceTrendData = [
  { day: 'Mon', present: 320, absent: 16 },
  { day: 'Tue', present: 315, absent: 21 },
  { day: 'Wed', present: 325, absent: 11 },
  { day: 'Thu', present: 318, absent: 18 },
  { day: 'Fri', present: 322, absent: 14 },
  { day: 'Sat', present: 280, absent: 8 },
];

const feeCollectionData = [
  { month: 'Jan', collected: 78000, pending: 32000 },
  { month: 'Feb', collected: 82000, pending: 35000 },
  { month: 'Mar', collected: 85000, pending: 31000 },
  { month: 'Apr', collected: 92000, pending: 28000 },
];

export function AdminDashboardPage() {
  const navigate = useNavigate();

  const recentAdmissions = useMemo(() => [
    { id: '1', name: 'Aarav Sharma', class: 'Class 3 - A', date: 'Today', admissionNo: 'S2025-001' },
    { id: '2', name: 'Diya Verma', class: 'Class 5 - B', date: 'Yesterday', admissionNo: 'S2025-002' },
    { id: '3', name: 'Vihaan Singh', class: 'Class 2 - A', date: '2 days ago', admissionNo: 'S2025-003' },
    { id: '4', name: 'Ananya Patel', class: 'Class 6 - C', date: '3 days ago', admissionNo: 'S2025-004' },
    { id: '5', name: 'Rohan Kumar', class: 'Class 1 - A', date: '4 days ago', admissionNo: 'S2025-005' },
  ], []);

  const upcomingExams = useMemo(() => [
    { id: '1', name: 'Mid-Term Exams', date: 'Next Monday', status: 'Scheduled', classes: 'All Classes' },
    { id: '2', name: 'PT - 2', date: 'In 10 days', status: 'Scheduled', classes: 'Class 3-5' },
    { id: '3', name: 'Final Unit Test', date: 'In 3 weeks', status: 'Planned', classes: 'Class 6-10' },
  ], []);

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-700 p-6 lg:p-8">
        <div className="absolute inset-0 bg-grid-white/[0.05] bg-[size:20px_20px]"></div>
        <div className="relative flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h1 className="text-2xl lg:text-3xl font-bold text-white">Admin Dashboard</h1>
            <p className="text-indigo-100 mt-2">
              Overview of students, teachers, academics, fee collection, attendance, and upcoming assessments
            </p>
          </div>
          <div className="flex gap-2">
            <span className="px-3 py-1.5 bg-white/10 text-white rounded-full text-sm font-medium">Live</span>
            <span className="px-3 py-1.5 bg-white/10 text-white rounded-full text-sm font-medium capitalize">Admin</span>
            <span className="px-3 py-1.5 bg-white/10 text-white rounded-full text-sm font-medium">2025-2026</span>
          </div>
        </div>
      </div>

      {/* Statistics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statData.map((stat) => (
          <Card key={stat.title} className={`bg-gradient-to-br ${stat.bgGradient} border-0`}>
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">{stat.title}</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white mt-2">{stat.value}</p>
                <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">{stat.change}</p>
              </div>
              <div className={`p-2.5 rounded-xl bg-gradient-to-br ${stat.gradient} shadow-lg`}>
                <stat.icon className="w-5 h-5 text-white" />
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Recent Admissions */}
        <div className="lg:col-span-7">
          <Card>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Recent Admissions</h3>
              <Link to="/students" className="text-indigo-600 dark:text-indigo-400 text-sm font-medium flex items-center gap-1">
                View all <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200 dark:border-gray-700">
                    <th className="text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase pb-3">Student</th>
                    <th className="text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase pb-3">Class</th>
                    <th className="text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase pb-3">Date</th>
                    <th className="text-right text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase pb-3">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {recentAdmissions.map((student) => (
                    <tr key={student.id} className="border-t border-gray-100 dark:border-gray-700">
                      <td className="py-3">
                        <div className="font-medium text-gray-900 dark:text-white">{student.name}</div>
                        <div className="text-xs text-gray-500 dark:text-gray-400">{student.admissionNo}</div>
                      </td>
                      <td className="py-3 text-sm text-gray-600 dark:text-gray-300">{student.class}</td>
                      <td className="py-3 text-sm text-gray-600 dark:text-gray-300">{student.date}</td>
                      <td className="py-3 text-right">
                        <span className="px-2.5 py-1 text-xs font-medium bg-emerald-100 text-emerald-700 rounded-full">
                          Approved
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>

        {/* Upcoming Exams */}
        <div className="lg:col-span-5">
          <Card>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Upcoming Exams</h3>
              <Link to="/examinations" className="text-indigo-600 dark:text-indigo-400 text-sm font-medium flex items-center gap-1">
                Manage <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
            <div className="space-y-3">
              {upcomingExams.map((exam) => (
                <div key={exam.id} className="p-4 rounded-lg bg-gray-50 dark:bg-gray-700/50 border border-gray-100 dark:border-gray-700">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="font-medium text-gray-900 dark:text-white">{exam.name}</div>
                      <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">{exam.date}</div>
                      <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{exam.classes}</div>
                    </div>
                    <span className={`px-2.5 py-1 text-xs font-medium rounded-full ${
                      exam.status === 'Scheduled' 
                        ? 'bg-blue-100 text-blue-700' 
                        : 'bg-amber-100 text-amber-700'
                    }`}>
                      {exam.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Attendance Trend */}
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Attendance Trend</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={attendanceTrendData}>
                <XAxis dataKey="day" stroke="#9CA3AF" />
                <YAxis stroke="#9CA3AF" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1F2937', border: 'none', borderRadius: '8px' }}
                  labelStyle={{ color: '#E5E7EB' }}
                />
                <Line type="monotone" dataKey="present" stroke="#10B981" strokeWidth={2} dot={{ r: 4 }} />
                <Line type="monotone" dataKey="absent" stroke="#EF4444" strokeWidth={2} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Fee Collection */}
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Fee Collection</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={feeCollectionData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="month" stroke="#9CA3AF" />
                <YAxis stroke="#9CA3AF" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1F2937', border: 'none', borderRadius: '8px' }}
                  labelStyle={{ color: '#E5E7EB' }}
                />
                <Bar dataKey="collected" fill="#6366F1" radius={[4, 4, 0, 0]} />
                <Bar dataKey="pending" fill="#F59E0B" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <button
            onClick={() => navigate('/students/new')}
            className="flex items-center gap-3 p-4 rounded-xl border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition text-left"
          >
            <div className="p-2.5 rounded-lg bg-indigo-100 dark:bg-indigo-900/30">
              <Plus className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            </div>
            <div>
              <div className="font-medium text-gray-900 dark:text-white">Add Student</div>
              <div className="text-xs text-gray-500 dark:text-gray-400">Create new profile</div>
            </div>
          </button>
          <button
            onClick={() => navigate('/teachers/new')}
            className="flex items-center gap-3 p-4 rounded-xl border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition text-left"
          >
            <div className="p-2.5 rounded-lg bg-emerald-100 dark:bg-emerald-900/30">
              <UserCog className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            </div>
            <div>
              <div className="font-medium text-gray-900 dark:text-white">Add Teacher</div>
              <div className="text-xs text-gray-500 dark:text-gray-400">New staff member</div>
            </div>
          </button>
          <button
            onClick={() => navigate('/attendance/new')}
            className="flex items-center gap-3 p-4 rounded-xl border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition text-left"
          >
            <div className="p-2.5 rounded-lg bg-blue-100 dark:bg-blue-900/30">
              <CalendarCheck className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <div className="font-medium text-gray-900 dark:text-white">Mark Attendance</div>
              <div className="text-xs text-gray-500 dark:text-gray-400">Daily record</div>
            </div>
          </button>
          <button
            onClick={() => navigate('/examinations/new')}
            className="flex items-center gap-3 p-4 rounded-xl border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition text-left"
          >
            <div className="p-2.5 rounded-lg bg-purple-100 dark:bg-purple-900/30">
              <FileText className="w-5 h-5 text-purple-600 dark:text-purple-400" />
            </div>
            <div>
              <div className="font-medium text-gray-900 dark:text-white">New Exam</div>
              <div className="text-xs text-gray-500 dark:text-gray-400">Schedule exam</div>
            </div>
          </button>
        </div>
      </Card>
    </div>
  );
}