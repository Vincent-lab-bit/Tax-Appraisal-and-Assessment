import { useState } from 'react';
import { UserPlus, Shield, Edit, Trash2, Eye } from 'lucide-react';
import { UserDetailModal } from './UserDetailModal';

export function UserManagement() {
  const [selectedUser, setSelectedUser] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleViewUser = (user: any) => {
    setSelectedUser(user);
    setIsModalOpen(true);
  };

  const handleEditUser = (user: any) => {
    alert(`Editing user: ${user.name}\n\nThis would open a form to edit user details and permissions.`);
  };

  const handleDeleteUser = (user: any) => {
    if (confirm(`Are you sure you want to delete user: ${user.name}?`)) {
      alert('User deleted successfully!');
    }
  };

  const [users] = useState([
    {
      id: 1,
      name: 'Maria Santos',
      email: 'maria.santos@lgu.gov.ph',
      role: 'Assessor',
      status: 'Active',
      lastLogin: '2024-12-13 09:30 AM',
      createdDate: '2024-01-15',
      permissions: ['Encode Properties', 'Edit Assessments', 'Generate Reports']
    },
    {
      id: 2,
      name: 'Carlos Mendoza',
      email: 'carlos.mendoza@lgu.gov.ph',
      role: 'Assessor',
      status: 'Active',
      lastLogin: '2024-12-13 08:15 AM',
      createdDate: '2024-01-15',
      permissions: ['Encode Properties', 'Edit Assessments', 'Generate Reports']
    },
    {
      id: 3,
      name: 'Ana Reyes',
      email: 'ana.reyes@lgu.gov.ph',
      role: 'Treasurer',
      status: 'Active',
      lastLogin: '2024-12-12 04:20 PM',
      createdDate: '2024-02-20',
      permissions: ['View Assessments', 'View Reports', 'Collection Sync']
    },
    {
      id: 4,
      name: 'Juan Dela Cruz',
      email: 'juan.delacruz@lgu.gov.ph',
      role: 'Admin',
      status: 'Active',
      lastLogin: '2024-12-13 07:45 AM',
      createdDate: '2024-01-10',
      permissions: ['Full Access', 'User Management', 'System Settings']
    }
  ]);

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
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl mb-2">User Management</h1>
          <p className="text-gray-600">Manage user accounts, roles, and permissions</p>
        </div>
        <button className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors">
          <UserPlus className="w-5 h-5" />
          Add New User
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center gap-3 mb-2">
            <Shield className="w-5 h-5 text-green-600" />
            <span className="text-sm text-gray-600">Total Users</span>
          </div>
          <div className="text-2xl mb-1">{users.length}</div>
          <div className="text-xs text-gray-600">Active accounts</div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center gap-3 mb-2">
            <Shield className="w-5 h-5 text-emerald-600" />
            <span className="text-sm text-gray-600">Assessors</span>
          </div>
          <div className="text-2xl mb-1">{users.filter(u => u.role === 'Assessor').length}</div>
          <div className="text-xs text-gray-600">Data encoders</div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center gap-3 mb-2">
            <Shield className="w-5 h-5 text-teal-600" />
            <span className="text-sm text-gray-600">Treasurers</span>
          </div>
          <div className="text-2xl mb-1">{users.filter(u => u.role === 'Treasurer').length}</div>
          <div className="text-xs text-gray-600">Collection access</div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center gap-3 mb-2">
            <Shield className="w-5 h-5 text-lime-600" />
            <span className="text-sm text-gray-600">Administrators</span>
          </div>
          <div className="text-2xl mb-1">{users.filter(u => u.role === 'Admin').length}</div>
          <div className="text-xs text-gray-600">Full system access</div>
        </div>
      </div>

      {/* Role Descriptions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-sm p-6 border-l-4 border-green-600">
          <h3 className="mb-3 flex items-center gap-2">
            <Shield className="w-5 h-5 text-green-600" />
            Assessor Role
          </h3>
          <ul className="text-sm space-y-2 text-gray-600">
            <li>• Encode property data from paper forms</li>
            <li>• Conduct field appraisal</li>
            <li>• Compute assessments</li>
            <li>• Generate assessment notices</li>
            <li>• View and edit property records</li>
          </ul>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6 border-l-4 border-blue-600">
          <h3 className="mb-3 flex items-center gap-2">
            <Shield className="w-5 h-5 text-blue-600" />
            Treasurer Role
          </h3>
          <ul className="text-sm space-y-2 text-gray-600">
            <li>• View assessed properties</li>
            <li>• Access assessment values for billing</li>
            <li>• Sync payment status</li>
            <li>• Generate collection reports</li>
            <li>• Track delinquencies</li>
          </ul>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6 border-l-4 border-purple-600">
          <h3 className="mb-3 flex items-center gap-2">
            <Shield className="w-5 h-5 text-purple-600" />
            Admin Role
          </h3>
          <ul className="text-sm space-y-2 text-gray-600">
            <li>• Full system access</li>
            <li>• Manage user accounts</li>
            <li>• Configure system settings</li>
            <li>• View audit trails</li>
            <li>• Override and approve changes</li>
          </ul>
        </div>
      </div>

      {/* Users Table */}
      <div className="bg-white rounded-lg shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left px-6 py-4 text-sm text-gray-600">Name</th>
                <th className="text-left px-6 py-4 text-sm text-gray-600">Email</th>
                <th className="text-left px-6 py-4 text-sm text-gray-600">Role</th>
                <th className="text-left px-6 py-4 text-sm text-gray-600">Status</th>
                <th className="text-left px-6 py-4 text-sm text-gray-600">Last Login</th>
                <th className="text-left px-6 py-4 text-sm text-gray-600">Created</th>
                <th className="text-left px-6 py-4 text-sm text-gray-600">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm">{user.name}</td>
                  <td className="px-6 py-4 text-sm">{user.email}</td>
                  <td className="px-6 py-4">
                    <span className={`text-xs px-3 py-1 rounded-full ${getRoleBadgeClass(user.role)}`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-xs px-3 py-1 rounded-full bg-green-100 text-green-800">
                      {user.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm">{user.lastLogin}</td>
                  <td className="px-6 py-4 text-sm">{user.createdDate}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <button 
                        onClick={() => handleViewUser(user)}
                        className="p-2 hover:bg-gray-100 rounded transition-colors" 
                        title="View"
                      >
                        <Eye className="w-4 h-4 text-gray-600" />
                      </button>
                      <button 
                        onClick={() => handleEditUser(user)}
                        className="p-2 hover:bg-gray-100 rounded transition-colors" 
                        title="Edit"
                      >
                        <Edit className="w-4 h-4 text-gray-600" />
                      </button>
                      <button 
                        onClick={() => handleDeleteUser(user)}
                        className="p-2 hover:bg-gray-100 rounded transition-colors" 
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4 text-red-600" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Audit Trail Section */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h3 className="mb-4">Recent Audit Trail</h3>
        <div className="space-y-3">
          {[
            { user: 'Maria Santos', action: 'Created new assessment', target: 'ARP-2024-0156', time: '2 hours ago' },
            { user: 'Carlos Mendoza', action: 'Edited property details', target: 'PIN-031-01-002-15-678', time: '3 hours ago' },
            { user: 'Juan Dela Cruz', action: 'Added new user', target: 'Ana Reyes (Treasurer)', time: '1 day ago' },
            { user: 'Maria Santos', action: 'Generated assessment notice', target: 'ARP-2024-0155', time: '1 day ago' }
          ].map((log, index) => (
            <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                <div>
                  <div className="text-sm">
                    <strong>{log.user}</strong> {log.action}
                  </div>
                  <div className="text-xs text-gray-600">{log.target}</div>
                </div>
              </div>
              <div className="text-xs text-gray-500">{log.time}</div>
            </div>
          ))}
        </div>
      </div>

      {/* User Detail Modal */}
      <UserDetailModal 
        user={selectedUser}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
}