import { useState, useEffect } from 'react';
import './App.css';
import { getAllBorrowers, recommendStrategy, explainSegmentation, generateMessage } from './services/api';
import BorrowerTable from './components/BorrowerTable';
import BorrowerModal from './components/BorrowerModal';

function App() {
  const [borrowers, setBorrowers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedBorrower, setSelectedBorrower] = useState(null);
  const [modalData, setModalData] = useState(null);
  const [loadingModal, setLoadingModal] = useState(false);

  useEffect(() => {
    loadBorrowers();
  }, []);

  const loadBorrowers = async () => {
    try {
      setLoading(true);
      const data = await getAllBorrowers();
      setBorrowers(data.borrowers);
    } catch (error) {
      console.error('Error loading borrowers:', error);
      alert('Failed to load borrowers');
    } finally {
      setLoading(false);
    }
  };

  const handleViewBorrower = async (borrower) => {
    setSelectedBorrower(borrower);
    setLoadingModal(true);

    try {
      const [recData, explainData] = await Promise.all([
        recommendStrategy(borrower.id),
        explainSegmentation(borrower.id)
      ]);

      setModalData({
        borrower: recData.borrower,
        segment: recData.segment,
        action: recData.action,
        recoveryProbability: recData.recoveryProbability,
        reasons: explainData.reasons,
        generatedMessage: null,
        loadingMessage: false,
      });
    } catch (error) {
      console.error('Error loading borrower details:', error);
      alert('Failed to load borrower details');
      setSelectedBorrower(null);
    } finally {
      setLoadingModal(false);
    }
  };

  const handleGenerateMessage = async () => {
    if (!selectedBorrower) return;

    setModalData(prev => ({ ...prev, loadingMessage: true }));

    try {
      const msgData = await generateMessage(selectedBorrower.id);
      setModalData(prev => ({
        ...prev,
        generatedMessage: msgData.message,
        loadingMessage: false,
      }));
    } catch (error) {
      console.error('Error generating message:', error);
      alert('Failed to generate message');
      setModalData(prev => ({ ...prev, loadingMessage: false }));
    }
  };

  const handleCloseModal = () => {
    setSelectedBorrower(null);
    setModalData(null);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-3xl font-bold text-gray-900">
            AI Collections Strategy Optimizer
          </h1>
          <p className="mt-2 text-sm text-gray-600">
            Intelligent borrower segmentation and personalized outreach recommendations
          </p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {loading ? (
          <div className="flex items-center justify-center h-64">
            <div className="text-lg text-gray-600">Loading borrowers...</div>
          </div>
        ) : (
          <>
            <div className="mb-6">
              <h2 className="text-xl font-semibold text-gray-800">
                Borrower Portfolio ({borrowers.length} accounts)
              </h2>
              <p className="text-sm text-gray-600 mt-1">
                Click on any borrower to view segmentation details and generate personalized messages
              </p>
            </div>

            <BorrowerTable
              borrowers={borrowers}
              onViewBorrower={handleViewBorrower}
            />
          </>
        )}
      </main>

      {selectedBorrower && (
        <BorrowerModal
          isOpen={!!selectedBorrower}
          onClose={handleCloseModal}
          modalData={modalData}
          loading={loadingModal}
          onGenerateMessage={handleGenerateMessage}
        />
      )}
    </div>
  );
}

export default App;
