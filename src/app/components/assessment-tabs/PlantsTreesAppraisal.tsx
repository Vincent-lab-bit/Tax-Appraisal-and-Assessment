import { Plus, Trash2 } from 'lucide-react';

interface PlantsTreesAppraisalProps {
  formData: any;
  setFormData: (data: any) => void;
}

export function PlantsTreesAppraisal({ formData, setFormData }: PlantsTreesAppraisalProps) {
  const addRow = () => {
    setFormData({
      ...formData,
      plantEntries: [
        ...formData.plantEntries,
        { productClass: '', areaPlanted: 0, totalNumber: 0, nonFruitBearing: 0, fruitBearing: 0, age: '', unitPrice: 0, marketValue: 0 }
      ]
    });
  };

  const removeRow = (index: number) => {
    const newEntries = formData.plantEntries.filter((_: any, i: number) => i !== index);
    setFormData({ ...formData, plantEntries: newEntries });
  };

  const updateEntry = (index: number, field: string, value: any) => {
    const newEntries = [...formData.plantEntries];
    newEntries[index] = { ...newEntries[index], [field]: value };
    
    // Auto-calculate market value
    if (field === 'totalNumber' || field === 'unitPrice') {
      const totalNumber = field === 'totalNumber' ? parseFloat(value) || 0 : newEntries[index].totalNumber;
      const unitPrice = field === 'unitPrice' ? parseFloat(value) || 0 : newEntries[index].unitPrice;
      newEntries[index].marketValue = totalNumber * unitPrice;
    }
    
    setFormData({ ...formData, plantEntries: newEntries });
  };

  const productClasses = [
    'Coconut',
    'Mango',
    'Banana',
    'Coffee',
    'Cacao',
    'Rubber',
    'Bamboo',
    'Fruit Trees',
    'Other'
  ];

  const getTotalMarketValue = () => {
    return formData.plantEntries.reduce((sum: number, entry: any) => sum + (entry.marketValue || 0), 0);
  };

  const getTotalNumber = () => {
    return formData.plantEntries.reduce((sum: number, entry: any) => sum + (parseFloat(entry.totalNumber) || 0), 0);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3>Plants & Trees Appraisal</h3>
        <button
          onClick={addRow}
          className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Add Row
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border border-gray-300">
          <thead className="bg-green-50">
            <tr>
              <th className="px-4 py-3 text-left text-sm border-r border-gray-300">Product Class</th>
              <th className="px-4 py-3 text-left text-sm border-r border-gray-300">Area Planted (ha)</th>
              <th className="px-4 py-3 text-left text-sm border-r border-gray-300">Total Number</th>
              <th className="px-4 py-3 text-left text-sm border-r border-gray-300">Non-Fruit Bearing</th>
              <th className="px-4 py-3 text-left text-sm border-r border-gray-300">Fruit Bearing</th>
              <th className="px-4 py-3 text-left text-sm border-r border-gray-300">Age/Years</th>
              <th className="px-4 py-3 text-left text-sm border-r border-gray-300">Unit Price (₱)</th>
              <th className="px-4 py-3 text-left text-sm border-r border-gray-300">Market Value (₱)</th>
              <th className="px-4 py-3 text-center text-sm w-20">Action</th>
            </tr>
          </thead>
          <tbody>
            {formData.plantEntries.map((entry: any, index: number) => (
              <tr key={index} className="border-t border-gray-300 hover:bg-gray-50">
                <td className="px-2 py-2 border-r border-gray-300">
                  <select
                    value={entry.productClass}
                    onChange={(e) => updateEntry(index, 'productClass', e.target.value)}
                    className="w-full px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-green-500"
                  >
                    <option value="">Select</option>
                    {productClasses.map((cls) => (
                      <option key={cls} value={cls}>{cls}</option>
                    ))}
                  </select>
                </td>
                <td className="px-2 py-2 border-r border-gray-300">
                  <input
                    type="number"
                    value={entry.areaPlanted || ''}
                    onChange={(e) => updateEntry(index, 'areaPlanted', e.target.value)}
                    className="w-full px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-green-500"
                    placeholder="0"
                    step="0.01"
                  />
                </td>
                <td className="px-2 py-2 border-r border-gray-300">
                  <input
                    type="number"
                    value={entry.totalNumber || ''}
                    onChange={(e) => updateEntry(index, 'totalNumber', e.target.value)}
                    className="w-full px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-green-500"
                    placeholder="0"
                  />
                </td>
                <td className="px-2 py-2 border-r border-gray-300">
                  <input
                    type="number"
                    value={entry.nonFruitBearing || ''}
                    onChange={(e) => updateEntry(index, 'nonFruitBearing', e.target.value)}
                    className="w-full px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-green-500"
                    placeholder="0"
                  />
                </td>
                <td className="px-2 py-2 border-r border-gray-300">
                  <input
                    type="number"
                    value={entry.fruitBearing || ''}
                    onChange={(e) => updateEntry(index, 'fruitBearing', e.target.value)}
                    className="w-full px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-green-500"
                    placeholder="0"
                  />
                </td>
                <td className="px-2 py-2 border-r border-gray-300">
                  <input
                    type="text"
                    value={entry.age}
                    onChange={(e) => updateEntry(index, 'age', e.target.value)}
                    className="w-full px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-green-500"
                    placeholder="e.g., 5-10"
                  />
                </td>
                <td className="px-2 py-2 border-r border-gray-300">
                  <input
                    type="number"
                    value={entry.unitPrice || ''}
                    onChange={(e) => updateEntry(index, 'unitPrice', e.target.value)}
                    className="w-full px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-green-500"
                    placeholder="0"
                    step="0.01"
                  />
                </td>
                <td className="px-2 py-2 border-r border-gray-300">
                  <input
                    type="text"
                    value={entry.marketValue ? `₱${entry.marketValue.toLocaleString()}` : '₱0'}
                    disabled
                    className="w-full px-2 py-1 bg-gray-100 border border-gray-300 rounded text-right"
                  />
                </td>
                <td className="px-2 py-2 text-center">
                  <button
                    onClick={() => removeRow(index)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded transition-colors"
                    disabled={formData.plantEntries.length === 1}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
            
            {/* Totals Row */}
            <tr className="bg-green-100 border-t-2 border-green-600">
              <td className="px-4 py-3 text-right">
                <strong>TOTALS:</strong>
              </td>
              <td className="px-4 py-3 border-r border-gray-300"></td>
              <td className="px-4 py-3">
                <strong>{getTotalNumber()}</strong>
              </td>
              <td className="px-4 py-3 border-r border-gray-300" colSpan={4}></td>
              <td className="px-4 py-3 text-right" colSpan={2}>
                <strong>₱{getTotalMarketValue().toLocaleString()}</strong>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <p className="text-sm text-blue-800">
          <strong>Note:</strong> This section is optional for properties without plants or trees. 
          Unit prices should follow the approved valuation schedule for agricultural products.
        </p>
      </div>
    </div>
  );
}
