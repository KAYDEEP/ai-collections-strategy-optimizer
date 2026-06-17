const getSegmentColor = (segment) => {
  const colors = {
    'Willing but Delayed': 'bg-green-100 text-green-800 border-green-200',
    'Habitual Late Payer': 'bg-yellow-100 text-yellow-800 border-yellow-200',
    'Hardship Case': 'bg-blue-100 text-blue-800 border-blue-200',
    'Unresponsive': 'bg-orange-100 text-orange-800 border-orange-200',
    'High-Risk Escalation': 'bg-red-100 text-red-800 border-red-200',
  };
  return colors[segment] || 'bg-gray-100 text-gray-800 border-gray-200';
};

function BorrowerTable({ borrowers, onViewBorrower }) {
  return (
    <div className="bg-white rounded-lg shadow overflow-hidden">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Borrower
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Days Past Due
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Overdue Amount
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Segment
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Action
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {borrowers.map((borrower) => (
              <tr
                key={borrower.id}
                className="hover:bg-gray-50 cursor-pointer transition-colors"
                onClick={() => onViewBorrower(borrower)}
              >
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <div>
                      <div className="text-sm font-medium text-gray-900">
                        {borrower.name}
                      </div>
                      <div className="text-sm text-gray-500">
                        ID: {borrower.id}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">
                    {borrower.daysPastDue} days
                  </div>
                  <div className="text-xs text-gray-500">
                    {borrower.priorPaymentBehavior.replace(/-/g, ' ')}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-gray-900">
                    ${borrower.overdueAmount.toLocaleString()}
                  </div>
                  <div className="text-xs text-gray-500">
                    of ${borrower.originalLoanAmount.toLocaleString()}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span
                    className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full border ${getSegmentColor(
                      borrower.segment
                    )}`}
                  >
                    {borrower.segment}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <button
                    className="text-indigo-600 hover:text-indigo-900"
                    onClick={(e) => {
                      e.stopPropagation();
                      onViewBorrower(borrower);
                    }}
                  >
                    View Details →
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default BorrowerTable;
