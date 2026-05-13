import { RecentAssessments } from './RecentAssessments';


export function Dashboard() {





  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl mb-2">Assessment Dashboard</h1>
        <p className="text-gray-600">Magarao Office - Tax & Fees - Property Assessment Module</p>
      </div>



      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-3">
          <RecentAssessments />
        </div>
      </div>

    </div>
  );
}
