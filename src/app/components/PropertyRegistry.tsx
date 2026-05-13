import { useState } from 'react';
import { Search, Filter, Download, Eye, Edit } from 'lucide-react';
import { PropertyDetailModal } from './PropertyDetailModal';

export function PropertyRegistry() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterClassification, setFilterClassification] = useState('all');
  const [selectedProperty, setSelectedProperty] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleViewProperty = (property: any) => {
    setSelectedProperty(property);
    setIsModalOpen(true);
  };

  const handleEditProperty = (property: any) => {
    alert(`Editing property: ${property.arpNo}\n\nThis would open the assessment form with pre-filled data.`);
  };

  const properties = [
    {
      arpNo: 'ARP-2024-0156',
      pin: '04-019-04-012-001-0001',
      owner: 'Maria Clara',
      location: 'San Jose Street, Magarao',
      classification: 'Residential',
      area: 250,
      marketValue: 2500000,
      assessedValue: 500000,
      dateEncoded: '2024-12-10',
      status: 'Active'
    },
    {
      arpNo: 'ARP-2024-0155',
      pin: '13-001-02-005-003-0012',
      owner: 'Diwa Cruz',
      location: 'Santo Niño Zone 3, Magarao',
      classification: 'Agricultural',
      area: 5000,
      marketValue: 4250000,
      assessedValue: 1912500,
      dateEncoded: '2024-12-10',
      status: 'Active'
    },
    {
      arpNo: 'ARP-2024-0154',
      pin: '07-022-15-008-010-0005',
      owner: 'Sinag Sy',
      location: 'Centro Main Road, Magarao',
      classification: 'Commercial',
      area: 180,
      marketValue: 6400000,
      assessedValue: 3200000,
      dateEncoded: '2024-12-09',
      status: 'Active'
    },
    {
      arpNo: 'ARP-2024-0153',
      pin: '03-014-11-021-002-0034',
      owner: 'Bituin Paz',
      location: 'San Roque Lot 15, Magarao',
      classification: 'Residential',
      area: 320,
      marketValue: 1960000,
      assessedValue: 392000,
      dateEncoded: '2024-12-09',
      status: 'Active'
    },
    {
      arpNo: 'ARP-2024-0152',
      pin: '11-002-01-003-007-0009',
      owner: 'Ulan Vega',
      location: 'Santa Cruz Highway, Magarao',
      classification: 'Industrial',
      area: 1200,
      marketValue: 15000000,
      assessedValue: 7500000,
      dateEncoded: '2024-12-08',
      status: 'Active'
    }
  ];

  const filteredProperties = properties.filter(property => {
    const matchesSearch = property.owner.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         property.arpNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         property.pin.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterClassification === 'all' || property.classification === filterClassification;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl mb-2">Property Registry</h1>
        <p className="text-gray-600">Centralized database of all assessed properties</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="text-sm text-gray-600 mb-2">Total Properties</div>
          <div className="text-2xl">3,456</div>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="text-sm text-gray-600 mb-2">Total Market Value</div>
          <div className="text-2xl">₱12.8B</div>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="text-sm text-gray-600 mb-2">Total Assessed Value</div>
          <div className="text-2xl">₱8.2B</div>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="text-sm text-gray-600 mb-2">This Month</div>
          <div className="text-2xl text-green-600">+156</div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search by ARP, PIN, or Owner name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>
          
          <div className="flex gap-2">
            <select
              value={filterClassification}
              onChange={(e) => setFilterClassification(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              <option value="all">All Classifications</option>
              <option value="Residential">Residential</option>
              <option value="Agricultural">Agricultural</option>
              <option value="Commercial">Commercial</option>
              <option value="Industrial">Industrial</option>
            </select>
            
            <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
              <Filter className="w-5 h-5" />
              More Filters
            </button>
            
            <button className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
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
                <th className="text-left px-6 py-4 text-sm text-gray-600">ARP No.</th>
                <th className="text-left px-6 py-4 text-sm text-gray-600">PIN</th>
                <th className="text-left px-6 py-4 text-sm text-gray-600">Owner</th>
                <th className="text-left px-6 py-4 text-sm text-gray-600">Location</th>
                <th className="text-left px-6 py-4 text-sm text-gray-600">Classification</th>
                <th className="text-left px-6 py-4 text-sm text-gray-600">Area (sqm)</th>
                <th className="text-left px-6 py-4 text-sm text-gray-600">Market Value</th>
                <th className="text-left px-6 py-4 text-sm text-gray-600">Assessed Value</th>
                <th className="text-left px-6 py-4 text-sm text-gray-600">Status</th>
                <th className="text-left px-6 py-4 text-sm text-gray-600">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredProperties.map((property) => (
                <tr key={property.arpNo} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm">{property.arpNo}</td>
                  <td className="px-6 py-4 text-sm">{property.pin}</td>
                  <td className="px-6 py-4 text-sm">{property.owner}</td>
                  <td className="px-6 py-4 text-sm">{property.location}</td>
                  <td className="px-6 py-4">
                    <span className="text-xs px-3 py-1 rounded-full bg-green-100 text-green-800">
                      {property.classification}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm">{property.area.toLocaleString()}</td>
                  <td className="px-6 py-4 text-sm">₱{property.marketValue.toLocaleString()}</td>
                  <td className="px-6 py-4 text-sm">₱{property.assessedValue.toLocaleString()}</td>
                  <td className="px-6 py-4">
                    <span className="text-xs px-3 py-1 rounded-full bg-blue-100 text-blue-800">
                      {property.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <button 
                        onClick={() => handleViewProperty(property)}
                        className="p-2 hover:bg-gray-100 rounded transition-colors" 
                        title="View"
                      >
                        <Eye className="w-4 h-4 text-gray-600" />
                      </button>
                      <button 
                        onClick={() => handleEditProperty(property)}
                        className="p-2 hover:bg-gray-100 rounded transition-colors" 
                        title="Edit"
                      >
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

      {/* Property Detail Modal */}
      <PropertyDetailModal 
        property={selectedProperty}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
}