import { CheckCircle, Clock, Edit, Eye } from 'lucide-react';
import { useState } from 'react';
import { AssessmentDetailModal } from './AssessmentDetailModal';

export function RecentAssessments() {
  const [selectedAssessment, setSelectedAssessment] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleViewAssessment = (assessment: any) => {
    setSelectedAssessment(assessment);
    setIsModalOpen(true);
  };

  const handleEditAssessment = (assessment: any) => {
    alert(`Editing assessment: ${assessment.id}\n\nThis would open the assessment form with pre-filled data.`);
  };

  const assessments = [
    {
      id: 'ARP-2024-0156',
      pin: '04-019-04-012-001-0001',
      owner: 'Maria Clara',
      location: 'San Jose Street, Magarao',
      classification: 'Residential',
      assessedValue: 1250000,
      date: '2024-12-10',
      status: 'completed',
      assessor: 'Maria Santos'
    },
    {
      id: 'ARP-2024-0155',
      pin: '13-001-02-005-003-0012',
      owner: 'Diwa Cruz',
      location: 'Santo Niño Zone 3, Magarao',
      classification: 'Agricultural',
      assessedValue: 850000,
      date: '2024-12-10',
      status: 'completed',
      assessor: 'Maria Santos'
    },
    {
      id: 'ARP-2024-0154',
      pin: '07-022-15-008-010-0005',
      owner: 'Sinag Sy',
      location: 'Centro Main Road, Magarao',
      classification: 'Commercial',
      assessedValue: 3200000,
      date: '2024-12-09',
      status: 'pending',
      assessor: 'Carlos Mendoza'
    },
    {
      id: 'ARP-2024-0153',
      pin: '03-014-11-021-002-0034',
      owner: 'Bituin Paz',
      location: 'San Roque Lot 15, Magarao',
      classification: 'Residential',
      assessedValue: 980000,
      date: '2024-12-09',
      status: 'completed',
      assessor: 'Maria Santos'
    }
  ];

  const getStatusIcon = (status: string) => {
    return status === 'completed' ? (
      <CheckCircle className="w-4 h-4 text-green-600" />
    ) : (
      <Clock className="w-4 h-4 text-orange-600" />
    );
  };

  const getStatusClass = (status: string) => {
    return status === 'completed'
      ? 'bg-green-100 text-green-800'
      : 'bg-orange-100 text-orange-800';
  };

  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <h3 className="mb-6">Recent Assessments</h3>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left pb-3 text-sm text-gray-600">ARP No.</th>
              <th className="text-left pb-3 text-sm text-gray-600">PIN</th>
              <th className="text-left pb-3 text-sm text-gray-600">Owner</th>
              <th className="text-left pb-3 text-sm text-gray-600">Classification</th>
              <th className="text-left pb-3 text-sm text-gray-600">Assessed Value</th>
              <th className="text-left pb-3 text-sm text-gray-600">Date</th>
              <th className="text-left pb-3 text-sm text-gray-600">Status</th>
              <th className="text-left pb-3 text-sm text-gray-600">Actions</th>
            </tr>
          </thead>
          <tbody>
            {assessments.map((assessment) => (
              <tr key={assessment.id} className="border-b border-gray-100 hover:bg-gray-50">
                <td className="py-3 text-sm">{assessment.id}</td>
                <td className="py-3 text-sm">{assessment.pin}</td>
                <td className="py-3 text-sm">{assessment.owner}</td>
                <td className="py-3 text-sm">{assessment.classification}</td>
                <td className="py-3 text-sm">₱{assessment.assessedValue.toLocaleString()}</td>
                <td className="py-3 text-sm">{assessment.date}</td>
                <td className="py-3">
                  <div className="flex items-center gap-2">
                    {getStatusIcon(assessment.status)}
                    <span className={`text-xs px-2 py-1 rounded-full capitalize ${getStatusClass(assessment.status)}`}>
                      {assessment.status}
                    </span>
                  </div>
                </td>
                <td className="py-3">
                  <button 
                    onClick={() => handleViewAssessment(assessment)}
                    className="p-2 hover:bg-gray-100 rounded transition-colors" 
                    title="View Details"
                  >
                    <Eye className="w-4 h-4 text-gray-600" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Assessment Detail Modal */}
      <AssessmentDetailModal 
        assessment={selectedAssessment}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
}