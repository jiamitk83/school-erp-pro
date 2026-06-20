import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  UserCog, 
  Calendar, 
  CreditCard, 
  FileText, 
  BarChart3, 
  Settings, 
  School,
  BookOpen,
  UserCheck,
  FileBarChart,
  MessageSquare,
  Briefcase,
  Wallet,
  ChevronDown,
  ChevronRight,
} from 'lucide-react';
import { useState } from 'react';

interface NavItem {
  label: string;
  to?: string;
  icon: React.ReactNode;
  roles?: string[];
  children?: NavItem[];
}

function NavLink({ item, expanded, onToggle }: { item: NavItem; expanded?: boolean; onToggle?: () => void }) {
  const location = useLocation();
  const hasChildren = item.children && item.children.length > 0;
  const isActive = item.to 
    ? location.pathname === item.to || (item.to !== '/' && location.pathname.startsWith(item.to))
    : false;
  const isChildActive = item.children?.some(child => child.to && location.pathname.startsWith(child.to));

  if (hasChildren) {
    return (
      <div>
        <button
          onClick={onToggle}
          className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-sm font-medium transition ${
            isChildActive ? 'bg-indigo-50 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-400' : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
          }`}
        >
          <div className="flex items-center gap-3">
            {item.icon}
            <span>{item.label}</span>
          </div>
          {expanded ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
        </button>
        {expanded && item.children && (
          <div className="ml-6 mt-1 space-y-1">
            {item.children.map((child) => (
              child.to && (
                <NavLink key={child.to} item={child} />
              )
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <Link
      to={item.to!}
      className={`flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-medium transition ${
        isActive
          ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/25'
          : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
      }`}
    >
      {item.icon}
      <span>{item.label}</span>
    </Link>
  );
}

export function Sidebar() {
  const location = useLocation();
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set());

  const navItems: NavItem[] = [
    { label: 'Dashboard', to: '/dashboard', icon: <LayoutDashboard className="w-5 h-5" /> },
    { 
      label: 'Students', 
      to: '/students', 
      icon: <Users className="w-5 h-5" />,
      children: [
        { label: 'All Students', to: '/students', icon: <Users className="w-4 h-4" /> },
        { label: 'Add Student', to: '/students/new', icon: <UserCog className="w-4 h-4" /> },
      ]
    },
    { 
      label: 'Teachers', 
      to: '/teachers', 
      icon: <UserCog className="w-5 h-5" />,
      children: [
        { label: 'All Teachers', to: '/teachers', icon: <UserCog className="w-4 h-4" /> },
        { label: 'Add Teacher', to: '/teachers/new', icon: <UserCog className="w-4 h-4" /> },
      ]
    },
    { label: 'Parents', to: '/parents', icon: <Users className="w-5 h-5" /> },
    { 
      label: 'Attendance', 
      to: '/attendance', 
      icon: <Calendar className="w-5 h-5" />,
      children: [
        { label: 'Daily', to: '/attendance', icon: <Calendar className="w-4 h-4" /> },
        { label: 'Mark Attendance', to: '/attendance/new', icon: <UserCheck className="w-4 h-4" /> },
        { label: 'Reports', to: '/attendance/reports', icon: <FileBarChart className="w-4 h-4" /> },
      ]
    },
    { 
      label: 'Examinations', 
      to: '/examinations', 
      icon: <BookOpen className="w-5 h-5" />,
      children: [
        { label: 'All Exams', to: '/examinations', icon: <BookOpen className="w-4 h-4" /> },
        { label: 'Schedule', to: '/examinations/schedule', icon: <Calendar className="w-4 h-4" /> },
      ]
    },
    { label: 'Marks', to: '/marks', icon: <FileText className="w-5 h-5" /> },
    { 
      label: 'Fees', 
      to: '/fees', 
      icon: <CreditCard className="w-5 h-5" />,
      children: [
        { label: 'Fee Structure', to: '/fees/structure', icon: <CreditCard className="w-4 h-4" /> },
        { label: 'Collections', to: '/fees/collections', icon: <CreditCard className="w-4 h-4" /> },
      ]
    },
    { 
      label: 'Reports', 
      to: '/reports', 
      icon: <BarChart3 className="w-5 h-5" />,
      children: [
        { label: 'Student Reports', to: '/reports/students', icon: <FileBarChart className="w-4 h-4" /> },
        { label: 'Attendance', to: '/reports/attendance', icon: <FileBarChart className="w-4 h-4" /> },
        { label: 'Examinations', to: '/reports/examinations', icon: <FileBarChart className="w-4 h-4" /> },
        { label: 'Fees', to: '/reports/fees', icon: <FileBarChart className="w-4 h-4" /> },
      ]
    },
    { label: 'Notice Board', to: '/notices', icon: <MessageSquare className="w-5 h-5" /> },
    { 
      label: 'HR', 
      to: '/hr', 
      icon: <Briefcase className="w-5 h-5" />,
      children: [
        { label: 'Employees', to: '/hr/employees', icon: <Users className="w-4 h-4" /> },
        { label: 'Attendance', to: '/hr/attendance', icon: <Calendar className="w-4 h-4" /> },
      ]
    },
    { label: 'Finance', to: '/finance', icon: <Wallet className="w-5 h-5" /> },
    { label: 'Settings', to: '/settings', icon: <Settings className="w-5 h-5" /> },
  ];

  const toggleExpand = (label: string) => {
    const newExpanded = new Set(expandedItems);
    if (newExpanded.has(label)) {
      newExpanded.delete(label);
    } else {
      newExpanded.add(label);
    }
    setExpandedItems(newExpanded);
  };

  return (
    <aside className="hidden lg:block w-64 h-screen overflow-y-auto border-r border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900">
      <div className="p-5 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center">
            <School className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="font-bold text-gray-900 dark:text-white">School ERP</h1>
            <p className="text-xs text-gray-500 dark:text-gray-400">Academic Year 2025-26</p>
          </div>
        </div>
      </div>

      <nav className="p-4 space-y-1">
        {navItems.map((item) => (
          <NavLink
            key={item.label}
            item={item}
            expanded={expandedItems.has(item.label)}
            onToggle={() => toggleExpand(item.label)}
          />
        ))}
      </nav>
    </aside>
  );
}