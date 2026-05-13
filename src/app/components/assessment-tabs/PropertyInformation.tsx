interface PropertyInformationProps {
  formData: any;
  setFormData: (data: any) => void;
}

export function PropertyInformation({ formData, setFormData }: PropertyInformationProps) {
  const handleChange = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value });
  };

  const generatePIN = () => {
    const pin = `${String(Math.floor(Math.random() * 99)).padStart(2, '0')}-${String(Math.floor(Math.random() * 999)).padStart(3, '0')}-${String(Math.floor(Math.random() * 99)).padStart(2, '0')}-${String(Math.floor(Math.random() * 999)).padStart(3, '0')}-${String(Math.floor(Math.random() * 999)).padStart(3, '0')}-${String(Math.floor(Math.random() * 9999)).padStart(4, '0')}`;
    handleChange('pin', pin);
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="mb-4">Property Identification</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm mb-2">ARP No. <span className="text-red-500">*</span></label>
            <input
              type="text"
              value={formData.arpNo}
              onChange={(e) => handleChange('arpNo', e.target.value)}
              placeholder="e.g., ARP-2024-0001"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm mb-2">PIN (Property Identification Number) <span className="text-red-500">*</span></label>
            <div className="flex gap-2">
              <input
                type="text"
                value={formData.pin}
                onChange={(e) => handleChange('pin', e.target.value)}
                placeholder="e.g., 04-019-04-012-001-0001"
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                required
              />
              <button
                onClick={generatePIN}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
              >
                Generate
              </button>
            </div>
          </div>

          <div>
            <label className="block text-sm mb-2">OCT/TCT No.</label>
            <input
              type="text"
              value={formData.octTctNo}
              onChange={(e) => handleChange('octTctNo', e.target.value)}
              placeholder="e.g., TCT-12345"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

          <div>
            <label className="block text-sm mb-2">Lot No.</label>
            <input
              type="text"
              value={formData.lotNo}
              onChange={(e) => handleChange('lotNo', e.target.value)}
              placeholder="e.g., Lot 15, Block 3"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>
        </div>
      </div>

      <div>
        <h3 className="mb-4">Owner Information</h3>
        <div className="grid grid-cols-1 gap-4">
          <div>
            <label className="block text-sm mb-2">Owner Name <span className="text-red-500">*</span></label>
            <input
              type="text"
              value={formData.ownerName}
              onChange={(e) => handleChange('ownerName', e.target.value)}
              placeholder="Last Name, First Name, Middle Initial"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm mb-2">Owner Address <span className="text-red-500">*</span></label>
            <textarea
              value={formData.ownerAddress}
              onChange={(e) => handleChange('ownerAddress', e.target.value)}
              placeholder="Complete address"
              rows={3}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              required
            />
          </div>
        </div>
      </div>

      <div>
        <h3 className="mb-4">Administrator / Beneficial User (if different from owner)</h3>
        <div className="grid grid-cols-1 gap-4">
          <div>
            <label className="block text-sm mb-2">Administrator Name</label>
            <input
              type="text"
              value={formData.adminName}
              onChange={(e) => handleChange('adminName', e.target.value)}
              placeholder="Leave blank if same as owner"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

          <div>
            <label className="block text-sm mb-2">Administrator Address</label>
            <textarea
              value={formData.adminAddress}
              onChange={(e) => handleChange('adminAddress', e.target.value)}
              placeholder="Leave blank if same as owner"
              rows={2}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>
        </div>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <p className="text-sm text-blue-800">
          <strong>Note:</strong> Fields marked with <span className="text-red-500">*</span> are required. 
          The PIN can be auto-generated or manually entered. Ensure ARP and PIN are unique.
        </p>
      </div>
    </div>
  );
}