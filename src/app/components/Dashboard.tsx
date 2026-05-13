import { Building2, FileText, CheckCircle, Clock, TrendingUp, AlertCircle } from 'lucide-react';
import { StatCard } from './StatCard';
import { RecentAssessments } from './RecentAssessments';
import { AssessmentsByClassification } from './AssessmentsByClassification';
import { MonthlyAssessments } from './MonthlyAssessments';

export function Dashboard() {
  const stats = [
    {
      title: 'Total Properties',
      value: '3,456',
      change: '',
      trend: 'up' as const,
      icon: Building2,
      color: 'green'
    },


    {
      title: 'Total Assessed Value',
      value: '₱8.2B',
      change: '+12.5% from last year',
      trend: 'up' as const,
      icon: TrendingUp,
      color: 'emerald'
    },
    {
      title: 'Completed Assessments',
      value: '3,124',
      change: '90.4% completion rate',
      trend: 'up' as const,
      icon: CheckCircle,
      color: 'teal'
    },
    {
      title: 'Pending Assessments',
      value: '332',
      change: 'Awaiting appraisal',
      trend: 'neutral' as const,
      icon: Clock,
      color: 'lime'
    }
  ];

  const alerts = [
    {
      id: 1,
      message: '45 properties pending field appraisal in Magarao',
      type: 'warning',
      time: '2 hours ago'
    },
    {
      id: 2,
      message: 'Annual general revision period starts in 30 days',
      type: 'info',
      time: '1 day ago'
    },
    {
      id: 3,
      message: '78 new property registrations submitted this week',
      type: 'info',
      time: '2 days ago'
    }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl mb-2">Assessment Dashboard</h1>
        <p className="text-gray-600">Magarao Office - Tax & Fees - Property Assessment Module</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <StatCard key={index} {...stat} />
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <MonthlyAssessments />
        <AssessmentsByClassification />
      </div>

      {/* Recent Activity and Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <RecentAssessments />
        </div>
        
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center gap-2 mb-4">
            <AlertCircle className="w-5 h-5 text-orange-600" />
            <h3>System Alerts</h3>
          </div>
          <div className="space-y-4">
            {alerts.map((alert) => (
              <div
                key={alert.id}
                className={`p-4 rounded-lg border-l-4 ${
                  alert.type === 'warning'
                    ? 'bg-orange-50 border-orange-500'
                    : 'bg-green-50 border-green-500'
                }`}
              >
                <p className="text-sm mb-1">{alert.message}</p>
                <p className="text-xs text-gray-500">{alert.time}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}