import { CheckCircle, Clock, XCircle } from 'lucide-react';

export function RecentPayments() {
  const payments = [
    {
      id: 'PAY-2024-0156',
      property: 'TC-2024-001234',
      owner: 'Juan Dela Cruz',
      amount: 45000,
      date: '2024-12-10',
      status: 'completed'
    },
    {
      id: 'PAY-2024-0155',
      property: 'TC-2024-001198',
      owner: 'Maria Santos',
      amount: 32500,
      date: '2024-12-10',
      status: 'completed'
    },
    {
      id: 'PAY-2024-0154',
      property: 'TC-2024-001167',
      owner: 'Pedro Garcia',
      amount: 58000,
      date: '2024-12-09',
      status: 'pending'
    },
    {
      id: 'PAY-2024-0153',
      property: 'TC-2024-001145',
      owner: 'Ana Reyes',
      amount: 28750,
      date: '2024-12-09',
      status: 'completed'
    },
    {
      id: 'PAY-2024-0152',
      property: 'TC-2024-001089',
      owner: 'Carlos Mendoza',
      amount: 41200,
      date: '2024-12-08',
      status: 'failed'
    }
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-4 h-4 text-green-600" />;
      case 'pending':
        return <Clock className="w-4 h-4 text-orange-600" />;
      case 'failed':
        return <XCircle className="w-4 h-4 text-red-600" />;
      default:
        return null;
    }
  };

  const getStatusClass = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-orange-100 text-orange-800';
      case 'failed':
        return 'bg-red-100 text-red-800';
      default:
        return '';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <h3 className="mb-6">Recent Payments</h3>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left pb-3 text-sm text-gray-600">Payment ID</th>
              <th className="text-left pb-3 text-sm text-gray-600">Property</th>
              <th className="text-left pb-3 text-sm text-gray-600">Owner</th>
              <th className="text-left pb-3 text-sm text-gray-600">Amount</th>
              <th className="text-left pb-3 text-sm text-gray-600">Date</th>
              <th className="text-left pb-3 text-sm text-gray-600">Status</th>
            </tr>
          </thead>
          <tbody>
            {payments.map((payment) => (
              <tr key={payment.id} className="border-b border-gray-100 hover:bg-gray-50">
                <td className="py-3 text-sm">{payment.id}</td>
                <td className="py-3 text-sm">{payment.property}</td>
                <td className="py-3 text-sm">{payment.owner}</td>
                <td className="py-3 text-sm">₱{payment.amount.toLocaleString()}</td>
                <td className="py-3 text-sm">{payment.date}</td>
                <td className="py-3">
                  <div className="flex items-center gap-2">
                    {getStatusIcon(payment.status)}
                    <span className={`text-xs px-2 py-1 rounded-full capitalize ${getStatusClass(payment.status)}`}>
                      {payment.status}
                    </span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
