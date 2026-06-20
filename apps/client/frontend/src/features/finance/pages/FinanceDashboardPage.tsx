import { Wallet, TrendingUp, TrendingDown, Calendar, Download } from 'lucide-react';
import { Card } from '@/components/common/Card';
import { Button } from '@/components/common/Button';

const incomeData = [
  { month: 'Jan', amount: 45000 },
  { month: 'Feb', amount: 52000 },
  { month: 'Mar', amount: 48000 },
  { month: 'Apr', amount: 55000 },
];

export function FinanceDashboardPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Finance</h1>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Financial tracking and reports</p>
        </div>
        <Button variant="outline">
          <Download className="w-4 h-4 mr-2" />
          Export Report
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-lg bg-emerald-100 dark:bg-emerald-900/30">
              <TrendingUp className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Total Income</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">$195,000</p>
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-lg bg-red-100 dark:bg-red-900/30">
              <TrendingDown className="w-5 h-5 text-red-600 dark:text-red-400" />
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Total Expenses</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">$82,500</p>
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-lg bg-indigo-100 dark:bg-indigo-900/30">
              <Wallet className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Net Balance</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">$112,500</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Income/Expense Table */}
      <Card>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Monthly Overview</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200 dark:border-gray-700">
                <th className="text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase pb-3">Month</th>
                <th className="text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase pb-3">Income</th>
                <th className="text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase pb-3">Expenses</th>
                <th className="text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase pb-3">Net</th>
              </tr>
            </thead>
            <tbody>
              {incomeData.map((item, idx) => (
                <tr key={item.month} className="border-t border-gray-100 dark:border-gray-700">
                  <td className="py-3 font-medium text-gray-900 dark:text-white">{item.month}</td>
                  <td className="py-3 text-emerald-600">${item.amount.toLocaleString()}</td>
                  <td className="py-3 text-red-600">$15,000</td>
                  <td className="py-3 font-medium text-gray-900 dark:text-white">${(item.amount - 15000).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}