import { useState } from 'react';
import { Search, Calendar, Download, CreditCard, Wallet } from 'lucide-react';

export function TaxPayments() {
  const [selectedTab, setSelectedTab] = useState('all');

  const payments = [
    {
      id: 'PAY-2024-0156',
      propertyId: 'TC-2024-001234',
      owner: 'Juan Dela Cruz',
      address: '123 Rizal Street, Barangay San Jose',
      amount: 45000,
      paymentDate: '2024-12-10',
      dueDate: '2024-12-15',
      method: 'Online Banking',
      status: 'Completed',
      receiptNo: 'OR-2024-0156'
    },
    {
      id: 'PAY-2024-0155',
      propertyId: 'TC-2024-001198',
      owner: 'Maria Santos',
      address: '456 Bonifacio Avenue, Barangay Centro',
      amount: 96000,
      paymentDate: '2024-12-10',
      dueDate: '2024-12-15',
      method: 'Credit Card',
      status: 'Completed',
      receiptNo: 'OR-2024-0155'
    },
    {
      id: 'PAY-2024-0154',
      propertyId: 'TC-2024-001167',
      owner: 'Pedro Garcia',
      address: '789 Mabini Road, Barangay Poblacion',
      amount: 63000,
      paymentDate: null,
      dueDate: '2024-12-20',
      method: null,
      status: 'Pending',
      receiptNo: null
    },
    {
      id: 'PAY-2024-0153',
      propertyId: 'TC-2024-001145',
      owner: 'Ana Reyes',
      address: '321 Luna Street, Barangay Santo Niño',
      amount: 37500,
      paymentDate: '2024-12-09',
      dueDate: '2024-12-15',
      method: 'Cash',
      status: 'Completed',
      receiptNo: 'OR-2024-0153'
    },
    {
      id: 'PAY-2024-0152',
      propertyId: 'TC-2024-001089',
      owner: 'Carlos Mendoza',
      address: '654 Del Pilar Avenue, Barangay San Roque',
      amount: 174000,
      paymentDate: null,
      dueDate: '2024-11-30',
      method: null,
      status: 'Overdue',
      receiptNo: null
    }
  ];

  const filteredPayments = selectedTab === 'all' 
    ? payments 
    : payments.filter(p => p.status.toLowerCase() === selectedTab);

  const getStatusClass = (status: string) => {
    switch (status) {
      case 'Completed':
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
      <div>
        <h1 className="text-3xl mb-2">Tax Payments</h1>
        <p className="text-gray-600">Track and manage property tax payments</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-green-100 rounded-lg">
              <Wallet className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <div className="text-2xl">₱24.8M</div>
              <div className="text-sm text-gray-600">Total Collected (Monthly)</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-orange-100 rounded-lg">
              <Calendar className="w-6 h-6 text-orange-600" />
            </div>
            <div>
              <div className="text-2xl">₱8.5M</div>
              <div className="text-sm text-gray-600">Pending Payments</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-red-100 rounded-lg">
              <CreditCard className="w-6 h-6 text-red-600" />
            </div>
            <div>
              <div className="text-2xl">₱3.2M</div>
              <div className="text-sm text-gray-600">Overdue Payments</div>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="flex gap-2">
            <button
              onClick={() => setSelectedTab('all')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                selectedTab === 'all'
                  ? 'bg-green-600 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              All Payments
            </button>
            <button
              onClick={() => setSelectedTab('completed')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                selectedTab === 'completed'
                  ? 'bg-green-600 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              Completed
            </button>
            <button
              onClick={() => setSelectedTab('pending')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                selectedTab === 'pending'
                  ? 'bg-green-600 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              Pending
            </button>
            <button
              onClick={() => setSelectedTab('overdue')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                selectedTab === 'overdue'
                  ? 'bg-green-600 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              Overdue
            </button>
          </div>

          <div className="flex gap-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search payments..."
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>
            <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
              <Download className="w-5 h-5" />
              Export
            </button>
          </div>
        </div>
      </div>

      {/* Payments Table */}
      <div className="bg-white rounded-lg shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left px-6 py-4 text-sm text-gray-600">Payment ID</th>
                <th className="text-left px-6 py-4 text-sm text-gray-600">Property ID</th>
                <th className="text-left px-6 py-4 text-sm text-gray-600">Owner</th>
                <th className="text-left px-6 py-4 text-sm text-gray-600">Amount</th>
                <th className="text-left px-6 py-4 text-sm text-gray-600">Due Date</th>
                <th className="text-left px-6 py-4 text-sm text-gray-600">Payment Date</th>
                <th className="text-left px-6 py-4 text-sm text-gray-600">Method</th>
                <th className="text-left px-6 py-4 text-sm text-gray-600">Status</th>
                <th className="text-left px-6 py-4 text-sm text-gray-600">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredPayments.map((payment) => (
                <tr key={payment.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm">{payment.id}</td>
                  <td className="px-6 py-4 text-sm">{payment.propertyId}</td>
                  <td className="px-6 py-4 text-sm">{payment.owner}</td>
                  <td className="px-6 py-4 text-sm">₱{payment.amount.toLocaleString()}</td>
                  <td className="px-6 py-4 text-sm">{payment.dueDate}</td>
                  <td className="px-6 py-4 text-sm">{payment.paymentDate || '-'}</td>
                  <td className="px-6 py-4 text-sm">{payment.method || '-'}</td>
                  <td className="px-6 py-4">
                    <span className={`text-xs px-3 py-1 rounded-full ${getStatusClass(payment.status)}`}>
                      {payment.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    {payment.status === 'Completed' ? (
                      <button className="text-sm text-green-600 hover:text-green-800">
                        View Receipt
                      </button>
                    ) : (
                      <button className="text-sm text-green-600 hover:text-green-800">
                        Process Payment
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}