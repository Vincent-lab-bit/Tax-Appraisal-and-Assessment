import { Plus, Trash2 } from 'lucide-react';

interface LandAppraisalProps {
  formData: any;
  setFormData: (data: any) => void;
}

export function LandAppraisal({ formData, setFormData }: LandAppraisalProps) {
  const addRow = () => {
    setFormData({
      ...formData,
      landEntries: [
        ...formData.landEntries,
        { classification: '', subclass: '', area: 0, actualUse: '', unitValue: 0, marketValue: 0 }
      ]
    });
  };

  const removeRow = (index: number) => {
    const newEntries = formData.landEntries.filter((_: any, i: number) => i !== index);
    setFormData({ ...formData, landEntries: newEntries });
  };

  const updateEntry = (index: number, field: string, value: any) => {
    const newEntries = [...formData.landEntries];
    newEntries[index] = { ...newEntries[index], [field]: value };
    
    // Auto-calculate market value
    if (field === 'area' || field === 'unitValue') {
      const area = field === 'area' ? parseFloat(value) || 0 : newEntries[index].area;
      const unitValue = field === 'unitValue' ? parseFloat(value) || 0 : newEntries[index].unitValue;
      newEntries[index].marketValue = area * unitValue;
    }
    
    setFormData({ ...formData, landEntries: newEntries });
  };

  const classifications = [
    'Residential',
    'Agricultural',
    'Commercial',
    'Industrial',
    'Mineral',
    'Timberland'
  ];

  const getTotalArea = () => {
    return formData.landEntries.reduce((sum: number, entry: any) => sum + (parseFloat(entry.area) || 0), 0);
  };

  const getTotalMarketValue = () => {
    return formData.landEntries.reduce((sum: number, entry: any) => sum + (entry.marketValue || 0), 0);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3>Land Appraisal Details</h3>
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
              <th className="px-4 py-3 text-left text-sm border-r border-gray-300">Classification <span className="text-red-500">*</span></th>
              <th className="px-4 py-3 text-left text-sm border-r border-gray-300">Sub-class</th>
              <th className="px-4 py-3 text-left text-sm border-r border-gray-300">Area (sqm) <span className="text-red-500">*</span></th>
              <th className="px-4 py-3 text-left text-sm border-r border-gray-300">Actual Use</th>
              <th className="px-4 py-3 text-left text-sm border-r border-gray-300">Unit Value (₱/sqm) <span className="text-red-500">*</span></th>
              <th className="px-4 py-3 text-left text-sm border-r border-gray-300">Market Value (₱)</th>
              <th className="px-4 py-3 text-center text-sm w-20">Action</th>
            </tr>
          </thead>
          <tbody>
            {formData.landEntries.map((entry: any, index: number) => (
              <tr key={index} className="border-t border-gray-300 hover:bg-gray-50">
                <td className="px-2 py-2 border-r border-gray-300">
                  <select
                    value={entry.classification}
                    onChange={(e) => updateEntry(index, 'classification', e.target.value)}
                    className="w-full px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-green-500"
                  >
                    <option value="">Select</option>
                    {classifications.map((cls) => (
                      <option key={cls} value={cls}>{cls}</option>
                    ))}
                  </select>
                </td>
                <td className="px-2 py-2 border-r border-gray-300">
                  <input
                    type="text"
                    value={entry.subclass}
                    onChange={(e) => updateEntry(index, 'subclass', e.target.value)}
                    className="w-full px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-green-500"
                    placeholder="e.g., Class A"
                  />
                </td>
                <td className="px-2 py-2 border-r border-gray-300">
                  <input
                    type="number"
                    value={entry.area || ''}
                    onChange={(e) => updateEntry(index, 'area', e.target.value)}
                    className="w-full px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-green-500"
                    placeholder="0"
                    step="0.01"
                  />
                </td>
                <td className="px-2 py-2 border-r border-gray-300">
                  <input
                    type="text"
                    value={entry.actualUse}
                    onChange={(e) => updateEntry(index, 'actualUse', e.target.value)}
                    className="w-full px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-green-500"
                    placeholder="e.g., Residential"
                  />
                </td>
                <td className="px-2 py-2 border-r border-gray-300">
                  <input
                    type="number"
                    value={entry.unitValue || ''}
                    onChange={(e) => updateEntry(index, 'unitValue', e.target.value)}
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
                    disabled={formData.landEntries.length === 1}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
            
            {/* Totals Row */}
            <tr className="bg-green-100 border-t-2 border-green-600">
              <td className="px-4 py-3 text-right" colSpan={2}>
                <strong>TOTALS:</strong>
              </td>
              <td className="px-4 py-3">
                <strong>{getTotalArea().toLocaleString()} sqm</strong>
              </td>
              <td className="px-4 py-3 border-r border-gray-300" colSpan={2}></td>
              <td className="px-4 py-3 text-right" colSpan={2}>
                <strong>₱{getTotalMarketValue().toLocaleString()}</strong>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <p className="text-sm text-blue-800">
          <strong>Schedule of Market Values (SMV):</strong> Unit values should be based on your LGU's approved SMV ordinance. 
          Market Value is automatically calculated as Area × Unit Value.
        </p>
      </div>
    </div>
  );
}
