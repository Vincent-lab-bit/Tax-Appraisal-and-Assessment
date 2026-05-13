import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

export function TaxOverview() {
  const data = [
    { month: 'Jan', collected: 3800000, pending: 1200000 },
    { month: 'Feb', collected: 4200000, pending: 980000 },
    { month: 'Mar', collected: 3900000, pending: 1100000 },
    { month: 'Apr', collected: 4500000, pending: 850000 },
    { month: 'May', collected: 5100000, pending: 720000 },
    { month: 'Jun', collected: 4800000, pending: 890000 },
  ];

  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <h3 className="mb-6">Tax Collection Overview</h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis dataKey="month" />
          <YAxis tickFormatter={(value) => `₱${(value / 1000000).toFixed(1)}M`} />
          <Tooltip formatter={(value) => `₱${Number(value).toLocaleString()}`} />
          <Legend />
          <Bar dataKey="collected" fill="#16a34a" name="Collected" radius={[8, 8, 0, 0]} />
          <Bar dataKey="pending" fill="#f97316" name="Pending" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}