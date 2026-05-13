import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

export function AssessmentsByClassification() {
  const data = [
    { name: 'Residential', value: 2145, color: '#16a34a' },
    { name: 'Agricultural', value: 856, color: '#10b981' },
    { name: 'Commercial', value: 312, color: '#14b8a6' },
    { name: 'Industrial', value: 143, color: '#84cc16' },
  ];

  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <h3 className="mb-6">Properties by Classification</h3>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
            outerRadius={100}
            fill="#8884d8"
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
