import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, PieChart, Pie, Cell } from 'recharts';
import { Download, Calendar, FileText, TrendingUp } from 'lucide-react';

export function Reports() {
  const assessmentsByBarangay = [
    { barangay: 'Zone 1', properties: 645, assessedValue: 1850000000 },
    { barangay: 'Zone 2', properties: 532, assessedValue: 1420000000 },
    { barangay: 'Zone 3', properties: 478, assessedValue: 2100000000 },
    { barangay: 'Zone 4', properties: 412, assessedValue: 980000000 },
    { barangay: 'Zone 5', properties: 389, assessedValue: 1250000000 },
  ];

  const classificationData = [
    { name: 'Residential', value: 2145, assessedValue: 4200000000, color: '#16a34a' },
    { name: 'Agricultural', value: 856, assessedValue: 2100000000, color: '#10b981' },
    { name: 'Commercial', value: 312, assessedValue: 1500000000, color: '#14b8a6' },
    { name: 'Industrial', value: 143, assessedValue: 400000000, color: '#84cc16' },
  ];

  const yearlyGrowth = [
    { year: '2019', totalProperties: 2890, totalAssessed: 6500000000 },
    { year: '2020', totalProperties: 3012, totalAssessed: 6850000000 },
    { year: '2021', totalProperties: 3145, totalAssessed: 7200000000 },
    { year: '2022', totalProperties: 3289, totalAssessed: 7600000000 },
    { year: '2023', totalProperties: 3356, totalAssessed: 7950000000 },
    { year: '2024', totalProperties: 3456, totalAssessed: 8200000000 },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl mb-2">Reports & Analytics</h1>
          <p className="text-gray-600">Assessment performance and statistical reports</p>
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
            <Calendar className="w-5 h-5" />
            Date Range
          </button>
          <button className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors">
            <Download className="w-5 h-5" />
            Export All
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center gap-3 mb-2">
            <TrendingUp className="w-5 h-5 text-green-600" />
            <span className="text-sm text-gray-600">YoY Growth</span>
          </div>
          <div className="text-2xl mb-1">5.6%</div>
          <div className="text-xs text-green-600">Property registrations</div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center gap-3 mb-2">
            <FileText className="w-5 h-5 text-emerald-600" />
            <span className="text-sm text-gray-600">Avg Assessment Value</span>
          </div>
          <div className="text-2xl mb-1">₱2.37M</div>
          <div className="text-xs text-gray-600">Per property</div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center gap-3 mb-2">
            <FileText className="w-5 h-5 text-teal-600" />
            <span className="text-sm text-gray-600">Assessment Efficiency</span>
          </div>
          <div className="text-2xl mb-1">94.2%</div>
          <div className="text-xs text-green-600">Completion rate</div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center gap-3 mb-2">
            <TrendingUp className="w-5 h-5 text-lime-600" />
            <span className="text-sm text-gray-600">Revenue Potential</span>
          </div>
          <div className="text-2xl mb-1">₱82M</div>
          <div className="text-xs text-gray-600">Annual estimate</div>
        </div>
      </div>

      {/* Assessments by Barangay */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex items-center justify-between mb-6">
          <h3>Assessed Value by Zone (Magarao)</h3>
          <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500">
            <option>2024</option>
            <option>2023</option>
            <option>2022</option>
          </select>
        </div>
        <ResponsiveContainer width="100%" height={350}>
          <BarChart data={assessmentsByBarangay}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="barangay" />
            <YAxis tickFormatter={(value) => `₱${(value / 1000000000).toFixed(1)}B`} />
            <Tooltip formatter={(value) => `₱${Number(value).toLocaleString()}`} />
            <Legend />
            <Bar dataKey="assessedValue" fill="#16a34a" name="Assessed Value" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Classification and Growth */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h3 className="mb-6">Properties by Classification</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={classificationData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {classificationData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6">
          <h3 className="mb-6">Total Assessed Value Growth</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={yearlyGrowth}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="year" />
              <YAxis tickFormatter={(value) => `₱${(value / 1000000000).toFixed(1)}B`} />
              <Tooltip formatter={(value) => `₱${Number(value).toLocaleString()}`} />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="totalAssessed" 
                stroke="#16a34a" 
                strokeWidth={3}
                name="Total Assessed Value"
                dot={{ fill: '#16a34a', r: 5 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Available Reports */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h3 className="mb-6">Generate Official Reports</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { title: 'List of Properties per Zone', desc: 'Detailed property listing by location' },
            { title: 'Classification Summary Report', desc: 'Breakdown by property type' },
            { title: 'Total Assessed Value Report', desc: 'Municipality-wide assessment summary' },
            { title: 'Yearly Appraisal Updates', desc: 'Annual valuation changes' },
            { title: 'Tax Declaration Registry', desc: 'Complete tax declaration records' },
            { title: 'Assessment Roll (Official)', desc: 'Certified assessment roll for tax year' },
            { title: 'Transfer & Subdivision Log', desc: 'Property ownership changes' },
            { title: 'Delinquency Report', desc: 'Unpaid assessments summary' },
            { title: 'Executive Dashboard Report', desc: 'Summary for Mayor/Assessor/Treasurer' }
          ].map((report, index) => (
            <div key={index} className="p-4 border border-gray-200 rounded-lg hover:border-green-500 hover:bg-green-50 transition-colors cursor-pointer">
              <div className="flex items-start gap-3">
                <FileText className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                <div>
                  <div className="mb-1">{report.title}</div>
                  <p className="text-sm text-gray-600 mb-3">{report.desc}</p>
                  <button className="text-sm text-green-600 hover:text-green-800">
                    Generate PDF →
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}