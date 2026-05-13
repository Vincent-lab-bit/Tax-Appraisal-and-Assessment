import { useState } from 'react';
import { Search, Filter, Download, Plus, MapPin, Edit, Eye } from 'lucide-react';

export function Properties() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');

  const properties = [
    {
      id: 'TC-2024-001234',
      owner: 'Juan Dela Cruz',
      address: '123 Rizal Street, Barangay San Jose',
      type: 'Residential',
      area: '250 sqm',
      assessedValue: 1500000,
      taxDue: 45000,
      status: 'Paid'
    },
    {
      id: 'TC-2024-001198',
      owner: 'Maria Santos',
      address: '456 Bonifacio Avenue, Barangay Centro',
      type: 'Commercial',
      area: '180 sqm',
      assessedValue: 3200000,
      taxDue: 96000,
      status: 'Paid'
    },
    {
      id: 'TC-2024-001167',
      owner: 'Pedro Garcia',
      address: '789 Mabini Road, Barangay Poblacion',
      type: 'Residential',
      area: '320 sqm',
      assessedValue: 2100000,
      taxDue: 63000,
      status: 'Pending'
    },
    {
      id: 'TC-2024-001145',
      owner: 'Ana Reyes',
      address: '321 Luna Street, Barangay Santo Niño',
      type: 'Residential',
      area: '200 sqm',
      assessedValue: 1250000,
      taxDue: 37500,
      status: 'Paid'
    },
    {
      id: 'TC-2024-001089',
      owner: 'Carlos Mendoza',
      address: '654 Del Pilar Avenue, Barangay San Roque',
      type: 'Commercial',
      area: '450 sqm',
      assessedValue: 5800000,
      taxDue: 174000,
      status: 'Overdue'
    },
    {
      id: 'TC-2024-001056',
      owner: 'Rosa Martinez',
      address: '987 Quirino Highway, Barangay Santa Cruz',
      type: 'Industrial',
      area: '850 sqm',
      assessedValue: 7500000,
      taxDue: 225000,
      status: 'Pending'
    }
  ];

  const filteredProperties = properties.filter(property => {
    const matchesSearch = property.owner.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         property.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         property.address.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterType === 'all' || property.type === filterType;
    return matchesSearch && matchesFilter;
  });

  const getStatusClass = (status: string) => {
    switch (status) {
      case 'Paid':
        return 'bg-green-100 text-green-800';
      case 'Pending':
        return 'bg-orange-100 text-orange-800';
      case 'Overdue':
        return 'bg-red-100 text-red-800';
      default:
        return '';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl mb-2">Properties</h1>
          <p className="text-gray-600">Manage and view all registered properties</p>
        </div>
        <button className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors">
          <Plus className="w-5 h-5" />
          Add Property
        </button>
      </div>

      {/* Filters and Search */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search by owner, property ID, or address..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          
          <div className="flex gap-2">
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              <option value="all">All Types</option>
              <option value="Residential">Residential</option>
              <option value="Commercial">Commercial</option>
              <option value="Industrial">Industrial</option>
              <option value="Agricultural">Agricultural</option>
            </select>
            
            <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
              <Filter className="w-5 h-5" />
              More Filters
            </button>
            
            <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
              <Download className="w-5 h-5" />
              Export
            </button>
          </div>
        </div>
      </div>

      {/* Properties Table */}
      <div className="bg-white rounded-lg shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left px-6 py-4 text-sm text-gray-600">Property ID</th>
                <th className="text-left px-6 py-4 text-sm text-gray-600">Owner</th>
                <th className="text-left px-6 py-4 text-sm text-gray-600">Address</th>
                <th className="text-left px-6 py-4 text-sm text-gray-600">Type</th>
                <th className="text-left px-6 py-4 text-sm text-gray-600">Area</th>
                <th className="text-left px-6 py-4 text-sm text-gray-600">Assessed Value</th>
                <th className="text-left px-6 py-4 text-sm text-gray-600">Tax Due</th>
                <th className="text-left px-6 py-4 text-sm text-gray-600">Status</th>
                <th className="text-left px-6 py-4 text-sm text-gray-600">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredProperties.map((property) => (
                <tr key={property.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm">{property.id}</td>
                  <td className="px-6 py-4 text-sm">{property.owner}</td>
                  <td className="px-6 py-4 text-sm max-w-xs">
                    <div className="flex items-start gap-2">
                      <MapPin className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
                      <span className="line-clamp-2">{property.address}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm">{property.type}</td>
                  <td className="px-6 py-4 text-sm">{property.area}</td>
                  <td className="px-6 py-4 text-sm">₱{property.assessedValue.toLocaleString()}</td>
                  <td className="px-6 py-4 text-sm">₱{property.taxDue.toLocaleString()}</td>
                  <td className="px-6 py-4">
                    <span className={`text-xs px-3 py-1 rounded-full ${getStatusClass(property.status)}`}>
                      {property.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <button className="p-2 hover:bg-gray-100 rounded transition-colors" title="View">
                        <Eye className="w-4 h-4 text-gray-600" />
                      </button>
                      <button className="p-2 hover:bg-gray-100 rounded transition-colors" title="Edit">
                        <Edit className="w-4 h-4 text-gray-600" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {/* Pagination */}
        <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-between">
          <div className="text-sm text-gray-600">
            Showing {filteredProperties.length} of {properties.length} properties
          </div>
          <div className="flex gap-2">
            <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
              Previous
            </button>
            <button className="px-4 py-2 bg-green-600 text-white rounded-lg">1</button>
            <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">2</button>
            <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">3</button>
            <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}