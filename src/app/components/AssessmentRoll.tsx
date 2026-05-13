import { useEffect, useMemo, useState } from 'react';
import { Search, Download, FileText, Eye } from 'lucide-react';
import { AssessmentDetailModal } from './AssessmentDetailModal';
import { fetchAssessmentsList } from '../api/assessmentsApi';

export function AssessmentRoll() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedYear, setSelectedYear] = useState('2025');
  const [selectedAssessment, setSelectedAssessment] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [assessments, setAssessments] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleViewAssessment = (assessment: any) => {
    setSelectedAssessment(assessment);
    setIsModalOpen(true);
  };

  useEffect(() => {
    let cancelled = false;

    const run = async () => {
      setIsLoading(true);
      try {
        const rows = await fetchAssessmentsList({ query: searchTerm, year: selectedYear });
        if (!cancelled) setAssessments(rows);
      } catch (e) {
        console.error(e);
        if (!cancelled) setAssessments([]);
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    };

    run();

    return () => {
      cancelled = true;
    };
  }, [searchTerm, selectedYear]);

  const filteredAssessments = useMemo(() => {
    // Backend already filters by query; keep this for UI stability.
    return assessments;
  }, [assessments]);

  const totalAssessedValue = filteredAssessments.reduce((sum: number, a: any) => sum + (a.assessedValue || 0), 0);
  const totalTaxDue = filteredAssessments.reduce((sum: number, a: any) => sum + (a.totalTax || 0), 0);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl mb-2">Assessment Roll</h1>
        <p className="text-gray-600">Official record of all property assessments for tax year {selectedYear}</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center gap-3 mb-2">
            <FileText className="w-5 h-5 text-green-600" />
            <span className="text-sm text-gray-600">Total Entries</span>
          </div>
          <div className="text-2xl">{isLoading ? '...' : filteredAssessments.length}</div>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center gap-3 mb-2">
            <FileText className="w-5 h-5 text-emerald-600" />
            <span className="text-sm text-gray-600">Total Assessed Value</span>
          </div>
          <div className="text-2xl">₱{totalAssessedValue.toLocaleString()}</div>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center gap-3 mb-2">
            <FileText className="w-5 h-5 text-teal-600" />
            <span className="text-sm text-gray-600">Total Tax Due</span>
          </div>
          <div className="text-2xl">₱{totalTaxDue.toLocaleString()}</div>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center gap-3 mb-2">
            <FileText className="w-5 h-5 text-lime-600" />
            <span className="text-sm text-gray-600">Tax Year</span>
          </div>
          <div className="text-2xl">{selectedYear}</div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search by ARP, PIN, Tax Dec No., or Owner..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

          <div className="flex gap-2">
            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              <option value="2025">Tax Year 2025</option>
              <option value="2024">Tax Year 2024</option>
              <option value="2023">Tax Year 2023</option>
              <option value="2022">Tax Year 2022</option>
            </select>

            <button className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
              <Download className="w-5 h-5" />
              Export Roll
            </button>
          </div>
        </div>
      </div>

      {/* Assessment Roll Table */}
      <div className="bg-white rounded-lg shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left px-4 py-4 text-sm text-gray-600">ARP No.</th>
                <th className="text-left px-4 py-4 text-sm text-gray-600">PIN</th>
                <th className="text-left px-4 py-4 text-sm text-gray-600">Tax Dec No.</th>
                <th className="text-left px-4 py-4 text-sm text-gray-600">Owner</th>
                <th className="text-left px-4 py-4 text-sm text-gray-600">Location</th>
                <th className="text-left px-4 py-4 text-sm text-gray-600">Classification</th>
                <th className="text-left px-4 py-4 text-sm text-gray-600">Area (sqm)</th>
                <th className="text-left px-4 py-4 text-sm text-gray-600">Market Value</th>
                <th className="text-left px-4 py-4 text-sm text-gray-600">Level</th>
                <th className="text-left px-4 py-4 text-sm text-gray-600">Assessed Value</th>
                <th className="text-left px-4 py-4 text-sm text-gray-600">Total Tax</th>
                <th className="text-left px-4 py-4 text-sm text-gray-600">Status</th>
                <th className="text-left px-4 py-4 text-sm text-gray-600">Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredAssessments.map((assessment: any) => (
                <tr key={assessment.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="px-4 py-3 text-sm">{assessment.arpNo}</td>
                  <td className="px-4 py-3 text-sm">{assessment.pin}</td>
                  <td className="px-4 py-3 text-sm">{assessment.taxDecNo}</td>
                  <td className="px-4 py-3 text-sm">{assessment.owner}</td>
                  <td className="px-4 py-3 text-sm">{(assessment.location || assessment.barangay || '') as any}</td>
                  <td className="px-4 py-3 text-sm">{assessment.classification || '-'}</td>
                  <td className="px-4 py-3 text-sm">{(assessment.area || 0).toLocaleString()}</td>
                  <td className="px-4 py-3 text-sm">₱{(assessment.marketValue || 0).toLocaleString()}</td>
                  <td className="px-4 py-3 text-sm">{(assessment.assessmentLevel || 0).toString()}%</td>
                  <td className="px-4 py-3 text-sm">₱{(assessment.assessedValue || 0).toLocaleString()}</td>
                  <td className="px-4 py-3 text-sm">₱{(assessment.totalTax || 0).toLocaleString()}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`text-xs px-3 py-1 rounded-full ${
                        assessment.status === 'Paid'
                          ? 'bg-green-100 text-green-800'
                          : assessment.status === 'Pending'
                          ? 'bg-orange-100 text-orange-800'
                          : 'bg-gray-100 text-gray-800'
                      }`}
                    >
                      {assessment.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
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

            <tfoot className="bg-green-50 border-t-2 border-green-600">
              <tr>
                <td className="px-4 py-4 text-right" colSpan={9}>
                  <strong>TOTALS:</strong>
                </td>
                <td className="px-4 py-4 text-sm">
                  <strong>₱{totalAssessedValue.toLocaleString()}</strong>
                </td>
                <td className="px-4 py-4 text-sm">
                  <strong>₱{totalTaxDue.toLocaleString()}</strong>
                </td>
                <td colSpan={2}></td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>

      {/* Assessment Detail Modal */}
      <AssessmentDetailModal
        assessment={selectedAssessment}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onEdit={(assessment: any) => {
          (window as any).__editTdId = assessment?.id;
          setIsModalOpen(false);
          // App.tsx reads current page via state, so reload by switching page.
          // NewAssessment already listens to window.__editTdId.
          window.location.hash = '#new-assessment';
        }}
      />
    </div>
  );
}

