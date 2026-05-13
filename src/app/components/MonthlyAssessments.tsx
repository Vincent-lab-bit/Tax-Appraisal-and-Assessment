import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

export function MonthlyAssessments() {
  const data = [
    { month: 'Jan', assessed: 245, pending: 32 },
    { month: 'Feb', assessed: 289, pending: 28 },
    { month: 'Mar', assessed: 312, pending: 41 },
    { month: 'Apr', assessed: 276, pending: 35 },
    { month: 'May', assessed: 298, pending: 29 },
    { month: 'Jun', assessed: 321, pending: 38 },
  ];

  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <h3 className="mb-6">Monthly Assessment Activity</h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="assessed" fill="#16a34a" name="Completed" radius={[8, 8, 0, 0]} />
          <Bar dataKey="pending" fill="#f59e0b" name="Pending" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
