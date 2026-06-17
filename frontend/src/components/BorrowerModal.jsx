const getSegmentColor = (segment) => {
  const colors = {
    'Willing but Delayed': 'bg-green-100 text-green-800 border-green-300',
    'Habitual Late Payer': 'bg-yellow-100 text-yellow-800 border-yellow-300',
    'Hardship Case': 'bg-blue-100 text-blue-800 border-blue-300',
    'Unresponsive': 'bg-orange-100 text-orange-800 border-orange-300',
    'High-Risk Escalation': 'bg-red-100 text-red-800 border-red-300',
  };
  return colors[segment] || 'bg-gray-100 text-gray-800 border-gray-300';
};

const getPriorityColor = (priority) => {
  const colors = {
    low: 'text-green-600',
    medium: 'text-yellow-600',
    high: 'text-orange-600',
    urgent: 'text-red-600',
  };
  return colors[priority] || 'text-gray-600';
};

function BorrowerModal({ isOpen, onClose, modalData, loading, onGenerateMessage }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
      <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
        {/* Background overlay */}
        <div
          className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity"
          aria-hidden="true"
          onClick={onClose}
        ></div>

        {/* Center modal */}
        <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">
          &#8203;
        </span>

        <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-4xl sm:w-full">
          {loading ? (
            <div className="px-6 py-12 text-center">
              <div className="text-lg text-gray-600">Loading borrower details...</div>
            </div>
          ) : modalData ? (
            <>
              {/* Header */}
              <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900">
                      {modalData.borrower.name}
                    </h3>
                    <p className="text-sm text-gray-500 mt-1">
                      Account ID: {modalData.borrower.id} • {modalData.borrower.daysPastDue} days past due
                    </p>
                  </div>
                  <button
                    onClick={onClose}
                    className="text-gray-400 hover:text-gray-500 focus:outline-none"
                  >
                    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M6 18L18 6M6 6l12 12"
                      />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Content */}
              <div className="px-6 py-6 space-y-6 max-h-[70vh] overflow-y-auto">
                {/* Segmentation */}
                <div>
                  <h4 className="text-lg font-medium text-gray-900 mb-3">Segmentation</h4>
                  <div className="flex items-center gap-4">
                    <span
                      className={`px-4 py-2 text-sm font-semibold rounded-lg border-2 ${getSegmentColor(
                        modalData.segment
                      )}`}
                    >
                      {modalData.segment}
                    </span>
                    <div className="text-sm text-gray-600">
                      Recovery Probability: <span className="font-semibold text-gray-900">{modalData.recoveryProbability}%</span>
                    </div>
                  </div>
                </div>

                {/* Recommended Action */}
                <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-4">
                  <h4 className="text-lg font-medium text-indigo-900 mb-3">Recommended Action</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-sm text-indigo-700 font-medium">Action</div>
                      <div className="text-base text-indigo-900 font-semibold">
                        {modalData.action.action}
                      </div>
                    </div>
                    <div>
                      <div className="text-sm text-indigo-700 font-medium">Channel</div>
                      <div className="text-base text-indigo-900 font-semibold capitalize">
                        {modalData.action.channel}
                      </div>
                    </div>
                    <div>
                      <div className="text-sm text-indigo-700 font-medium">Best Timing</div>
                      <div className="text-base text-indigo-900 font-semibold capitalize">
                        {modalData.action.timing}
                      </div>
                    </div>
                    <div>
                      <div className="text-sm text-indigo-700 font-medium">Priority</div>
                      <div className={`text-base font-semibold capitalize ${getPriorityColor(modalData.action.priority)}`}>
                        {modalData.action.priority}
                      </div>
                    </div>
                  </div>

                  {modalData.action.reasoning && (
                    <div className="mt-4 pt-4 border-t border-indigo-200">
                      <div className="text-sm text-indigo-700 font-medium mb-1">Reasoning</div>
                      <div className="text-sm text-indigo-900">{modalData.action.reasoning}</div>
                    </div>
                  )}

                  {modalData.action.specialInstructions && (
                    <div className="mt-3">
                      <div className="text-sm text-indigo-700 font-medium mb-1">Special Instructions</div>
                      <div className="text-sm text-indigo-900 italic">
                        {modalData.action.specialInstructions}
                      </div>
                    </div>
                  )}
                </div>

                {/* Explainability */}
                <div>
                  <h4 className="text-lg font-medium text-gray-900 mb-3">
                    Why this segmentation?
                  </h4>
                  <ul className="space-y-2">
                    {modalData.reasons.map((reason, index) => (
                      <li key={index} className="flex items-start">
                        <svg
                          className="h-5 w-5 text-indigo-500 mr-2 mt-0.5 flex-shrink-0"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                            clipRule="evenodd"
                          />
                        </svg>
                        <span className="text-sm text-gray-700">{reason}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* AI Message Generation */}
                <div className="border-t border-gray-200 pt-6">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="text-lg font-medium text-gray-900">
                      AI-Generated Message
                    </h4>
                    <button
                      onClick={onGenerateMessage}
                      disabled={modalData.loadingMessage}
                      className="px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {modalData.loadingMessage ? 'Generating...' : modalData.generatedMessage ? 'Regenerate' : 'Generate Message'}
                    </button>
                  </div>

                  {modalData.loadingMessage && (
                    <div className="bg-gray-50 rounded-lg p-6 text-center">
                      <div className="animate-pulse">
                        <div className="text-sm text-gray-600">
                          Generating empathetic, compliant message...
                        </div>
                      </div>
                    </div>
                  )}

                  {modalData.generatedMessage && !modalData.loadingMessage && (
                    <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                      <div className="flex items-start justify-between mb-2">
                        <div className="text-xs text-gray-500 uppercase font-medium">
                          {modalData.action.channel.toUpperCase()} Message
                        </div>
                        <button
                          onClick={() => {
                            navigator.clipboard.writeText(modalData.generatedMessage);
                            alert('Message copied to clipboard!');
                          }}
                          className="text-xs text-indigo-600 hover:text-indigo-800"
                        >
                          Copy
                        </button>
                      </div>
                      <div className="text-sm text-gray-900 whitespace-pre-wrap font-mono bg-white p-3 rounded border border-gray-300">
                        {modalData.generatedMessage}
                      </div>
                      <div className="mt-3 text-xs text-gray-500 italic">
                        ✓ FDCPA-compliant • Empathetic tone • No threatening language
                      </div>
                    </div>
                  )}

                  {!modalData.generatedMessage && !modalData.loadingMessage && (
                    <div className="bg-gray-50 rounded-lg p-6 text-center">
                      <div className="text-sm text-gray-500">
                        Click "Generate Message" to create a personalized, compliant communication
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Footer */}
              <div className="bg-gray-50 px-6 py-4 border-t border-gray-200 flex justify-end">
                <button
                  onClick={onClose}
                  className="px-4 py-2 bg-gray-200 text-gray-700 text-sm font-medium rounded-md hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
                >
                  Close
                </button>
              </div>
            </>
          ) : null}
        </div>
      </div>
    </div>
  );
}

export default BorrowerModal;
