import { X, FileText, User, MapPin, DollarSign } from 'lucide-react';
import { printAssessmentNotice } from '../utils/printFunctions';

interface AssessmentDetailModalProps {
  assessment: any;
  isOpen: boolean;
  onClose: () => void;
  onEdit?: (assessment: any) => void;
}

export function AssessmentDetailModal({ assessment, isOpen, onClose, onEdit }: AssessmentDetailModalProps) {
  if (!isOpen || !assessment) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-green-600 text-white px-6 py-4 flex items-center justify-between">
          <div>
            <h2 className="text-2xl">Assessment Details</h2>
            <p className="text-green-100 text-sm">{assessment.id || assessment.arpNo}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-green-700 rounded-lg transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Assessment Information */}
          <div>
            <h3 className="text-lg mb-4 flex items-center gap-2 text-green-700">
              <FileText className="w-5 h-5" />
              Assessment Information
            </h3>
            <div className="grid grid-cols-2 gap-4 bg-gray-50 rounded-lg p-4">
              <div>
                <div className="text-sm text-gray-600 mb-1">ARP No.</div>
                <div className="font-medium">{assessment.arpNo || assessment.id}</div>
              </div>
              <div>
                <div className="text-sm text-gray-600 mb-1">PIN</div>
                <div className="font-medium">{assessment.pin}</div>
              </div>
              {assessment.taxDecNo && (
                <div>
                  <div className="text-sm text-gray-600 mb-1">Tax Declaration No.</div>
                  <div className="font-medium">{assessment.taxDecNo}</div>
                </div>
              )}
              <div>
                <div className="text-sm text-gray-600 mb-1">Classification</div>
                <div>
                  <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm">
                    {assessment.classification}
                  </span>
                </div>
              </div>
              <div>
                <div className="text-sm text-gray-600 mb-1">Assessment Date</div>
                <div className="font-medium">{assessment.date || assessment.lastUpdated}</div>
              </div>
              <div>
                <div className="text-sm text-gray-600 mb-1">Status</div>
                <div>
                  <span
                    className={`px-3 py-1 rounded-full text-sm ${
                      assessment.status === 'completed' || assessment.status === 'Paid'
                        ? 'bg-green-100 text-green-800'
                        : assessment.status === 'pending' || assessment.status === 'Unpaid'
                        ? 'bg-orange-100 text-orange-800'
                        : 'bg-gray-100 text-gray-800'
                    }`}
                  >
                    {assessment.status}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Owner Information */}
          <div>
            <h3 className="text-lg mb-4 flex items-center gap-2 text-green-700">
              <User className="w-5 h-5" />
              Property Owner
            </h3>
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="text-sm text-gray-600 mb-1">Owner Name</div>
              <div className="font-medium text-lg">{assessment.owner}</div>
            </div>
          </div>

          {/* Location */}
          <div>
            <h3 className="text-lg mb-4 flex items-center gap-2 text-green-700">
              <MapPin className="w-5 h-5" />
              Property Location
            </h3>
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="font-medium">{assessment.location || assessment.barangay}</div>
            </div>
          </div>

          {/* Assessment Computation */}
          <div>
            <h3 className="text-lg mb-4 flex items-center gap-2 text-green-700">
              <DollarSign className="w-5 h-5" />
              Assessment Computation
            </h3>
            <div className="border border-gray-200 rounded-lg overflow-hidden">
              <table className="w-full">
                <tbody>
                  {assessment.area && (
                    <tr className="border-b border-gray-200">
                      <td className="px-4 py-3 bg-gray-50">Property Area</td>
                      <td className="px-4 py-3 text-right font-medium">
                        {assessment.area?.toLocaleString()} sqm
                      </td>
                    </tr>
                  )}
                  {assessment.marketValue && (
                    <tr className="border-b border-gray-200">
                      <td className="px-4 py-3 bg-gray-50">Market Value (FMV)</td>
                      <td className="px-4 py-3 text-right font-medium">
                        ₱{assessment.marketValue?.toLocaleString()}
                      </td>
                    </tr>
                  )}
                  {assessment.assessmentLevel && (
                    <tr className="border-b border-gray-200">
                      <td className="px-4 py-3 bg-gray-50">Assessment Level</td>
                      <td className="px-4 py-3 text-right font-medium">
                        {assessment.assessmentLevel}%
                      </td>
                    </tr>
                  )}
                  <tr className="border-b-2 border-green-600 bg-green-50">
                    <td className="px-4 py-3 font-medium">Assessed Value</td>
                    <td className="px-4 py-3 text-right text-lg font-medium text-green-700">
                      ₱{assessment.assessedValue?.toLocaleString()}
                    </td>
                  </tr>
                  {assessment.basicTax && (
                    <>
                      <tr className="border-b border-gray-200">
                        <td className="px-4 py-3 bg-gray-50">Basic Real Property Tax</td>
                        <td className="px-4 py-3 text-right font-medium">
                          ₱{assessment.basicTax?.toLocaleString()}
                        </td>
                      </tr>
                      <tr className="border-b border-gray-200">
                        <td className="px-4 py-3 bg-gray-50">Special Education Fund (SEF)</td>
                        <td className="px-4 py-3 text-right font-medium">
                          ₱{assessment.sef?.toLocaleString()}
                        </td>
                      </tr>
                      <tr className="bg-green-100">
                        <td className="px-4 py-3 font-medium">Total Tax Due</td>
                        <td className="px-4 py-3 text-right text-lg font-medium text-green-700">
                          ₱{assessment.totalTax?.toLocaleString()}
                        </td>
                      </tr>
                    </>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {assessment.assessor && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="text-sm text-blue-800">
                <strong>Assessed by:</strong> {assessment.assessor}
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex justify-end gap-3 pt-4 border-t border-gray-200">
            <button
              onClick={onClose}
              className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Close
            </button>
            <button
              onClick={() => onEdit?.(assessment)}
              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            >
              Edit Assessment
            </button>
            <button
              onClick={() => printAssessmentNotice(assessment)}
              className={`px-4 py-2 bg-green-700 text-white rounded-lg transition-colors ${
                (window as any).__activeTab === 4
                  ? 'hover:bg-green-800'
                  : 'opacity-50 cursor-not-allowed hover:bg-green-700'
              }`}
              disabled={!(window as any).__activeTab === 4}
              title={
                (window as any).__activeTab === 4
                  ? 'Generate Notice of Assessment'
                  : 'Generate Notice is available only on “Summary & Assessment”'
              }
            >
              Print Notice
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

