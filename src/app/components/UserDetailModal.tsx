import { X, User, Mail, Shield, Calendar, Clock } from 'lucide-react';

interface UserDetailModalProps {
  user: any;
  isOpen: boolean;
  onClose: () => void;
}

export function UserDetailModal({ user, isOpen, onClose }: UserDetailModalProps) {
  if (!isOpen || !user) return null;

  const getRoleBadgeClass = (role: string) => {
    switch (role) {
      case 'Admin':
        return 'bg-purple-100 text-purple-800';
      case 'Assessor':
        return 'bg-green-100 text-green-800';
      case 'Treasurer':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-green-600 text-white px-6 py-4 flex items-center justify-between">
          <div>
            <h2 className="text-2xl">User Details</h2>
            <p className="text-green-100 text-sm">{user.email}</p>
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
          {/* User Information */}
          <div className="flex items-center gap-4 pb-6 border-b border-gray-200">
            <div className="w-20 h-20 bg-green-600 rounded-full flex items-center justify-center">
              <span className="text-white text-3xl">{user.name.split(' ').map((n: string) => n[0]).join('')}</span>
            </div>
            <div className="flex-1">
              <h3 className="text-2xl mb-1">{user.name}</h3>
              <span className={`px-3 py-1 rounded-full text-sm ${getRoleBadgeClass(user.role)}`}>
                {user.role}
              </span>
            </div>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="text-lg mb-4 flex items-center gap-2 text-green-700">
              <Mail className="w-5 h-5" />
              Contact Information
            </h3>
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="text-sm text-gray-600 mb-1">Email Address</div>
              <div className="font-medium">{user.email}</div>
            </div>
          </div>

          {/* Account Details */}
          <div>
            <h3 className="text-lg mb-4 flex items-center gap-2 text-green-700">
              <User className="w-5 h-5" />
              Account Details
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="text-sm text-gray-600 mb-1">Status</div>
                <div>
                  <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm">
                    {user.status}
                  </span>
                </div>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="text-sm text-gray-600 mb-1 flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  Created Date
                </div>
                <div className="font-medium">{user.createdDate}</div>
              </div>
              <div className="bg-gray-50 rounded-lg p-4 col-span-2">
                <div className="text-sm text-gray-600 mb-1 flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  Last Login
                </div>
                <div className="font-medium">{user.lastLogin}</div>
              </div>
            </div>
          </div>

          {/* Permissions */}
          <div>
            <h3 className="text-lg mb-4 flex items-center gap-2 text-green-700">
              <Shield className="w-5 h-5" />
              Permissions
            </h3>
            <div className="bg-gray-50 rounded-lg p-4">
              <ul className="space-y-2">
                {user.permissions.map((permission: string, index: number) => (
                  <li key={index} className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                    <span>{permission}</span>
                  </li>
                ))}
              </ul>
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
              Edit User
            </button>
            <button className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors">
              Deactivate
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
