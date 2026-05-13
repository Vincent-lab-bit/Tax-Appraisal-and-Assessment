interface LocationBoundariesProps {
  formData: any;
  setFormData: (data: any) => void;
}

export function LocationBoundaries({ formData, setFormData }: LocationBoundariesProps) {
  const handleChange = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value });
  };

  const provinces = ['Camarines Sur', 'Batangas', 'Laguna', 'Cavite', 'Quezon'];

  return (
    <div className="space-y-6">
      <div>
        <h3 className="mb-4">Location Details</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm mb-2">Province <span className="text-red-500">*</span></label>
            <select
              value={formData.province}
              onChange={(e) => handleChange('province', e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              required
            >
              <option value="">Select Province</option>
              {provinces.map((prov) => (
                <option key={prov} value={prov}>{prov}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm mb-2">Municipality/City <span className="text-red-500">*</span></label>
            <input
              type="text"
              value="Magarao"
              disabled
              className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-100"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm mb-2">Street / Specific Location <span className="text-red-500">*</span></label>
            <input
              type="text"
              value={formData.street}
              onChange={(e) => handleChange('street', e.target.value)}
              placeholder="e.g., Main Road, Zone 3, Purok 5"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              required
            />
          </div>
        </div>
      </div>

      <div>
        <h3 className="mb-4">Property Boundaries</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm mb-2">North Boundary <span className="text-red-500">*</span></label>
            <input
              type="text"
              value={formData.northBoundary}
              onChange={(e) => handleChange('northBoundary', e.target.value)}
              placeholder="e.g., J. Dela Cruz Property"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm mb-2">South Boundary <span className="text-red-500">*</span></label>
            <input
              type="text"
              value={formData.southBoundary}
              onChange={(e) => handleChange('southBoundary', e.target.value)}
              placeholder="e.g., Provincial Road"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm mb-2">East Boundary <span className="text-red-500">*</span></label>
            <input
              type="text"
              value={formData.eastBoundary}
              onChange={(e) => handleChange('eastBoundary', e.target.value)}
              placeholder="e.g., M. Santos Property"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm mb-2">West Boundary <span className="text-red-500">*</span></label>
            <input
              type="text"
              value={formData.westBoundary}
              onChange={(e) => handleChange('westBoundary', e.target.value)}
              placeholder="e.g., Creek"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              required
            />
          </div>
        </div>
      </div>
    </div>
  );
}
