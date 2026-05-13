interface AssessmentSummaryProps {
  formData: any;
  setFormData: (data: any) => void;
}

export function AssessmentSummary({ formData, setFormData }: AssessmentSummaryProps) {
  const landTotal = formData.landEntries.reduce((sum: number, entry: any) => sum + (entry.marketValue || 0), 0);
  const plantTotal = formData.plantEntries.reduce((sum: number, entry: any) => sum + (entry.marketValue || 0), 0);
  const totalArea = formData.landEntries.reduce((sum: number, entry: any) => sum + (parseFloat(entry.area) || 0), 0);
  const totalMarketValue = landTotal + plantTotal;
  
  const handleAssessmentLevelChange = (level: number) => {
    const assessedValue = totalMarketValue * level;
    setFormData({
      ...formData,
      assessmentLevel: level,
      assessedValue: assessedValue
    });
  };

  const assessedValue = totalMarketValue * formData.assessmentLevel;
  const basicTax = assessedValue * 0.01; // 1% basic tax rate (example)
  const sef = basicTax * 0.01; // 1% SEF
  const totalTaxDue = basicTax + sef;

  const getClassificationFromData = () => {
    const firstEntry = formData.landEntries[0];
    return firstEntry?.classification || 'Residential';
  };

  const assessmentLevels = [
    { classification: 'Residential', level: 0.20 },
    { classification: 'Agricultural', level: 0.45 },
    { classification: 'Commercial', level: 0.50 },
    { classification: 'Industrial', level: 0.50 },
    { classification: 'Mineral', level: 0.50 },
    { classification: 'Timberland', level: 0.20 },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h3 className="mb-4">Property Summary</h3>
        <div className="bg-gray-50 rounded-lg p-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <div className="text-sm text-gray-600 mb-1">ARP No.</div>
              <div className="text-lg">{formData.arpNo || 'Not specified'}</div>
            </div>
            <div>
              <div className="text-sm text-gray-600 mb-1">PIN</div>
              <div className="text-lg">{formData.pin || 'Not specified'}</div>
            </div>
            <div>
              <div className="text-sm text-gray-600 mb-1">Owner</div>
              <div className="text-lg">{formData.ownerName || 'Not specified'}</div>
            </div>
            <div>
              <div className="text-sm text-gray-600 mb-1">Location</div>
              <div className="text-lg">{formData.street || 'Not specified'}, Magarao</div>
            </div>
          </div>
        </div>
      </div>

      <div>
        <h3 className="mb-4">Valuation Summary</h3>
        <div className="bg-white border border-gray-300 rounded-lg overflow-hidden">
          <table className="w-full">
            <tbody>
              <tr className="border-b border-gray-200">
                <td className="px-6 py-4">Total Land Area</td>
                <td className="px-6 py-4 text-right">{totalArea.toLocaleString()} sqm</td>
              </tr>
              <tr className="border-b border-gray-200 bg-gray-50">
                <td className="px-6 py-4">Land Market Value</td>
                <td className="px-6 py-4 text-right">₱{landTotal.toLocaleString()}</td>
              </tr>
              <tr className="border-b border-gray-200">
                <td className="px-6 py-4">Plants & Trees Market Value</td>
                <td className="px-6 py-4 text-right">₱{plantTotal.toLocaleString()}</td>
              </tr>
              <tr className="border-b-2 border-green-600 bg-green-50">
                <td className="px-6 py-4"><strong>Total Market Value (FMV)</strong></td>
                <td className="px-6 py-4 text-right text-lg"><strong>₱{totalMarketValue.toLocaleString()}</strong></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div>
        <h3 className="mb-4">Assessment Computation</h3>
        <div className="bg-white border border-gray-300 rounded-lg p-6 space-y-4">
          <div>
            <label className="block text-sm mb-2">Classification <span className="text-red-500">*</span></label>
            <div className="text-lg mb-2">{getClassificationFromData()}</div>
          </div>

          <div>
            <label className="block text-sm mb-2">Assessment Level <span className="text-red-500">*</span></label>
            <select
              value={formData.assessmentLevel}
              onChange={(e) => handleAssessmentLevelChange(parseFloat(e.target.value))}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              {assessmentLevels.map((level) => (
                <option key={level.classification} value={level.level}>
                  {level.classification} - {(level.level * 100)}%
                </option>
              ))}
            </select>
          </div>

          <div className="bg-gray-50 rounded-lg p-4 space-y-3">
            <div className="flex justify-between">
              <span className="text-sm text-gray-600">Fair Market Value (FMV)</span>
              <span>₱{totalMarketValue.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-gray-600">Assessment Level</span>
              <span>{(formData.assessmentLevel * 100)}%</span>
            </div>
            <div className="flex justify-between pt-3 border-t-2 border-green-600">
              <span className="text-lg"><strong>Assessed Value</strong></span>
              <span className="text-lg"><strong>₱{assessedValue.toLocaleString()}</strong></span>
            </div>
          </div>
        </div>
      </div>

      <div>
        <h3 className="mb-4">Estimated Tax Computation</h3>
        <div className="bg-white border border-gray-300 rounded-lg overflow-hidden">
          <table className="w-full">
            <tbody>
              <tr className="border-b border-gray-200">
                <td className="px-6 py-4">Basic Real Property Tax (1%)</td>
                <td className="px-6 py-4 text-right">₱{basicTax.toLocaleString()}</td>
              </tr>
              <tr className="border-b border-gray-200 bg-gray-50">
                <td className="px-6 py-4">Special Education Fund - SEF (1%)</td>
                <td className="px-6 py-4 text-right">₱{sef.toLocaleString()}</td>
              </tr>
              <tr className="bg-green-50 border-t-2 border-green-600">
                <td className="px-6 py-4"><strong>Total Tax Due (Annual)</strong></td>
                <td className="px-6 py-4 text-right text-lg"><strong>₱{totalTaxDue.toLocaleString()}</strong></td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="mt-3 text-sm text-gray-600">
          * Tax rates shown are for estimation purposes. Actual rates may vary based on LGU ordinances.
        </div>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h4 className="mb-2">Next Steps:</h4>
        <ul className="text-sm text-blue-800 space-y-1 list-disc list-inside">
          <li>Review all information for accuracy</li>
          <li>Click "Compute Assessment" to finalize calculations</li>
          <li>Generate Notice of Assessment for property owner</li>
          <li>Submit to Treasurer's Office for billing and collection</li>
        </ul>
      </div>
    </div>
  );
}