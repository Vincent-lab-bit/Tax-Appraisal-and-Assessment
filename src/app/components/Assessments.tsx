import { useState } from 'react';
import { FileText, Plus, Search, Download, Calendar } from 'lucide-react';

export function Assessments() {
  const assessments = [
    {
      id: 'ASSESS-2024-0089',
      propertyId: 'TC-2024-001234',
      owner: 'Juan Dela Cruz',
      propertyType: 'Residential',
      marketValue: 2000000,
      assessmentLevel: 0.20,
      assessedValue: 1500000,
      taxRate: 0.03,
      basicTax: 45000,
      specialEducationFund: 4500,
      totalTax: 49500,
      assessmentDate: '2024-01-15',
      effectivityYear: '2025',
      status: 'Active'
    },
    {
      id: 'ASSESS-2024-0088',
      propertyId: 'TC-2024-001198',
      owner: 'Maria Santos',
      propertyType: 'Commercial',
      marketValue: 4500000,
      assessmentLevel: 0.30,
      assessedValue: 3200000,
      taxRate: 0.03,
      basicTax: 96000,
      specialEducationFund: 9600,
      totalTax: 105600,
      assessmentDate: '2024-01-15',
      effectivityYear: '2025',
      status: 'Active'
    },
    {
      id: 'ASSESS-2024-0087',
      propertyId: 'TC-2024-001167',
      owner: 'Pedro Garcia',
      propertyType: 'Residential',
      marketValue: 2800000,
      assessmentLevel: 0.20,
      assessedValue: 2100000,
      taxRate: 0.03,
      basicTax: 63000,
      specialEducationFund: 6300,
      totalTax: 69300,
      assessmentDate: '2024-01-15',
      effectivityYear: '2025',
      status: 'Active'
    },
    {
      id: 'ASSESS-2024-0086',
      propertyId: 'TC-2024-001145',
      owner: 'Ana Reyes',
      propertyType: 'Residential',
      marketValue: 1650000,
      assessmentLevel: 0.20,
      assessedValue: 1250000,
      taxRate: 0.03,
      basicTax: 37500,
      specialEducationFund: 3750,
      totalTax: 41250,
      assessmentDate: '2024-01-15',
      effectivityYear: '2025',
      status: 'Active'
    }
  ];

  const [selectedAssessment, setSelectedAssessment] = useState(assessments[0]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl mb-2">Tax Assessments</h1>
          <p className="text-gray-600">Manage property tax assessments and valuations</p>
        </div>
        <button className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors">
          <Plus className="w-5 h-5" />
          New Assessment
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center gap-3 mb-2">
            <FileText className="w-5 h-5 text-green-600" />
            <span className="text-sm text-gray-600">Total Assessments</span>
          </div>
          <div className="text-2xl">2,847</div>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center gap-3 mb-2">
            <Calendar className="w-5 h-5 text-emerald-600" />
            <span className="text-sm text-gray-600">Current Year</span>
          </div>
          <div className="text-2xl">2025</div>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center gap-3 mb-2">
            <FileText className="w-5 h-5 text-teal-600" />
            <span className="text-sm text-gray-600">Pending Review</span>
          </div>
          <div className="text-2xl">156</div>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center gap-3 mb-2">
            <FileText className="w-5 h-5 text-lime-600" />
            <span className="text-sm text-gray-600">Total Assessed Value</span>
          </div>
          <div className="text-2xl">₱8.2B</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Assessments List */}
        <div className="lg:col-span-2 bg-white rounded-lg shadow-sm">
          <div className="p-6 border-b border-gray-200">
            <div className="flex gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search assessments..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>
              <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                <Download className="w-5 h-5" />
                Export
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="text-left px-6 py-4 text-sm text-gray-600">Assessment ID</th>
                  <th className="text-left px-6 py-4 text-sm text-gray-600">Property ID</th>
                  <th className="text-left px-6 py-4 text-sm text-gray-600">Owner</th>
                  <th className="text-left px-6 py-4 text-sm text-gray-600">Assessed Value</th>
                  <th className="text-left px-6 py-4 text-sm text-gray-600">Total Tax</th>
                  <th className="text-left px-6 py-4 text-sm text-gray-600">Actions</th>
                </tr>
              </thead>
              <tbody>
                {assessments.map((assessment) => (
                  <tr 
                    key={assessment.id} 
                    className={`border-b border-gray-100 hover:bg-gray-50 cursor-pointer ${
                      selectedAssessment.id === assessment.id ? 'bg-blue-50' : ''
                    }`}
                    onClick={() => setSelectedAssessment(assessment)}
                  >
                    <td className="px-6 py-4 text-sm">{assessment.id}</td>
                    <td className="px-6 py-4 text-sm">{assessment.propertyId}</td>
                    <td className="px-6 py-4 text-sm">{assessment.owner}</td>
                    <td className="px-6 py-4 text-sm">₱{assessment.assessedValue.toLocaleString()}</td>
                    <td className="px-6 py-4 text-sm">₱{assessment.totalTax.toLocaleString()}</td>
                    <td className="px-6 py-4">
                      <button className="text-sm text-green-600 hover:text-green-800">
                        View Details
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Assessment Details */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h3 className="mb-6">Assessment Details</h3>
          
          <div className="space-y-4">
            <div>
              <div className="text-sm text-gray-600 mb-1">Assessment ID</div>
              <div>{selectedAssessment.id}</div>
            </div>

            <div>
              <div className="text-sm text-gray-600 mb-1">Property ID</div>
              <div>{selectedAssessment.propertyId}</div>
            </div>

            <div>
              <div className="text-sm text-gray-600 mb-1">Owner Name</div>
              <div>{selectedAssessment.owner}</div>
            </div>

            <div>
              <div className="text-sm text-gray-600 mb-1">Property Type</div>
              <div>{selectedAssessment.propertyType}</div>
            </div>

            <div className="pt-4 border-t border-gray-200">
              <h4 className="mb-3">Valuation Details</h4>
              
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Market Value</span>
                  <span>₱{selectedAssessment.marketValue.toLocaleString()}</span>
                </div>
                
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Assessment Level</span>
                  <span>{(selectedAssessment.assessmentLevel * 100)}%</span>
                </div>
                
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Assessed Value</span>
                  <span>₱{selectedAssessment.assessedValue.toLocaleString()}</span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-gray-200">
              <h4 className="mb-3">Tax Computation</h4>
              
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Tax Rate</span>
                  <span>{(selectedAssessment.taxRate * 100)}%</span>
                </div>
                
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Basic Tax</span>
                  <span>₱{selectedAssessment.basicTax.toLocaleString()}</span>
                </div>
                
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">SEF (10%)</span>
                  <span>₱{selectedAssessment.specialEducationFund.toLocaleString()}</span>
                </div>
                
                <div className="flex justify-between pt-3 border-t border-gray-200">
                  <span>Total Tax Due</span>
                  <span>₱{selectedAssessment.totalTax.toLocaleString()}</span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-gray-200">
              <div className="flex justify-between mb-2">
                <span className="text-sm text-gray-600">Assessment Date</span>
                <span className="text-sm">{selectedAssessment.assessmentDate}</span>
              </div>
              <div className="flex justify-between mb-2">
                <span className="text-sm text-gray-600">Effectivity Year</span>
                <span className="text-sm">{selectedAssessment.effectivityYear}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Status</span>
                <span className="text-sm px-3 py-1 bg-green-100 text-green-800 rounded-full">
                  {selectedAssessment.status}
                </span>
              </div>
            </div>

            <div className="pt-4 flex gap-2">
              <button className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
                Print Assessment
              </button>
              <button className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                Edit
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}