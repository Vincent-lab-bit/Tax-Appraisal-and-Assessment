import { X, MapPin, FileText, User, Calendar } from 'lucide-react';
import { printPropertyDetails } from '../utils/printFunctions';

interface PropertyDetailModalProps {
  property: any;
  isOpen: boolean;
  onClose: () => void;
}

export function PropertyDetailModal({ property, isOpen, onClose }: PropertyDetailModalProps) {
  if (!isOpen || !property) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-green-600 text-white px-6 py-4 flex items-center justify-between">
          <div>
            <h2 className="text-2xl">Property Details</h2>
            <p className="text-green-100 text-sm">{property.arpNo}</p>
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
          {/* Property Identification */}
          <div>
            <h3 className="text-lg mb-4 flex items-center gap-2 text-green-700">
              <FileText className="w-5 h-5" />
              Property Identification
            </h3>
            <div className="grid grid-cols-2 gap-4 bg-gray-50 rounded-lg p-4">
              <div>
                <div className="text-sm text-gray-600 mb-1">ARP No.</div>
                <div className="font-medium">{property.arpNo}</div>
              </div>
              <div>
                <div className="text-sm text-gray-600 mb-1">PIN</div>
                <div className="font-medium">{property.pin}</div>
              </div>
              <div>
                <div className="text-sm text-gray-600 mb-1">Classification</div>
                <div>
                  <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm">
                    {property.classification}
                  </span>
                </div>
              </div>
              <div>
                <div className="text-sm text-gray-600 mb-1">Status</div>
                <div>
                  <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
                    {property.status}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Owner Information */}
          <div>
            <h3 className="text-lg mb-4 flex items-center gap-2 text-green-700">
              <User className="w-5 h-5" />
              Owner Information
            </h3>
            <div className="bg-gray-50 rounded-lg p-4 space-y-3">
              <div>
                <div className="text-sm text-gray-600 mb-1">Owner Name</div>
                <div className="font-medium">{property.owner}</div>
              </div>
            </div>
          </div>

          {/* Location */}
          <div>
            <h3 className="text-lg mb-4 flex items-center gap-2 text-green-700">
              <MapPin className="w-5 h-5" />
              Location Details
            </h3>
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="text-sm text-gray-600 mb-1">Address</div>
              <div className="font-medium">{property.location}</div>
            </div>
          </div>

          {/* Property Details */}
          <div>
            <h3 className="text-lg mb-4 flex items-center gap-2 text-green-700">
              <FileText className="w-5 h-5" />
              Property Details
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="text-sm text-gray-600 mb-1">Total Area</div>
                <div className="text-xl font-medium">{property.area?.toLocaleString()} sqm</div>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="text-sm text-gray-600 mb-1">Date Encoded</div>
                <div className="text-xl font-medium">{property.dateEncoded}</div>
              </div>
            </div>
          </div>

          {/* Valuation */}
          <div>
            <h3 className="text-lg mb-4 text-green-700">Valuation & Assessment</h3>
            <div className="border border-gray-200 rounded-lg overflow-hidden">
              <table className="w-full">
                <tbody>
                  <tr className="border-b border-gray-200">
                    <td className="px-4 py-3 bg-gray-50">Market Value</td>
                    <td className="px-4 py-3 text-right font-medium">₱{property.marketValue?.toLocaleString()}</td>
                  </tr>
                  <tr className="border-b border-gray-200">
                    <td className="px-4 py-3 bg-gray-50">Assessment Level</td>
                    <td className="px-4 py-3 text-right font-medium">
                      {property.classification === 'Residential' ? '20%' : 
                       property.classification === 'Agricultural' ? '45%' : 
                       property.classification === 'Commercial' ? '50%' : '50%'}
                    </td>
                  </tr>
                  <tr className="bg-green-50">
                    <td className="px-4 py-3 font-medium">Assessed Value</td>
                    <td className="px-4 py-3 text-right text-lg font-medium text-green-700">
                      ₱{property.assessedValue?.toLocaleString()}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-3 pt-4 border-t border-gray-200">
            <button
              onClick={onClose}
              className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Close
            </button>
            <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
              Edit Property
            </button>
            <button 
              onClick={() => printPropertyDetails(property)}
              className="px-4 py-2 bg-green-700 text-white rounded-lg hover:bg-green-800 transition-colors"
            >
              Print Details
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}